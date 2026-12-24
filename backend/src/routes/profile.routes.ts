
import { Router, Response } from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import { Request } from "express";

interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
}

const router = Router();

// GET: Fetch logged-in user's profile
router.get(
  "/me",
  authMiddleware,
  (req: AuthenticatedRequest, res: Response) => {
    res.status(200).json({
      success: true,
      message: "Profile fetched successfully",
      user: {
        id: req.user?.id,
        email: req.user?.email,
      },
    });
  }
);

export default router;
