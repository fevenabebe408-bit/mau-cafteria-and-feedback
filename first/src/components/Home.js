// FILE: Home.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from './AuthContext';

export default function Home() {
  const { isAuthenticated } = useAuth();
  const API_URL = process.env.REACT_APP_API_URL || '';
  const [currentMenu, setCurrentMenu] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [systemStats, setSystemStats] = useState({
    registeredStudents: 0,
    totalFeedback: 0,
    mealScansToday: 0,
    activeMenuItems: 0
  });

  const fetchMenuPreview = React.useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/api/menu`);
      const data = await res.json();
      setCurrentMenu(data.slice(0, 6));
    } catch (error) {
      console.error('Error fetching menu:', error);
    }
  }, [API_URL]);

  const fetchAnnouncements = React.useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/api/events`);
      const data = await res.json();
      setAnnouncements(data.slice(0, 3));
    } catch (error) {
      console.error('Error fetching announcements:', error);
    }
  }, [API_URL]);

  const fetchSystemStats = React.useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/api/stats`);
      const data = await res.json();
      setSystemStats(data);
    } catch (error) {
      setSystemStats({
        registeredStudents: 12450,
        totalFeedback: 8765,
        mealScansToday: 2340,
        activeMenuItems: 18
      });
    }
  }, [API_URL]);

  useEffect(() => {
    fetchMenuPreview();
    fetchAnnouncements();
    fetchSystemStats();
  }, [fetchMenuPreview, fetchAnnouncements, fetchSystemStats]);

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <div style={styles.hero}>
        <div style={styles.heroOverlay}>
          <div style={styles.heroContent}>
            <h1 style={styles.heroTitle}>Welcome to Mekdela Amba University Cafeteria System</h1>
            <p style={styles.heroSubtitle}>
              Digital menu management, student feedback, and secure meal verification
            </p>
            {!isAuthenticated && (
              <div style={styles.heroButtons}>
                <Link to="/login" style={styles.heroBtnPrimary}>Login</Link>
                <Link to="/register" style={styles.heroBtnSecondary}>Register</Link>
              </div>
            )}
            {isAuthenticated && (
              <Link to="/dashboard" style={styles.heroBtnPrimary}>Go to Dashboard</Link>
            )}
          </div>
        </div>
      </div>

      {/* Quick Stats Section */}
      <div style={styles.statsSection}>
        <div style={styles.containerInner}>
          <div style={styles.statsGrid}>
            <div style={styles.statCard}>
              <div style={styles.statIcon}>👨‍🎓</div>
              <div style={styles.statNumber}>{systemStats.registeredStudents.toLocaleString()}+</div>
              <div style={styles.statLabel}>Registered Students</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statIcon}>💬</div>
              <div style={styles.statNumber}>{systemStats.totalFeedback.toLocaleString()}+</div>
              <div style={styles.statLabel}>Total Feedback Submitted</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statIcon}>🍽️</div>
              <div style={styles.statNumber}>{systemStats.mealScansToday.toLocaleString()}+</div>
              <div style={styles.statLabel}>Meal Scans Today</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statIcon}>📋</div>
              <div style={styles.statNumber}>{systemStats.activeMenuItems}</div>
              <div style={styles.statLabel}>Active Menu Items</div>
            </div>
          </div>
        </div>
      </div>

        <div>
      <img
        src="https://www.mkau.edu.et/wordpress_e/wp-content/uploads/2025/05/9-2.jpg"
        alt="Mekdela Amba University"
        width="1200"
        height="600"
      />
    </div>

   

      {/* University Video Section - NEW */}
      <div style={styles.videoSection}>
        <div style={styles.containerInner}>
          <div style={styles.videoHeader}>
            <h2 style={styles.sectionTitle}>🏫 Mekdela Amba University</h2>
            <p style={styles.videoSubtitle}>Watch this video to learn more about our university's vision, campus life, and excellence in education</p>
          </div>
          <div style={styles.videoWrapper}>
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/QYgk-0KMnbg"
              title="Mekdela Amba University Information"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              style={styles.videoIframe}
            ></iframe>
          </div>
          <div style={styles.videoCaption}>
            <p>📍 <strong>Mekdela Amba University</strong> - Committed to academic excellence, research, and community service in the beautiful Mekdela region of Ethiopia.</p>
          </div>
        </div>
      </div>

      {/* Live Menu Preview Section */}
      <div style={styles.section}>
        <div style={styles.containerInner}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Today's Cafeteria Menu</h2>
            <Link to="/menu" style={styles.viewAllLink}>View Full Menu →</Link>
          </div>
          <div style={styles.menuGrid}>
            {currentMenu.length > 0 ? (
              currentMenu.map(item => {
                const categoryLabel = item.category ? String(item.category).toUpperCase() : 'UNSPECIFIED';
                const itemName = item.itemName || item.name || item.item || 'Menu item';
                return (
                  <div key={item._id || item.id || itemName} style={styles.menuCard}>
                    <div style={styles.menuIcon}>
                      {item.category === 'normal' && '🍚'}
                      {item.category === 'special' && '⭐'}
                      {item.category === 'non-special' && '🥗'}
                      {!item.category && '🍽️'}
                    </div>
                    <h3 style={styles.menuTitle}>{itemName}</h3>
                    <p style={styles.menuDescription}>{item.description || 'Delicious meal prepared fresh daily'}</p>
                    <span style={{
                      ...styles.menuCategory,
                      ...(item.category === 'normal' && styles.categoryNormal),
                      ...(item.category === 'special' && styles.categorySpecial),
                      ...(item.category === 'non-special' && styles.categoryNonSpecial)
                    }}>
                      {categoryLabel}
                    </span>
                    {item.price && <span style={styles.menuPrice}>${item.price}</span>}
                  </div>
                );
              })
            ) : (
              <div style={styles.noDataMessage}>Menu items loading...</div>
            )}
          </div>
          {!isAuthenticated && (
            <div style={styles.loginPrompt}>
              <p>🍽️ <Link to="/login" style={styles.loginPromptLink}>Login</Link> to view complete menu and place your feedback</p>
            </div>
          )}
        </div>
      </div>

      {/* How It Works Section */}
      <div style={{...styles.section, backgroundColor: '#f8f9fa'}}>
        <div style={styles.containerInner}>
          <h2 style={styles.sectionTitle}>How It Works</h2>
          <div style={styles.stepsGrid}>
            <div style={styles.stepCard}>
              <div style={styles.stepNumber}>1</div>
              <div style={styles.stepIcon}>📝</div>
              <h3 style={styles.stepTitle}>Register with your University ID and photo</h3>
              <p style={styles.stepDescription}>
                Create your account using your university ID number and upload your photo for identification.
              </p>
            </div>
            <div style={styles.stepCard}>
              <div style={styles.stepNumber}>2</div>
              <div style={styles.stepIcon}>👀</div>
              <h3 style={styles.stepTitle}>View daily menu and scan ID at cafeteria</h3>
              <p style={styles.stepDescription}>
                Check today's menu online, then scan your ID at the cafeteria entrance for meal verification.
              </p>
            </div>
            <div style={styles.stepCard}>
              <div style={styles.stepNumber}>3</div>
              <div style={styles.stepIcon}>💬</div>
              <h3 style={styles.stepTitle}>Submit anonymous feedback after meals</h3>
              <p style={styles.stepDescription}>
                Share your honest opinion about food quality and service. Your identity remains anonymous.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Announcements & Events Section */}
      <div style={styles.section}>
        <div style={styles.containerInner}>
          <h2 style={styles.sectionTitle}>📢 Announcements & Events</h2>
          <div style={styles.announcementsGrid}>
            {announcements.length > 0 ? (
              announcements.map(event => (
                <div key={event._id} style={styles.announcementCard}>
                  <div style={styles.announcementDate}>
                    {new Date(event.eventDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </div>
                  <h3 style={styles.announcementTitle}>{event.title}</h3>
                  <p style={styles.announcementDescription}>{event.description}</p>
                </div>
              ))
            ) : (
              <div style={styles.noDataMessage}>No announcements at this time. Check back later!</div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={styles.footer}>
        <div style={styles.containerInner}>
          <div style={styles.footerContent}>
            <div style={styles.footerSection}>
              <h4 style={styles.footerTitle}>Mekdela Amba University</h4>
              <p style={styles.footerText}>Excellence in Education, Innovation in Service</p>
            </div>
            <div style={styles.footerSection}>
              <h4 style={styles.footerTitle}>Quick Links</h4>
              <Link to="/" style={styles.footerLink}>Home</Link>
              <Link to="/about" style={styles.footerLink}>About</Link>
              <Link to="/contact" style={styles.footerLink}>Contact</Link>
            </div>
            <div style={styles.footerSection}>
              <h4 style={styles.footerTitle}>Contact</h4>
              <p style={styles.footerText}>📍 Mekdela Region, Ethiopia</p>
              <p style={styles.footerText}>📞 +251-986-481-821</p>
              <p style={styles.footerText}>✉️ info@mkau.edu.et</p>
            </div>
          </div>
          <div style={styles.footerBottom}>
            <p>© 2025 Mekdela Amba University Cafeteria System. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#ffffff',
  },
  hero: {
    position: 'relative',
    height: '80vh',
    minHeight: 500,
    backgroundImage: 'url(https://www.mkau.edu.et/wordpress_e/wp-content/uploads/2025/05/eee.jpg)',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.5) 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroContent: {
    textAlign: 'center',
    color: 'white',
    padding: '20px',
    maxWidth: 800,
  },
  heroTitle: {
    fontSize: '3rem',
    marginBottom: '20px',
    fontWeight: 'bold',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
  },
  heroSubtitle: {
    fontSize: '1.3rem',
    marginBottom: '30px',
    opacity: 0.95,
  },
  heroButtons: {
    display: 'flex',
    gap: '20px',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  heroBtnPrimary: {
    padding: '12px 30px',
    backgroundColor: '#003366',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '5px',
    fontWeight: 'bold',
    transition: 'all 0.3s',
    display: 'inline-block',
  },
  heroBtnSecondary: {
    padding: '12px 30px',
    backgroundColor: 'transparent',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '5px',
    fontWeight: 'bold',
    border: '2px solid white',
    transition: 'all 0.3s',
    display: 'inline-block',
  },
  statsSection: {
    backgroundColor: '#003366',
    padding: '40px 0',
    marginTop: '-30px',
    position: 'relative',
    zIndex: 2,
  },
  containerInner: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 20px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '30px',
    textAlign: 'center',
  },
  statCard: {
    color: 'white',
  },
  statIcon: {
    fontSize: '2.5rem',
    marginBottom: '10px',
  },
  statNumber: {
    fontSize: '2rem',
    fontWeight: 'bold',
    marginBottom: '5px',
  },
  statLabel: {
    fontSize: '0.9rem',
    opacity: 0.9,
  },
  section: {
    padding: '60px 0',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
    flexWrap: 'wrap',
  },
  sectionTitle: {
    fontSize: '2rem',
    color: '#003366',
    marginBottom: '10px',
  },
  viewAllLink: {
    color: '#003366',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
  // Video Section Styles
  videoSection: {
    padding: '60px 0',
    backgroundColor: '#f0f4f8',
  },
  videoHeader: {
    textAlign: 'center',
    marginBottom: '30px',
  },
  videoSubtitle: {
    fontSize: '1.1rem',
    color: '#555',
    maxWidth: '700px',
    margin: '0 auto',
  },
  videoWrapper: {
    position: 'relative',
    width: '100%',
    paddingBottom: '56.25%', // 16:9 aspect ratio
    borderRadius: '15px',
    overflow: 'hidden',
    boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
    backgroundColor: '#000',
  },
  videoIframe: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    border: 'none',
  },
  videoCaption: {
    textAlign: 'center',
    marginTop: '20px',
    padding: '15px',
    backgroundColor: '#fff',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
  },
  menuGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '25px',
  },
  menuCard: {
    backgroundColor: 'white',
    border: '1px solid #e0e0e0',
    borderRadius: '10px',
    padding: '20px',
    transition: 'transform 0.3s, box-shadow 0.3s',
    cursor: 'pointer',
    position: 'relative',
  },
  menuIcon: {
    fontSize: '2rem',
    marginBottom: '10px',
  },
  menuTitle: {
    fontSize: '1.2rem',
    color: '#333',
    marginBottom: '10px',
  },
  menuDescription: {
    color: '#666',
    fontSize: '0.9rem',
    marginBottom: '10px',
  },
  menuCategory: {
    display: 'inline-block',
    padding: '3px 10px',
    borderRadius: '15px',
    fontSize: '0.7rem',
    fontWeight: 'bold',
  },
  categoryNormal: {
    backgroundColor: '#17a2b8',
    color: 'white',
  },
  categorySpecial: {
    backgroundColor: '#ffc107',
    color: '#333',
  },
  categoryNonSpecial: {
    backgroundColor: '#6c757d',
    color: 'white',
  },
  menuPrice: {
    display: 'inline-block',
    marginLeft: '10px',
    fontWeight: 'bold',
    color: '#28a745',
  },
  loginPrompt: {
    textAlign: 'center',
    marginTop: '30px',
    padding: '15px',
    backgroundColor: '#f0f0f0',
    borderRadius: '8px',
  },
  loginPromptLink: {
    color: '#003366',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
  stepsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '30px',
    marginTop: '30px',
  },
  stepCard: {
    textAlign: 'center',
    padding: '30px',
    backgroundColor: 'white',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    position: 'relative',
  },
  stepNumber: {
    position: 'absolute',
    top: '-15px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '30px',
    height: '30px',
    backgroundColor: '#003366',
    color: 'white',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
  },
  stepIcon: {
    fontSize: '3rem',
    marginBottom: '15px',
  },
  stepTitle: {
    fontSize: '1.2rem',
    color: '#003366',
    marginBottom: '10px',
  },
  stepDescription: {
    color: '#666',
    fontSize: '0.9rem',
  },
  announcementsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '20px',
  },
  announcementCard: {
    backgroundColor: '#f8f9fa',
    borderLeft: '4px solid #003366',
    padding: '20px',
    borderRadius: '8px',
  },
  announcementDate: {
    fontSize: '0.8rem',
    color: '#003366',
    fontWeight: 'bold',
    marginBottom: '10px',
  },
  announcementTitle: {
    fontSize: '1.1rem',
    color: '#333',
    marginBottom: '10px',
  },
  announcementDescription: {
    color: '#666',
    fontSize: '0.9rem',
  },
  noDataMessage: {
    textAlign: 'center',
    padding: '40px',
    color: '#999',
  },
  footer: {
    backgroundColor: '#1a1a1a',
    color: 'white',
    padding: '40px 0 20px',
    marginTop: '60px',
  },
  footerContent: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '30px',
    marginBottom: '30px',
  },
  footerSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  footerTitle: {
    fontSize: '1.1rem',
    marginBottom: '10px',
    color: '#fff',
  },
  footerText: {
    fontSize: '0.85rem',
    color: '#ccc',
    lineHeight: 1.5,
  },
  footerLink: {
    color: '#ccc',
    textDecoration: 'none',
    fontSize: '0.85rem',
    transition: 'color 0.3s',
  },
  footerBottom: {
    textAlign: 'center',
    paddingTop: '20px',
    borderTop: '1px solid #333',
    fontSize: '0.8rem',
    color: '#999',
  },
};