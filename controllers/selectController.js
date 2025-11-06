import db from "../config/db.js";

export const selectSimple = async (req, res) => {
  try {
    const { table } = req.query;
    const id = req.params.id;
    if (!table || !id)
      return res
        .status(400)
        .json({ success: false, message: "table & id required" });

    const pk = table === "books" ? "ISBN" : "UserID";
    const [rows] = await db.query(
      `SELECT * FROM \`${table}\` WHERE \`${pk}\` = ?`,
      [id]
    );
    if (rows.length === 0)
      return res.status(404).json({ success: false, message: "not found" });
    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const selectJoin = async (req, res) => {
  try {
    const { title } = req.params;
    const limit = req.query.limit ? parseInt(req.query.limit) : null;

    let sql = `
      SELECT b.ISBN, b.BookTitle, b.BookAuthor, b.YearOfPublication, b.Publisher, b.ImageURL_S, b.ImageURL_M, b.ImageURL_L,
             u.UserID, u.Location, u.Age, r.BookRating
      FROM books b
      INNER JOIN book_ratings r ON b.ISBN = r.ISBN
      INNER JOIN users u ON r.UserID = u.UserID
      WHERE b.BookTitle = ?
    `;

    const params = [title];

    if (limit !== null) {
      sql += " LIMIT ?";
      params.push(limit);
    }

    const [rows] = await db.query(sql, params);

    if (rows.length === 0)
      return res.status(404).json({ success: false, message: "not found" });

    res.json({ success: true, data: rows });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
