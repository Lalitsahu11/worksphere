
import express from "express";
import cors from "cors";
import helmet from "helmet";

import healthRouter from "./routes/health.routes.js";
import databaseRouter from "./routes/database.routes.js";
import organizationsRouter from "./routes/organizations.routes.js";
import usersRouter from "./routes/users.routes.js";
import membershipsRouter from "./routes/memberships.routes.js";
import profileRouter from "./routes/profile.routes.js";
import errorHandler from "./middleware/error.middleware.js";

const app = express();

// Security and middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// API Routes
app.use("/health", healthRouter);
app.use("/db", databaseRouter);
app.use("/organizations", organizationsRouter);
app.use("/users", usersRouter);
app.use("/memberships", membershipsRouter);
app.use("/profile", profileRouter);

// 404 Handler
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Global Error Handler
app.use(errorHandler);

export default app;
