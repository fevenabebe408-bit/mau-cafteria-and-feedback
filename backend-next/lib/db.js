require('dotenv').config();
const mongoose = require('mongoose');

let isConnected = false;

const connect = async () => {
  const uri = process.env.MONGODB_URI || '';
  if (!uri) return null;
  if (isConnected) return mongoose;
  try {
    await mongoose.connect(uri);
    isConnected = true;
    console.log('MongoDB connected');
    return mongoose;
  } catch (err) {
    console.error('Mongo connect error:', err && err.message ? err.message : err);
    return null;
  }
};

const getUserModel = () => {
  const schema = new mongoose.Schema({
    username: String,
    password: String,
    role: String,
    fullName: String,
    email: String,
    phone: String,
    universityID: String,
    department: String,
    photo: String,
    active: { type: Boolean, default: true }
  }, { timestamps: true });
  return mongoose.models.User || mongoose.model('User', schema);
};

module.exports = { connect, getUserModel };
