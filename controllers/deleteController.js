import db from "../config/db.js";

export const deleteSingle = async (req, res) => {
  try {
    const { table } = req.query;
    const id = req.params.id;
    if (!table || !id)
      return res
        .status(400)
        .json({ success: false, message: "table & id required" });
    const pk = table === "books" ? "ISBN" : "UserID";
    const [result] = await db.query(
      `DELETE FROM \`${table}\` WHERE \`${pk}\` = ?`,
      [id]
    );
    res.json({ success: true, affectedRows: result.affectedRows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteBulk = async (req, res) => {
  try {
    const { table, ids } = req.body;
    if (!table || !Array.isArray(ids) || ids.length === 0)
      return res
        .status(400)
        .json({ success: false, message: "table & ids[] required" });

    const placeholders = ids.map(() => "?").join(",");
    const pk = table === "books" ? "ISBN" : "UserID";
    const sql = `DELETE FROM \`${table}\` WHERE \`${pk}\` IN (${placeholders})`;
    const [result] = await db.query(sql, ids);
    res.json({ success: true, affectedRows: result.affectedRows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
