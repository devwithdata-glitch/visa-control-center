import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { OAuth2Client } from "google-auth-library";
import prisma from "../utils/prisma.js";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "super-secret-jwt-key";
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID || "YOUR_GOOGLE_CLIENT_ID";
const client = new OAuth2Client(GOOGLE_CLIENT_ID);

// Register new user
router.post("/register", async (req, res) => {
  try {
    const { email, username, password, role } = req.body;

    if (!email && !username) {
       return res.status(400).json({ message: "Email or username is required" });
    }

    // Check if user exists by email or username
    if (email) {
      const existingEmail = await prisma.user.findUnique({ where: { email } });
      if (existingEmail) return res.status(400).json({ message: "Email already in use" });
    }
    
    if (username) {
      const existingUsername = await prisma.user.findUnique({ where: { username } });
      if (existingUsername) return res.status(400).json({ message: "Username already in use" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const assignedRole = role === "ADMIN" ? "ADMIN" : "USER";

    const newUser = await prisma.user.create({
      data: {
        email: email || null,
        username: username || null,
        password: hashedPassword,
        role: assignedRole,
      },
    });

    res.status(201).json({ message: "User registered successfully", user: { id: newUser.id, email: newUser.email, role: newUser.role } });
  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    // The frontend sends either { email, password } or { username, password }
    const identifier = email || username;

    if (!identifier) {
       return res.status(400).json({ message: "Email or username is required" });
    }
    
    // Determine if identifier is an email or username
    const isEmail = identifier.includes("@");

    let user;
    if (isEmail) {
      user = await prisma.user.findUnique({ where: { email: identifier } });
    } else {
      user = await prisma.user.findUnique({ where: { username: identifier } });
    }

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    if (!user.password) {
      return res.status(400).json({ message: "This account uses Google SSO. Please log in with Google." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role, email: user.email },
      JWT_SECRET,
      { expiresIn: "10d" }
    );

    res.json({
      message: "Logged in successfully",
      token,
      user: { id: user.id, email: user.email, role: user.role }
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Google Login SSO
router.post("/google", async (req, res) => {
  try {
    const { credential } = req.body;

    // Verify Google Token
    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: GOOGLE_CLIENT_ID,
    });
    
    const payload = ticket.getPayload();
    const email = payload.email;

    // Check if user already exists
    let user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      // If user doesn't exist, create a new User object without a password 
      user = await prisma.user.create({
        data: {
          email,
          role: "USER",
        },
      });
    }

    // Generate our own local app JWT for subsequent requests
    const token = jwt.sign(
      { id: user.id, role: user.role, email: user.email },
      JWT_SECRET,
      { expiresIn: "10d" }
    );

    res.json({
      message: "Logged in with Google successfully",
      token,
      user: { id: user.id, email: user.email, role: user.role, username: user.username }
    });
  } catch (error) {
    console.error("Google Auth Error:", error);
    res.status(401).json({ message: "Invalid Google Token" });
  }
});

export default router;
