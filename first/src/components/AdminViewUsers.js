import React, { useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

function AdminViewUsers() {
  const { users, setUsers } = useAuth();
  const [userList, setUserList] = useState(users);

  // Keep userList in sync with AuthContext users
  useEffect(() => {
    setUserList(users);
  }, [users]);
  const [editIndex, setEditIndex] = useState(null);
  const [editData, setEditData] = useState({});
  const [lockState, setLockState] = useState(() => {
    const stored = localStorage.getItem('userLockState');
    return stored ? JSON.parse(stored) : {};
  });

  // New user form state
  const [newUser, setNewUser] = useState({
    fullName: '',
    universityID: '',
    department: 'IT',
    role: 'student'
  });

  const setAndPersistLockState = (newState) => {
    setLockState(newState);
    localStorage.setItem('userLockState', JSON.stringify(newState));
  };

  const handleLock = (user) => {
    const id = user.universityID || user.username;
    if (!id) return;
    const newState = { ...lockState, [id]: true };
    setAndPersistLockState(newState);
  };
  const handleUnlock = (user) => {
    const id = user.universityID || user.username;
    if (!id) return;
    const newState = { ...lockState, [id]: false };
    setAndPersistLockState(newState);
  };

  const handleEdit = (index) => {
    setEditIndex(index);
    setEditData({ ...userList[index] });
  };

  const handleSave = async (user) => {
    const API_URL = 'http://localhost:3002';
    console.log('Saving user:', user.id, editData);
    console.log('API_URL:', API_URL);
    try {
      const res = await fetch(`${API_URL}/api/users/${user.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editData),
      });
      console.log('Save response status:', res.status);
      const responseText = await res.text();
      console.log('Save response:', responseText);
      if (res.ok) {
        const index = userList.findIndex(u => u.id === user.id);
        if (index !== -1) {
          const updated = userList.map((u, i) => i === index ? { ...u, ...editData } : u);
          setUsers(updated);
        }
        setEditIndex(null);
      }
    } catch (error) {
      console.error('Save error:', error);
    }
  };

  const handleDelete = async (user) => {
    const API_URL = 'http://localhost:3002';
    try {
      const res = await fetch(`${API_URL}/api/users/${user.id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        const updated = userList.filter(u => u.id !== user.id);
        setUsers(updated);
      }
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  const setActive = async (user, activeState) => {
    const API_URL = 'http://localhost:3002';
    try {
      const res = await fetch(`${API_URL}/api/users/${user.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ active: activeState }),
      });
      if (res.ok) {
        const index = userList.findIndex(u => u.id === user.id);
        if (index !== -1) {
          const updated = userList.map((u, i) => i === index ? { ...u, active: activeState } : u);
          setUsers(updated);
        }
      }
    } catch (error) {
      console.error('Activate error:', error);
    }
  };

  const handleAddUser = async () => {
    if (!newUser.fullName || !newUser.universityID) {
      alert('Full Name and University ID are required');
      return;
    }
    const username = 'mau' + newUser.universityID;
    const password = 'mauIT' + newUser.universityID;
    const userData = {
      username,
      password,
      role: newUser.role,
      fullName: newUser.fullName,
      universityID: newUser.universityID,
      department: newUser.department,
      active: true
    };
    const API_URL = 'http://localhost:3002';
    try {
      const res = await fetch(`${API_URL}/api/users`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success) {
          setUsers(prev => [...prev, { ...userData, id: data.user.id }]);
          setNewUser({ fullName: '', universityID: '', department: 'IT', role: 'student' });
          alert('User added successfully');
        }
      } else {
        const error = await res.text();
        alert('Failed to add user: ' + error);
      }
    } catch (error) {
      console.error('Add user error:', error);
      alert('Failed to add user');
    }
  };

  // Group users by department
  const grouped = userList.reduce((acc, user, idx) => {
    if (user.role === 'admin') return acc;
    const dept = user.department || 'Unknown';
    if (!acc[dept]) acc[dept] = [];
    acc[dept].push({ ...user, idx });
    return acc;
  }, {});

  return (
    <div style={{ padding: 24 }}>
      <h2>All Users by Department</h2>

      {/* Add User Form */}
      <div style={{ marginBottom: 24, padding: 16, border: '1px solid #ccc', borderRadius: 8 }}>
        <h3>Add New User</h3>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Full Name"
            value={newUser.fullName}
            onChange={e => setNewUser({ ...newUser, fullName: e.target.value })}
            style={{ padding: 8 }}
          />
          <input
            type="text"
            placeholder="University ID (e.g. 123456)"
            value={newUser.universityID}
            onChange={e => setNewUser({ ...newUser, universityID: e.target.value })}
            style={{ padding: 8 }}
          />
          <select
            value={newUser.department}
            onChange={e => setNewUser({ ...newUser, department: e.target.value })}
            style={{ padding: 8 }}
          >
            <option>IT</option>
            <option>Engineering</option>
            <option>Business</option>
            <option>Other</option>
          </select>
          <select
            value={newUser.role}
            onChange={e => setNewUser({ ...newUser, role: e.target.value })}
            style={{ padding: 8 }}
          >
            <option value="student">Student</option>
            <option value="staff">Staff</option>
            <option value="admin">Admin</option>
          </select>
          <button onClick={handleAddUser} style={{ padding: '8px 16px', background: '#007bff', color: 'white', border: 'none', borderRadius: 4 }}>
            Add User
          </button>
        </div>
        <p style={{ fontSize: 12, color: '#666', marginTop: 8 }}>
          Username will be: mau{newUser.universityID}, Password: mauIT{newUser.universityID}
        </p>
      </div>

      {Object.keys(grouped).length === 0 && <p>No users found.</p>}
      {Object.entries(grouped).map(([dept, deptUsers]) => (
        <div key={dept} style={{ marginBottom: 32 }}>
          <h3>{dept} Department</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: 16 }}>
            <thead>
              <tr style={{ background: '#f0f0f0' }}>
                <th>Photo</th>
                <th>Full Name</th>
                <th>Name / ID</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Status</th>
                <th>Lock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {deptUsers.map((user, i) => (
                <tr key={user.universityID} style={{ background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                  {editIndex === user.idx ? (
                    <>
                      <td style={{ padding: '8px' }}>
                        {editData.photo ? (
                          <img src={editData.photo} alt={editData.username || 'User'} style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover', border: '1px solid #ccc' }} />
                        ) : (
                          <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#e0e0e0', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#666', fontSize: '12px' }}>No Photo</div>
                        )}
                      </td>
                      <td><input value={editData.fullName || ''} onChange={e => setEditData({ ...editData, fullName: e.target.value })} /></td>
                      <td><input value={editData.universityID || ''} onChange={e => setEditData({ ...editData, universityID: e.target.value })} /></td>
                      <td><input value={editData.email || ''} onChange={e => setEditData({ ...editData, email: e.target.value })} /></td>
                      <td><input value={editData.phone || ''} onChange={e => setEditData({ ...editData, phone: e.target.value })} /></td>
                      <td>{editData.role}</td>
                      <td>{editData.active ? 'Active' : 'Inactive'}</td>
                      <td>{lockState[editData.universityID] ? 'Locked' : 'Unlocked'}</td>
                      <td>
                        <button onClick={() => handleSave(user)} style={{ marginRight: 8 }}>Save</button>
                        <button onClick={() => setEditIndex(null)}>Cancel</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td style={{ padding: '8px', textAlign: 'center' }}>
                        {user.photo ? (
                          <img src={user.photo} alt={user.username || 'User'} style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover', border: '1px solid #ccc' }} />
                        ) : (
                          <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#e0e0e0', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#666', fontSize: '12px' }}>No Photo</div>
                        )}
                      </td>
                      <td>{user.fullName || user.username}</td>
                      <td>{user.fullName || user.universityID || user.username}</td>
                      <td>{user.email}</td>
                      <td>{user.phone}</td>
                      <td>{user.role}</td>
                      <td>{user.active ? 'Active' : 'Inactive'}</td>
                      <td>{lockState[user.universityID] ? 'Locked' : 'Unlocked'}</td>
                      <td>
                        <button onClick={() => handleEdit(user.idx)} style={{ marginRight: 8 }}>Edit</button>
                        <button onClick={() => handleDelete(user)} style={{ marginRight: 8 }}>Delete</button>
                        {lockState[user.universityID] ? (
                          <button onClick={() => handleUnlock(user)} style={{ marginRight: 8 }}>Unlock</button>
                        ) : (
                          <button onClick={() => handleLock(user)} style={{ marginRight: 8 }}>Lock</button>
                        )}
                        <button onClick={() => setActive(user, !user.active)}>{user.active ? 'Deactivate' : 'Activate'}</button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}

export default AdminViewUsers;
