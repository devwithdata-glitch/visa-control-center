import express from "express";
import prisma from "../utils/prisma.js";
import { verifyToken, requireRole } from "../middleware/auth.js";

const router = express.Router();

// GET all scam posts (accessible to Anonymous, User, Admin)
router.get("/", async (req, res) => {
  try {
    const scamPosts = await prisma.scamPost.findMany({
      include: {
        author: {
          select: { email: true, role: true }
        }
      },
      orderBy: { createdAt: "desc" }
    });
    res.json(scamPosts);
  } catch (error) {
    console.error("Error fetching scam posts:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// POST a new scam post (accessible to User and Admin)
router.post("/", verifyToken, requireRole(["USER", "ADMIN"]), async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required." });
    }

    const newPost = await prisma.scamPost.create({
      data: {
        title,
        content,
        authorId: req.user.id
      }
    });

    res.status(201).json({ message: "Scam post created successfully", post: newPost });
  } catch (error) {
    console.error("Error creating scam post:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// DELETE a scam post (Admin only or Owner)
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const post = await prisma.scamPost.findUnique({ where: { id: parseInt(id) } });

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    // Role-based logic: Admin can delete anything. User can only delete their own.
    if (req.user.role !== "ADMIN" && post.authorId !== req.user.id) {
       return res.status(403).json({ message: "Forbidden: You don't have permission to delete this." });
    }

    await prisma.scamPost.delete({ where: { id: parseInt(id) } });

    res.json({ message: "Scam post deleted successfully" });
  } catch (error) {
    console.error("Error deleting scam post:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
