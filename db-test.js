import { Pool } from "pg";

const pool = new Pool({
  connectionString: "postgresql://postgres:postgres@localhost:5432/todo%20app",
});

async function test() {
  try {
    const result = await pool.query("SELECT NOW()");
    console.log("Connection successful:", result.rows);
    await pool.end();
  } catch (err) {
    console.error("Connection failed:", err.message);
  }
}

test();
