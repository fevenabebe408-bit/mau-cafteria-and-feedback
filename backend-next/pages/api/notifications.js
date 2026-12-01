const { connect } = require('../../lib/db');
const { notifications: notificationsFallback } = require('../../lib/data');

module.exports = async function handler(req, res) {
  const { enableCors } = require('../../lib/apiUtils');
  if (enableCors(res, req)) return;
  const method = req.method;
  const db = await connect();
  try {
    if (method === 'GET') {
      if (db) {
        const mongoose = require('mongoose');
        const schema = new mongoose.Schema({ message: String, to: String, date: Date }, { strict: false });
        const Note = mongoose.models.Notification || mongoose.model('Notification', schema);
        const all = await Note.find().lean();
        return res.json(all);
      }
      return res.json(notificationsFallback);
    }

    if (method === 'POST') {
      const { message, to } = req.body || {};
      if (!message) return res.status(400).json({ success: false, message: 'Message required' });
      if (db) {
        const mongoose = require('mongoose');
        const schema = new mongoose.Schema({ message: String, to: String, date: Date }, { strict: false });
        const Note = mongoose.models.Notification || mongoose.model('Notification', schema);
        const created = await Note.create({ message, to: to || 'all', date: new Date() });
        return res.json({ success: true, id: created._id });
      }
      const id = notificationsFallback.length ? Math.max(...notificationsFallback.map(n => n.id)) + 1 : 1;
      const note = { id, message, to: to || 'all', date: new Date().toISOString() };
      notificationsFallback.push(note);
      return res.json({ success: true, id });
    }

    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${method} Not Allowed`);
  } catch (err) {
    console.error('notifications api error:', err && err.message ? err.message : err);
    res.status(500).json({ success: false, message: err.message });
  }
};

if (module.exports) module.exports.default = module.exports;
