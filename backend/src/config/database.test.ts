import { describe, it, expect } from "vitest";
import pool from "./database.js";

describe("PostgreSQL Database Connection", () => {
  it("should connect to the WorkSphere database", async () => {
    const result = await pool.query("SELECT current_database()");

    expect(result.rows[0].current_database).toBe("worksphere_db");

    await pool.end();
  });
});