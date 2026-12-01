const { connect } = require('../../lib/db');
const { feedbacks: feedbackFallback } = require('../../lib/data');

module.exports = async function handler(req, res) {
  const { enableCors } = require('../../lib/apiUtils');
  if (enableCors(res, req)) return;
  const method = req.method;
  const db = await connect();
  try {
    if (method === 'GET') {
      if (db) {
        const mongoose = require('mongoose');
        const schema = new mongoose.Schema({ rating: Number, comment: String, userId: mongoose.Schema.Types.Mixed, createdAt: Date }, { strict: false });
        const Feedback = mongoose.models.Feedback || mongoose.model('Feedback', schema);
        const all = await Feedback.find().lean();
        return res.json(all);
      }
      return res.json(feedbackFallback);
    }

    if (method === 'POST') {
      const { rating, comment, userId } = req.body || {};
      if (!comment && typeof rating === 'undefined') return res.status(400).json({ success: false, message: 'Feedback content required' });
      if (db) {
        const mongoose = require('mongoose');
        const schema = new mongoose.Schema({ rating: Number, comment: String, userId: mongoose.Schema.Types.Mixed, createdAt: Date }, { strict: false });
        const Feedback = mongoose.models.Feedback || mongoose.model('Feedback', schema);
        const created = await Feedback.create({ rating: rating || null, comment: comment || '', userId: userId || null, createdAt: new Date() });
        return res.json({ success: true, id: created._id });
      }
      const id = feedbackFallback.length ? Math.max(...feedbackFallback.map(f => f.id)) + 1 : 1;
      const fb = { id, rating: rating || null, comment: comment || '', userId: userId || null, createdAt: new Date().toISOString() };
      feedbackFallback.push(fb);
      return res.json({ success: true, id });
    }

    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${method} Not Allowed`);
  } catch (err) {
    console.error('feedback api error:', err && err.message ? err.message : err);
    res.status(500).json({ success: false, message: err.message });
  }
};

if (module.exports) module.exports.default = module.exports;
