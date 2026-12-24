
import { describe, it, expect, vi, beforeEach } from "vitest";
import request from "supertest";

vi.mock("../config/database.js", () => ({
  default: {
    query: vi.fn(),
  },
}));

vi.mock("bcryptjs", () => ({
  default: {
    hash: vi.fn(),
    compare: vi.fn(),
  },
}));

vi.mock("jsonwebtoken", () => ({
  default: {
    sign: vi.fn(),
  },
}));

import app from "../app.js";
import pool from "../config/database.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

describe("User Authentication API", () => {
 beforeEach(() => {
  vi.clearAllMocks();
  process.env.JWT_SECRET = "test-only-secret-for-automated-tests";
});

  it("should register a new user", async () => {
    vi.mocked(bcrypt.hash).mockResolvedValue("hashed-password" as never);

    vi.mocked(pool.query).mockResolvedValueOnce({
      rows: [
        {
          id: "user-123",
          full_name: "Test User",
          email: "testuser@example.com",
          is_active: true,
        },
      ],
      rowCount: 1,
    } as any);

    const response = await request(app)
      .post("/users/register")
      .send({
        full_name: "Test User",
        email: "testuser@example.com",
        password: "TestPass123!",
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.user.email).toBe("testuser@example.com");
    expect(response.body.user.password_hash).toBeUndefined();
  });

  it("should reject registration with missing fields", async () => {
    const response = await request(app)
      .post("/users/register")
      .send({ email: "testuser@example.com" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      "Full name, email and password are required"
    );
  });

  it("should login with valid credentials", async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({
      rows: [
        {
          id: "user-123",
          full_name: "Test User",
          email: "testuser@example.com",
          password_hash: "hashed-password",
          is_active: true,
        },
      ],
      rowCount: 1,
    } as any);

    vi.mocked(bcrypt.compare).mockResolvedValue(true as never);
    vi.mocked(jwt.sign).mockReturnValue("mock-jwt-token" as never);

    const response = await request(app)
      .post("/users/login")
      .send({
        email: "testuser@example.com",
        password: "TestPass123!",
      });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.token).toBe("mock-jwt-token");
    expect(response.body.user.password_hash).toBeUndefined();
  });

  it("should reject invalid password", async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({
      rows: [
        {
          id: "user-123",
          full_name: "Test User",
          email: "testuser@example.com",
          password_hash: "hashed-password",
          is_active: true,
        },
      ],
      rowCount: 1,
    } as any);

    vi.mocked(bcrypt.compare).mockResolvedValue(false as never);

    const response = await request(app)
      .post("/users/login")
      .send({
        email: "testuser@example.com",
        password: "WrongPassword123!",
      });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Invalid email or password");
  });

  it("should reject login with missing credentials", async () => {
    const response = await request(app)
      .post("/users/login")
      .send({});

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      "Email and password are required"
    );
  });
});
