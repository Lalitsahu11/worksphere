import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";
import jwt from "jsonwebtoken";

vi.mock("../config/database.js", () => ({
  default: {
    query: vi.fn(),
  },
}));

import app from "../app.js";
import pool from "../config/database.js";

const JWT_SECRET = "test-only-secret-for-automated-tests";

function getAuthToken() {
  return jwt.sign(
    { sub: "user-123", email: "testuser@example.com" },
    JWT_SECRET,
    { expiresIn: "1h" }
  );
}

function mockRole(role: string) {
  vi.mocked(pool.query).mockResolvedValueOnce({
    rows: [{ role }],
    rowCount: 1,
  } as any);
}

describe("Dashboard API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.JWT_SECRET = JWT_SECRET;
  });

  it("rejects unauthenticated dashboard requests", async () => {
    const response = await request(app).get(
      "/dashboard/organization/org-123"
    );

    expect(response.status).toBe(401);
  });

  it("rejects members from owner-only dashboard APIs", async () => {
    mockRole("member");

    const response = await request(app)
      .get("/dashboard/organization/org-123")
      .set("Authorization", `Bearer ${getAuthToken()}`);

    expect(response.status).toBe(403);
  });

  it("returns organization dashboard statistics for owners", async () => {
    mockRole("owner");

    vi.mocked(pool.query).mockResolvedValueOnce({
      rows: [{
        team_members: "3",
        total_projects: "5",
        active_projects: "2",
        pending_invitations: "1",
      }],
      rowCount: 1,
    } as any);

    const response = await request(app)
      .get("/dashboard/organization/org-123")
      .set("Authorization", `Bearer ${getAuthToken()}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.stats.total_projects).toBe("5");
  });

  it("rejects project creation when project name is missing", async () => {
    mockRole("owner");

    const response = await request(app)
      .post("/dashboard/organization/org-123/projects")
      .set("Authorization", `Bearer ${getAuthToken()}`)
      .send({ description: "Test project" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Project name is required");
  });

  it("creates a project for an authorized owner", async () => {
    mockRole("owner");

    vi.mocked(pool.query).mockResolvedValueOnce({
      rows: [{
        id: "project-123",
        organization_id: "org-123",
        name: "Test Project",
        description: "Dashboard API test",
        status: "planning",
        priority: "high",
      }],
      rowCount: 1,
    } as any);

    const response = await request(app)
      .post("/dashboard/organization/org-123/projects")
      .set("Authorization", `Bearer ${getAuthToken()}`)
      .send({
        name: "Test Project",
        description: "Dashboard API test",
        status: "planning",
        priority: "high",
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.project.name).toBe("Test Project");
  });
});
