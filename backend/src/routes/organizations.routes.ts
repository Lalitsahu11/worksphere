
import { Router } from "express";
import pool from "../config/database.js";

const router = Router();

// GET: Fetch all organizations
router.get("/", async (_req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT id, name, slug, description, logo_url, created_at
       FROM organizations
       ORDER BY created_at DESC`
    );

    res.status(200).json({
      success: true,
      count: result.rowCount,
      organizations: result.rows,
    });
  } catch (error) {
    next(error);
  }
});

// GET: Fetch organization by ID
router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM organizations WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "Organization not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      organization: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
});

// POST: Create organization
router.post("/", async (req, res, next) => {
  try {
    const { name, slug, description, logo_url } = req.body;

    if (!name || !slug) {
      res.status(400).json({
        success: false,
        message: "Organization name and slug are required",
      });
      return;
    }

    const result = await pool.query(
      `INSERT INTO organizations (name, slug, description, logo_url)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name, slug, description || null, logo_url || null]
    );

    res.status(201).json({
      success: true,
      message: "Organization created successfully",
      organization: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
});

// PUT: Update organization
router.put("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, slug, description, logo_url } = req.body;

    if (!name || !slug) {
      res.status(400).json({
        success: false,
        message: "Organization name and slug are required",
      });
      return;
    }

    const result = await pool.query(
      `UPDATE organizations
       SET name = $1,
           slug = $2,
           description = $3,
           logo_url = $4,
           updated_at = NOW()
       WHERE id = $5
       RETURNING *`,
      [name, slug, description || null, logo_url || null, id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "Organization not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Organization updated successfully",
      organization: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
});

// DELETE: Delete organization
router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM organizations WHERE id = $1 RETURNING id",
      [id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({
        success: false,
        message: "Organization not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Organization deleted successfully",
    });
  } catch (error) {
    next(error);
  }
});

export default router;
