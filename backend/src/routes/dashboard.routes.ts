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
