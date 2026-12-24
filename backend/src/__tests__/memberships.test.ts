
import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";

vi.mock("../config/database.js", () => ({
  default: {
    query: vi.fn(),
  },
}));

import app from "../app.js";
import pool from "../config/database.js";

describe("Organization Membership API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should add a user to an organization", async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({
      rows: [
        {
          id: "membership-123",
          organization_id: "org-123",
          user_id: "user-123",
          role: "member",
        },
      ],
      rowCount: 1,
    } as any);

    const response = await request(app)
      .post("/memberships")
      .send({
        organization_id: "org-123",
        user_id: "user-123",
        role: "member",
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.membership.role).toBe("member");
  });

  it("should reject missing required fields", async () => {
    const response = await request(app)
      .post("/memberships")
      .send({ role: "member" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      "Organization ID and user ID are required"
    );
  });

  it("should reject an invalid role", async () => {
    const response = await request(app)
      .post("/memberships")
      .send({
        organization_id: "org-123",
        user_id: "user-123",
        role: "superadmin",
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toContain("Invalid role");
  });

  it("should prevent duplicate memberships", async () => {
    vi.mocked(pool.query).mockRejectedValueOnce({
      code: "23505",
    });

    const response = await request(app)
      .post("/memberships")
      .send({
        organization_id: "org-123",
        user_id: "user-123",
        role: "member",
      });

    expect(response.status).toBe(409);
    expect(response.body.message).toBe(
      "User is already a member of this organization"
    );
  });

  it("should fetch organization members", async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({
      rows: [
        {
          membership_id: "membership-123",
          organization_id: "org-123",
          user_id: "user-123",
          role: "member",
          full_name: "Test User",
          email: "testuser@worksphere.dev",
          is_active: true,
        },
      ],
      rowCount: 1,
    } as any);

    const response = await request(app).get(
      "/memberships/organization/org-123"
    );

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.count).toBe(1);
    expect(response.body.members[0].full_name).toBe("Test User");
  });
});
