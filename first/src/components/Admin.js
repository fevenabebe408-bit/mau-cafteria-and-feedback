import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useData } from './DataContext';
import { useAuth } from './AuthContext';

function Admin() {
  const { feedback, notifications, inventory } = useData();
  const { users, user, login, logout } = useAuth();
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const location = useLocation();

  const totalUsers = users?.length || 0;
  const pendingRequests = notifications?.length || 0;
  const feedbackCount = feedback?.length || 0;
  const inventoryCount = inventory?.length || 0;

  const activeItems = inventory.filter(i => i.status === 'active' || !i.status).length;
  const inactiveItems = inventory.length - activeItems;
  const maxValue = Math.max(activeItems, inactiveItems, 10);
  const yAxisMax = Math.ceil(maxValue / 5) * 5;

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await login(adminUser, adminPass);
      if (!res.success) {
        setAuthError(res.message || 'Login failed');
      } else if (res.user && res.user.role !== 'admin') {
        setAuthError('User is not an admin');
        await logout();
      }
    } catch (err) {
      setAuthError('Authentication error');
    } finally {
      setAuthLoading(false);
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <div style={styles.loginWrapper}>
        <div style={styles.loginCard}>
          <h2 style={styles.loginTitle}>Admin Portal</h2>
          <form onSubmit={handleAdminLogin}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Username</label>
              <input value={adminUser} onChange={e => setAdminUser(e.target.value)} style={styles.loginInput} required />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Password</label>
              <input type="password" value={adminPass} onChange={e => setAdminPass(e.target.value)} style={styles.loginInput} required />
            </div>
            <button type="submit" disabled={authLoading} style={styles.loginButton}>
              {authLoading ? 'Verifying...' : 'Access Dashboard'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const isRootAdmin = location.pathname === '/admin' || location.pathname === '/admin/';

  return (
    <div style={styles.adminContainer}>
      {/* LEFT SIDEBAR - Vertical Menu with proper links */}
      <aside style={styles.sidebar}>
        <div style={styles.sidebarHeader}>
          <div style={styles.logoBadge}>MA</div>
          <div>
            <div style={styles.brandName}>MAU Cafeteria</div>
            <div style={styles.brandSub}>Admin Control</div>
          </div>
        </div>

        <nav style={styles.navContainer}>
          <p style={styles.navHeading}>Main Menu</p>
          <Link
            to="/admin"
            className={isRootAdmin ? 'sidebar-nav-link active' : 'sidebar-nav-link'}
          >
            📊 Dashboard
          </Link>
          <Link
            to="/admin/menu"
            className={location.pathname.includes('menu') ? 'sidebar-nav-link active' : 'sidebar-nav-link'}
          >
            🍽️ Manage
          </Link>
          <Link
            to="/admin/feedback"
            className={location.pathname.includes('feedback') ? 'sidebar-nav-link active' : 'sidebar-nav-link'}
          >
            💬 Feedback
          </Link>
          <Link
            to="/admin/inventory"
            className={location.pathname.includes('inventory') ? 'sidebar-nav-link active' : 'sidebar-nav-link'}
          >
            📦 Inventory
          </Link>
          <Link
            to="/admin/users"
            className={location.pathname.includes('users') ? 'sidebar-nav-link active' : 'sidebar-nav-link'}
          >
            👥 Users
          </Link>
          <Link
            to="/admin/reports"
            className={location.pathname.includes('reports') ? 'sidebar-nav-link active' : 'sidebar-nav-link'}
          >
            📊 Reports
          </Link>
        </nav>

        <div style={styles.sidebarFooter}>
          <button onClick={logout} style={styles.signOutButton}>🚪 Sign Out</button>
        </div>
      </aside>

      {/* MAIN CONTENT (unchanged) */}
      <div style={styles.mainWrapper}>
        <header style={styles.mainHeader}>
          <div style={styles.searchContainer}>
            <input placeholder="Search records..." style={styles.searchInput} />
          </div>
          <div style={styles.headerRight}>
            <div style={styles.notificationBadge}>
              <span style={styles.badgeCount}>{pendingRequests}</span>
            </div>
            <div style={styles.userInfo}>
              <div style={styles.userText}>
                <div style={styles.username}>{user.username}</div>
                <div style={styles.userRole}>Super Admin</div>
              </div>
              <div style={styles.userAvatar}>AD</div>
            </div>
          </div>
        </header>

        <main style={styles.pageContent}>
          <div style={{ marginBottom: '25px' }}>
            <h2 style={styles.pageTitle}>Admin Dashboard</h2>
            <p style={styles.pageSubTitle}>MAU Cafeteria Management System – Welcome back!</p>
          </div>

          <div style={styles.metricsGrid}>
            <MetricCard title="Total Users" value={totalUsers} trend="+12 this month" color="#f63b5a" />
            <MetricCard title="Pending Requests" value={pendingRequests} icon="🔧" trend="3 urgent" color="#f59e0b" />
            <MetricCard title="Feedback" value={feedbackCount} trend="2 awaiting" color="#10b981" />
            <MetricCard title="Inventory" value={inventoryCount} trend="+18% from last week" color="#8b5cf6" />
          </div>

          <div style={styles.chartCard}>
            <h3 style={styles.cardTitle}>Asset Status Distribution</h3>
            <div style={styles.chartLegend}>
              <div style={styles.legendItem}><span style={{ ...styles.legendBox, backgroundColor: '#22c55e' }}></span> Green: Active</div>
              <div style={styles.legendItem}><span style={{ ...styles.legendBox, backgroundColor: '#3b82f6' }}></span> Blue: Inactive</div>
            </div>

            <div style={styles.chartArea}>
              <div style={styles.yAxis}>
                {[...Array(5)].map((_, i) => {
                  const val = (yAxisMax / 4) * (4 - i);
                  return <div key={i} style={styles.yLabel}>{Math.round(val)}</div>;
                })}
              </div>
              <div style={styles.chartBarsContainer}>
                <div style={styles.gridLines}>
                  {[...Array(5)].map((_, i) => <div key={i} style={styles.gridLine}></div>)} 
                </div>
                <div style={styles.bars}>
                  <div style={styles.barGroup}>
                    <div style={{ ...styles.bar, height: `${(activeItems / yAxisMax) * 100}%`, backgroundColor: '#22c55e' }}></div>
                    <span style={styles.barLabel}>Active</span>
                    <span style={styles.barValue}>{activeItems}</span>
                  </div>
                  <div style={styles.barGroup}>
                    <div style={{ ...styles.bar, height: `${(inactiveItems / yAxisMax) * 100}%`, backgroundColor: '#3b82f6' }}></div>
                    <span style={styles.barLabel}>Inactive</span>
                    <span style={styles.barValue}>{inactiveItems}</span>
                  </div>
                </div>
              </div>
            </div>
            <div style={styles.chartFooter}>
              <span>X-Axis: Asset categories &nbsp;&nbsp; Y-Axis: Count (units)</span>
              <span>Last updated: {new Date().toLocaleDateString()}</span>
            </div>
          </div>

          <div style={styles.bottomCard}>
            {isRootAdmin ? (
              <div style={styles.quickActionsGrid}>
                <div style={styles.actionPrompt}>
                  <h4 style={{ marginTop: 0 }}>Quick Actions</h4>
                  <p style={{ fontSize: '0.85rem', color: '#64748b' }}>Select an option from the sidebar to start managing.</p>
                </div>
                <div style={styles.statsReady}>
                  <p style={{ color: '#94a3b8' }}>System Statistics Ready</p>
                </div>
              </div>
            ) : <Outlet />}
          </div>
        </main>
      </div>

      {/* Enhanced sidebar styles (hover + active states) */}
      <style>{`
        .sidebar-nav-link {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          padding: 10px 16px;
          margin: 4px 0;
          border-radius: 12px;
          font-size: 0.9rem;
          font-weight: 500;
          color: #475569;
          transition: all 0.2s ease;
          background-color: transparent;
          border-left: 3px solid transparent;
        }
        .sidebar-nav-link:hover {
          background-color: #f1f5f9;
          color: #1e293b;
          transform: translateX(2px);
        }
        .sidebar-nav-link.active {
          background-color: #eef2ff;
          color: #3b82f6;
          border-left: 3px solid #3b82f6;
        }
      `}</style>
    </div>
  );
}

const MetricCard = ({ title, value, icon, trend, color }) => (
  <div style={styles.metricCard}>
    <div>
      <div style={styles.metricTitle}>{title}</div>
      <div style={styles.metricValue}>{value}</div>
      <div style={styles.metricTrend}>{trend}</div>
    </div>
    <div style={{ ...styles.metricIconBox, backgroundColor: `${color}15`, color: color }}>
      {icon}
    </div>
  </div>
);

const styles = {
  adminContainer: { height: '100vh', backgroundColor: '#f8fcfb', display: 'flex', overflow: 'hidden' },
  sidebar: { width: '260px', backgroundColor: 'white', borderRight: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', flexShrink: 0 },
  sidebarHeader: { padding: '20px 16px', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid #f1f5f9' },
  logoBadge: { backgroundColor: '#f63b83', color: 'white', width: '38px', height: '38px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' },
  brandName: { fontSize: '0.95rem', fontWeight: 'bold', color: '#1e293b' },
  brandSub: { fontSize: '0.7rem', color: '#64748b' },
  navContainer: { padding: '20px 12px', flex: 1 },
  navHeading: { fontSize: '0.7rem', color: '#94a3b8', fontWeight: 'bold', paddingLeft: '8px', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' },
  sidebarFooter: { padding: '20px', borderTop: '1px solid #f1f5f9' },
  signOutButton: { width: '100%', padding: '10px', borderRadius: '10px', border: 'none', backgroundColor: '#fee2e2', color: '#ef4444', fontWeight: 'bold', cursor: 'pointer', transition: '0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' },
  
  mainWrapper: { flex: 1, display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'auto' },
  mainHeader: { height: '70px', backgroundColor: 'white', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px', flexShrink: 0 },
  searchInput: { padding: '8px 10px 8px 35px', borderRadius: '8px', border: '1px solid #e2e8f0', width: '300px', fontSize: '0.85rem', backgroundColor: '#f8fafc' },
  headerRight: { display: 'flex', alignItems: 'center', gap: '20px' },
  notificationBadge: { position: 'relative', width: '40px', height: '20px', cursor: 'pointer' },
  badgeCount: { position: 'absolute', top: '-8px', right: '-8px', backgroundColor: '#ef4444', color: 'white', borderRadius: '50%', padding: '2px 6px', fontSize: '0.6rem', fontWeight: 'bold' },
  userInfo: { display: 'flex', alignItems: 'center', gap: '10px' },
  username: { fontSize: '0.85rem', fontWeight: 'bold' },
  userRole: { fontSize: '0.7rem', color: '#64748b' },
  userAvatar: { width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#cef63b', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' },

  pageContent: { padding: '24px', flex: 1 },
  pageTitle: { margin: 0, fontSize: '1.5rem', color: '#1e293b' },
  pageSubTitle: { margin: '5px 0 0', color: '#64748b', fontSize: '0.9rem' },
  
  metricsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '30px' },
  metricCard: { backgroundColor: 'white', padding: '20px', borderRadius: '15px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  metricTitle: { fontSize: '0.8rem', color: '#64748b', fontWeight: 'bold', marginBottom: '5px' },
  metricValue: { fontSize: '1.8rem', fontWeight: 'bold', color: '#1e293b' },
  metricTrend: { fontSize: '0.7rem', color: '#10b981', marginTop: '5px' },
  metricIconBox: { width: '45px', height: '45px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' },

  chartCard: { backgroundColor: 'white', borderRadius: '15px', border: '1px solid #e2e8f0', padding: '20px', marginBottom: '30px' },
  cardTitle: { margin: '0 0 0.5rem 0', fontSize: '1rem', fontWeight: '600', color: '#3b1e23' },
  chartLegend: { display: 'flex', gap: '1.5rem', marginBottom: '1rem', fontSize: '0.75rem' },
  legendItem: { display: 'flex', alignItems: 'center', gap: '6px' },
  legendBox: { width: 50, height: 12, borderRadius: 2 },
  chartArea: { display: 'flex', gap: '8px', marginTop: '12px', minHeight: '220px' },
  yAxis: { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '32px', textAlign: 'right', fontSize: '0.7rem', color: '#64748b' },
  yLabel: { height: '20%', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: '6px' },
  chartBarsContainer: { flex: 1, position: 'relative' },
  gridLines: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', pointerEvents: 'none' },
  gridLine: { borderTop: '1px solid #e2e8f0', width: '100%', height: 0 },
  bars: { position: 'relative', zIndex: 2, display: 'flex', alignItems: 'flex-end', height: '100%', gap: '20px' },
  barGroup: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' },
  bar: { width: '70%', borderRadius: '4px 4px 0 0' },
  barLabel: { fontSize: '0.7rem', fontWeight: '500' },
  barValue: { fontSize: '0.65rem', color: '#694747' },
  chartFooter: { marginTop: '1rem', borderTop: '1px solid #e2e8f0', paddingTop: '0.75rem', fontSize: '0.7rem', color: '#94a3b8', display: 'flex', justifyContent: 'space-between' },

  bottomCard: { backgroundColor: 'white', borderRadius: '15px', border: '1px solid #e2e8f0', padding: '20px', minHeight: '300px' },
  quickActionsGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' },
  actionPrompt: { padding: '20px', border: '1px solid #f1f5f9', borderRadius: '12px' },
  statsReady: { textAlign: 'center', padding: '40px' },

  loginWrapper: { minHeight: '100vh', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  loginCard: { width: '320px', background: 'white', padding: '2rem', borderRadius: 15, boxShadow: '0 10px 25px rgba(0,0,0,0.05)' },
  loginTitle: { textAlign: 'center', color: '#1e293b', marginBottom: '1.5rem' },
  inputGroup: { marginBottom: '15px' },
  label: { display: 'block', fontSize: '0.8rem', color: '#64748b' },
  loginInput: { width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0', marginTop: '5px', fontSize: '0.9rem' },
  loginButton: { width: '100%', padding: '12px', borderRadius: '8px', border: 'none', backgroundColor: '#1e293b', color: 'white', fontWeight: 'bold', cursor: 'pointer' },
};

export default Admin;