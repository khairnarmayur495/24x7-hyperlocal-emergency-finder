const db = require('../config/db');

// POST /api/provider/toggle-open
exports.toggleOpen = async (req, res) => {
  const { service_id } = req.body;
  if (!service_id) return res.status(400).json({ error: 'service_id is required' });

  try {
    const now = new Date();
    const expiresAt = new Date(now.getTime() + 4 * 60 * 60 * 1000);

    const [existing] = await db.query(
      'SELECT id FROM availability WHERE service_id = ?',
      [service_id]
    );

    if (existing.length > 0) {
      await db.query(
        `UPDATE availability 
         SET status = 'Open', last_confirmed_at = ?, expires_at = ?
         WHERE service_id = ?`,
        [now, expiresAt, service_id]
      );
    } else {
      await db.query(
        `INSERT INTO availability (service_id, status, last_confirmed_at, expires_at)
         VALUES (?, 'Open', ?, ?)`,
        [service_id, now, expiresAt]
      );
    }

    res.json({
      message: 'Service marked as OPEN for 4 hours',
      service_id,
      last_confirmed_at: now,
      expires_at: expiresAt
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/provider/status/:serviceId
exports.getProviderStatus = async (req, res) => {
  const { serviceId } = req.params;
  try {
    const [rows] = await db.query(
      `SELECT status, last_confirmed_at, expires_at,
        CASE 
          WHEN expires_at IS NOT NULL AND expires_at < NOW() THEN 'Expired'
          ELSE status
        END AS effective_status
       FROM availability WHERE service_id = ?`,
      [serviceId]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'No availability record found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};