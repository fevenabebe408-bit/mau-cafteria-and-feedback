import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={{ background: 'white', padding: '8px 16px', borderRadius: 8, boxShadow: '0 1px 4px rgba(0,0,0,0.06)', marginBottom: 16 }}>
      <ul style={{ listStyle: 'none', display: 'flex', gap: 12, margin: 0, padding: 0, justifyContent: 'center' }}>
        <li><Link to="/home" style={{ textDecoration: 'none', color: '#003366', fontWeight: '600' }}>🏠 Home</Link></li>
        <li><Link to="/about" style={{ textDecoration: 'none', color: '#003366', fontWeight: '600' }}>📖 About Us</Link></li>
        <li><Link to="/contact" style={{ textDecoration: 'none', color: '#003366', fontWeight: '600' }}>📞 Contact</Link></li>
        <li><Link to="/login" style={{ textDecoration: 'none', color: '#003366', fontWeight: '600' }}>🔐 Login</Link></li>
      </ul>
    </nav>
  );
}
