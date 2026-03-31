import express from "express";
import prisma from "../utils/prisma.js";
import { verifyToken, requireRole } from "../middleware/auth.js";

const router = express.Router();

// GET all master data (accessible to Admin only)
// Note: Based on user req, only admin can manage/see these types of pages.
router.get("/", verifyToken, requireRole(["ADMIN"]), async (req, res) => {
  try {
    // Optionally allow querying by type, e.g., ?type=tag
    const { type } = req.query;
    
    let whereClause = {};
    if (type) {
      whereClause.type = type;
    }

    const masterData = await prisma.masterData.findMany({
      where: whereClause,
      orderBy: { createdAt: "desc" }
    });
    
    res.json(masterData);
  } catch (error) {
    console.error("Error fetching master data:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// POST a new master data entry (Admin only)
router.post("/", verifyToken, requireRole(["ADMIN"]), async (req, res) => {
  try {
    const { type, value } = req.body;

    if (!type || !value) {
      return res.status(400).json({ message: "Type and value are required." });
    }

    const newData = await prisma.masterData.create({
      data: {
        type,
        value
      }
    });

    res.status(201).json({ message: "Master data created successfully", data: newData });
  } catch (error) {
    console.error("Error creating master data:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// DELETE a master data entry (Admin only)
router.delete("/:id", verifyToken, requireRole(["ADMIN"]), async (req, res) => {
  try {
    const { id } = req.params;
    
    await prisma.masterData.delete({ where: { id: parseInt(id) } });

    res.json({ message: "Master data deleted successfully" });
  } catch (error) {
    console.error("Error deleting master data:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
