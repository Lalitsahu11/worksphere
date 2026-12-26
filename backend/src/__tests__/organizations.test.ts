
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

describe("Organizations API", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.JWT_SECRET = JWT_SECRET;
  });

  it("should reject requests without an authentication token", async () => {
    const response = await request(app).get("/organizations");

    expect(response.status).toBe(401);
  });

  it("should fetch organizations", async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({
      rows: [
        {
          id: "org-123",
          name: "WorkSphere",
          slug: "worksphere",
        },
      ],
      rowCount: 1,
    } as any);

    const response = await request(app)
      .get("/organizations")
      .set("Authorization", `Bearer ${getAuthToken()}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.organizations).toHaveLength(1);
  });

  it("should reject organization creation without required fields", async () => {
    const response = await request(app)
      .post("/organizations")
      .set("Authorization", `Bearer ${getAuthToken()}`)
      .send({ description: "Test organization" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      "Organization name and slug are required"
    );
  });
});
