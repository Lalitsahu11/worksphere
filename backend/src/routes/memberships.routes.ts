
import { Router, Request } from "express";
import pool from "../config/database.js";
import { requireOrganizationRole } from "../middleware/organizationAuthorization.middleware.js";

const router = Router();

const allowedRoles = ["owner", "admin", "manager", "member"];

interface AuthenticatedRequest extends Request {
  organizationRole?: string;
}

// POST: Add a user to an organization
router.post(
  "/",
  requireOrganizationRole("owner", "admin"),
  async (req: AuthenticatedRequest, res, next) => {
    try {
      const { organization_id, user_id, role = "member" } = req.body;

      if (!organization_id || !user_id) {
        res.status(400).json({
          success: false,
          message: "Organization ID and user ID are required",
        });
        return;
      }

      if (!allowedRoles.includes(role)) {
        res.status(400).json({
          success: false,
          message: "Invalid role. Allowed roles: owner, admin, manager, member",
        });
        return;
      }

      // Only an owner can assign elevated roles.
      if (role !== "member" && req.organizationRole !== "owner") {
        res.status(403).json({
          success: false,
          message: "Only organization owners can assign elevated roles",
        });
        return;
      }

      const result = await pool.query(
        `INSERT INTO organization_memberships
         (organization_id, user_id, role)
         VALUES ($1, $2, $3)
         RETURNING id, organization_id, user_id, role, joined_at, created_at`,
        [organization_id, user_id, role]
      );

      res.status(201).json({
        success: true,
        message: "User added to organization successfully",
        membership: result.rows[0],
      });
    } catch (error: any) {
      if (error.code === "23505") {
        res.status(409).json({
          success: false,
          message: "User is already a member of this organization",
        });
        return;
      }

      if (error.code === "23503") {
        res.status(404).json({
          success: false,
          message: "Organization or user not found",
        });
        return;
      }

      next(error);
    }
  }
);

// GET: List members of an organization
router.get(
  "/organization/:organizationId",
  requireOrganizationRole("owner", "admin", "manager", "member"),
  async (req, res, next) => {
    try {
      const { organizationId } = req.params;

      const result = await pool.query(
        `SELECT
           om.id AS membership_id,
           om.organization_id,
           om.user_id,
           om.role,
           om.joined_at,
           u.full_name,
           u.email,
           u.avatar_url,
           u.is_active
         FROM organization_memberships om
         JOIN users u ON u.id = om.user_id
         WHERE om.organization_id = $1
         ORDER BY om.joined_at DESC`,
        [organizationId]
      );

      res.status(200).json({
        success: true,
        count: result.rowCount,
        members: result.rows,
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
