
import { Router } from "express";
import bcrypt from "bcryptjs";
import pool from "../config/database.js";

const router = Router();

// POST: Register a new user
router.post("/register", async (req, res, next) => {
  try {
    const { full_name, email, password } = req.body;

    // Validate required fields
    if (!full_name || !email || !password) {
      res.status(400).json({
        success: false,
        message: "Full name, email and password are required",
      });
      return;
    }

    const normalizedName = String(full_name).trim();
    const normalizedEmail = String(email).trim().toLowerCase();

    if (!normalizedName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      res.status(400).json({
        success: false,
        message: "Please provide a valid name and email",
      });
      return;
    }

    if (typeof password !== "string" || password.length < 8) {
      res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters long",
      });
      return;
    }

    // Hash password before storing it
    const passwordHash = await bcrypt.hash(password, 12);

    const result = await pool.query(
      `INSERT INTO users (full_name, email, password_hash)
       VALUES ($1, $2, $3)
       RETURNING id, full_name, email, is_active, created_at`,
      [normalizedName, normalizedEmail, passwordHash]
    );

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: result.rows[0],
    });
  } catch (error: any) {
    if (error.code === "23505") {
      res.status(409).json({
        success: false,
        message: "Email address is already registered",
      });
      return;
    }

    next(error);
  }
});

export default router;
