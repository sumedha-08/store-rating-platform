const pool = require('../db');

exports.addStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;

    if (!name || !address) {
      return res.status(400).json({ message: 'Name and address are required' });
    }

    // Optional: validate owner
    if (ownerId) {
      const ownerCheck = await pool.query(
        "SELECT * FROM users WHERE id = $1 AND role = 'STORE_OWNER'",
        [ownerId]
      );

      if (ownerCheck.rows.length === 0) {
        return res.status(400).json({ message: 'Invalid store owner' });
      }
    }

    await pool.query(
      `INSERT INTO stores (name, email, address, owner_id)
       VALUES ($1, $2, $3, $4)`,
      [name, email, address, ownerId || null]
    );

    res.status(201).json({ message: 'Store added successfully' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};


exports.getAllStores = async (req, res) => {
  try {
    console.log("USER FROM TOKEN 👉", req.user);
    const result = await pool.query(`
      SELECT 
        s.id,
        s.name,
        s.email,
        s.address,
        COALESCE(AVG(r.rating), 0) AS average_rating
      FROM stores s
      LEFT JOIN ratings r ON s.id = r.store_id
      GROUP BY s.id
    `);

    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
