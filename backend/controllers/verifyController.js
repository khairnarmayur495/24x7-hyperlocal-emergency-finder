const db = require('../config/db');

// POST /api/verify
// Body: { service_id: 1, user_id: 1 (optional), verification_status: 'Yes' | 'No' }
exports.submitVerification = async (req, res) => {
  const { service_id, user_id = null, verification_status } = req.body;

  if (!service_id || !verification_status) {
    return res.status(400).json({ error: 'service_id and verification_status are required' });
  }
  if (!['Yes', 'No'].includes(verification_status)) {
    return res.status(400).json({ error: 'verification_status must be Yes or No' });
  }

  try {
    // Insert verification
    await db.query(
      `INSERT INTO verifications (service_id, user_id, verification_status)
       VALUES (?, ?, ?)`,
      [service_id, user_id, verification_status]
    );

    // Advanced logic: if 2 consecutive "No" within 30 minutes → mark Closed
    if (verification_status === 'No') {
      const [lastTwo] = await db.query(
        `SELECT verification_status FROM verifications
         WHERE service_id = ?
         ORDER BY created_at DESC LIMIT 2`,
        [service_id]
      );

      const bothNo = lastTwo.length === 2 && lastTwo.every(r => r.verification_status === 'No');

      if (bothNo) {
        // Check if within 30 min
        const [recent] = await db.query(
          `SELECT COUNT(*) AS cnt FROM verifications
           WHERE service_id = ? AND verification_status = 'No'
           AND created_at >= DATE_SUB(NOW(), INTERVAL 30 MINUTE)`,
          [service_id]
        );

        if (recent[0].cnt >= 2) {
          await db.query(
            `UPDATE availability SET status = 'Closed', expires_at = NOW() WHERE service_id = ?`,
            [service_id]
          );
          return res.json({
            message: 'Verification recorded. Two consecutive No reports within 30 min — service marked CLOSED.',
            service_id,
            verification_status,
            auto_closed: true
          });
        }
      }
    }

    res.json({
      message: 'Verification recorded',
      service_id,
      verification_status
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/verify/stats/:serviceId
exports.getVerificationStats = async (req, res) => {
  const { serviceId } = req.params;
  try {
    const [stats] = await db.query(
      `SELECT verification_status, COUNT(*) AS count
       FROM verifications WHERE service_id = ?
       GROUP BY verification_status`,
      [serviceId]
    );
    res.json({ service_id: serviceId, stats });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};