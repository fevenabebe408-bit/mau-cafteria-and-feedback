import React, { useState, useEffect } from 'react';

function AdminFeedback({ feedback = [], onReplySent }) {
  const [replies, setReplies] = useState({});
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [replyModal, setReplyModal] = useState({ isOpen: false, feedbackId: null, feedbackText: '' });
  const [replyMessage, setReplyMessage] = useState('');
  const [expandedReplies, setExpandedReplies] = useState({});
  const [loading, setLoading] = useState({});
  const [filter, setFilter] = useState('unreplied'); // 'all', 'unreplied', 'replied'
  
  // Normalize ratings
  const normalizedRatings = feedback.map((f) => {
    const rating = Number(f.rating);
    return Number.isFinite(rating) ? rating : null;
  });
  
  const totalFeedback = feedback.length;
  const avgRating = normalizedRatings.filter(r => r !== null).length > 0
    ? normalizedRatings.reduce((sum, r) => sum + (r || 0), 0) / normalizedRatings.filter(r => r !== null).length
    : 0;
  const ratingCounts = [1,2,3,4,5].map(r => normalizedRatings.filter((value) => value === r).length);

  // Check for new feedback and create notifications
  useEffect(() => {
    const checkNewFeedback = () => {
      const latestFeedback = feedback[feedback.length - 1];
      if (latestFeedback && !notifications.some(n => n.feedbackId === (latestFeedback._id || latestFeedback.id))) {
        const newNotification = {
          id: Date.now(),
          feedbackId: latestFeedback._id || latestFeedback.id,
          type: 'new_feedback',
          message: ` New feedback received from ${latestFeedback.studentName || 'Student'}`,
          rating: latestFeedback.rating,
          comment: latestFeedback.comment?.substring(0, 100),
          timestamp: new Date(),
          read: false
        };
        setNotifications(prev => [newNotification, ...prev]);
        
        // Show browser notification if supported
        if (Notification.permission === 'granted') {
          new Notification('New Feedback Received', {
            body: `Rating: ${latestFeedback.rating}/5\n${latestFeedback.comment?.substring(0, 50)}`,
            icon: '/logo.png'
          });
        }
      }
    };

    const interval = setInterval(checkNewFeedback, 5000);
    return () => clearInterval(interval);
  }, [feedback, notifications]);

  // Request notification permission
  useEffect(() => {
    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  const fetchReplies = async (parentId) => {
    const API_URL = process.env.REACT_APP_API_URL || '';
    setLoading(prev => ({ ...prev, [parentId]: true }));
    try {
      const res = await fetch(`${API_URL}/api/replies?parentType=feedback&parentId=${parentId}`);
      const data = await res.json();
      if (res.ok && data && data.success) {
        setReplies(prev => ({ ...prev, [parentId]: data.replies || [] }));
      } else {
        setReplies(prev => ({ ...prev, [parentId]: [] }));
      }
    } catch (err) {
      console.error('Failed to fetch replies:', err);
      setReplies(prev => ({ ...prev, [parentId]: [] }));
    } finally {
      setLoading(prev => ({ ...prev, [parentId]: false }));
    }
  };

  // Fetch replies for all feedback items
  useEffect(() => {
    feedback.forEach(f => {
      const feedbackId = f._id || f.id;
      if (!replies[feedbackId]) {
        fetchReplies(feedbackId);
      }
    });
  }, [feedback]);

  const replyToFeedback = async (id) => {
    if (!replyMessage.trim()) {
      alert('Please enter a reply message');
      return;
    }
    
    const API_URL = process.env.REACT_APP_API_URL || '';
    setLoading(prev => ({ ...prev, [`reply_${id}`]: true }));
    
    try {
      const res = await fetch(`${API_URL}/api/replies`, {
        method: 'POST', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify({ 
          parentType: 'feedback', 
          parentId: id, 
          text: replyMessage,
          createdAt: new Date().toISOString()
        })
      });
      const data = await res.json();
      if (res.ok && data && data.success) {
        // Add notification for successful reply
        const replyNotification = {
          id: Date.now(),
          type: 'reply_sent',
          message: ` Reply sent successfully to feedback`,
          timestamp: new Date(),
          read: false
        };
        setNotifications(prev => [replyNotification, ...prev]);
        
        alert('Reply saved successfully!');
        await fetchReplies(id);
        
        // Callback to parent component
        if (onReplySent) {
          onReplySent(id, replyMessage);
        }
        
        setReplyModal({ isOpen: false, feedbackId: null, feedbackText: '' });
        setReplyMessage('');
      } else {
        alert('Failed to save reply: ' + (data.message || 'Unknown error'));
      }
    } catch (err) {
      console.error('Reply error:', err);
      alert('Failed to save reply: ' + err.message);
    } finally {
      setLoading(prev => ({ ...prev, [`reply_${id}`]: false }));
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

  const toggleReplies = (feedbackId) => {
    setExpandedReplies(prev => ({
      ...prev,
      [feedbackId]: !prev[feedbackId]
    }));
  };

  const openReplyModal = (feedbackId, feedbackComment, studentName) => {
    setReplyModal({
      isOpen: true,
      feedbackId: feedbackId,
      feedbackText: feedbackComment,
      studentName: studentName
    });
    setReplyMessage('');
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  // Filter feedback based on reply status
  const getFilteredFeedback = () => {
    if (filter === 'all') return feedback;
    
    return feedback.filter(f => {
      const feedbackId = f._id || f.id;
      const feedbackReplies = replies[feedbackId] || [];
      
      if (filter === 'unreplied') {
        return feedbackReplies.length === 0;
      } else if (filter === 'replied') {
        return feedbackReplies.length > 0;
      }
      return true;
    });
  };

  const filteredFeedback = getFilteredFeedback();
  const unrepliedCount = feedback.filter(f => {
    const feedbackId = f._id || f.id;
    return (replies[feedbackId] || []).length === 0;
  }).length;

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
      {/* Header with Notification Bell */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '30px',
        position: 'sticky',
        top: '0',
        backgroundColor: 'white',
        padding: '10px',
        zIndex: 1000,
        borderBottom: '2px solid #f0f0f0'
      }}>
        <h2 style={{ margin: 0, color: '#333' }}>Feedback Reports</h2>
        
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
              padding: '10px'
            }}
          >
            
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '0',
                right: '0',
                backgroundColor: '#ff4444',
                color: 'white',
                borderRadius: '50%',
                padding: '2px 6px',
                fontSize: '12px',
                minWidth: '18px'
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
              width: '350px',
              backgroundColor: 'white',
              border: '1px solid #ddd',
              borderRadius: '8px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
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
                borderRadius: '8px 8px 0 0'
              }}>
                <h4 style={{ margin: 0 }}>Notifications</h4>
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
                      borderRadius: '4px'
                    }}
                  >
                    Clear All
                  </button>
                )}
              </div>
              
              {notifications.length === 0 ? (
                <div style={{ padding: '40px', textAlign: 'center', color: '#999' }}>
                  No notifications
                </div>
              ) : (
                notifications.map(notification => (
                  <div
                    key={notification.id}
                    style={{
                      padding: '12px',
                      borderBottom: '1px solid #eee',
                      backgroundColor: notification.read ? 'white' : '#f0f8ff',
                      cursor: 'pointer',
                      transition: 'background-color 0.2s'
                    }}
                    onClick={() => markNotificationAsRead(notification.id)}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: notification.read ? 'normal' : 'bold', marginBottom: '5px' }}>
                          {notification.message}
                        </div>
                        {notification.comment && (
                          <div style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                             "{notification.comment}"
                          </div>
                        )}
                        {notification.rating && (
                          <div style={{ fontSize: '12px', color: '#ff9800', marginTop: '3px' }}>
                             Rating: {notification.rating}/5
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
                          fontSize: '16px'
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

      {/* Statistics Section */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        <div style={{ padding: '20px', backgroundColor: '#e3f2fd', borderRadius: '8px', textAlign: 'center' }}>
          <div style={{ fontSize: '14px', color: '#666' }}>Total Feedback</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1976d2' }}>{totalFeedback}</div>
        </div>
        
        <div style={{ padding: '20px', backgroundColor: '#f3e5f5', borderRadius: '8px', textAlign: 'center' }}>
          <div style={{ fontSize: '14px', color: '#666' }}>Average Rating</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#9c27b0' }}>
            {avgRating.toFixed(1)} / 5
          </div>
        </div>
        
        <div style={{ padding: '20px', backgroundColor: '#fff3e0', borderRadius: '8px', textAlign: 'center' }}>
          <div style={{ fontSize: '14px', color: '#666' }}>Pending Replies</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#ff9800' }}>{unrepliedCount}</div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{
        display: 'flex',
        gap: '10px',
        marginBottom: '20px',
        borderBottom: '2px solid #f0f0f0',
        paddingBottom: '10px'
      }}>
        <button
          onClick={() => setFilter('unreplied')}
          style={{
            padding: '10px 20px',
            backgroundColor: filter === 'unreplied' ? '#2196f3' : 'transparent',
            color: filter === 'unreplied' ? 'white' : '#666',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: 'all 0.3s ease'
          }}
        >
           Pending Replies ({unrepliedCount})
        </button>
        <button
          onClick={() => setFilter('replied')}
          style={{
            padding: '10px 20px',
            backgroundColor: filter === 'replied' ? '#4caf50' : 'transparent',
            color: filter === 'replied' ? 'white' : '#666',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: 'all 0.3s ease'
          }}
        >
           Replied ({totalFeedback - unrepliedCount})
        </button>
        <button
          onClick={() => setFilter('all')}
          style={{
            padding: '10px 20px',
            backgroundColor: filter === 'all' ? '#9c27b0' : 'transparent',
            color: filter === 'all' ? 'white' : '#666',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontWeight: 'bold',
            transition: 'all 0.3s ease'
          }}
        >
          All Feedback ({totalFeedback})
        </button>
      </div>

      {/* Rating Distribution */}
      <div style={{ marginBottom: '30px', padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
        <h3 style={{ marginTop: 0 }}> Rating Distribution</h3>
        {[5,4,3,2,1].map(r => {
          const count = ratingCounts[r-1];
          const percentage = totalFeedback > 0 ? (count / totalFeedback) * 100 : 0;
          return (
            <div key={r} style={{ marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ width: '60px' }}>{r} Star{r !== 1 ? 's' : ''}</span>
                <div style={{ flex: 1, backgroundColor: '#ddd', borderRadius: '5px', overflow: 'hidden' }}>
                  <div style={{
                    width: `${percentage}%`,
                    backgroundColor: r >= 4 ? '#4caf50' : r === 3 ? '#ff9800' : '#f44336',
                    padding: '8px 0',
                    textAlign: 'center',
                    color: 'white',
                    fontSize: '12px'
                  }}>
                    {count}
                  </div>
                </div>
                <span style={{ width: '50px' }}>{percentage.toFixed(1)}%</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* All Feedback List */}
      <div>
        <h3>
          {filter === 'unreplied' && ' Pending Feedback (Need Reply)'}
          {filter === 'replied' && ' Replied Feedback'}
          {filter === 'all' && ' All Feedback'}
        </h3>
        
        {filteredFeedback.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
            {filter === 'unreplied' 
              ? ' All feedback has been replied to! Great job!' 
              : filter === 'replied'
              ? 'No replied feedback yet'
              : 'No feedback submitted yet'}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {filteredFeedback.map((f, index) => {
              const feedbackId = f._id || f.id;
              const feedbackReplies = replies[feedbackId] || [];
              const isExpanded = expandedReplies[feedbackId];
              const isLoading = loading[feedbackId];
              const isReplying = loading[`reply_${feedbackId}`];
              const hasReplies = feedbackReplies.length > 0;
              
              return (
                <div key={feedbackId || index} style={{
                  border: `2px solid ${!hasReplies && filter !== 'replied' ? '#ff9800' : '#e0e0e0'}`,
                  borderRadius: '8px',
                  padding: '15px',
                  backgroundColor: 'white',
                  transition: 'box-shadow 0.2s',
                  boxShadow: !hasReplies && filter !== 'replied' ? '0 2px 8px rgba(255,152,0,0.2)' : 'none'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ marginBottom: '10px' }}>
                        {!hasReplies && filter !== 'replied' && (
                          <span style={{ 
                            display: 'inline-block',
                            padding: '2px 8px',
                            backgroundColor: '#ff9800',
                            color: 'white',
                            borderRadius: '4px',
                            fontSize: '11px',
                            marginRight: '10px',
                            fontWeight: 'bold'
                          }}>
                             PENDING
                          </span>
                        )}
                        {hasReplies && (
                          <span style={{ 
                            display: 'inline-block',
                            padding: '2px 8px',
                            backgroundColor: '#4caf50',
                            color: 'white',
                            borderRadius: '4px',
                            fontSize: '11px',
                            marginRight: '10px',
                            fontWeight: 'bold'
                          }}>
                             REPLIED
                          </span>
                        )}
                        <span style={{ 
                          display: 'inline-block',
                          padding: '4px 8px',
                          backgroundColor: f.rating >= 4 ? '#4caf50' : f.rating === 3 ? '#ff9800' : '#f44336',
                          color: 'white',
                          borderRadius: '4px',
                          fontSize: '14px',
                          fontWeight: 'bold'
                        }}>
                           {f.rating}/5
                        </span>
                        {f.studentName && (
                          <span style={{ 
                            marginLeft: '10px',
                            fontSize: '12px',
                            color: '#666'
                          }}>
                            👤 {f.studentName}
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '16px', marginBottom: '10px', color: '#333' }}>
                        <strong>Comment:</strong> {f.comment || 'No comment provided'}
                      </div>
                      <div style={{ fontSize: '12px', color: '#999' }}>
                        Submitted: {new Date(f.createdAt || Date.now()).toLocaleString()}
                      </div>
                    </div>
                    
                    {!hasReplies && (
                      <button
                        onClick={() => openReplyModal(feedbackId, f.comment, f.studentName)}
                        disabled={isReplying}
                        style={{
                          padding: '10px 20px',
                          backgroundColor: '#ff9800',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: isReplying ? 'not-allowed' : 'pointer',
                          fontSize: '14px',
                          fontWeight: 'bold',
                          opacity: isReplying ? 0.6 : 1
                        }}
                      >
                        {isReplying ? 'Sending...' : ' Reply Now'}
                      </button>
                    )}
                    
                    {hasReplies && (
                      <button
                        onClick={() => toggleReplies(feedbackId)}
                        style={{
                          padding: '8px 16px',
                          backgroundColor: '#2196f3',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          fontSize: '14px'
                        }}
                      >
                        {isExpanded ? '▼ Hide Reply' : ' View Reply'}
                      </button>
                    )}
                  </div>
                  
                  {/* Replies Section */}
                  {hasReplies && isExpanded && (
                    <div style={{ marginTop: '15px', borderTop: '1px solid #f0f0f0', paddingTop: '10px' }}>
                      <div style={{ marginLeft: '20px', marginTop: '10px' }}>
                        {feedbackReplies.map((rep, idx) => (
                          <div key={rep.id || idx} style={{
                            padding: '10px',
                            backgroundColor: '#e8f5e9',
                            borderRadius: '4px',
                            marginBottom: '8px',
                            borderLeft: '3px solid #4caf50'
                          }}>
                            <div style={{ fontSize: '14px', marginBottom: '5px', color: '#2e7d32' }}>
                              <strong> Admin Reply:</strong> {rep.text}
                            </div>
                            <div style={{ fontSize: '11px', color: '#999' }}>
                              {new Date(rep.createdAt).toLocaleString()}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {isLoading && (
                    <div style={{ marginTop: '10px', textAlign: 'center', color: '#999' }}>
                      Loading...
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Reply Modal */}
      {replyModal.isOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 2000
        }}>
          <div style={{
            backgroundColor: 'white',
            borderRadius: '8px',
            padding: '25px',
            width: '500px',
            maxWidth: '90%'
          }}>
            <h3 style={{ marginTop: 0, color: '#ff9800' }}>Reply to Feedback</h3>
            
            {replyModal.studentName && (
              <div style={{ marginBottom: '15px', color: '#666' }}>
                Replying to: <strong>{replyModal.studentName}</strong>
              </div>
            )}
            
            {replyModal.feedbackText && (
              <div style={{
                padding: '10px',
                backgroundColor: '#f5f5f5',
                borderRadius: '4px',
                marginBottom: '15px'
              }}>
                <strong>Original feedback:</strong>
                <p style={{ margin: '5px 0 0 0', color: '#666' }}>{replyModal.feedbackText}</p>
              </div>
            )}
            
            <textarea
              value={replyMessage}
              onChange={(e) => setReplyMessage(e.target.value)}
              placeholder="Type your reply here..."
              rows="4"
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '14px',
                fontFamily: 'inherit',
                marginBottom: '15px',
                resize: 'vertical'
              }}
            />
            
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => setReplyModal({ isOpen: false, feedbackId: null, feedbackText: '' })}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#999',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>
              <button
                onClick={() => replyToFeedback(replyModal.feedbackId)}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#ff9800',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
              >
                Send Reply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminFeedback;