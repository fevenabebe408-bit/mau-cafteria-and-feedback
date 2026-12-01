const { connect } = require('../../lib/db');
const { menuItems: menuFallback } = require('../../lib/data');

module.exports = async function handler(req, res) {
  const { enableCors } = require('../../lib/apiUtils');
  if (enableCors(res, req)) return;
  const method = req.method;
  const db = await connect();
  try {
    if (method === 'GET') {
      if (db) {
        // Simple schema-less access via mongoose connection
        const mongoose = require('mongoose');
        const schema = new mongoose.Schema({ mealType: String, item: String, time: String }, { strict: false });
        const Menu = mongoose.models.Menu || mongoose.model('Menu', schema);
        const all = await Menu.find().lean();
        return res.json(all);
      }
      return res.json(menuFallback);
    }

    if (method === 'POST') {
      const { mealType, item, time } = req.body || {};
      if (!item) return res.status(400).json({ success: false, message: 'Item required' });
      if (db) {
        const mongoose = require('mongoose');
        const schema = new mongoose.Schema({ mealType: String, item: String, time: String }, { strict: false });
        const Menu = mongoose.models.Menu || mongoose.model('Menu', schema);
        const created = await Menu.create({ mealType, item, time });
        return res.json({ success: true, id: created._id });
      }
      const id = menuFallback.length ? Math.max(...menuFallback.map(m => m.id)) + 1 : 1;
      const newItem = { id, mealType, item, time };
      menuFallback.push(newItem);
      return res.json({ success: true, id });
    }

    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${method} Not Allowed`);
  } catch (err) {
    console.error('menu api error:', err && err.message ? err.message : err);
    res.status(500).json({ success: false, message: err.message });
  }
};

// Provide a default export for Next's loader compatibility
if (module.exports) module.exports.default = module.exports;
