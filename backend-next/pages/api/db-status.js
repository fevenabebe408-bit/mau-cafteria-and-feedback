const { connect } = require('../../lib/db');

module.exports = async function handler(req, res) {
  const { enableCors } = require('../../lib/apiUtils');
  if (enableCors(res, req)) return;
  try {
    const db = await connect();
    if (db) return res.json({ ok: true, message: 'Connected to MongoDB' });
    return res.status(500).json({ ok: false, message: 'Not connected. Set MONGODB_URI in .env and restart.' });
  } catch (err) {
    return res.status(500).json({ ok: false, message: err && err.message ? err.message : String(err) });
  }
};

if (module.exports) module.exports.default = module.exports;
