import db from "../config/db.js";

export const insertSingle = async (req, res) => {
  try {
    const { table, data } = req.body;
    if (!table || !data)
      return res
        .status(400)
        .json({ success: false, message: "table & data required" });

    const [result] = await db.query(`INSERT INTO \`${table}\` SET ?`, [data]);
    res.json({
      success: true,
      data: { insertId: result.insertId, affectedRows: result.affectedRows },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const insertBulk = async (req, res) => {
  try {
    //batchSize = number of rows per SQL insert query inside bulk insert loop.
    const { table, rows, batchSize = 1000 } = req.body;
    if (!table || !Array.isArray(rows) || rows.length === 0)
      return res
        .status(400)
        .json({ success: false, message: "table & rows[] required" });

    const keys = Object.keys(rows[0]);
    const cols = keys.map((k) => `\`${k}\``).join(", ");
    let inserted = 0;

    // insert in batches
    for (let i = 0; i < rows.length; i += batchSize) {
      const batch = rows.slice(i, i + batchSize);
      const values = batch.map((r) => keys.map((k) => r[k]));
      const placeholders = values
        .map((v) => `(${v.map(() => "?").join(",")})`)
        .join(",");
      const flat = values.flat(); //flattens 2D array into a single array
      const sql = `INSERT INTO \`${table}\` (${cols}) VALUES ${placeholders}`;
      const [result] = await db.query(sql, flat);
      inserted += result.affectedRows;
    }

    res.json({ success: true, inserted });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
