const { connect } = require('../../lib/db');
const { inventory: inventoryFallback } = require('../../lib/data');

module.exports = async function handler(req, res) {
  const { enableCors } = require('../../lib/apiUtils');
  if (enableCors(res, req)) return;
  const method = req.method;
  const db = await connect();
  try {
    if (method === 'GET') {
      if (db) {
        const mongoose = require('mongoose');
        const schema = new mongoose.Schema({ item: String, quantity: Number }, { strict: false });
        const Inventory = mongoose.models.Inventory || mongoose.model('Inventory', schema);
        const all = await Inventory.find().lean();
        return res.json(all);
      }
      return res.json(inventoryFallback);
    }

    if (method === 'POST') {
      const { item, quantity } = req.body || {};
      if (!item) return res.status(400).json({ success: false, message: 'Item required' });
      if (db) {
        const mongoose = require('mongoose');
        const schema = new mongoose.Schema({ item: String, quantity: Number }, { strict: false });
        const Inventory = mongoose.models.Inventory || mongoose.model('Inventory', schema);
        const created = await Inventory.create({ item, quantity: Number(quantity) || 0 });
        return res.json({ success: true, id: created._id });
      }
      const id = inventoryFallback.length ? Math.max(...inventoryFallback.map(i => i.id)) + 1 : 1;
      const it = { id, item, quantity: Number(quantity) || 0 };
      inventoryFallback.push(it);
      return res.json({ success: true, id });
    }

    if (method === 'PUT') {
      const { id } = req.params;
      if (!id) return res.status(400).json({ success: false, message: 'ID required' });
      if (db) {
        const mongoose = require('mongoose');
        const schema = new mongoose.Schema({ item: String, quantity: Number }, { strict: false });
        const Inventory = mongoose.models.Inventory || mongoose.model('Inventory', schema);
        const updated = await Inventory.findByIdAndUpdate(id, req.body, { new: true }).lean();
        if (!updated) return res.status(404).json({ success: false, message: 'Not found' });
        return res.json({ success: true });
      }
      const idx = inventoryFallback.findIndex(i => i.id === Number(id));
      if (idx === -1) return res.status(404).json({ success: false, message: 'Not found' });
      inventoryFallback[idx] = { ...inventoryFallback[idx], ...req.body };
      return res.json({ success: true });
    }

    if (method === 'DELETE') {
      const { id } = req.params;
      if (!id) return res.status(400).json({ success: false, message: 'ID required' });
      if (db) {
        const mongoose = require('mongoose');
        const schema = new mongoose.Schema({ item: String, quantity: Number }, { strict: false });
        const Inventory = mongoose.models.Inventory || mongoose.model('Inventory', schema);
        await Inventory.findByIdAndDelete(id);
        return res.json({ success: true });
      }
      const idx = inventoryFallback.findIndex(i => i.id === Number(id));
      if (idx === -1) return res.status(404).json({ success: false, message: 'Not found' });
      inventoryFallback.splice(idx, 1);
      return res.json({ success: true });
    }

    res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
  } catch (err) {
    console.error('inventory api error:', err && err.message ? err.message : err);
    res.status(500).json({ success: false, message: err.message });
  }
};

if (module.exports) module.exports.default = module.exports;
