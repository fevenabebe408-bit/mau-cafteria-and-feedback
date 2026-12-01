const { connect, getUserModel } = require('../../lib/db');
const { enableCors } = require('../../lib/apiUtils');

// Note: simple username/password check (no hashing) for demo/dev
module.exports = async function handler(req, res) {
  if (enableCors(res, req)) return;
  if (req.method !== 'POST') return res.status(405).end('Method Not Allowed');
  const { username, password } = req.body || {};
  if (!username) return res.status(400).json({ success: false, message: 'Username required' });
  // If username looks like a student ID (starts with 'mau' or a digit), enforce 'mau'+6 digits or 7-digit numeric ID
  const studentPattern = /^(?:mau\d{6}|\d{7})$/i;
  if ((/^mau/i.test(username) || /^\d/.test(username)) && !studentPattern.test(username)) {
    return res.status(400).json({ success: false, message: "Student username must be 'mau' followed by 6 digits (mau123456) or a 7-digit ID (e.g. 2024001)" });
  }
  try {
    const db = await connect();
    if (db) {
      const User = getUserModel();
      const user = await User.findOne({ username }).lean();
      if (!user) return res.status(401).json({ success: false, message: 'Invalid credentials' });
      // If stored password is hashed, compare with bcrypt, otherwise fallback to plaintext compare
      const bcrypt = require('bcryptjs');
      let ok = false;
      if (user.password && (user.password.startsWith('$2a$') || user.password.startsWith('$2b$') || user.password.startsWith('$2y$'))) {
        ok = await bcrypt.compare(String(password), user.password);
      } else {
        ok = user.password ? user.password === password : true;
      }
      if (!ok) return res.status(401).json({ success: false, message: 'Invalid credentials' });
      return res.json({ success: true, user: { id: user._id, username: user.username, role: user.role || 'student', fullName: user.fullName || '' } });
    }
    // fallback: check the shared in-memory store
    const { users: usersFallback } = require('../../lib/data');
    const found = usersFallback.find(u => u.username === username && (password ? (u.password ? u.password === password : true) : true));
    if (!found) return res.status(401).json({ success: false, message: 'Invalid credentials' });
    return res.json({ success: true, user: { id: found.id, username: found.username, role: found.role || 'student', fullName: found.fullName || '' } });
  } catch (err) {
    console.error('login api error:', err && err.message ? err.message : err);
    res.status(500).json({ success: false, message: err.message });
  }
};

if (module.exports) module.exports.default = module.exports;
