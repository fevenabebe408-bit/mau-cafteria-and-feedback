// Returns a simple SVG placeholder image for the login page.
// Replace by serving a real image file in /public or set REACT_APP_LOGIN_IMAGE_URL in the frontend.

module.exports = function handler(req, res) {
  const { enableCors } = require('../../lib/apiUtils');
  if (enableCors(res, req)) return;
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
  <svg xmlns="http://www.w3.org/2000/svg" width="800" height="300">
    <defs>
      <linearGradient id="g" x1="0" x2="1">
        <stop offset="0" stop-color="#f5f7fa" />
        <stop offset="1" stop-color="#c3dafe" />
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)" />
    <g fill="#123" font-family="Arial, Helvetica, sans-serif">
      <text x="50%" y="45%" font-size="30" text-anchor="middle">MAU Cafeteria</text>
      <text x="50%" y="65%" font-size="16" text-anchor="middle">Welcome — please sign in to continue</text>
    </g>
  </svg>`;
  res.setHeader('Content-Type', 'image/svg+xml');
  res.status(200).send(svg);
};

if (module.exports) module.exports.default = module.exports;
