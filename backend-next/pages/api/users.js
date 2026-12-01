const { connect, getUserModel } = require('../../lib/db');
const bcrypt = require('bcryptjs');
const { enableCors } = require('../../lib/apiUtils');

module.exports = async function handler(req, res) {
  if (enableCors(res, req)) return;
  const method = req.method;
  try {
    const db = await connect();
    const User = getUserModel();

    if (method === 'GET') {
      if (db) {
        const users = await User.find({}).lean();
        return res.json({ success: true, users: users.map(u => ({ id: u._id, username: u.username, role: u.role, fullName: u.fullName })) });
      }
      // fallback to in-memory list
      const { usersFallback } = require('../../lib/data');
      return res.json({ success: true, users: usersFallback });
    }

    if (method === 'POST') {
      const body = req.body || {};
      const { username, password, role = 'student', fullName = '', email = '', phone = '', universityID = '', department = '', active = true } = body;
      
      if (!username || !password) {
        return res.status(400).json({ success: false, message: 'username and password required' });
      }
      
      // Password length validation
      if (String(password).length < 4) {
        return res.status(400).json({ success: false, message: 'Password must be at least 4 characters' });
      }
      
      // Email validation if provided
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ success: false, message: 'Invalid email address' });
      }

      // Role-specific validation
      if (role === 'student') {
        // Student ID must start with MAU and have at least 6 digits
        if (!username.match(/^MAU/i)) {
          return res.status(400).json({ success: false, message: 'Student ID must start with MAU (e.g., MAU123456)' });
        }
        const numbers = username.replace(/^MAU/i, '');
        if (!/^\d{6,}$/.test(numbers)) {
          return res.status(400).json({ success: false, message: 'Student ID must contain at least 6 digits after MAU (e.g., MAU123456)' });
        }
      }
      
      if (role === 'staff') {
        // Staff ID must start with STAFF and have at least 4 digits
        if (!username.match(/^STAFF/i)) {
          return res.status(400).json({ success: false, message: 'Staff ID must start with STAFF (e.g., STAFF1234)' });
        }
        const numbers = username.replace(/^STAFF/i, '');
        if (!/^\d{4,}$/.test(numbers)) {
          return res.status(400).json({ success: false, message: 'Staff ID must contain at least 4 digits after STAFF (e.g., STAFF1234)' });
        }
      }
      
      if (role === 'admin') {
        // Admin username must be 'admin'
        if (username.toLowerCase() !== 'admin') {
          return res.status(400).json({ success: false, message: 'Admin username must be "admin"' });
        }
      }

      // Check for duplicates when DB connected
      if (db) {
        const existing = await User.findOne({ 
          $or: [ 
            { username }, 
            ...(email ? [{ email }] : []), 
            ...(universityID ? [{ universityID }] : []) 
          ] 
        }).lean();
        
        if (existing) {
          if (existing.username === username) {
            return res.status(409).json({ success: false, message: 'Username already exists' });
          }
          if (existing.email === email) {
            return res.status(409).json({ success: false, message: 'Email already exists' });
          }
          if (existing.universityID === universityID) {
            return res.status(409).json({ success: false, message: 'University ID already exists' });
          }
        }

        const hashed = await bcrypt.hash(String(password), 10);
        const created = await User.create({ 
          username, 
          password: hashed, 
          role, 
          fullName, 
          email, 
          phone, 
          universityID, 
          department, 
          active 
        });
        
        return res.json({ 
          success: true, 
          user: { 
            id: created._id, 
            username: created.username, 
            role: created.role 
          } 
        });
      }

      // Fallback to in-memory store
      const { usersFallback } = require('../../lib/data');
      const id = usersFallback.length ? Math.max(...usersFallback.map(u => u.id)) + 1 : 1;
      const newUser = { 
        id, 
        username, 
        password, 
        role, 
        fullName, 
        email, 
        phone, 
        universityID, 
        department, 
        active 
      };
      usersFallback.push(newUser);
      
      return res.json({ 
        success: true, 
        user: { 
          id: newUser.id, 
          username: newUser.username, 
          role: newUser.role 
        } 
      });
    }

    return res.status(405).json({ success: false, message: 'Method Not Allowed' });
  } catch (err) {
    console.error('users api error:', err && err.message ? err.message : err);
    return res.status(500).json({ success: false, message: err && err.message ? err.message : String(err) });
  }
};

if (module.exports) module.exports.default = module.exports;