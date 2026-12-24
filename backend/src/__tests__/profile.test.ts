
import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import jwt from "jsonwebtoken";
import app from "../app.js";

describe("Profile Authentication API", () => {
  const testSecret = "test-only-secret-for-profile-tests";

  beforeEach(() => {
    process.env.JWT_SECRET = testSecret;
  });

  it("should reject request without a token", async () => {
    const response = await request(app).get("/profile/me");

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe(
      "Access denied. Authentication token required."
    );
  });

  it("should reject an invalid token", async () => {
    const response = await request(app)
      .get("/profile/me")
      .set("Authorization", "Bearer invalid-token");

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe(
      "Invalid or expired authentication token."
    );
  });

  it("should return profile with a valid token", async () => {
    const token = jwt.sign(
      {
        sub: "32722664-8904-4b7e-abe6-0764343c82a8",
        email: "testuser@worksphere.dev",
      },
      testSecret,
      { expiresIn: "1h" }
    );

    const response = await request(app)
      .get("/profile/me")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.message).toBe("Profile fetched successfully");
    expect(response.body.user.id).toBe(
      "32722664-8904-4b7e-abe6-0764343c82a8"
    );
    expect(response.body.user.email).toBe("testuser@worksphere.dev");
  });
});
