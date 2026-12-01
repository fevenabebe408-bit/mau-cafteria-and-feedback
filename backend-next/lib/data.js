// Shared in-memory data for development when MongoDB is not configured
const users = [
  { id: 1, username: 'alice', fullName: 'Alice Johnson', universityID: '2023001', role: 'student', active: true },
  { id: 2, username: 'bob', fullName: 'Bob Tekle', universityID: '2023002', role: 'student', active: true },
  { id: 3, username: 'charlie', fullName: 'Charlie Abebe', universityID: '2023003', role: 'student', active: true },
  // Demo accounts for local development
  { id: 10, username: 'admin', password: 'admin123', role: 'admin', fullName: 'System Administrator', active: true },
  { id: 11, username: '2024001', password: 'password123', role: 'student', fullName: 'Bota Bekele', universityID: '2024001', active: true }
];

const menuItems = [
  { id: 1, mealType: 'Breakfast', item: 'Tea', time: '7:00 AM - 9:00 AM' },
  { id: 2, mealType: 'Lunch', item: 'Sandwich', time: '12:00 PM - 2:00 PM' }
];

const feedbacks = [];
const replies = [];
const notifications = [];
const inventory = [
  { id: 1, item: 'Bread', quantity: 50 },
  { id: 2, item: 'Eggs', quantity: 100 }
];

module.exports = { users, menuItems, feedbacks, replies, notifications, inventory };
