const { connect, getUserModel } = require('../lib/db');
require('dotenv').config();

(async () => {
  try {
    const db = await connect();
    if (!db) {
      console.error('MongoDB not connected. Set MONGODB_URI in .env');
      process.exit(1);
    }
    const User = getUserModel();
    const adminUser = await User.findOne({ username: 'admin' }).lean();
    if (adminUser) {
      console.log('Admin user already exists:', adminUser.username);
      process.exit(0);
    }
    const bcrypt = require('bcryptjs');
    const hashed = await bcrypt.hash('admin123', 10);
    const created = await User.create({ username: 'admin', password: hashed, role: 'admin', fullName: 'Administrator', email: 'admin@example.com', active: true });
    console.log('Created admin user:', created.username, 'id:', created._id);
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err && err.message ? err.message : err);
    process.exit(2);
  }
})();
