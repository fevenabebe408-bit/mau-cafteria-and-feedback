// Simple Express backend for /api/users with MongoDB persistence
// Load environment variables from .env when present
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose');
const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/cafeteria_db';

app.use(cors());
app.use(express.json());

let UserModel = null;
let MenuModel = null;
let FeedbackModel = null;
let ReplyModel = null;

let InventoryModel = null;
let NotificationModel = null;
let ConfigModel = null;
let users = [
  { id: 1, username: 'alice', password: 'password123', role: 'student' },
  { id: 2, username: 'bob', password: 'password123', role: 'student' },
  { id: 3, username: 'charlie', password: 'password123', role: 'student' },
  { id: 4, username: 'mau123456', password: 'password123', role: 'student' },
  { id: 5, username: 'mau160011', password: 'password123', role: 'student' },
  { id: 6, username: 'mau160022', password: 'password123', role: 'student' }
];

// In-memory stores for features the frontend expects
let menuItems = [
  { id: 1, mealType: 'Breakfast', item: 'Tea', time: '7:00 AM - 9:00 AM' },
  { id: 2, mealType: 'Lunch', item: 'Sandwich', time: '12:00 PM - 2:00 PM' }
];
let feedbacks = [];
let replies = [];
let notifications = [];
let inventory = [
  { id: 1, item: 'Bread', quantity: 50 },
  { id: 2, item: 'Eggs', quantity: 100 }
];

async function tryConnectMongo() {
  const uri = MONGODB_URI;
  if (!uri) return false;
  try {
    const mongoose = require('mongoose');
    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    const UserSchema = new mongoose.Schema({
      username: { type: String, required: true, unique: true },
      password: { type: String, default: '' },
      role: { type: String, default: 'student' },
      fullName: { type: String, default: '' },
      email: { type: String, default: '' },
      phone: { type: String, default: '' },
      universityID: { type: String, default: '' },
      department: { type: String, default: '' },
      active: { type: Boolean, default: true }
    }, { timestamps: true });
    UserModel = mongoose.models.User || mongoose.model('User', UserSchema);
    console.log('Connected to MongoDB');

    // Define additional schemas
    const MenuSchema = new mongoose.Schema({
      mealType: String,
      item: String,
      time: String
    }, { timestamps: true });
    const MenuModel = mongoose.models.Menu || mongoose.model('Menu', MenuSchema);

    const FeedbackSchema = new mongoose.Schema({
      rating: Number,
      comment: String,
      userId: String,
      createdAt: { type: Date, default: Date.now }
    }, { timestamps: true });
    const FeedbackModel = mongoose.models.Feedback || mongoose.model('Feedback', FeedbackSchema);

    const ReplySchema = new mongoose.Schema({
      parentType: String,
      parentId: mongoose.Schema.Types.Mixed, // Can be ObjectId or string
      text: String,
      createdAt: { type: Date, default: Date.now }
    }, { timestamps: true });
    ReplyModel = mongoose.models.Reply || mongoose.model('Reply', ReplySchema);

    const InventorySchema = new mongoose.Schema({
      item: { type: String, required: true },
      quantity: { type: Number, default: 0 }
    }, { timestamps: true });
    InventoryModel = mongoose.models.Inventory || mongoose.model('Inventory', InventorySchema);

    const NotificationSchema = new mongoose.Schema({
      message: { type: String, required: true },
      to: { type: String, default: 'all' },
      date: { type: Date, default: Date.now }
    }, { timestamps: true });
    NotificationModel = mongoose.models.Notification || mongoose.model('Notification', NotificationSchema);

    const ConfigSchema = new mongoose.Schema({
      key: { type: String, required: true, unique: true },
      value: { type: mongoose.Schema.Types.Mixed, default: {} }
    }, { timestamps: true });
    ConfigModel = mongoose.models.Config || mongoose.model('Config', ConfigSchema);

    // Seed initial menu items if none exist
    const menuCount = await MenuModel.estimatedDocumentCount();
    if (menuCount === 0) {
      await MenuModel.insertMany([
        { mealType: 'Breakfast', item: 'Tea', time: '7:00 AM - 9:00 AM' },
        { mealType: 'Lunch', item: 'Sandwich', time: '12:00 PM - 2:00 PM' }
      ]);
      console.log('Seeded initial menu items into MongoDB');
    }

    const inventoryCount = await InventoryModel.estimatedDocumentCount();
    if (inventoryCount === 0) {
      await InventoryModel.insertMany([
        { item: 'Bread', quantity: 50 },
        { item: 'Eggs', quantity: 100 }
      ]);
      console.log('Seeded initial inventory items into MongoDB');
    }

    const configCount = await ConfigModel.estimatedDocumentCount();
    if (configCount === 0) {
      await ConfigModel.create({ key: 'default', value: { welcomeMessage: 'Welcome to MAU Cafeteria System', theme: 'blue' } });
      console.log('Seeded initial config into MongoDB');
    }

    // Drop unique index on email if exists to allow multiple empty emails
    try {
      await UserModel.collection.dropIndex('email_1');
      console.log('Dropped unique index on email');
    } catch (e) {
      // Index may not exist or already dropped
    }
    // Seed initial users if none exist yet
    try {
      const count = await UserModel.estimatedDocumentCount();
      if (count === 0) {
        const seed = [
          { username: 'alice', role: 'student' },
          { username: 'bob', role: 'student' },
          { username: 'charlie', role: 'student' },
          { username: 'mau123456', password: 'password123', role: 'student' },
          { username: 'mau160011', password: 'password123', role: 'student' },
          { username: 'mau160022', password: 'password123', role: 'student' }
        ];
        await UserModel.insertMany(seed);
        console.log('Seeded initial users into MongoDB');
      } else {
        // If users exist, add missing demo users
        const existing = await UserModel.find({}, 'username').lean();
        const existingUsernames = existing.map(u => u.username);
        const toAdd = [
          { username: 'mau160011', password: 'password123', role: 'student' },
          { username: 'mau160022', password: 'password123', role: 'student' }
        ].filter(u => !existingUsernames.includes(u.username));
        if (toAdd.length > 0) {
          await UserModel.insertMany(toAdd);
          console.log('Added missing demo users:', toAdd.map(u => u.username));
        }
      }
    } catch (seedErr) {
      console.warn('Seeding users failed:', seedErr && seedErr.message ? seedErr.message : seedErr);
    }
    return true;
  } catch (err) {
    console.error('MongoDB connection failed:', err.message || err);
    throw new Error('MongoDB connection required but failed: ' + (err.message || err));
  }
}

// GET /api/users
app.get('/api/users', async (req, res) => {
  try {
    if (UserModel) {
      const all = await UserModel.find().lean();
      const unique = new Map();
      all.forEach((u) => {
        const role = u.role || (u.username === 'admin' ? 'admin' : /^cafstaff/i.test(u.username) ? 'staff' : 'student');
        const existing = unique.get(u.username);
        const priority = role === 'admin' ? 3 : role === 'staff' ? 2 : 1;
        const existingPriority = existing ? (existing.role === 'admin' ? 3 : existing.role === 'staff' ? 2 : 1) : 0;
        if (!existing || priority > existingPriority) {
          unique.set(u.username, {
            id: u._id,
            username: u.username,
            role,
            fullName: u.fullName || '',
            email: u.email || '',
            phone: u.phone || '',
            universityID: u.universityID || '',
            department: u.department || '',
            active: u.active !== undefined ? u.active : true
          });
        }
      });
      return res.json(Array.from(unique.values()));
    }
    const mapped = users.map((u) => ({
      id: u.id,
      username: u.username,
      role: u.role || (u.username === 'admin' ? 'admin' : /^cafstaff/i.test(u.username) ? 'staff' : 'student'),
      email: u.email || '',
      phone: u.phone || ''
    }));
    const unique = new Map();
    mapped.forEach((u) => {
      const existing = unique.get(u.username);
      const priority = u.role === 'admin' ? 3 : u.role === 'staff' ? 2 : 1;
      const existingPriority = existing ? (existing.role === 'admin' ? 3 : existing.role === 'staff' ? 2 : 1) : 0;
      if (!existing || priority > existingPriority) unique.set(u.username, u);
    });
    return res.json(Array.from(unique.values()));
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/users
app.post('/api/users', async (req, res) => {
  const { username, password, role, fullName, email, phone, universityID, department, active } = req.body;
  if (!username) {
    return res.status(400).json({ success: false, message: 'Username required' });
  }
  try {
    if (UserModel) {
      // Check if email is provided and already exists
      if (email && email.trim()) {
        const existingEmail = await UserModel.findOne({ email: email.trim() });
        if (existingEmail) {
          return res.status(400).json({ success: false, message: 'Email already registered' });
        }
      }
      const created = await UserModel.create({
        username,
        password: password || '',
        role: role || 'student',
        fullName: fullName || '',
        email: email || '',
        phone: phone || '',
        universityID: universityID || '',
        department: department || '',
        active: active !== undefined ? active : true
      });
      return res.json({ success: true, user: { id: created._id, username: created.username, role: created.role } });
    }
    const newUser = { id: users.length + 1, username, password: password || '', role: role || 'student', email: email || '', phone: phone || '' };
    users.push(newUser);
    res.json({ success: true, user: { id: newUser.id, username: newUser.username, role: newUser.role } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/users/:id
app.put('/api/users/:id', async (req, res) => {
  const { id } = req.params;
  const { username, password, role, fullName, email, phone, universityID, department, active } = req.body;
  console.log('PUT /api/users/:id', id, req.body);
  try {
    if (UserModel) {
      const updated = await UserModel.findByIdAndUpdate(id, {
        username,
        password,
        role,
        fullName,
        email,
        phone,
        universityID,
        department,
        active
      }, { new: true }).lean();
      if (!updated) {
        console.log('User not found for update:', id);
        return res.status(404).json({ success: false, message: 'User not found' });
      }
      console.log('User updated:', updated);
      return res.json({ success: true, user: { id: updated._id, username: updated.username, role: updated.role, fullName: updated.fullName, universityID: updated.universityID } });
    }
    const idx = users.findIndex(u => u.id == id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'User not found' });
    users[idx] = { ...users[idx], username, password, role, fullName, email, phone, universityID, department, active };
    res.json({ success: true, user: users[idx] });
  } catch (err) {
    console.error('PUT user error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/users/:id
app.delete('/api/users/:id', async (req, res) => {
  const { id } = req.params;
  console.log('DELETE /api/users/:id', id);
  try {
    if (UserModel) {
      const deleted = await UserModel.findByIdAndDelete(id);
      if (!deleted) {
        console.log('User not found for delete:', id);
        return res.status(404).json({ success: false, message: 'User not found' });
      }
      console.log('User deleted:', deleted);
      return res.json({ success: true });
    }
    const idx = users.findIndex(u => u.id == id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'User not found' });
    users.splice(idx, 1);
    res.json({ success: true });
  } catch (err) {
    console.error('DELETE user error:', err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// MENU endpoints
app.get('/api/menu', async (req, res) => {
  try {
    if (MenuModel) {
      const menus = await MenuModel.find().lean();
      return res.json(menus.map(m => ({ id: m._id.toString(), mealType: m.mealType, item: m.item, time: m.time })));
    }
    res.json(menuItems);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.post('/api/menu', async (req, res) => {
  try {
    const { mealType, item, time } = req.body;
    if (!item) return res.status(400).json({ success: false, message: 'Item required' });
    if (MenuModel) {
      const created = await MenuModel.create({ mealType, item, time });
      return res.json({ success: true, id: created._id.toString() });
    }
    const id = menuItems.length ? Math.max(...menuItems.map(m => m.id)) + 1 : 1;
    const newItem = { id, mealType, item, time };
    menuItems.push(newItem);
    res.json({ success: true, id });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// FEEDBACK endpoints
app.get('/api/feedback', async (req, res) => {
  try {
    if (FeedbackModel) {
      const feedbackList = await FeedbackModel.find().lean();
      return res.json(feedbackList.map(f => ({ id: f._id.toString(), rating: f.rating, comment: f.comment, userId: f.userId, createdAt: f.createdAt })));
    }
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.post('/api/feedback', async (req, res) => {
  try {
    const { rating, comment, userId } = req.body;
    if (FeedbackModel) {
      const created = await FeedbackModel.create({ rating, comment, userId, createdAt: new Date() });
      return res.json({ success: true, id: created._id.toString() });
    }
    const id = feedbacks.length ? Math.max(...feedbacks.map(f => f.id)) + 1 : 1;
    const fb = { id, rating: rating || null, comment: comment || '', userId: userId || null, createdAt: new Date().toISOString() };
    feedbacks.push(fb);
    res.json({ success: true, id });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// REPLIES (for admin replies to feedback)
app.get('/api/replies', async (req, res) => {
  try {
    const { parentType, parentId } = req.query;
    if (!parentType || !parentId) return res.status(400).json({ success: false, message: 'Missing parentType or parentId' });
    if (ReplyModel) {
      const matched = await ReplyModel.find({ parentType, parentId }).lean();
      return res.json({ success: true, replies: matched.map(r => ({ id: r._id.toString(), parentType: r.parentType, parentId: r.parentId, text: r.text, createdAt: r.createdAt })) });
    }
    const matched = replies.filter(r => r.parentType === parentType && String(r.parentId) === String(parentId));
    return res.json({ success: true, replies: matched });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.post('/api/replies', async (req, res) => {
  try {
    const { parentType, parentId, text } = req.body;
    if (!parentType || !parentId || !text) return res.status(400).json({ success: false, message: 'Missing fields' });
    if (ReplyModel) {
      const created = await ReplyModel.create({ parentType, parentId, text, createdAt: new Date() });
      return res.json({ success: true, id: created._id.toString() });
    }
    const id = replies.length ? Math.max(...replies.map(r => r.id)) + 1 : 1;
    const reply = { id, parentType, parentId, text, createdAt: new Date().toISOString() };
    replies.push(reply);
    res.json({ success: true, id });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// NOTIFICATIONS
app.get('/api/notifications', async (req, res) => {
  try {
    if (NotificationModel) {
      const notes = await NotificationModel.find().lean();
      return res.json(notes.map(n => ({ id: n._id.toString(), message: n.message, to: n.to, date: n.date })));
    }
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.post('/api/notifications', async (req, res) => {
  try {
    const { message, to } = req.body;
    if (!message) return res.status(400).json({ success: false, message: 'Message required' });
    if (NotificationModel) {
      const created = await NotificationModel.create({ message, to: to || 'all', date: new Date() });
      return res.json({ success: true, id: created._id.toString() });
    }
    const id = notifications.length ? Math.max(...notifications.map(n => n.id)) + 1 : 1;
    const note = { id, message, to: to || 'all', date: new Date().toISOString() };
    notifications.push(note);
    res.json({ success: true, id });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// CONFIG
app.get('/api/config', async (req, res) => {
  try {
    if (ConfigModel) {
      const configs = await ConfigModel.find().lean();
      return res.json(configs.map(c => ({ id: c._id.toString(), key: c.key, value: c.value })));
    }
    res.json([]);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.put('/api/config/:key', async (req, res) => {
  try {
    const { key } = req.params;
    if (!key) return res.status(400).json({ success: false, message: 'Config key required' });
    if (!ConfigModel) return res.status(500).json({ success: false, message: 'Config model not available' });
    const update = await ConfigModel.findOneAndUpdate(
      { key },
      { value: req.body.value || {} },
      { new: true, upsert: true }
    ).lean();
    return res.json({ success: true, config: { id: update._id.toString(), key: update.key, value: update.value } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// INVENTORY
app.get('/api/inventory', async (req, res) => {
  try {
    if (InventoryModel) {
      const items = await InventoryModel.find().lean();
      return res.json(items.map(i => ({ id: i._id.toString(), item: i.item, quantity: i.quantity })));
    }
    res.json(inventory);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.post('/api/inventory', async (req, res) => {
  try {
    const { item, quantity } = req.body;
    if (!item) return res.status(400).json({ success: false, message: 'Item required' });
    if (InventoryModel) {
      const created = await InventoryModel.create({ item, quantity: Number(quantity) || 0 });
      return res.json({ success: true, id: created._id.toString() });
    }
    const id = inventory.length ? Math.max(...inventory.map(i => i.id)) + 1 : 1;
    const it = { id, item, quantity: Number(quantity) || 0 };
    inventory.push(it);
    res.json({ success: true, id });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

app.put('/api/inventory/:id', async (req, res) => {
  try {
    if (InventoryModel) {
      const updated = await InventoryModel.findByIdAndUpdate(req.params.id, req.body, { new: true }).lean();
      if (!updated) return res.status(404).json({ success: false, message: 'Not found' });
      return res.json({ success: true, id: updated._id.toString() });
    }
    const id = Number(req.params.id);
    const idx = inventory.findIndex(i => i.id === id);
    if (idx === -1) return res.status(404).json({ success: false, message: 'Not found' });
    inventory[idx] = { ...inventory[idx], ...req.body };
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/login
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username) return res.status(400).json({ success: false, message: 'Username required' });
  try {
    if (UserModel) {
      const candidates = await UserModel.find({ username }).lean();
      let user = candidates.find((u) => u.password && u.password === password);
      if (!user) {
        user = candidates.find((u) => u.role === 'admin') || candidates.find((u) => u.role === 'staff') || candidates[0];
      }
      if (!user) {
        // For demo, allow mau* or 2024* with any password and auto-create student accounts
        if (/^(mau|2024)/i.test(username)) {
          const created = await UserModel.create({ username, password: password || 'password123', role: 'student' });
          user = created.toObject();
        } else {
          return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
      }
      if (user.password && user.password !== password) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
      }
      const effectiveRole = user.role || (user.username === 'admin' ? 'admin' : /^cafstaff/i.test(user.username) ? 'staff' : 'student');
      return res.json({ success: true, user: { id: user._id, username: user.username, role: effectiveRole } });
    }
    // For in-memory/mock users, match by username and password.
    const found = users.find(u => u.username === username && u.password === password);
    if (!found) {
      if (/^(mau|2024)/i.test(username) && username.length >= 7) {
        const newUser = { id: users.length + 1, username, password: password || 'password123', role: 'student' };
        users.push(newUser);
        return res.json({ success: true, user: { id: newUser.id, username: newUser.username, role: newUser.role } });
      }
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
    const effectiveRole = found.role || (found.username === 'admin' ? 'admin' : /^cafstaff/i.test(found.username) ? 'staff' : 'student');
    return res.json({ success: true, user: { id: found.id, username: found.username, role: effectiveRole } });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Start server after attempting Mongo connection
// If a production build of the React app exists, serve it
function tryServeStatic() {
  const buildDir = path.join(__dirname, 'build');
  // Only add static serving if the build directory exists
  const fs = require('fs');
  if (fs.existsSync(buildDir)) {
    app.use(express.static(buildDir));
    // For any non-API route, serve the React app
    // Serve React build for all non-API routes using a regex to avoid path-to-regexp issues
    app.get(/.*/, (req, res) => {
      if (req.path.startsWith('/api')) return res.status(404).end();
      res.sendFile(path.join(buildDir, 'index.html'));
    });
    console.log('Configured static serving for React build.');
  }
}

(async () => {
  await tryConnectMongo();
  tryServeStatic();
  app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
  });
})();
