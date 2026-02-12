const pool = require("../db");

exports.submitRating = async (req, res) => {
  try {
    const { store_id, rating } = req.body;
    const user_id = req.user.id;

    if (!store_id || !rating) {
      return res.status(400).json({ message: "All fields required" });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    // Check if already rated
    const existing = await pool.query(
      "SELECT * FROM ratings WHERE user_id=$1 AND store_id=$2",
      [user_id, store_id]
    );

    if (existing.rows.length > 0) {
      // Update rating
      await pool.query(
        "UPDATE ratings SET rating=$1 WHERE user_id=$2 AND store_id=$3",
        [rating, user_id, store_id]
      );
      return res.json({ message: "Rating updated" });
    }

    // Insert new rating
    await pool.query(
      "INSERT INTO ratings (user_id, store_id, rating) VALUES ($1,$2,$3)",
      [user_id, store_id, rating]
    );

    res.json({ message: "Rating submitted" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getUserRatings = async (req, res) => {
  try {
    const user_id = req.user.id;

    const result = await pool.query(
      'SELECT store_id, rating FROM ratings WHERE user_id = $1',
      [user_id]
    );

    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getOwnerRatings = async (req, res) => {
  try {
    const ownerId = req.user.id;

    const result = await pool.query(
      `
      SELECT
        s.name AS store_name,
        AVG(r.rating) AS average_rating,
        u.name AS user_name,
        r.rating
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      LEFT JOIN users u ON r.user_id = u.id
      WHERE s.owner_id = $1
      GROUP BY s.name, u.name, r.rating
      `,
      [ownerId]
    );

    res.json(result.rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};
