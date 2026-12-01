import { useState, useEffect } from 'react';

function StaffNotifications({ notifications = [] }) {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredNotifications, setFilteredNotifications] = useState([]);
  const [language, setLanguage] = useState('english');

  // Load language from localStorage on mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  // Save language to localStorage when changed
  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  // Define translations
  const getTranslation = () => {
    if (language === 'english') {
      return {
        title: '🔔 Notifications Center',
        subtitle: 'View and manage all system notifications',
        all: 'All',
        success: 'Success',
        error: 'Error',
        warning: 'Warning',
        info: 'Info',
        search: '🔍 Search notifications...',
        noNotifications: '📭 No notifications found',
        filters: 'Filters',
        total: 'Total Notifications',
        unread: 'Unread',
        markAsRead: 'Mark as read'
      };
    } else {
      return {
        title: '🔔 የማሳወቂያ ማዕከል',
        subtitle: 'ሁሉንም የስርዓት ማሳወቂያዎች ይመልከቱ እና ያስተዳድሩ',
        all: 'ሁሉም',
        success: 'ተሳክቷል',
        error: 'ስህተት',
        warning: 'ማስጠንቀቂያ',
        info: 'መረጃ',
        search: '🔍 ማሳወቂያዎችን ይፈልጉ...',
        noNotifications: '📭 ምንም ማሳወቂያ አልተገኘም',
        filters: 'ማጣሪያዎች',
        total: 'ጠቅላላ ማሳወቂያዎች',
        unread: 'ያልተነበበ',
        markAsRead: 'እንደተነበበ ምልክት አድርግ'
      };
    }
  };

  const t = getTranslation();

  // Toggle language
  const toggleLanguage = () => {
    setLanguage(language === 'english' ? 'amharic' : 'english');
  };

  // Get notification style
  const getNotificationStyle = (type) => {
    switch(type) {
      case 'success':
        return { 
          borderLeft: '4px solid #27ae60',
          background: '#f0fdf4'
        };
      case 'error':
        return { 
          borderLeft: '4px solid #e74c3c',
          background: '#fef2f2'
        };
      case 'warning':
        return { 
          borderLeft: '4px solid #f39c12',
          background: '#fffbeb'
        };
      default:
        return { 
          borderLeft: '4px solid #3498db',
          background: '#eff6ff'
        };
    }
  };

  // Get icon
  const getIcon = (type) => {
    switch(type) {
      case 'success': return '✅';
      case 'error': return '❌';
      case 'warning': return '⚠️';
      default: return '📢';
    }
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return 'Just now';
    
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffMs = now - date;
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMs / 3600000);
      const diffDays = Math.floor(diffMs / 86400000);

      if (diffMins < 1) return 'Just now';
      if (diffMins < 60) return `${diffMins} min ago`;
      if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
      if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
      
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (error) {
      return 'Invalid date';
    }
  };

  // Filter notifications
  useEffect(() => {
    let filtered = [...(notifications || [])];
    
    if (filter !== 'all') {
      filtered = filtered.filter(n => n.type === filter);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(n => 
        n.message && n.message.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredNotifications(filtered);
  }, [notifications, filter, searchTerm]);

  // Get statistics
  const getStats = () => {
    const total = notifications?.length || 0;
    const unread = notifications?.filter(n => !n.read).length || 0;
    const success = notifications?.filter(n => n.type === 'success').length || 0;
    const error = notifications?.filter(n => n.type === 'error').length || 0;
    const warning = notifications?.filter(n => n.type === 'warning').length || 0;
    
    return { total, unread, success, error, warning };
  };

  const stats = getStats();

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header with Language Toggle */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '20px',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        <h2 style={{ margin: 0, color: '#003366' }}>{t.title}</h2>
        <button
          onClick={toggleLanguage}
          style={{
            padding: '8px 16px',
            backgroundColor: '#3498db',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: 'bold'
          }}
        >
          {language === 'english' ? 'አማርኛ' : 'English'}
        </button>
      </div>

      {/* Statistics Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '15px',
        marginBottom: '25px'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '12px',
          padding: '20px',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.total}</div>
          <div style={{ fontSize: '14px', opacity: 0.9 }}>{t.total}</div>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          borderRadius: '12px',
          padding: '20px',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.unread}</div>
          <div style={{ fontSize: '14px', opacity: 0.9 }}>{t.unread}</div>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
          borderRadius: '12px',
          padding: '20px',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.success}</div>
          <div style={{ fontSize: '14px', opacity: 0.9 }}>✅ {t.success}</div>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
          borderRadius: '12px',
          padding: '20px',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.error}</div>
          <div style={{ fontSize: '14px', opacity: 0.9 }}>❌ {t.error}</div>
        </div>
        <div style={{
          background: 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
          borderRadius: '12px',
          padding: '20px',
          textAlign: 'center',
          color: 'white'
        }}>
          <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{stats.warning}</div>
          <div style={{ fontSize: '14px', opacity: 0.9 }}>⚠️ {t.warning}</div>
        </div>
      </div>

      {/* Filters */}
      <div style={{
        background: 'white',
        borderRadius: '12px',
        padding: '20px',
        marginBottom: '20px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{ margin: '0 0 15px 0', color: '#333' }}>{t.filters}</h3>
        
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '15px' }}>
          <button 
            onClick={() => setFilter('all')}
            style={{
              padding: '8px 20px',
              background: filter === 'all' ? '#667eea' : '#f0f0f0',
              color: filter === 'all' ? 'white' : '#333',
              border: 'none',
              borderRadius: '20px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            {t.all}
          </button>
          <button 
            onClick={() => setFilter('success')}
            style={{
              padding: '8px 20px',
              background: filter === 'success' ? '#27ae60' : '#f0f0f0',
              color: filter === 'success' ? 'white' : '#333',
              border: 'none',
              borderRadius: '20px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            ✅ {t.success}
          </button>
          <button 
            onClick={() => setFilter('error')}
            style={{
              padding: '8px 20px',
              background: filter === 'error' ? '#e74c3c' : '#f0f0f0',
              color: filter === 'error' ? 'white' : '#333',
              border: 'none',
              borderRadius: '20px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            ❌ {t.error}
          </button>
          <button 
            onClick={() => setFilter('warning')}
            style={{
              padding: '8px 20px',
              background: filter === 'warning' ? '#f39c12' : '#f0f0f0',
              color: filter === 'warning' ? 'white' : '#333',
              border: 'none',
              borderRadius: '20px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            ⚠️ {t.warning}
          </button>
        </div>
        
        <input
          type="text"
          style={{
            width: '100%',
            padding: '12px',
            border: '2px solid #e0e0e0',
            borderRadius: '8px',
            fontSize: '14px'
          }}
          placeholder={t.search}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Notifications List */}
      {filteredNotifications.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '60px 20px',
          background: 'white',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <div style={{ fontSize: '64px', marginBottom: '20px' }}>📭</div>
          <p style={{ fontSize: '18px', color: '#666', margin: 0 }}>{t.noNotifications}</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {filteredNotifications.map((notification, index) => (
            <div 
              key={notification.id || index}
              style={{
                ...getNotificationStyle(notification.type),
                borderRadius: '12px',
                padding: '20px',
                transition: 'all 0.3s',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                position: 'relative'
              }}
            >
              {!notification.read && (
                <div style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  width: '10px',
                  height: '10px',
                  background: '#667eea',
                  borderRadius: '50%'
                }} />
              )}
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '24px' }}>{getIcon(notification.type)}</span>
                <span style={{
                  fontWeight: 'bold',
                  fontSize: '12px',
                  color: notification.type === 'success' ? '#27ae60' : 
                         notification.type === 'error' ? '#e74c3c' : 
                         notification.type === 'warning' ? '#f39c12' : '#3498db'
                }}>
                  {notification.type?.toUpperCase() || 'INFO'}
                </span>
                <span style={{ marginLeft: 'auto', fontSize: '12px', color: '#666' }}>
                  📅 {formatDate(notification.timestamp || notification.date)}
                </span>
              </div>
              
              <p style={{ margin: 0, fontSize: '15px', lineHeight: '1.5', color: '#333' }}>
                {notification.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default StaffNotifications;