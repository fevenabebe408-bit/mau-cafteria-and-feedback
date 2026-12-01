// Simple in-memory fallback shared by API routes when MongoDB isn't configured
const usersFallback = [
  { id: 1, username: 'alice' },
  { id: 2, username: 'bob' },
  { id: 3, username: 'charlie' }
];

module.exports = { usersFallback };
