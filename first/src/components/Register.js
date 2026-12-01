import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from './AuthContext';

export default function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const styles = {
    container: { 
      maxWidth: 480,   // same as Login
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

  // Validation functions (unchanged)
  const validateStudentId = (id) => {
    const mauRegex = /^MAU/i;
    if (!mauRegex.test(id)) {
      return { valid: false, message: 'Student ID must start with MAU (e.g., MAU123456)' };
    }
    const numbers = id.replace(/^MAU/i, '');
    if (!/^\d{6,}$/.test(numbers)) {
      return { valid: false, message: 'Student ID must contain at least 6 digits after MAU (e.g., MAU123456)' };
    }
    return { valid: true, message: '' };
  };

  const validateStaffId = (id) => {
    const staffRegex = /^STAFF/i;
    if (!staffRegex.test(id)) {
      return { valid: false, message: 'Staff ID must start with STAFF (e.g., STAFF1234)' };
    }
    const numbers = id.replace(/^STAFF/i, '');
    if (!/^\d{4,}$/.test(numbers)) {
      return { valid: false, message: 'Staff ID must contain at least 4 digits after STAFF (e.g., STAFF1234)' };
    }
    return { valid: true, message: '' };
  };

  const validateAdmin = (username) => {
    if (username.toLowerCase() !== 'admin') {
      return { valid: false, message: 'Admin username must be "admin"' };
    }
    return { valid: true, message: '' };
  };

  const validate = () => {
    if (!username.trim()) return 'Username/ID is required';
    if (!password) return 'Password is required';
    
    if (role === 'student') {
      const studentValidation = validateStudentId(username);
      if (!studentValidation.valid) return studentValidation.message;
      if (password.length < 4) return 'Password must be at least 4 characters for students';
    } 
    else if (role === 'staff') {
      const staffValidation = validateStaffId(username);
      if (!staffValidation.valid) return staffValidation.message;
      if (password.length < 6) return 'Password must be at least 6 characters for staff';
    }
    else if (role === 'admin') {
      const adminValidation = validateAdmin(username);
      if (!adminValidation.valid) return adminValidation.message;
      if (password.length < 6) return 'Password must be at least 6 characters for admin';
    }
    
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const clientErr = validate();
    if (clientErr) {
      setError(clientErr);
      return;
    }
    setLoading(true);
    try {
      const res = await register({ username: username.trim(), password, role });
      if (res && res.success) {
        navigate('/login');
      } else {
        setError(res && res.message ? res.message : 'Registration failed');
      }
    } catch (err) {
      setError(err.message || 'Registration error');
    } finally {
      setLoading(false);
    }
  };

  const getPlaceholder = () => {
    if (role === 'student') return 'Enter Student ID (e.g., MAU123456)';
    if (role === 'staff') return 'Enter Staff ID (e.g., STAFF1234)';
    return 'Enter username (admin for admin role)';
  };

  const getPasswordRequirement = () => {
    if (role === 'student') return 'Password must be at least 4 characters';
    return 'Password must be at least 6 characters';
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      

      <div style={styles.container}>
        {/* Logo Section (same as Login) */}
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

        <h3 style={{ marginTop: 0, textAlign: 'center', color: '#1e3c72' }}> Register New Account</h3>
        
        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label}>
              {role === 'student' ? 'Student ID' : role === 'staff' ? 'Staff ID' : 'Username'}
            </label>
            <input 
              value={username} 
              onChange={e => setUsername(e.target.value)} 
              style={styles.input}
              placeholder={getPlaceholder()}
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}> Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              style={styles.input}
              placeholder={getPasswordRequirement()}
            />
            <small style={{ color: '#64748b', display: 'block', marginTop: '4px', fontSize: '0.7rem' }}>
              {getPasswordRequirement()}
            </small>
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}> Role</label>
            <select value={role} onChange={e => {
              setRole(e.target.value);
              setUsername('');
              setError('');
            }} style={styles.input}>
              <option value="student">Student</option>
              <option value="staff">Staff</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          
          {error && <div style={styles.error}> {error}</div>}
          
          <div style={{ display: 'flex', gap: 12, alignItems: 'center', justifyContent: 'space-between', marginTop: '20px' }}>
            <button 
              type="submit" 
              style={{ ...styles.button, opacity: loading ? 0.7 : 1 }} 
              disabled={loading}
            >
              {loading ? 'Registering...' : 'Register →'}
            </button>
            <Link to="/login" style={styles.link}>← Back to Login</Link>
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
          <p>Secure registration • Role-based access • Data protection</p>
        </div>
      </div>
    </div>
  );
}