import { Router, Response } from "express";
import { Request } from "express";
import pool from "../config/database.js";
import authMiddleware from "../middleware/auth.middleware.js";

interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
}

const router = Router();

router.get(
  "/me",
  authMiddleware,
  async (req: AuthenticatedRequest, res: Response, next) => {
    try {
      const result = await pool.query(
        `SELECT organization_id, role
         FROM organization_memberships
         WHERE user_id = $1
         ORDER BY created_at ASC`,
        [req.user!.id]
      );

      res.status(200).json({
  success: true,
  message: "Profile fetched successfully",
  user: {
          id: req.user!.id,
          email: req.user!.email,
        },
        memberships: result.rows,
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;