import React from 'react';
import { Link, Outlet } from 'react-router-dom';

export default function PublicLayout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ background: 'linear-gradient(to right, #003366, #0099cc)', color: 'white', padding: '0.75rem 1.5rem', borderBottom: '3px solid #ffdd57', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img src="https://upload.wikimedia.org/wikipedia/en/3/31/Mekdela_Amba_University_logo.jpg" alt="MAU" style={{ width: 50, height: 50, borderRadius: '50%', background: 'white', border: '2px solid #ffdd57' }} />
          <div>
            <div style={{ fontWeight: 'bold' }}>Mekdela Amba University</div>
            <div style={{ fontSize: '0.8rem', color: '#ffdd57' }}>Cafeteria Menu & Feedback System</div>
          </div>
        </div>
        <nav>
          <ul style={{ listStyle: 'none', display: 'flex', gap: 12, margin: 0, padding: 0 }}>
            <li><Link to="/home" style={{ color: 'white', textDecoration: 'none' }}>🏠 Home</Link></li>
            <li><Link to="/about" style={{ color: 'white', textDecoration: 'none' }}>📖 About Us</Link></li>
            <li><Link to="/contact" style={{ color: 'white', textDecoration: 'none' }}>📞 Contact</Link></li>
            <li><Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>🔐 Login</Link></li>
          </ul>
        </nav>
      </header>

      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      <footer style={{ textAlign: 'center', padding: 20, opacity: 0.8, background: '#f8fafc' }}>
        © 2024 Mekdela Amba University - Cafeteria Management System
      </footer>
    </div>
  );
}
