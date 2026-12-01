import React, { useState, useRef } from 'react';
import Webcam from 'react-webcam';
import { useAuth } from './AuthContext';


function StudentUsers() {
  const { users, user: currentUser } = useAuth();
    // Add lock/unlock state for each user (persisted in localStorage)
    const [lockState, setLockState] = useState(() => {
      const stored = localStorage.getItem('userLockState');
      return stored ? JSON.parse(stored) : {};
    });

    const setAndPersistLockState = (newState) => {
      setLockState(newState);
      localStorage.setItem('userLockState', JSON.stringify(newState));
    };

    const handleLock = (target) => {
      const id = typeof target === 'string' ? target : (target?.universityID || target?.username);
      if (!id) return;
      const newState = { ...lockState, [id]: true };
      setAndPersistLockState(newState);
    };
    const handleUnlock = (target) => {
      const id = typeof target === 'string' ? target : (target?.universityID || target?.username);
      if (!id) return;
      const newState = { ...lockState, [id]: false };
      setAndPersistLockState(newState);
    };

  const setActive = (user, activeState) => {
    const index = findUserIndex(user);
    if (index === -1) return;
    const updated = userList.map((u, i) => i === index ? { ...u, active: activeState } : u);
    localStorage.setItem('cafeteriaUsers', JSON.stringify(updated));
    window.location.reload();
  };

  const handleScanQR = () => {
    const found = userList.find(u => u.universityID === scanId);
    setScannedUser(found || null);
    setCapturedImage(null);
    setPhotoMatchStatus('');
    if (!found) {
      setValidationMsg('User not found for scanned ID.');
    } else {
      setValidationMsg('User found.');
      if (cameraVisible) {
        capturePhoto();
        setValidationMsg('User found. Photo captured for verification.');
      } else {
        setValidationMsg('User found. Please capture photo to verify identity.');
      }
    }
  };

  const capturePhoto = () => {
    if (!webcamRef.current) return;
    const imageSrc = webcamRef.current.getScreenshot();
    setCapturedImage(imageSrc);
    if (scannedUser) {
      if (!scannedUser.photo) {
        setPhotoMatchStatus('No registered photo to compare.');
      } else if (scannedUser.photo === imageSrc) {
        setPhotoMatchStatus('Photo match successful!');
      } else {
        setPhotoMatchStatus('Photo does NOT match registered image.');
      }
    }
  };

  const closeCamera = () => {
    setCameraVisible(false);
    setCapturedImage(null);
    setPhotoMatchStatus('');
  };
  const [editIndex, setEditIndex] = useState(null);
  const [editData, setEditData] = useState({});

  // Keep edit index used to satisfy lint and show feedback when in edit mode
  const isEditing = editIndex !== null;
  const [filterDept, setFilterDept] = useState('');
  const [filterIDInput, setFilterIDInput] = useState('');
  const [filterID, setFilterID] = useState('');
  const [scanId, setScanId] = useState('');
  const [scannedUser, setScannedUser] = useState(null);
  const [scannerVisible, setScannerVisible] = useState(false);
  const [cameraVisible, setCameraVisible] = useState(false);
  const webcamRef = useRef(null);
  const [capturedImage, setCapturedImage] = useState(null);
  const [photoMatchStatus, setPhotoMatchStatus] = useState('');
  const [validationMsg, setValidationMsg] = useState('');

  // Always use registered users from AuthContext
  const userList = users;

  // Exclude admin users from standard user management view
  const nonAdminUsers = userList.filter(user => user.role !== 'admin');

  const findUserIndex = (user) => userList.findIndex(u => u.universityID === user.universityID || u.username === user.username);

  const handleDelete = (target) => {
    const index = typeof target === 'number' ? target : findUserIndex(target);
    if (index === -1) return;
    const updated = userList.filter((_, i) => i !== index);
    localStorage.setItem('cafeteriaUsers', JSON.stringify(updated));
    window.location.reload();
  };

  const handleEdit = (target) => {
    const index = typeof target === 'number' ? target : findUserIndex(target);
    if (index === -1) return;
    setEditIndex(index);
    setEditData({ ...userList[index] });
  };

  const handleSave = (index) => {
    const updated = userList.map((u, i) => i === index ? {
      ...u,
      ...editData,
      active: (editData.active !== undefined ? editData.active : u.active)
    } : u);
    localStorage.setItem('cafeteriaUsers', JSON.stringify(updated));
    setEditIndex(null);
    window.location.reload();
  };

  // Only filter non-admin users by department and university ID (with search button)
  const filteredUsers = nonAdminUsers.filter(u =>
    (!filterDept || (u.department && u.department === filterDept)) &&
    (!filterID || (u.universityID && u.universityID.includes(filterID)))
  );

  // Separate locked and unlocked users by universityID
  const lockedUsers = filteredUsers.filter(u => lockState[u.universityID]);
  const unlockedUsers = filteredUsers.filter(u => !lockState[u.universityID]);

  return (
    <div style={{ display: 'flex', alignItems: 'flex-start' }}>
      <img
        src={`${process.env.PUBLIC_URL}/logo.png`}
        alt="Mekdel Amba University logo"
        style={{ width: '80px', height: '80px', marginRight: '16px', borderRadius: '8px' }}
        onError={(e) => {
          e.target.onerror = null;
          e.target.style.display = 'none';
        }}
      />
      <div style={{ flex: 1 }}>
        <h3>All Registered Users</h3>
        {isEditing && editIndex !== null && userList[editIndex] && (
          <div style={{ margin: '8px 0', padding: '8px', border: '1px solid #ccc', borderRadius: '6px', background: '#fff8cd' }}>
            <p style={{ margin: 0 }}>Editing user: <strong>{userList[editIndex].username}</strong></p>
            <button onClick={() => handleSave(editIndex)} style={{ marginRight: '8px', padding: '4px 10px' }}>Save</button>
            <button onClick={() => setEditIndex(null)} style={{ padding: '4px 10px' }}>Cancel</button>
          </div>
        )}
        <div style={{ margin: '10px 0' }}>
          <label>Filter by Department: </label>
        <select value={filterDept} onChange={e => setFilterDept(e.target.value)}>
          <option value="">All</option>
          <option value="CS">CS</option>
          <option value="IT">IT</option>
          <option value="SWE">SWE</option>
        </select>
        <div style={{ marginTop: '12px'}}> 
          <h4>QR Scan (Staff user lookup)</h4>
          <button onClick={() => setScannerVisible(!scannerVisible)} style={{ background: '#28a745', color: '#fff', padding: '5px 10px', border: 'none', borderRadius: '4px', marginBottom: '8px' }}>
            {scannerVisible ? 'Hide Scanner' : 'Show Scanner'}
          </button>
          {scannerVisible && (
            <div style={{ marginBottom: '8px' }}>
              <input value={scanId} onChange={e => setScanId(e.target.value)} placeholder="Scan University ID" style={{ padding: '5px', marginRight: '8px' }} />
              <button onClick={handleScanQR} style={{ background: '#007bff', color: '#fff', padding: '5px 10px', border: 'none', borderRadius: '4px' }}>Scan</button>
              <button onClick={() => setCameraVisible(!cameraVisible)} style={{ background: '#17a2b8', color: '#fff', padding: '5px 10px', border: 'none', borderRadius: '4px', marginLeft: '8px' }}>
                {cameraVisible ? 'Hide Camera' : 'Show Camera'}
              </button>
            </div>
          )}
          {cameraVisible && (
            <div style={{ marginBottom: '12px' }}>
              <Webcam
                audio={false}
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                videoConstraints={{ facingMode: 'user' }}
                style={{ width: '240px', border: '1px solid #ccc', marginBottom: '8px' }}
              />
              <div>
                <button onClick={capturePhoto} style={{ background: '#ffc107', color: '#333', padding: '5px 10px', border: 'none', borderRadius: '4px', marginRight: '8px' }}>Capture Photo</button>
                <button onClick={closeCamera} style={{ background: '#dc3545', color: '#fff', padding: '5px 10px', border: 'none', borderRadius: '4px' }}>Close Camera</button>
              </div>
            </div>
          )}
          {validationMsg && <div style={{ color: 'red', marginTop: '8px' }}>{validationMsg}</div>}
          {scannedUser && (
            <div style={{ marginTop: '12px', border: '1px solid #999', padding: '10px', borderRadius: '8px' }}>
              <h4>Scanned User</h4>
              <p><strong>{scannedUser.username}</strong> ({scannedUser.universityID})</p>
              <p>Dept: {scannedUser.department || 'N/A'}</p>
              <p>Phone: {scannedUser.phone || 'N/A'}</p>
              <p>Status: {scannedUser.active ? 'Active' : 'Inactive'}</p>
              {scannedUser.photo ? <img src={scannedUser.photo} alt={scannedUser.username || 'scanned user'} style={{ width: '120px', borderRadius: '8px' }} /> : <div style={{ marginTop: '8px' }}>No photo available</div>}
            </div>
          )}
          {capturedImage && (
            <div style={{ marginTop: '12px', border: '1px dashed #666', padding: '10px', borderRadius: '8px' }}>
              <h4>Captured Comparison Photo</h4>
              <img src={capturedImage} alt="captured" style={{ width: '120px', borderRadius: '8px' }} />
              <p style={{ marginTop: '8px', fontWeight: 'bold' }}>{photoMatchStatus}</p>
            </div>
          )}
        </div>
        <label style={{ marginLeft: '20px' }}>Filter by University ID: </label>
        <input value={filterIDInput} onChange={e => setFilterIDInput(e.target.value)} placeholder="Enter ID" style={{ marginLeft: '5px' }} />
        <button
          style={{ marginLeft: '10px', padding: '6px 16px' }}
          onClick={e => {
            e.preventDefault();
            if (!filterIDInput.trim()) {
              setValidationMsg('Please enter a University ID to search.');
              setFilterID('');
            } else {
              setValidationMsg('');
              setFilterID(filterIDInput);
            }
          }}
        >Search</button>
        {validationMsg && <span style={{ color: 'red', marginLeft: '15px' }}>{validationMsg}</span>}
      </div>
      <div style={{ marginTop: '20px' }}>
        <h4 style={{ color: '#d9534f' }}>Locked IDs</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px', marginBottom: '30px' }}>
          {lockedUsers.length === 0 && <div style={{ color: '#888' }}>No locked users.</div>}
          {lockedUsers.map((user, index) => (
            <div key={user.universityID} style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '15px',
              backgroundColor: '#f9f9f9',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '10px' }}>
                {user.photo ? (
                  <img src={user.photo} alt={user.username || 'user'} style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #ccc' }} />
                ) : (
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#e0e0e0', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', border: '2px solid #ccc' }}>👤</div>
                )}
              </div>
              <div style={{ textAlign: 'center' }}>
                <h4 style={{ margin: '5px 0', color: '#333' }}>{user.username}</h4>
                <p style={{ margin: '5px 0', fontSize: '12px', color: '#666' }}>ID: {user.universityID || 'N/A'}</p>
                <p style={{ margin: '5px 0', fontSize: '12px', color: '#666' }}>Dept: {user.department || 'N/A'}</p>
                <p style={{ margin: '5px 0', fontSize: '12px', color: '#666' }}>Phone: {user.phone || 'N/A'}</p>
                <p style={{ margin: '5px 0', fontSize: '12px', color: '#666' }}>Role: {user.role}</p>
                <p style={{ margin: '5px 0', fontSize: '12px', color: '#666' }}>Lock: {lockState[user.universityID] ? 'Locked' : 'Unlocked'}</p>
                <p style={{ margin: '5px 0', fontSize: '12px', color: user.active ? '#2a9d8f' : '#e76f51' }}>Status: {user.active ? 'Active' : 'Inactive'}</p>
                {currentUser?.role === 'admin' ? (
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '8px' }}>
                    <button onClick={() => handleUnlock(user)} style={{ background: '#5cb85c', color: '#fff', border: 'none', borderRadius: '4px', padding: '4px 12px' }}>Unlock</button>
                    <button onClick={() => setActive(user, !user.active)} style={{ background: user.active ? '#ffa500' : '#007bff', color: '#fff', border: 'none', borderRadius: '4px', padding: '4px 12px' }}>{user.active ? 'Deactivate' : 'Activate'}</button>
                    <button onClick={() => handleEdit(user)} style={{ background: '#f0ad4e', color: '#fff', border: 'none', borderRadius: '4px', padding: '4px 12px' }}>Edit</button>
                    <button onClick={() => handleDelete(user)} style={{ background: '#d9534f', color: '#fff', border: 'none', borderRadius: '4px', padding: '4px 12px' }}>Delete</button>
                  </div>
                ) : (
                  <p style={{ marginTop: '10px', color: '#777' }}>Admin controls hidden</p>
                )}
              </div>
            </div>
          ))}
        </div>
        <h4 style={{ color: '#5bc0de' }}>Unlocked IDs</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {unlockedUsers.length === 0 && <div style={{ color: '#888' }}>No unlocked users.</div>}
          {unlockedUsers.map((user, index) => (
            <div key={user.universityID} style={{
              border: '1px solid #ddd',
              borderRadius: '8px',
              padding: '15px',
              backgroundColor: '#f9f9f9',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
              <div style={{ textAlign: 'center', marginBottom: '10px' }}>
                {user.photo ? (
                  <img src={user.photo} alt={user.username || 'user'} style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #ccc' }} />
                ) : (
                  <div style={{ width: '80px', height: '80px', borderRadius: '50%', backgroundColor: '#e0e0e0', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', border: '2px solid #ccc' }}>👤</div>
                )}
              </div>
              <div style={{ textAlign: 'center' }}>
                <h4 style={{ margin: '5px 0', color: '#333' }}>{user.username}</h4>
                <p style={{ margin: '5px 0', fontSize: '12px', color: '#666' }}>ID: {user.universityID || 'N/A'}</p>
                <p style={{ margin: '5px 0', fontSize: '12px', color: '#666' }}>Dept: {user.department || 'N/A'}</p>
                <p style={{ margin: '5px 0', fontSize: '12px', color: '#666' }}>Phone: {user.phone || 'N/A'}</p>
                <p style={{ margin: '5px 0', fontSize: '12px', color: '#666' }}>Role: {user.role}</p>
                <p style={{ margin: '5px 0', fontSize: '12px', color: '#666' }}>Lock: {lockState[user.universityID] ? 'Locked' : 'Unlocked'}</p>
                <p style={{ margin: '5px 0', fontSize: '12px', color: user.active ? '#2a9d8f' : '#e76f51' }}>Status: {user.active ? 'Active' : 'Inactive'}</p>
                {currentUser?.role === 'admin' ? (
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '8px' }}>
                    <button onClick={() => handleLock(user)} style={{ background: '#d9534f', color: '#fff', border: 'none', borderRadius: '4px', padding: '4px 12px' }}>Lock</button>
                    <button onClick={() => setActive(user, !user.active)} style={{ background: user.active ? '#ffa500' : '#007bff', color: '#fff', border: 'none', borderRadius: '4px', padding: '4px 12px' }}>{user.active ? 'Deactivate' : 'Activate'}</button>
                    <button onClick={() => handleEdit(user)} style={{ background: '#f0ad4e', color: '#fff', border: 'none', borderRadius: '4px', padding: '4px 12px' }}>Edit</button>
                    <button onClick={() => handleDelete(user)} style={{ background: '#d9534f', color: '#fff', border: 'none', borderRadius: '4px', padding: '4px 12px' }}>Delete</button>
                  </div>
                ) : (
                  <p style={{ marginTop: '10px', color: '#777' }}>Admin controls hidden</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ marginTop: '20px', textAlign: 'center', color: '#666' }}>
        <p>Total Users: {userList.length}</p>
        <p>Students: {userList.filter(u => u.role === 'student').length} | Staff: {userList.filter(u => u.role === 'staff').length} | Admins: {userList.filter(u => u.role === 'admin').length}</p>
      </div>
    </div>
  </div>
  );
}

export default StudentUsers;