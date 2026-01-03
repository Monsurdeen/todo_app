import pool from "@/lib/db";

export default async function handler(req, res) {
  if (req.method === "GET") {
    // Get all todos
    try {
      const result = await pool.query("SELECT * FROM todos ORDER BY id ASC");
      res.status(200).json(result.rows);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  } 
  else if (req.method === "POST") {
    // Create new todo
    const { text } = req.body;
    if (!text) {
      return res.status(400).json({ error: "Text is required" });
    }

    try {
      const result = await pool.query(
        "INSERT INTO todos (text) VALUES ($1) RETURNING *",
        [text]
      );
      res.status(201).json(result.rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  } 
  else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
