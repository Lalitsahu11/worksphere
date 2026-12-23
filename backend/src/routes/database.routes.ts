import { Router } from "express";
import pool from "../config/database.js";

const router = Router();

router.get("/", async (_req, res, next) => {
  try {
    const result = await pool.query("SELECT current_database()");

    res.status(200).json({
      success: true,
      message: "Database connected successfully",
      database: result.rows[0].current_database,
    });
  } catch (error) {
    next(error);
  }
});

export default router;