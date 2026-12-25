const { getDb } = require('../lib/db');

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ ok: false, error: 'method_not_allowed' });
  }
  try {
    await getDb().execute('SELECT 1');
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(503).json({ ok: false, error: 'database_unavailable' });
  }
};
