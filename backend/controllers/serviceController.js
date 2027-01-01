const db = require('../config/db');

exports.getCategories = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM categories');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getNearbyServices = async (req, res) => {
  const { lat, lng, radius = 5 } = req.query;
  if (!lat || !lng) {
    return res.status(400).json({ error: 'lat and lng are required' });
  }

  try {
    const query = `
      SELECT s.*, c.category_name,
        CASE 
          WHEN a.expires_at IS NOT NULL AND a.expires_at < NOW() THEN 'Unverified'
          ELSE COALESCE(a.status, 'Unverified')
        END AS availability_status,
        a.last_confirmed_at,
        (6371 * ACOS(
          COS(RADIANS(?)) * COS(RADIANS(s.latitude)) *
          COS(RADIANS(s.longitude) - RADIANS(?)) +
          SIN(RADIANS(?)) * SIN(RADIANS(s.latitude))
        )) AS distance_km
      FROM services s
      JOIN categories c ON s.category_id = c.id
      LEFT JOIN availability a ON a.service_id = s.id
      WHERE s.approval_status = 'approved'
      HAVING distance_km <= ?
      ORDER BY distance_km ASC
    `;
    const [rows] = await db.query(query, [lat, lng, lat, radius]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};