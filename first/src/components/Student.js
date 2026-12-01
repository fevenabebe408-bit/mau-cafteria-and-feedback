import { Link, Outlet } from 'react-router-dom';
import { useData } from './DataContext';

function Student() {
  const { notifications } = useData();

  return (
    <div style={{ 
      display: 'flex', 
      gap: '2rem', 
      maxWidth: '1400px', 
      margin: '0 auto', 
      padding: '2rem 1.5rem',
      backgroundColor: '#f0f4f8',
      minHeight: '100vh'
    }}>
      
      {/* LEFT SIDEBAR */}
      <aside style={{ 
        width: '300px', 
        flexShrink: 0,
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
        height: 'fit-content',
        overflow: 'hidden'
      }}>
        {/* HEADER STYLE (Dark Navy Bar) */}
        <div style={{ 
          backgroundColor: '#2d3748',
          padding: '1.25rem',
          color: 'white',
          borderBottom: '1px solid rgba(255,255,255,0.1)'
        }}>
          <h3 style={{ 
            margin: 0, 
            fontSize: '1.1rem', 
            fontWeight: '500',
            textAlign: 'left'
          }}>
          </h3>
        </div>
        
     
          
      
      </aside>

      {/* RIGHT CONTENT AREA */}
      <div style={{ flex: 1 }}>
        {/* Notifications (Yellow Bar) */}
        <div style={{
          backgroundColor: '#fefcbf',
          border: '1px solid #faf089',
          borderRadius: '8px',
          padding: '1.5rem',
          marginBottom: '1.5rem',
          textAlign: 'center'
        }}>
          <h4 style={{ margin: '0 0 0.5rem 0', color: '#975a16', textAlign: 'left' }}>Notifications</h4>
          {notifications && notifications.length > 0 ? (
            notifications.map((n, index) => (
              <p key={index} style={{ color: '#975a16', margin: '5px 0', textAlign: 'left' }}>{n.message}</p>
            ))
          ) : (
            <p style={{ color: '#975a16', margin: 0, textAlign: 'left' }}>No new notifications</p>
          )}
        </div>

        {/* Dynamic Content */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '12px',
          padding: '2rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
          minHeight: '500px'
        }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

const navLinkStyle = {
  textDecoration: 'none',
  padding: '1rem 1.5rem',
  fontSize: '1rem',
  fontWeight: '500',
  color: '#4a5568',
  borderBottom: '1px solid #edf2f7',
  transition: 'background 0.2s',
  display: 'block'
};

export default Student;