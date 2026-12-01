import { useState, useEffect } from 'react';

function StudentFeedback({ feedback, setFeedback, user }) {
  const [rating, setRating] = useState('');
  const [comment, setComment] = useState('');
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [replies, setReplies] = useState({});
  const [expandedFeedback, setExpandedFeedback] = useState({});
  const [selectedRating, setSelectedRating] = useState(null);

  // Fetch replies for feedback
  const fetchReplies = async (feedbackId) => {
    const API_URL = process.env.REACT_APP_API_URL || '';
    try {
      const res = await fetch(`${API_URL}/api/replies?parentType=feedback&parentId=${feedbackId}`);
      const data = await res.json();
      if (res.ok && data && data.success) {
        setReplies(prev => ({ ...prev, [feedbackId]: data.replies }));
        
        // Add notification for new replies
        if (data.replies && data.replies.length > 0) {
          const latestReply = data.replies[data.replies.length - 1];
          if (latestReply && !notifications.some(n => n.replyId === latestReply._id)) {
            addNotification({
              id: Date.now(),
              type: 'admin_reply',
              message: ' Admin replied to your feedback',
              replyText: latestReply.text,
              feedbackId: feedbackId,
              read: false,
              timestamp: new Date()
            });
          }
        }
      }
    } catch (err) {
      console.error('Failed to fetch replies:', err);
    }
  };

  // Check for new replies periodically
  useEffect(() => {
    const interval = setInterval(() => {
      feedback.forEach(f => {
        if (f._id) {
          fetchReplies(f._id);
        }
      });
    }, 30000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, [feedback]);

  // Load replies on mount
  useEffect(() => {
    feedback.forEach(f => {
      if (f._id && !replies[f._id]) {
        fetchReplies(f._id);
      }
    });
  }, [feedback]);

  const addNotification = (notification) => {
    setNotifications(prev => [notification, ...prev].slice(0, 50)); // Keep last 50 notifications
  };

  const submitFeedback = async () => {
    if (!comment.trim()) {
      addNotification({
        id: Date.now(),
        type: 'error',
        message: ' Please enter your feedback before submitting',
        read: false,
        timestamp: new Date()
      });
      return;
    }

    setIsSubmitting(true);
    const API_URL = process.env.REACT_APP_API_URL || '';
    const payload = { 
      rating: selectedRating || rating || null, 
      comment, 
      userId: user?._id || null,
      userName: user?.name || 'Student',
      createdAt: new Date()
    };
    
    try {
      const res = await fetch(`${API_URL}/api/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok && data && data.success) {
        setFeedback(prev => [{ ...payload, _id: data.id }, ...prev]);
        setComment('');
        setRating('');
        setSelectedRating(null);
        
        // Success notification
        addNotification({
          id: Date.now(),
          type: 'success',
          message: ' Feedback submitted successfully! Thank you for your input.',
          read: false,
          timestamp: new Date()
        });
      } else {
        throw new Error(data?.error || 'Unknown error');
      }
    } catch (err) {
      addNotification({
        id: Date.now(),
        type: 'error',
        message: ` Failed to submit feedback: ${err.message}`,
        read: false,
        timestamp: new Date()
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteFeedback = async (feedbackId, index) => {
    if (!window.confirm('Are you sure you want to delete this feedback?')) return;
    
    const API_URL = process.env.REACT_APP_API_URL || '';
    try {
      const res = await fetch(`${API_URL}/api/feedback/${feedbackId}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await res.json();
      if (res.ok && data && data.success) {
        setFeedback(prev => prev.filter((_, i) => i !== index));
        addNotification({
          id: Date.now(),
          type: 'success',
          message: ' Feedback deleted successfully',
          read: false,
          timestamp: new Date()
        });
      } else {
        throw new Error('Failed to delete');
      }
    } catch (err) {
      addNotification({
        id: Date.now(),
        type: 'error',
        message: ' Failed to delete feedback',
        read: false,
        timestamp: new Date()
      });
    }
  };

  const markNotificationAsRead = (notificationId) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notificationId ? { ...notif, read: true } : notif
      )
    );
  };

  const removeNotification = (notificationId) => {
    setNotifications(prev => prev.filter(notif => notif.id !== notificationId));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  const toggleExpandFeedback = (feedbackId) => {
    setExpandedFeedback(prev => ({
      ...prev,
      [feedbackId]: !prev[feedbackId]
    }));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const ratingOptions = [
    { value: '5', label: ' 5  Excellent', color: '#4CAF50', emoji: '' },
    { value: '4', label: ' 4 Good', color: '#8BC34A', emoji: '' },
    { value: '3', label: ' 3 Average', color: '#FFC107', emoji: '' },
    { value: '2', label: ' 2 Poor', color: '#FF9800', emoji: '' },
    { value: '1', label: ' 1  Very Poor', color: '#F44336', emoji: '' }
  ];

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: "'Segoe UI', 'Roboto', sans-serif",
      backgroundColor: '#f5f5f5',
      minHeight: '100vh'
    }}>
      {/* Header with Notification Bell */}
      <div style={{
        position: 'sticky',
        top: '0',
        zIndex: 1000,
        backgroundColor: 'white',
        padding: '15px 20px',
        borderRadius: '10px',
        marginBottom: '20px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{ margin: 0, color: '#333' }}> Student Feedback</h1>
          <p style={{ margin: '5px 0 0 0', color: '#666', fontSize: '14px' }}>
            Welcome, {user?.name || 'Student'}! Share your thoughts with us
          </p>
        </div>
        
        {/* Notification Bell */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '28px',
              cursor: 'pointer',
              position: 'relative',
              padding: '10px',
              borderRadius: '50%',
              transition: 'background-color 0.3s',
              backgroundColor: showNotifications ? '#f0f0f0' : 'transparent'
            }}
          >
            
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '5px',
                right: '5px',
                backgroundColor: '#ff4444',
                color: 'white',
                borderRadius: '50%',
                padding: '2px 6px',
                fontSize: '11px',
                minWidth: '18px',
                animation: 'pulse 1s infinite'
              }}>
                {unreadCount}
              </span>
            )}
          </button>
          
          {/* Notifications Dropdown */}
          {showNotifications && (
            <div style={{
              position: 'absolute',
              top: '50px',
              right: '0',
              width: '380px',
              backgroundColor: 'white',
              border: '1px solid #ddd',
              borderRadius: '10px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
              zIndex: 1001,
              maxHeight: '500px',
              overflowY: 'auto'
            }}>
              <div style={{
                padding: '15px',
                borderBottom: '1px solid #eee',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor: '#f8f9fa',
                borderRadius: '10px 10px 0 0'
              }}>
                <h4 style={{ margin: 0 }}>🔔 Notifications</h4>
                {notifications.length > 0 && (
                  <button
                    onClick={clearAllNotifications}
                    style={{
                      padding: '5px 10px',
                      fontSize: '12px',
                      cursor: 'pointer',
                      backgroundColor: '#ff4444',
                      color: 'white',
                      border: 'none',
                      borderRadius: '5px'
                    }}
                  >
                    Clear All
                  </button>
                )}
              </div>
              
              {notifications.length === 0 ? (
                <div style={{ padding: '40px', textAlign: 'center', color: '#999' }}>
                  <div style={{ fontSize: '48px', marginBottom: '10px' }}>🔕</div>
                  No notifications
                </div>
              ) : (
                notifications.map(notification => (
                  <div
                    key={notification.id}
                    style={{
                      padding: '12px 15px',
                      borderBottom: '1px solid #eee',
                      backgroundColor: notification.read ? 'white' : '#e3f2fd',
                      cursor: 'pointer',
                      transition: 'background-color 0.2s',
                      ':hover': { backgroundColor: '#f5f5f5' }
                    }}
                    onClick={() => markNotificationAsRead(notification.id)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ 
                          fontWeight: notification.read ? 'normal' : 'bold', 
                          marginBottom: '5px',
                          fontSize: '14px'
                        }}>
                          {notification.message}
                        </div>
                        {notification.replyText && (
                          <div style={{
                            fontSize: '13px',
                            color: '#666',
                            marginTop: '5px',
                            padding: '8px',
                            backgroundColor: '#f9f9f9',
                            borderRadius: '5px',
                            fontStyle: 'italic'
                          }}>
                            " {notification.replyText} "
                          </div>
                        )}
                        <div style={{ fontSize: '11px', color: '#999', marginTop: '5px' }}>
                          {new Date(notification.timestamp).toLocaleString()}
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          removeNotification(notification.id);
                        }}
                        style={{
                          background: 'none',
                          border: 'none',
                          cursor: 'pointer',
                          color: '#999',
                          fontSize: '16px',
                          padding: '0 5px'
                        }}
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* Submit Feedback Form */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '15px',
        padding: '25px',
        marginBottom: '30px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ marginTop: 0, color: '#333' }}> Submit Your Feedback</h2>
        
        {/* Rating Stars */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold', color: '#555' }}>
            Rate your experience:
          </label>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {ratingOptions.map(option => (
              <button
                key={option.value}
                onClick={() => {
                  setSelectedRating(option.value);
                  setRating(option.value);
                }}
                style={{
                  padding: '10px 15px',
                  backgroundColor: selectedRating === option.value ? option.color : '#f0f0f0',
                  color: selectedRating === option.value ? 'white' : '#333',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  fontSize: '14px',
                  fontWeight: 'bold'
                }}
              >
                {option.emoji} {option.label}
              </button>
            ))}
          </div>
        </div>
        
        {/* Comment Box */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold', color: '#555' }}>
            Your Feedback:
          </label>
          <textarea
            placeholder="Tell us what you think about the food, service, or anything else..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows="4"
            style={{
              width: '100%',
              padding: '12px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              fontSize: '14px',
              fontFamily: 'inherit',
              resize: 'vertical'
            }}
          />
        </div>
        
        {/* Submit Button */}
        <button
          onClick={submitFeedback}
          disabled={isSubmitting}
          style={{
            padding: '12px 30px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
            transition: 'background-color 0.3s',
            opacity: isSubmitting ? 0.6 : 1
          }}
        >
          {isSubmitting ? 'Submitting...' : ' Submit Feedback'}
        </button>
      </div>

      {/* Feedback History */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '15px',
        padding: '25px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ marginTop: 0, color: '#333' }}> My Feedback History</h2>
        
        {feedback.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '40px',
            color: '#999'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '10px' }}></div>
            <p>No feedback submitted yet. Share your thoughts above!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {feedback.map((f, index) => {
              const feedbackId = f._id;
              const feedbackReplies = replies[feedbackId] || [];
              const isExpanded = expandedFeedback[feedbackId];
              const ratingValue = parseInt(f.rating);
              const ratingOption = ratingOptions.find(opt => opt.value === ratingValue?.toString());
              
              return (
                <div
                  key={f._id || index}
                  style={{
                    border: '1px solid #e0e0e0',
                    borderRadius: '10px',
                    padding: '15px',
                    transition: 'box-shadow 0.3s',
                    backgroundColor: '#fafafa'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div style={{ flex: 1 }}>
                      {/* Rating Badge */}
                      <div style={{ marginBottom: '10px' }}>
                        <span style={{
                          display: 'inline-block',
                          padding: '5px 12px',
                          backgroundColor: ratingOption?.color || '#999',
                          color: 'white',
                          borderRadius: '20px',
                          fontSize: '13px',
                          fontWeight: 'bold'
                        }}>
                          {ratingOption?.label || ` ${f.rating || 'N/A'} Stars`}
                        </span>
                      </div>
                      
                      {/* Comment */}
                      <div style={{ fontSize: '15px', color: '#555', marginBottom: '8px' }}>
                        {f.comment}
                      </div>
                      
                      {/* Timestamp */}
                      <div style={{ fontSize: '11px', color: '#999' }}>
                        {f.createdAt ? new Date(f.createdAt).toLocaleString() : 'Just now'}
                      </div>
                      
                      {/* Admin Replies */}
                      {feedbackReplies.length > 0 && (
                        <div style={{ marginTop: '12px' }}>
                          <button
                            onClick={() => toggleExpandFeedback(feedbackId)}
                            style={{
                              background: 'none',
                              border: 'none',
                              color: '#2196F3',
                              cursor: 'pointer',
                              fontSize: '12px',
                              padding: '5px 0'
                            }}
                          >
                            {isExpanded ? '▼ Hide' : ' Show'} {feedbackReplies.length} Admin repl{feedbackReplies.length === 1 ? 'y' : 'ies'}
                          </button>
                          
                          {isExpanded && (
                            <div style={{
                              marginTop: '10px',
                              marginLeft: '15px',
                              padding: '10px',
                              backgroundColor: '#e3f2fd',
                              borderRadius: '8px'
                            }}>
                              {feedbackReplies.map((reply, idx) => (
                                <div key={idx} style={{
                                  marginBottom: idx < feedbackReplies.length - 1 ? '10px' : 0,
                                  paddingBottom: idx < feedbackReplies.length - 1 ? '10px' : 0,
                                  borderBottom: idx < feedbackReplies.length - 1 ? '1px solid #bbdef5' : 'none'
                                }}>
                                  <div style={{ fontSize: '13px', marginBottom: '5px' }}>
                                    <strong>Admin replied:</strong> {reply.text}
                                  </div>
                                  <div style={{ fontSize: '10px', color: '#666' }}>
                                    {new Date(reply.createdAt).toLocaleString()}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    
                    {/* Delete Button */}
                    <button
                      onClick={() => deleteFeedback(feedbackId, index)}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '18px',
                        color: '#f44336',
                        padding: '5px',
                        borderRadius: '5px',
                        transition: 'background-color 0.3s'
                      }}
                      onMouseEnter={(e) => e.target.style.backgroundColor = '#ffebee'}
                      onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                    >
                      
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Animation Styles */}
      <style>
        {`
          @keyframes pulse {
            0%, 100% {
              transform: scale(1);
            }
            50% {
              transform: scale(1.1);
            }
          }
          
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateY(-20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          .notification-enter {
            animation: slideIn 0.3s ease;
          }
        `}
      </style>
    </div>
  );
}

export default StudentFeedback;