import './App.css';
import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';
import Admin from './components/Admin';
import Student from './components/Student';
import Staff from './components/Staff';
import Login from './components/Login';
import Register from './components/Register';
import AdminMenu from './components/AdminMenu';
import AdminFeedback from './components/AdminFeedback';
import AdminInventory from './components/AdminInventory';
import AdminNotifications from './components/AdminNotifications';
import UserManagement from './components/UserManagement';
import MenuAdmin from './components/MenuAdmin';
import InventoryReports from './components/InventoryReports';
import StudentUsers from './components/StudentUsers';
import AdminViewUsers from './components/AdminViewUsers';
import StaffInventory from './components/StaffInventory';
import StaffNotifications from './components/StaffNotifications';
import SRS from './components/SRS';
import Home from './components/Home';
import AboutUs from './components/AboutUs';
import Contact from './components/Contact';
import { AuthProvider, useAuth } from './components/AuthContext';
import { DataProvider, useData } from './components/DataContext';
import StudentMenu from './components/StudentMenu';
import StudentFeedback from './components/StudentFeedback';
import Enzine from './components/Enzine';
import Adregew from './components/Adregew';
import { useState, useEffect, createContext, useContext } from 'react';

// Language Context
const LanguageContext = createContext();
export const useLanguage = () => useContext(LanguageContext);

// Theme Context
const ThemeContext = createContext();
export const useTheme = () => useContext(ThemeContext);

// Translations
const translations = {
  en: {
    university: "Mekdela Amba University",
    cafeteriaSystem: "Cafeteria Menu & Feedback System",
    home: " Home",
    about: " About Us",
    contact: " Contact",
    login: " Login",
    register: " Register",
    adminDashboard: "Admin Dashboard",
    studentPortal: " Student Portal",
    staffPortal: " Staff Portal",
    viewMenu: " View Menu",
    submitFeedback: " Submit Feedback",
    logout: "Logout",
    adminWelcome: " Welcome to Admin Dashboard.",
    studentWelcome: " Welcome to Student Portal.",
    staffWelcome: " Welcome to Staff Portal.",
    footer: "© 2024 Mekdela Amba University - Cafeteria Management System | All Rights Reserved",
    light: "Light",
    dark: "Dark",
    language: "Language"
  },
  am: {
    university: "መቅደላ አምባ ዩኒቨርሲቲ",
    cafeteriaSystem: "ካፊቴሪያ ምናሌ እና አስተያየት ስርዓት",
    home: " መነሻ",
    about: " ስለ እኛ",
    contact: " አግኙን",
    login: " ግባ",
    register: " ተመዝገብ",
    adminDashboard: "አስተዳዳሪ ዳሽቦርድ",
    studentPortal: " ተማሪ ፖርታል",
    staffPortal: " ሰራተኛ ፖርታል",
    viewMenu: "ምናሌ ተመልከት",
    submitFeedback: "አስተያየት ስጥ",
    logout: "ውጣ",
    adminWelcome: " እንኳን ወደ አስተዳዳሪ ዳሽቦርድ በደህና መጡ።",
    studentWelcome: " እንኳን ወደ ተማሪ ፖርታል በደህና መጡ።",
    staffWelcome: " እንኳን ወደ ሰራተኛ ፖርታል በደህና መጡ።",
    footer: "© 2024 መቅደላ አምባ ዩኒቨርሲቲ - ካፊቴሪያ አስተዳደር ስርዓት | ሁሉም መብቶች ተጠብቀዋል",
    light: "ብርሃን",
    dark: "ጨለማ",
    language: "ቋንቋ"
  }
};

// Login Page Component (unauthenticated view)
function LoginPage() {
  const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'en');
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const t = translations[language] || translations.en;
  
  const themeStyles = {
    light: { mainBg: '#f0f4f8', cardBg: '#ffffff', cardBorder: '#e2e8f0', mainText: '#1e293b' },
    dark: { mainBg: '#0f172a', cardBg: '#1e293b', cardBorder: '#334155', mainText: '#f1f5f9' }
  };
  const currentTheme = themeStyles[theme];
  
  const toggleLanguage = () => setLanguage(prev => prev === 'en' ? 'am' : 'en');
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
  
  useEffect(() => {
    localStorage.setItem('language', language);
    localStorage.setItem('theme', theme);
  }, [language, theme]);
  
  return (
    <div style={{ backgroundColor: currentTheme.mainBg, minHeight: '100vh' }}>
      <header style={{
        background: 'linear-gradient(to right, #003366, #0099cc)',
        color: 'white',
        padding: '0.75rem 1.5rem',
        borderBottom: '3px solid #ffdd57',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <img 
            src="https://tse1.mm.bing.net/th/id/OIP.KsdUrVBwOLsDjWIQfERb3wAAAA?rs=1&pid=ImgDetMain&o=7&rm=3"
            alt="University Logo"
            width="100"
            height="100"

          />
          <div>
            <h1 style={{ margin: 0, fontSize: '1.2rem' }}>{t.university}</h1>
            <p style={{ margin: 0, fontSize: '0.7rem', color: '#ffdd57' }}>{t.cafeteriaSystem}</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button onClick={toggleLanguage} style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid #ffdd57', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer', color: 'white' }}>{language === 'en' ? 'አማ' : 'EN'}</button>
          <button onClick={toggleTheme} style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid #ffdd57', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer', color: 'white' }}>{theme === 'light' ? '🌙' : '☀️'}</button>
        </div>
      </header>
      
      <nav style={{ background: 'white', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', padding: '0.5rem 0' }}>
        <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <li><Link to="/home" style={{ textDecoration: 'none', padding: '10px 20px', display: 'inline-block', color: '#003366', fontWeight: 'bold' }}>🏠 {t.home}</Link></li>
          <li><Link to="/about" style={{ textDecoration: 'none', padding: '10px 20px', display: 'inline-block', color: '#00661a', fontWeight: 'bold' }}>📖 {t.about}</Link></li>
          <li><Link to="/contact" style={{ textDecoration: 'none', padding: '10px 20px', display: 'inline-block', color: '#003366', fontWeight: 'bold' }}>📞 {t.contact}</Link></li>
          <li><Link to="/login" style={{ textDecoration: 'none', padding: '10px 20px', display: 'inline-block', color: '#003366', fontWeight: 'bold' }}>📞 {t.login}</Link></li>
        </ul>
      </nav>
      
      <main style={{ maxWidth: '500px', margin: '50px auto', padding: '20px' }}>
        <Login />
      </main>
      
      <footer style={{ textAlign: 'center', padding: '20px', opacity: 0.6, fontSize: '0.8rem' }}>{t.footer}</footer>
    </div>
  );
}

function AppContent() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { menu, setMenu, feedback, setFeedback, notifications, setNotifications, inventory, setInventory } = useData();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [ethiopianTime, setEthiopianTime] = useState('');
  
  const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'en');
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  const t = translations[language] || translations.en;

  useEffect(() => {
    document.body.className = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      const ethiopiaTime = new Date(now.getTime() + (3 * 60 * 60 * 1000));
      setEthiopianTime(ethiopiaTime.toLocaleTimeString(language === 'en' ? 'en-US' : 'am-ET', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, [language]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleLanguage = () => setLanguage(prev => prev === 'en' ? 'am' : 'en');
  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const themeStyles = {
    light: {
      headerBg: 'linear-gradient(135deg, rgb(25, 55, 95) 0%, rgb(35, 80, 135) 50%, rgb(25, 55, 95) 100%)',
      headerText: 'rgb(255, 255, 255)',
      footerBg: 'rgb(20, 50, 80)',
      footerText: 'rgb(200, 220, 255)',
      mainBg: 'rgb(240, 245, 255)',
      mainText: 'rgb(25, 55, 95)',
      cardBg: 'rgb(255, 255, 255)',
      cardBorder: 'rgb(180, 210, 240)',
      cardShadow: '0 4px 12px rgba(0, 0, 100, 0.1)',
      sidebarBg: '#ffffff',
      sidebarHover: '#e0e7ff'
    },
    dark: {
      headerBg: 'linear-gradient(135deg, rgb(15, 35, 55) 0%, rgb(25, 55, 85) 50%, rgb(15, 35, 55) 100%)',
      headerText: 'rgb(220, 235, 255)',
      footerBg: 'rgb(10, 25, 45)',
      footerText: 'rgb(150, 180, 220)',
      mainBg: 'rgb(20, 30, 45)',
      mainText: 'rgb(200, 220, 245)',
      cardBg: 'rgb(30, 45, 65)',
      cardBorder: 'rgb(50, 70, 95)',
      cardShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
      sidebarBg: '#1e293b',
      sidebarHover: '#334155'
    }
  };

  const currentTheme = themeStyles[theme];

  if (!user) {
    return (
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    );
  }

  return (
    <div className="App" style={{ backgroundColor: currentTheme.mainBg, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Header */}
      <header style={{
        background: 'linear-gradient(to right, #003366, #0099cc)',
        color: 'white',
        padding: '0.75rem 1.5rem',
        borderBottom: '3px solid #ffdd57',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <img src="https://upload.wikimedia.org/wikipedia/en/3/31/Mekdela_Amba_University_logo.jpg" alt="Logo" style={{ width: "50px", height: "50px", borderRadius: "50%", border: "2px solid #ffdd57", background: 'white' }} />
          <div>
            <h1 style={{ margin: 0, fontSize: "1.2rem" }}>{t.university}</h1>
            <p style={{ margin: 0, fontSize: "0.7rem", color: '#ffdd57' }}>{t.cafeteriaSystem}</p>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <div style={{ fontSize: '0.75rem', textAlign: 'right', color: '#ffdd57', fontFamily: 'monospace' }}>
            <div>{currentTime.toLocaleTimeString()}</div>
            <div>🇪🇹 {ethiopianTime}</div>
          </div>
          <button onClick={toggleLanguage} style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid #ffdd57', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer', color: 'white' }}>{language === 'en' ? 'አማ' : 'EN'}</button>
          <button onClick={toggleTheme} style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid #ffdd57', padding: '5px 10px', borderRadius: '5px', cursor: 'pointer', color: 'white' }}>{theme === 'light' ? '🌙' : '☀️'}</button>
        </div>
      </header>

      {/* Main Layout with LEFT SIDEBAR */}
      <div style={{ display: 'flex', flex: 1 }}>
        {/* LEFT SIDEBAR */}
        <aside style={{
          width: '280px',
          backgroundColor: currentTheme.sidebarBg,
          borderRight: `1px solid ${currentTheme.cardBorder}`,
          display: 'flex',
          flexDirection: 'column',
          minHeight: 'calc(100vh - 80px)'
        }}>
          <div style={{ padding: '20px', borderBottom: `1px solid ${currentTheme.cardBorder}`, textAlign: 'center' }}>
            <div style={{
              background: 'linear-gradient(135deg, #003366, #00509d)',
              color: 'white',
              padding: '15px',
              borderRadius: '12px'
            }}>
              <div style={{ fontSize: '1.8rem' }}>👤</div>
              <div style={{ fontWeight: 'bold', marginTop: '5px' }}>{user.username}</div>
              <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', opacity: 0.9 }}>{user.role}</div>
            </div>
          </div>

          <nav style={{ flex: 1, padding: '10px 0' }}>
            {user.role === 'admin' && (
              <>
                <Link to="/admin" style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 20px',
                  textDecoration: 'none',
                  color: currentTheme.mainText,
                  transition: 'all 0.3s ease',
                  borderLeft: '3px solid transparent'
                }} onMouseEnter={(e) => { e.target.style.backgroundColor = currentTheme.sidebarHover; e.target.style.borderLeftColor = '#ffdd57'; }} onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.borderLeftColor = 'transparent'; }}>
                  <span style={{ fontSize: '1.2rem' }}>👨‍💼</span> {t.adminDashboard}
                </Link>
              </>
            )}
            
            {user.role === 'student' && (
              <>
                <Link to="/student/menu" style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 20px',
                  textDecoration: 'none',
                  color: currentTheme.mainText,
                  transition: 'all 0.3s ease',
                  borderLeft: '3px solid transparent'
                }} onMouseEnter={(e) => { e.target.style.backgroundColor = currentTheme.sidebarHover; e.target.style.borderLeftColor = '#ffdd57'; }} onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.borderLeftColor = 'transparent'; }}>
                  <span style={{ fontSize: '1.2rem' }}>📋</span> {t.viewMenu}
                </Link>
                
                <Link to="/student/feedback" style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 20px',
                  textDecoration: 'none',
                  color: currentTheme.mainText,
                  transition: 'all 0.3s ease',
                  borderLeft: '3px solid transparent'
                }} onMouseEnter={(e) => { e.target.style.backgroundColor = currentTheme.sidebarHover; e.target.style.borderLeftColor = '#ffdd57'; }} onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.borderLeftColor = 'transparent'; }}>
                  <span style={{ fontSize: '1.2rem' }}>✍️</span> {t.submitFeedback}
                </Link>
              </>
            )}
            
            {user.role === 'staff' && (
              <>
                <Link to="/staff/inventory" style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 20px',
                  textDecoration: 'none',
                  color: currentTheme.mainText,
                  transition: 'all 0.3s ease',
                  borderLeft: '3px solid transparent'
                }} onMouseEnter={(e) => { e.target.style.backgroundColor = currentTheme.sidebarHover; e.target.style.borderLeftColor = '#ffdd57'; }} onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.borderLeftColor = 'transparent'; }}>
                  <span style={{ fontSize: '1.2rem' }}>📦</span> Inventory
                </Link>
                
                <Link to="/staff/notifications" style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 20px',
                  textDecoration: 'none',
                  color: currentTheme.mainText,
                  transition: 'all 0.3s ease',
                  borderLeft: '3px solid transparent'
                }} onMouseEnter={(e) => { e.target.style.backgroundColor = currentTheme.sidebarHover; e.target.style.borderLeftColor = '#ffdd57'; }} onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.borderLeftColor = 'transparent'; }}>
                  <span style={{ fontSize: '1.2rem' }}>🔔</span> Notifications
                </Link>
              </>
            )}
          </nav>

          <div style={{ padding: '20px', borderTop: `1px solid ${currentTheme.cardBorder}` }}>
            <button onClick={handleLogout} style={{
              width: '100%',
              background: '#e63946',
              color: 'white',
              border: 'none',
              padding: '12px',
              borderRadius: '8px',
              fontWeight: 'bold',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              transition: 'background 0.3s'
            }} onMouseEnter={(e) => e.target.style.background = '#c72535'} onMouseLeave={(e) => e.target.style.background = '#e63946'}>
              <span>🚪</span> {t.logout}
            </button>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main style={{ 
          flex: 1,
          padding: '30px',
          overflowY: 'auto',
          backgroundColor: currentTheme.mainBg
        }}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Navigate to={user.role === 'admin' ? '/admin' : user.role === 'student' ? '/student' : '/staff'} />} />
              <Route path="/home" element={<Home />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/contact" element={<Contact />} />
            
            {/* Admin Routes */}
            <Route path="/admin" element={<Admin />}>
              <Route index element={
                <div style={{ padding: '40px', textAlign: 'center', backgroundColor: currentTheme.cardBg, borderRadius: '12px', boxShadow: currentTheme.cardShadow }}>
                  <h2 style={{ color: currentTheme.mainText }}>{t.adminWelcome}</h2>
                </div>
              } />
            </Route>
            <Route path="/admin/menu" element={<AdminMenu menu={menu} setMenu={setMenu} />} />
            <Route path="/admin/feedback" element={<AdminFeedback feedback={feedback} />} />
            <Route path="/admin/inventory" element={<AdminInventory inventory={inventory} setInventory={setInventory} />} />
            <Route path="/admin/notifications" element={<AdminNotifications notifications={notifications} setNotifications={setNotifications} />} />
            <Route path="/admin/users" element={<UserManagement />} />
            <Route path="/admin/viewusers" element={<AdminViewUsers />} />
            <Route path="/admin/menuadmin" element={<MenuAdmin />} />
            <Route path="/admin/reports" element={<InventoryReports />} />
            <Route path="/admin/srs" element={<SRS />} />
            
            {/* Student Routes */}
            <Route path="/student" element={<Student />}>
              <Route index element={
                <div style={{ padding: '40px', textAlign: 'center', backgroundColor: currentTheme.cardBg, borderRadius: '12px', boxShadow: currentTheme.cardShadow }}>
                  <h2 style={{ color: currentTheme.mainText }}>{t.studentWelcome}</h2>
                  <p style={{ marginTop: '20px' }}>Select <strong>View Menu</strong> or <strong>Submit Feedback</strong> from the left menu.</p>
                </div>
              } />
            </Route>
            <Route path="/student/menu" element={<StudentMenu menu={menu} setMenu={setMenu} />} />
            <Route path="/student/feedback" element={<StudentFeedback feedback={feedback} setFeedback={setFeedback} />} />
            
            {/* Staff Routes */}
            <Route path="/staff" element={<Staff />}>
              <Route index element={
                <div style={{ padding: '40px', textAlign: 'center', backgroundColor: currentTheme.cardBg, borderRadius: '12px', boxShadow: currentTheme.cardShadow }}>
                  <h2 style={{ color: currentTheme.mainText }}>{t.staffWelcome}</h2>
                </div>
              } />
            </Route>
            <Route path="/staff/inventory" element={<StaffInventory inventory={inventory} setInventory={setInventory} />} />
            <Route path="/staff/notifications" element={<StaffNotifications notifications={notifications} />} />
            <Route path="/staff/users" element={<StudentUsers />} />
            
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </Routes>
          
          <footer style={{ marginTop: '60px', textAlign: 'center', opacity: 0.6, fontSize: '0.8rem', paddingBottom: '20px' }}>
            {t.footer}
          </footer>
        </main>
      </div>
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'en');
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      <ThemeContext.Provider value={{ theme, setTheme }}>
        <DataProvider>
          <AuthProvider>
            <AppContent />
          </AuthProvider>
        </DataProvider>
      </ThemeContext.Provider>
    </LanguageContext.Provider>
  );
}

export default App;