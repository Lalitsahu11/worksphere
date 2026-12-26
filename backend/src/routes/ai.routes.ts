
import { Router, Request, Response, NextFunction } from "express";

const router = Router();

interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    email: string;
  };
}

function generateWorkSphereReply(message: string): string {
  const text = message.toLowerCase();

  if (text.includes("project")) {
    return "I can help you plan projects, define milestones, organize tasks, track deadlines, and identify project risks. Tell me about your project and its current status.";
  }

  if (text.includes("task")) {
    return "For effective task management, define a clear task title, description, assignee, priority, and due date. Break large tasks into smaller actionable steps.";
  }

  if (text.includes("team")) {
    return "For better team coordination, assign clear responsibilities, maintain regular progress updates, and review workload distribution.";
  }

  if (text.includes("hello") || text.includes("hi")) {
    return "Hello! I am WorkSphere Assistant. I can help with project planning, task management, team coordination, productivity, and workflow ideas.";
  }

  if (text.includes("deadline") || text.includes("overdue")) {
    return "To manage deadlines, prioritize overdue tasks, identify blockers, assign owners, and review upcoming milestones regularly.";
  }

  return "I am WorkSphere Assistant in free development mode. I can help you with project planning, task management, team coordination, deadlines, and productivity. Please share more details about what you need.";
}

router.post(
  "/chat",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authReq = req as AuthenticatedRequest;

      if (!authReq.user?.id) {
        res.status(401).json({
          success: false,
          message: "Authentication required",
        });
        return;
      }

      const { message } = req.body;

      if (typeof message !== "string" || !message.trim()) {
        res.status(400).json({
          success: false,
          message: "Please enter a message",
        });
        return;
      }

      if (message.length > 4000) {
        res.status(400).json({
          success: false,
          message: "Message must be under 4000 characters",
        });
        return;
      }

      const reply = generateWorkSphereReply(message.trim());

      res.json({
        success: true,
        mode: "development",
        reply,
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
