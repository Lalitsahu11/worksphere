import { Request, Response, NextFunction } from "express";
import pool from "../config/database.js";

interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
  organizationRole?: string;
}

export function requireOrganizationRole(...allowedRoles: string[]) {
  return async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const authReq = req as AuthenticatedRequest;
      const userId = authReq.user?.id;

      if (!userId) {
        res.status(401).json({
          success: false,
          message: "Authentication required",
        });
        return;
      }

      const organizationId =
        req.params.organizationId ||
        req.params.id ||
        req.body?.organization_id;

      // Let the route handler return its own required-field validation.
      if (!organizationId) {
        next();
        return;
      }

      const result = await pool.query(
        `SELECT role
         FROM organization_memberships
         WHERE organization_id = $1
           AND user_id = $2`,
        [organizationId, userId]
      );

      if (result.rows.length === 0) {
        res.status(403).json({
          success: false,
          message: "You are not a member of this organization",
        });
        return;
      }

      const userRole = result.rows[0].role;
      authReq.organizationRole = userRole;

      if (!allowedRoles.includes(userRole)) {
        res.status(403).json({
          success: false,
          message: "You do not have permission to perform this action",
        });
        return;
      }

      next();
    } catch (error) {
      next(error);
    }
  };
}
