import db from "../config/db.js";

export const updateSingle = async (req, res) => {
  try {
    const { table } = req.query;
    const id = req.params.id;
    const data = req.body;
    if (!table || !id)
      return res
        .status(400)
        .json({ success: false, message: "table & id required" });

    const pk = table === "books" ? "ISBN" : "UserID";
    const [result] = await db.query(
      `UPDATE \`${table}\` SET ? WHERE \`${pk}\` = ?`,
      [data, id]
    );
    res.json({ success: true, affectedRows: result.affectedRows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const updateBulk = async (req, res) => {
  try {
    const { table, rows } = req.body;
    if (!table || !Array.isArray(rows) || rows.length === 0)
      return res
        .status(400)
        .json({ success: false, message: "table & rows[] required" });

    const pk = table === "books" ? "ISBN" : "UserID";
    let affected = 0;

    // Using transaction for bulk updates
    const conn = await db.getConnection();
    try {
      await conn.beginTransaction();
      for (const item of rows) {
        const { id, changes } = item;
        await conn.query(`UPDATE \`${table}\` SET ? WHERE \`${pk}\` = ?`, [
          changes,
          id,
        ]);
      }
      await conn.commit();
      affected = rows.length;
    } catch (e) {
      await conn.rollback();
      throw e;
    } finally {
      conn.release();
    }

    res.json({ success: true, affected });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
