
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

function mockOwnerMembership() {
  vi.mocked(pool.query).mockResolvedValueOnce({
    rows: [{ role: "owner" }],
    rowCount: 1,
  } as any);
}

function mockMemberMembership() {
  vi.mocked(pool.query).mockResolvedValueOnce({
    rows: [{ role: "member" }],
    rowCount: 1,
  } as any);
}

describe("Organization Membership API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.JWT_SECRET = JWT_SECRET;
  });

  it("should reject requests without an authentication token", async () => {
    const response = await request(app).get(
      "/memberships/organization/org-123"
    );

    expect(response.status).toBe(401);
  });

  it("should add a user to an organization", async () => {
    mockOwnerMembership();

    vi.mocked(pool.query).mockResolvedValueOnce({
      rows: [{
        id: "membership-123",
        organization_id: "org-123",
        user_id: "user-123",
        role: "member",
      }],
      rowCount: 1,
    } as any);

    const response = await request(app)
      .post("/memberships")
      .set("Authorization", `Bearer ${getAuthToken()}`)
      .send({
        organization_id: "org-123",
        user_id: "user-456",
        role: "member",
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.membership.role).toBe("member");
  });

  it("should reject missing required fields", async () => {
    const response = await request(app)
      .post("/memberships")
      .set("Authorization", `Bearer ${getAuthToken()}`)
      .send({ role: "member" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      "Organization ID and user ID are required"
    );
  });

  it("should reject an invalid role", async () => {
    mockOwnerMembership();

    const response = await request(app)
      .post("/memberships")
      .set("Authorization", `Bearer ${getAuthToken()}`)
      .send({
        organization_id: "org-123",
        user_id: "user-456",
        role: "superadmin",
      });

    expect(response.status).toBe(400);
    expect(response.body.message).toContain("Invalid role");
  });

  it("should prevent duplicate memberships", async () => {
    mockOwnerMembership();

    vi.mocked(pool.query).mockRejectedValueOnce({
      code: "23505",
    });

    const response = await request(app)
      .post("/memberships")
      .set("Authorization", `Bearer ${getAuthToken()}`)
      .send({
        organization_id: "org-123",
        user_id: "user-456",
        role: "member",
      });

    expect(response.status).toBe(409);
    expect(response.body.message).toBe(
      "User is already a member of this organization"
    );
  });

  it("should fetch organization members", async () => {
    mockMemberMembership();

    vi.mocked(pool.query).mockResolvedValueOnce({
      rows: [{
        membership_id: "membership-123",
        organization_id: "org-123",
        user_id: "user-456",
        role: "member",
        full_name: "Test User",
        email: "testuser@worksphere.dev",
        is_active: true,
      }],
      rowCount: 1,
    } as any);

    const response = await request(app)
      .get("/memberships/organization/org-123")
      .set("Authorization", `Bearer ${getAuthToken()}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.count).toBe(1);
    expect(response.body.members[0].full_name).toBe("Test User");
  });
});
