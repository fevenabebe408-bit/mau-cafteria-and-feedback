import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from './AuthContext';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const styles = {
    container: { 
      maxWidth: 480, 
      margin: '40px auto', 
      padding: 24, 
      border: '1px solid #e6e6e6', 
      borderRadius: 12, 
      background: 'white',
      boxShadow: '0 8px 20px rgba(0, 0, 0, 0.1)'
    },
    formGroup: { marginBottom: 16 },
    label: { display: 'block', marginBottom: 6, fontWeight: 600, fontSize: '0.9rem' },
    input: { 
      width: '100%', 
      padding: '10px 12px', 
      borderRadius: 8, 
      border: '1px solid #cbd5e1',
      fontSize: '0.9rem',
      boxSizing: 'border-box'
    },
    button: { 
      padding: '10px 16px', 
      borderRadius: 8, 
      border: 'none', 
      background: '#1e3c72', 
      color: 'white', 
      cursor: 'pointer',
      fontWeight: 'bold',
      fontSize: '0.9rem'
    },
    link: { color: '#1e3c72', textDecoration: 'none', fontWeight: 500 },
    error: { 
      color: '#b91c1c', 
      marginBottom: 12, 
      padding: '8px 12px', 
      background: '#fee2e2', 
      borderRadius: 6,
      fontSize: '0.85rem'
    },
    navLink: {
      textDecoration: 'none',
      color: '#1e3c72',
      fontWeight: '600',
      padding: '8px 20px',
      borderRadius: '40px',
      transition: 'background 0.2s'
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!username.trim()) return setError('Username is required');
    if (!password) return setError('Password is required');
    setLoading(true);
    try {
      const res = await login(username.trim(), password);
      if (res && res.success) {
        navigate('/dashboard');
      } else {
        setError(res && res.message ? res.message : 'Login failed');
      }
    } catch (err) {
      setError(err.message || 'Login error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
    

      <div style={styles.container}>
        {/* Logo Section */}
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <div style={{
            width: '70px',
            height: '70px',
            background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px'
          }}>
            <img
              src="https://upload.wikimedia.org/wikipedia/en/thumb/3/31/Mekdela_Amba_University_logo.jpg/250px-Mekdela_Amba_University_logo.jpg"
              alt="MAU Logo"
              style={{ width: "70px", borderRadius: "50%" }}
            />
          </div>
          <h2 style={{ margin: 0, fontSize: '1.3rem', color: '#1e3c72' }}>
            Mekdela Amba University
          </h2>
          <p style={{ margin: '4px 0 0', fontSize: '0.7rem', color: '#5a6e8a' }}>
            Cafeteria Menu & Feedback System
          </p>
        </div>

        <h3 style={{ marginTop: 0, textAlign: 'center', color: '#1e3c72' }}>Login</h3>
        
        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label}> Username / ID</label>
            <input 
              value={username} 
              onChange={e => setUsername(e.target.value)} 
              style={styles.input}
              placeholder="Enter your username or ID"
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              style={styles.input}
              placeholder="Enter your password"
            />
          </div>
          
          {error && <div style={styles.error}> {error}</div>}
          
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'space-between', marginTop: '20px' }}>
            <button 
              type="submit" 
              style={{ ...styles.button, opacity: loading ? 0.7 : 1 }} 
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Login →'}
            </button>
            <Link to="/register" style={styles.link}>Register</Link>
          </div>
        </form>
        
        <div style={{
          marginTop: '30px',
          paddingTop: '20px',
          borderTop: '1px solid #e2e8f0',
          textAlign: 'center',
          fontSize: '11px',
          color: '#94a3b8'
        }}>
          <p>Secure login • Role-based access • Data protection</p>
        </div>
      </div>
    </div>
  );
}