const { connect } = require('../../lib/db');
const { replies: repliesFallback } = require('../../lib/data');

module.exports = async function handler(req, res) {
  const { enableCors } = require('../../lib/apiUtils');
  if (enableCors(res, req)) return;
  const method = req.method;
  const db = await connect();
  try {
    if (method === 'GET') {
      const { parentType, parentId } = req.query || {};
      if (!parentType || !parentId) return res.status(400).json({ success: false, message: 'Missing parentType or parentId' });
      if (db) {
        const mongoose = require('mongoose');
        const schema = new mongoose.Schema({ parentType: String, parentId: mongoose.Schema.Types.Mixed, text: String, createdAt: Date }, { strict: false });
        const Reply = mongoose.models.Reply || mongoose.model('Reply', schema);
        const replies = await Reply.find({ parentType, parentId }).sort({ createdAt: 1 });
        return res.json({ success: true, replies });
      }
      const replies = repliesFallback.filter(r => r.parentType === parentType && r.parentId == parentId);
      return res.json({ success: true, replies });
    }
    if (method === 'POST') {
      const { parentType, parentId, text } = req.body || {};
      if (!parentType || !parentId || !text) return res.status(400).json({ success: false, message: 'Missing fields' });
      if (db) {
        const mongoose = require('mongoose');
        const schema = new mongoose.Schema({ parentType: String, parentId: mongoose.Schema.Types.Mixed, text: String, createdAt: Date }, { strict: false });
        const Reply = mongoose.models.Reply || mongoose.model('Reply', schema);
        const created = await Reply.create({ parentType, parentId, text, createdAt: new Date() });
        return res.json({ success: true, id: created._id });
      }
      const id = repliesFallback.length ? Math.max(...repliesFallback.map(r => r.id)) + 1 : 1;
      const reply = { id, parentType, parentId, text, createdAt: new Date().toISOString() };
      repliesFallback.push(reply);
      return res.json({ success: true, id });
    }

    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${method} Not Allowed`);
  } catch (err) {
    console.error('replies api error:', err && err.message ? err.message : err);
    res.status(500).json({ success: false, message: err.message });
  }
};

if (module.exports) module.exports.default = module.exports;
