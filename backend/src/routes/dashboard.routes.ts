import { Router, Request } from "express";
import pool from "../config/database.js";
import { requireOrganizationRole } from "../middleware/organizationAuthorization.middleware.js";

interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
}

const router = Router();

router.get(
  "/organization/:organizationId",
  requireOrganizationRole("owner", "admin"),
  async (req: Request, res, next) => {
    try {
      const { organizationId } = req.params;

      const result = await pool.query(
        `SELECT
          (SELECT COUNT(*)
           FROM organization_memberships
           WHERE organization_id = $1) AS team_members,

          (SELECT COUNT(*)
           FROM projects
           WHERE organization_id = $1) AS total_projects,

          (SELECT COUNT(*)
           FROM projects
           WHERE organization_id = $1 AND status = 'active') AS active_projects,

          (SELECT COUNT(*)
           FROM organization_invitations
           WHERE organization_id = $1
             AND status = 'pending'
             AND expires_at > NOW()) AS pending_invitations`,
        [organizationId]
      );

      res.status(200).json({
        success: true,
        stats: result.rows[0],
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;

// POST: Create a project inside an organization
router.post(
  "/organization/:organizationId/projects",
  requireOrganizationRole("owner", "admin"),
  async (req, res, next) => {
    try {
      const { organizationId } = req.params;
      const { name, description, status = "planning", priority = "medium" } = req.body;

      if (typeof name !== "string" || !name.trim()) {
        res.status(400).json({
          success: false,
          message: "Project name is required",
        });
        return;
      }

      if (name.trim().length > 200) {
        res.status(400).json({
          success: false,
          message: "Project name cannot exceed 200 characters",
        });
        return;
      }

      const allowedStatuses = ["planning", "active", "on_hold", "completed", "cancelled"];
      const allowedPriorities = ["low", "medium", "high", "urgent"];

      if (!allowedStatuses.includes(status) || !allowedPriorities.includes(priority)) {
        res.status(400).json({
          success: false,
          message: "Invalid project status or priority",
        });
        return;
      }

      const result = await pool.query(
        `INSERT INTO projects (organization_id, name, description, status, priority)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id, organization_id, name, description, status, priority, created_at`,
        [organizationId, name.trim(), description || null, status, priority]
      );

      res.status(201).json({
        success: true,
        message: "Project created successfully",
        project: result.rows[0],
      });
    } catch (error) {
      next(error);
    }
  }
);

// GET: List all projects inside an organization
router.get(
  "/organization/:organizationId/projects",
  requireOrganizationRole("owner", "admin"),
  async (req, res, next) => {
    try {
      const { organizationId } = req.params;

      const result = await pool.query(
        `SELECT id, name, description, status, priority, created_at
         FROM projects
         WHERE organization_id = $1
         ORDER BY created_at DESC`,
        [organizationId]
      );

      res.status(200).json({
        success: true,
        projects: result.rows,
      });
    } catch (error) {
      next(error);
    }
  }
);

// PATCH: Update project status
router.patch(
  "/organization/:organizationId/projects/:projectId/status",
  requireOrganizationRole("owner", "admin"),
  async (req, res, next) => {
    try {
      const { organizationId, projectId } = req.params;
      const { status } = req.body;

      const allowedStatuses = [
        "planning",
        "active",
        "on_hold",
        "completed",
        "cancelled",
      ];

      if (!allowedStatuses.includes(status)) {
        res.status(400).json({
          success: false,
          message: "Invalid project status",
        });
        return;
      }

      const result = await pool.query(
        `UPDATE projects
         SET status = $1, updated_at = NOW()
         WHERE id = $2 AND organization_id = $3
         RETURNING id, name, status, updated_at`,
        [status, projectId, organizationId]
      );

      if (result.rowCount === 0) {
        res.status(404).json({
          success: false,
          message: "Project not found",
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: "Project status updated successfully",
        project: result.rows[0],
      });
    } catch (error) {
      next(error);
    }
  }
);
