import { useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

function AdminNotifications({ notifications, setNotifications }) {
  const [notification, setNotification] = useState('');
  const [phone, setPhone] = useState('');
  const [feedbackNotifications, setFeedbackNotifications] = useState([]);
  const [showFeedbackNotif, setShowFeedbackNotif] = useState(false);
  const [selectedUser, setSelectedUser] = useState('');
  const [notificationType, setNotificationType] = useState('all'); // 'all', 'students', 'staff', 'specific'
  const [loading, setLoading] = useState(false);
  const { users } = useAuth();

  // Filter users by role
  const students = users.filter(u => u.role === 'student');
  const staff = users.filter(u => u.role === 'staff');
  const admins = users.filter(u => u.role === 'admin');

  // Fetch feedback notifications from backend
  useEffect(() => {
    fetchFeedbackNotifications();
    // Check for new feedback every 30 seconds
    const interval = setInterval(fetchFeedbackNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchFeedbackNotifications = async () => {
    const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
    try {
      const res = await fetch(`${API_URL}/api/feedback/recent`);
      const data = await res.json();
      if (res.ok && data.success) {
        const newFeedbacks = data.feedbacks.filter(f => 
          !feedbackNotifications.some(n => n.id === f.id)
        );
        if (newFeedbacks.length > 0) {
          setFeedbackNotifications(prev => [...newFeedbacks, ...prev]);
          // Show browser notification for new feedback
          if (Notification.permission === 'granted') {
            newFeedbacks.forEach(f => {
              new Notification('📝 New Feedback!', {
                body: `From ${f.studentName || 'Student'}: ${f.comment?.substring(0, 50)}`,
                icon: '/feedback-icon.png'
              });
            });
          }
        }
      }
    } catch (error) {
      console.error('Error fetching feedback:', error);
    }
  };

  // Send to all users
  const sendNotificationAll = async () => {
    if (!notification.trim()) {
      alert('Please write a message');
      return;
    }
    
    setLoading(true);
    const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
    let target = 'all';
    
    if (notificationType === 'students') target = 'students';
    if (notificationType === 'staff') target = 'staff';
    
    const payload = { 
      message: notification, 
      to: target,
      type: 'general',
      sender: 'admin'
    };
    
    try {
      const res = await fetch(`${API_URL}/api/notifications`, {
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify(payload)
      });
      
      if (res.ok) {
        const data = await res.json();
        setNotifications(prev => [{ 
          ...payload, 
          _id: data.id, 
          date: new Date().toISOString(),
          type: 'general'
        }, ...prev]);
        setNotification('');
        alert('✅ Message sent successfully!');
      } else {
        throw new Error('Failed to send');
      }
    } catch (error) {
      alert('❌ Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  // Send to individual by phone
  const sendNotificationToPhone = async () => {
    if (!notification.trim()) {
      alert('Please write a message');
      return;
    }
    if (!phone && !selectedUser) {
      alert('Please select a recipient');
      return;
    }
    
    setLoading(true);
    const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
    const targetPhone = phone || selectedUser;
    
    const payload = { 
      message: notification, 
      to: targetPhone,
      type: 'personal',
      sender: 'admin'
    };
    
    try {
      const res = await fetch(`${API_URL}/api/notifications`, {
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify(payload)
      });
      
      if (res.ok) {
        const data = await res.json();
        setNotifications(prev => [{ 
          ...payload, 
          _id: data.id, 
          date: new Date().toISOString()
        }, ...prev]);
        setNotification('');
        setPhone('');
        setSelectedUser('');
        alert('✅ Message sent to selected user!');
      } else {
        throw new Error('Failed to send');
      }
    } catch (error) {
      alert('❌ Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  // Send reply to feedback
  const sendFeedbackReply = async (feedbackId, studentName, replyMessage) => {
    const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
    try {
      const res = await fetch(`${API_URL}/api/notifications/feedback-reply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          feedbackId,
          studentName,
          reply: replyMessage
        })
      });
      
      if (res.ok) {
        alert(`✅ Reply sent to ${studentName}!`);
        return true;
      }
    } catch (error) {
      console.error('Error sending reply:', error);
      return false;
    }
  };

  const removeNotification = async (id) => {
    const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
    try {
      await fetch(`${API_URL}/api/notifications/${id}`, { method: 'DELETE' });
      setNotifications(prev => prev.filter(n => n._id !== id));
    } catch (error) {
      // Remove locally if backend fails
      setNotifications(prev => prev.filter(n => n._id !== id));
    }
  };

  const markAsRead = async (id) => {
    const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
    try {
      await fetch(`${API_URL}/api/notifications/${id}/read`, { method: 'PUT' });
      setNotifications(prev => prev.map(n => 
        n._id === id ? { ...n, read: true } : n
      ));
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h2 style={{ color: '#333', marginBottom: '20px' }}>🔔 Notification Management</h2>
      
      {/* Feedback Notifications Section */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '16px',
        padding: '20px',
        marginBottom: '30px',
        color: 'white'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
            📝 New Student Feedback
            {feedbackNotifications.length > 0 && (
              <span style={{
                backgroundColor: '#ff4444',
                borderRadius: '50%',
                padding: '2px 8px',
                fontSize: '14px'
              }}>
                {feedbackNotifications.length}
              </span>
            )}
          </h3>
          <button
            onClick={() => setShowFeedbackNotif(!showFeedbackNotif)}
            style={{
              background: 'rgba(255,255,255,0.2)',
              border: 'none',
              color: 'white',
              padding: '8px 16px',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            {showFeedbackNotif ? '▼ Hide' : '▶ Show'}
          </button>
        </div>
        
        {showFeedbackNotif && (
          <div>
            {feedbackNotifications.length === 0 ? (
              <p style={{ textAlign: 'center', padding: '20px', opacity: 0.8 }}>
                🎉 No new feedback
              </p>
            ) : (
              feedbackNotifications.map((feedback, index) => (
                <div key={index} style={{
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  padding: '15px',
                  marginBottom: '10px',
                  backdropFilter: 'blur(10px)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', flexWrap: 'wrap', gap: '10px' }}>
                    <div>
                      <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
                        👤 {feedback.studentName || 'Student'}
                      </div>
                      <div style={{ marginBottom: '5px' }}>
                        ⭐ Rating: {feedback.rating}/5
                      </div>
                      <div style={{ marginBottom: '5px', fontStyle: 'italic' }}>
                        💬 "{feedback.comment}"
                      </div>
                      <div style={{ fontSize: '12px', opacity: 0.7 }}>
                        🕐 {new Date(feedback.createdAt).toLocaleString()}
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        const reply = prompt(`Write a reply to ${feedback.studentName || 'Student'}:`);
                        if (reply) {
                          sendFeedbackReply(feedback.id, feedback.studentName, reply);
                        }
                      }}
                      style={{
                        background: '#4caf50',
                        color: 'white',
                        border: 'none',
                        padding: '8px 16px',
                        borderRadius: '8px',
                        cursor: 'pointer'
                      }}
                    >
                      💬 Send Reply
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
      
      {/* Send Notification Section */}
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '25px',
        marginBottom: '30px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{ marginTop: 0, color: '#333' }}>📨 Send New Notification</h3>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#555' }}>
            Notification Message:
          </label>
          <textarea
            value={notification}
            onChange={(e) => setNotification(e.target.value)}
            placeholder="Write your notification here..."
            rows="3"
            style={{
              width: '100%',
              padding: '12px',
              border: '2px solid #e0e0e0',
              borderRadius: '10px',
              fontSize: '14px',
              resize: 'vertical'
            }}
          />
        </div>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#555' }}>
            Who do you want to send to?
          </label>
          <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <input
                type="radio"
                name="notificationType"
                value="all"
                checked={notificationType === 'all'}
                onChange={(e) => setNotificationType(e.target.value)}
              />
              All Users
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <input
                type="radio"
                name="notificationType"
                value="students"
                checked={notificationType === 'students'}
                onChange={(e) => setNotificationType(e.target.value)}
              />
              Students Only
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <input
                type="radio"
                name="notificationType"
                value="staff"
                checked={notificationType === 'staff'}
                onChange={(e) => setNotificationType(e.target.value)}
              />
              Staff Only
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <input
                type="radio"
                name="notificationType"
                value="specific"
                checked={notificationType === 'specific'}
                onChange={(e) => setNotificationType(e.target.value)}
              />
              Specific Person
            </label>
          </div>
        </div>
        
        {notificationType === 'specific' && (
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold', color: '#555' }}>
              Select Recipient:
            </label>
            <select
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              style={{
                width: '100%',
                padding: '10px',
                border: '2px solid #e0e0e0',
                borderRadius: '10px',
                fontSize: '14px'
              }}
            >
              <option value="">-- Select User --</option>
              <optgroup label="Students">
                {students.map((u, i) => (
                  <option key={i} value={u.phone || u.id}>
                    {u.username} - {u.phone || 'No phone'}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Staff">
                {staff.map((u, i) => (
                  <option key={i} value={u.phone || u.id}>
                    {u.username} - {u.phone || 'No phone'}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>
        )}
        
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
          <button
            onClick={() => {
              setNotification('');
              setSelectedUser('');
              setPhone('');
            }}
            style={{
              padding: '10px 20px',
              backgroundColor: '#999',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
          >
            Clear
          </button>
          <button
            onClick={notificationType === 'specific' ? sendNotificationToPhone : sendNotificationAll}
            disabled={loading}
            style={{
              padding: '10px 25px',
              background: 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? '⏳ Sending...' : '📤 Send Notification'}
          </button>
        </div>
      </div>
      
      {/* Statistics Section */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '15px',
        marginBottom: '30px'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          padding: '20px',
          borderRadius: '12px',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{ fontSize: '32px' }}>📨</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{notifications.length}</div>
          <div>Total Notifications</div>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          padding: '20px',
          borderRadius: '12px',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{ fontSize: '32px' }}>👥</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{users.length}</div>
          <div>Total Users</div>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
          padding: '20px',
          borderRadius: '12px',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{ fontSize: '32px' }}>🎓</div>
          <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{students.length}</div>
          <div>Students</div>
        </div>
      </div>
      
      {/* All Notifications List */}
      <div style={{
        background: 'white',
        borderRadius: '16px',
        padding: '25px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{ marginTop: 0, color: '#333' }}>📋 All Notifications</h3>
        
        {notifications.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
            <div style={{ fontSize: '48px' }}>🔕</div>
            <div>No notifications</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {notifications.map((n, index) => (
              <div key={n._id || index} style={{
                padding: '15px',
                backgroundColor: n.read ? '#f9f9f9' : '#e3f2fd',
                borderRadius: '12px',
                borderLeft: `4px solid ${n.type === 'general' ? '#4caf50' : '#2196f3'}`,
                transition: 'all 0.2s'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', flexWrap: 'wrap', gap: '10px' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ marginBottom: '8px', fontWeight: 'bold', color: '#333' }}>
                      {n.message}
                    </div>
                    <div style={{ fontSize: '12px', color: '#666', display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                      <span>🕐 {new Date(n.date || n.createdAt || Date.now()).toLocaleString()}</span>
                      <span style={{ 
                        color: n.to === 'all' ? '#4caf50' : '#ff9800',
                        fontWeight: 'bold'
                      }}>
                        {n.to === 'all' ? '👥 To: Everyone' : n.to === 'students' ? '🎓 To: Students' : n.to === 'staff' ? '👨‍🍳 To: Staff' : `📱 To: ${n.to}`}
                      </span>
                      <span style={{
                        padding: '2px 8px',
                        borderRadius: '12px',
                        backgroundColor: n.type === 'general' ? '#e8f5e9' : '#e3f2fd',
                        fontSize: '11px'
                      }}>
                        {n.type === 'general' ? 'General' : 'Personal'}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    {!n.read && (
                      <button
                        onClick={() => markAsRead(n._id)}
                        style={{
                          padding: '5px 12px',
                          backgroundColor: '#2196f3',
                          color: 'white',
                          border: 'none',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          fontSize: '12px'
                        }}
                      >
                        Mark as Read
                      </button>
                    )}
                    <button
                      onClick={() => removeNotification(n._id)}
                      style={{
                        padding: '5px 12px',
                        backgroundColor: '#f44336',
                        color: 'white',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontSize: '12px'
                      }}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminNotifications;