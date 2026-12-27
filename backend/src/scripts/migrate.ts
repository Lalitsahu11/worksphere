import "dotenv/config";
import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import pool from "../config/database.js";

async function migrate() {
  const client = await pool.connect();

  try {
    // Prevent two migration processes from running simultaneously.
    await client.query("SELECT pg_advisory_lock(741852963)");

    await client.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        filename TEXT PRIMARY KEY,
        applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

    const history = await client.query(
      "SELECT filename FROM schema_migrations ORDER BY filename"
    );

    // Never apply the initial migrations blindly to an existing schema.
    if (history.rows.length === 0) {
      const existing = await client.query(`
        SELECT table_name
        FROM information_schema.tables
        WHERE table_schema = 'public'
          AND table_type = 'BASE TABLE'
          AND table_name <> 'schema_migrations'
      `);

      if (existing.rows.length > 0) {
        throw new Error(
          "Existing tables found without migration history. Stopping safely."
        );
      }
    }

    const migrationDir = resolve(process.cwd(), "src/migrations");

    const files = readdirSync(migrationDir)
      .filter((file) => /^\d+.*\.sql$/.test(file))
      .sort();

    for (const file of files) {
      const alreadyApplied = await client.query(
        "SELECT 1 FROM schema_migrations WHERE filename = $1",
        [file]
      );

      if (alreadyApplied.rows.length > 0) {
        console.log(`SKIPPED: ${file}`);
        continue;
      }

      const sql = readFileSync(resolve(migrationDir, file), "utf8");

      try {
        await client.query("BEGIN");
        await client.query(sql);
        await client.query(
          "INSERT INTO schema_migrations (filename) VALUES ($1)",
          [file]
        );
        await client.query("COMMIT");

        console.log(`APPLIED: ${file}`);
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      }
    }

    console.log("Migration process completed.");
  } finally {
    try {
      await client.query("SELECT pg_advisory_unlock(741852963)");
    } finally {
      client.release();
      await pool.end();
    }
  }
}

migrate().catch((error) => {
  console.error("Migration failed:", error.message);
  process.exitCode = 1;
});
