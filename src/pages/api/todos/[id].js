import pool from "@/lib/db";

export default async function handler(req, res) {
  const { id } = req.query;

  if (req.method === "PATCH") {
    const { text, completed } = req.body;

    if (text === undefined && completed === undefined) {
      return res.status(400).json({ error: "No fields to update" });
    }

    try {
      const result = await pool.query(
        `UPDATE todos
         SET text = COALESCE($1, text),
             completed = COALESCE($2, completed)
         WHERE id = $3
         RETURNING *`,
        [text, completed, id]
      );

      if (result.rowCount === 0) {
        return res.status(404).json({ error: "Todo not found" });
      }

      res.status(200).json(result.rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  } 
  else if (req.method === "DELETE") {
    try {
      const result = await pool.query(
        "DELETE FROM todos WHERE id = $1 RETURNING *",
        [id]
      );

      if (result.rowCount === 0) {
        return res.status(404).json({ error: "Todo not found" });
      }

      res.status(200).json({ message: "Todo deleted" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  } 
  else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
