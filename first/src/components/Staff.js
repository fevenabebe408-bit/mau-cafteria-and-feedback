import { Link, Outlet } from 'react-router-dom';
import { useData } from './DataContext';
import { useAuth } from './AuthContext';
import { useState, useEffect, useRef } from 'react';
import jsQR from 'jsqr';

function Staff() {
  const { menu, notifications, inventory, setNotifications } = useData();
  const { user } = useAuth();
  const [showScanner, setShowScanner] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [scanInput, setScanInput] = useState('');
  const [scanning, setScanning] = useState(false);
  const videoRef = useRef(null);
  const audioContext = useRef(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [lastScanned, setLastScanned] = useState('');
  const [scanCooldown, setScanCooldown] = useState(false);
  const animationRef = useRef(null);

  // Initialize audio context for sounds
  useEffect(() => {
    const initAudio = () => {
      if (audioContext.current && audioContext.current.state === 'suspended') {
        audioContext.current.resume();
      }
    };
    
    document.addEventListener('click', initAudio);
    
    audioContext.current = new (window.AudioContext || window.webkitAudioContext)();
    
    return () => {
      if (audioContext.current) {
        audioContext.current.close();
      }
      document.removeEventListener('click', initAudio);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  // Play success sound (happy tone)
  const playSuccessSound = () => {
    if (!soundEnabled) return;
    if (!audioContext.current) return;
    
    try {
      if (audioContext.current.state === 'suspended') {
        audioContext.current.resume();
      }
      
      const now = audioContext.current.currentTime;
      const oscillator = audioContext.current.createOscillator();
      const gainNode = audioContext.current.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.current.destination);
      
      oscillator.frequency.value = 523.25;
      gainNode.gain.value = 0.3;
      
      oscillator.start();
      gainNode.gain.exponentialRampToValueAtTime(0.00001, now + 0.8);
      
      oscillator.frequency.setValueAtTime(523.25, now);
      oscillator.frequency.setValueAtTime(659.25, now + 0.2);
      oscillator.frequency.setValueAtTime(783.99, now + 0.4);
      
      oscillator.stop(now + 0.8);
    } catch (error) {
      console.log('Audio not supported', error);
    }
  };

  // Play error sound (sad/alert tone)
  const playErrorSound = () => {
    if (!soundEnabled) return;
    if (!audioContext.current) return;
    
    try {
      if (audioContext.current.state === 'suspended') {
        audioContext.current.resume();
      }
      
      const now = audioContext.current.currentTime;
      const oscillator = audioContext.current.createOscillator();
      const gainNode = audioContext.current.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.current.destination);
      
      oscillator.frequency.value = 440;
      gainNode.gain.value = 0.4;
      
      oscillator.start();
      gainNode.gain.exponentialRampToValueAtTime(0.00001, now + 0.5);
      
      oscillator.frequency.setValueAtTime(440, now);
      oscillator.frequency.setValueAtTime(349.23, now + 0.2);
      oscillator.frequency.setValueAtTime(293.66, now + 0.4);
      
      oscillator.stop(now + 0.5);
    } catch (error) {
      console.log('Audio not supported', error);
    }
  };

  // Play notification sound (alert tone)
  const playNotificationSound = () => {
    if (!soundEnabled) return;
    if (!audioContext.current) return;
    
    try {
      if (audioContext.current.state === 'suspended') {
        audioContext.current.resume();
      }
      
      const now = audioContext.current.currentTime;
      const oscillator = audioContext.current.createOscillator();
      const gainNode = audioContext.current.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.current.destination);
      
      oscillator.frequency.value = 880;
      gainNode.gain.value = 0.3;
      
      oscillator.start();
      
      gainNode.gain.setValueAtTime(0.3, now);
      gainNode.gain.exponentialRampToValueAtTime(0.00001, now + 0.15);
      
      gainNode.gain.setValueAtTime(0.3, now + 0.2);
      gainNode.gain.exponentialRampToValueAtTime(0.00001, now + 0.35);
      
      oscillator.stop(now + 0.35);
    } catch (error) {
      console.log('Audio not supported', error);
    }
  };

  // Play scan sound (short beep when QR is detected)
  const playScanSound = () => {
    if (!soundEnabled) return;
    if (!audioContext.current) return;
    
    try {
      if (audioContext.current.state === 'suspended') {
        audioContext.current.resume();
      }
      
      const now = audioContext.current.currentTime;
      const oscillator = audioContext.current.createOscillator();
      const gainNode = audioContext.current.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.current.destination);
      
      oscillator.frequency.value = 1000;
      gainNode.gain.value = 0.2;
      
      oscillator.start();
      gainNode.gain.exponentialRampToValueAtTime(0.00001, now + 0.1);
      oscillator.stop(now + 0.1);
    } catch (error) {
      console.log('Audio not supported', error);
    }
  };

  const startScanner = async () => {
    setShowScanner(true);
    setScanning(true);
    setScanResult(null);
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        
        // Start scanning frames
        scanQRCode();
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      playErrorSound();
      alert('Unable to access camera. Please check permissions.');
      setShowScanner(false);
      setScanning(false);
    }
  };

  const scanQRCode = () => {
    if (!videoRef.current || !scanning) return;
    
    const video = videoRef.current;
    
    if (video.readyState === video.HAVE_ENOUGH_DATA) {
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      
      const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
      
      const code = jsQR(imageData.data, imageData.width, imageData.height, {
        inversionAttempts: "dontInvert",
      });
      
      if (code && !scanCooldown) {
        const scannedText = code.data;
        
        if (lastScanned !== scannedText) {
          setLastScanned(scannedText);
          playScanSound();
          processScan(scannedText);
          setScanCooldown(true);
          setTimeout(() => setScanCooldown(false), 2000);
        }
      }
    }
    
    animationRef.current = requestAnimationFrame(scanQRCode);
  };

  const stopScanner = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    setShowScanner(false);
    setScanning(false);
    setLastScanned('');
  };

  const processScan = (scannedText) => {
    let scannedItem = scannedText;
    let scannedQuantity = 1;
    
    if (scannedText.includes(':')) {
      const parts = scannedText.split(':');
      scannedItem = parts[0];
      scannedQuantity = parseInt(parts[1]) || 1;
    }
    
    const existingItem = inventory.find(item => 
      item.item.toLowerCase() === scannedItem.toLowerCase()
    );
    
    if (existingItem) {
      const newQuantity = Math.max(0, existingItem.quantity - scannedQuantity);
      
      if (newQuantity >= 0) {
        updateInventoryItem(existingItem, newQuantity, scannedQuantity);
        playSuccessSound();
        
        const notification = {
          id: Date.now(),
          message: `✅ Student scanned: ${scannedItem} (${scannedQuantity} item${scannedQuantity > 1 ? 's' : ''}) - Remaining: ${newQuantity}`,
          timestamp: new Date().toISOString(),
          type: 'success',
          read: false
        };
        setNotifications(prev => [notification, ...prev]);
        
        setScanResult({
          success: true,
          message: `Successfully processed ${scannedQuantity} x ${scannedItem}!`,
          remaining: newQuantity
        });
        
        setTimeout(() => {
          stopScanner();
          setTimeout(() => setScanResult(null), 3000);
        }, 2000);
      } else {
        playErrorSound();
        setScanResult({
          success: false,
          message: `Insufficient stock! ${scannedItem} remaining: ${existingItem.quantity}`,
          remaining: existingItem.quantity
        });
        setTimeout(() => setScanResult(null), 3000);
      }
    } else {
      playErrorSound();
      
      const notification = {
        id: Date.now(),
        message: `❌ Scan failed: "${scannedItem}" not found in inventory`,
        timestamp: new Date().toISOString(),
        type: 'error',
        read: false
      };
      setNotifications(prev => [notification, ...prev]);
      
      setScanResult({
        success: false,
        message: `"${scannedItem}" not found in inventory!`,
        remaining: null
      });
      
      setTimeout(() => setScanResult(null), 3000);
    }
  };

  const handleManualScan = () => {
    if (scanInput.trim()) {
      playScanSound();
      processScan(scanInput.trim());
      setScanInput('');
    }
  };

  const updateInventoryItem = async (item, newQuantity, deductedAmount) => {
    try {
      const API_URL = process.env.REACT_APP_API_URL || '';
      const res = await fetch(`${API_URL}/api/inventory/${item.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: newQuantity }),
      });
      
      if (res.ok) {
        if (window.updateInventory) {
          window.updateInventory(item.id, newQuantity);
        }
        
        if (newQuantity < 10 && newQuantity > 0) {
          playNotificationSound();
          const lowStockNotification = {
            id: Date.now(),
            message: `⚠️ Warning: ${item.item} stock is low! Remaining: ${newQuantity}`,
            timestamp: new Date().toISOString(),
            type: 'warning',
            read: false
          };
          setNotifications(prev => [lowStockNotification, ...prev]);
        } else if (newQuantity === 0) {
          playNotificationSound();
          const outOfStockNotification = {
            id: Date.now(),
            message: `❌ Warning: ${item.item} is out of stock!`,
            timestamp: new Date().toISOString(),
            type: 'warning',
            read: false
          };
          setNotifications(prev => [outOfStockNotification, ...prev]);
        }
      }
    } catch (error) {
      console.error('Failed to update inventory:', error);
      playErrorSound();
    }
  };

  const toggleSound = () => {
    setSoundEnabled(!soundEnabled);
    if (!soundEnabled && audioContext.current) {
      playNotificationSound();
    }
  };

  // Quick items for faster processing
  const quickItems = [
    { name: 'Pizza', quantity: 1 },
    { name: 'Burger', quantity: 1 },
    { name: 'Coffee', quantity: 1 },
    { name: 'Tea', quantity: 1 },
    { name: 'Pasta', quantity: 1 },
    { name: 'Rice', quantity: 1 },
  ];

  return (
    <div style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
        <h2 style={{ color: '#2c3e50', marginBottom: '10px' }}>🍽️ Cafeteria Staff Dashboard</h2>
        <button
          onClick={toggleSound}
          style={{
            padding: '8px 16px',
            backgroundColor: soundEnabled ? '#4CAF50' : '#f44336',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          {soundEnabled ? '🔊 Sound On' : '🔇 Sound Off'}
        </button>
      </div>
      
      <p style={{ marginBottom: '1rem', color: '#475569', fontSize: '16px' }}>
        Welcome, {user?.username || 'Cafeteria Staff'}. Manage inventory, scan student QR codes, and handle notifications.
      </p>

      {/* QR Scanner Section */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '15px',
        padding: '20px',
        marginBottom: '20px',
        color: 'white'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <h3 style={{ margin: 0, color: 'white' }}>📱 Student QR Scanner</h3>
            <p style={{ margin: '5px 0 0', opacity: 0.9 }}>Scan student QR codes to process meal requests</p>
          </div>
          {!showScanner ? (
            <button
              onClick={startScanner}
              style={{
                padding: '12px 24px',
                backgroundColor: '#4CAF50',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 'bold',
                transition: 'transform 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
            >
              📷 Start Scanner
            </button>
          ) : (
            <button
              onClick={stopScanner}
              style={{
                padding: '12px 24px',
                backgroundColor: '#f44336',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontSize: '16px',
                fontWeight: 'bold'
              }}
            >
              ❌ Close Scanner
            </button>
          )}
        </div>

        {showScanner && (
          <div style={{ marginTop: '20px' }}>
            <div style={{
              position: 'relative',
              width: '100%',
              maxWidth: '500px',
              margin: '0 auto',
              backgroundColor: '#000',
              borderRadius: '10px',
              overflow: 'hidden'
            }}>
              <video
                ref={videoRef}
                style={{
                  width: '100%',
                  height: 'auto',
                  transform: 'scaleX(-1)'
                }}
                playsInline
                autoPlay
              />
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '200px',
                height: '200px',
                border: '2px solid #4CAF50',
                borderRadius: '10px',
                boxShadow: '0 0 0 9999px rgba(0,0,0,0.5)',
                pointerEvents: 'none',
                animation: 'pulse 1.5s infinite'
              }} />
            </div>
            <p style={{ textAlign: 'center', marginTop: '10px', fontSize: '14px' }}>
              Position QR code in the green square
            </p>
          </div>
        )}

        {/* Quick Items */}
        <div style={{ marginTop: '20px' }}>
          <p style={{ marginBottom: '10px', fontSize: '14px' }}>
            <strong>⚡ Quick Items:</strong> Click to process common items:
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {quickItems.map((item, index) => (
              <button
                key={index}
                onClick={() => {
                  playScanSound();
                  processScan(item.name);
                }}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#2196F3',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  transition: 'transform 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        {/* Manual entry fallback */}
        <div style={{ marginTop: '20px' }}>
          <p style={{ marginBottom: '10px', fontSize: '14px' }}>
            <strong>📝 Manual Entry:</strong> Enter item name or code manually:
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <input
              type="text"
              placeholder="Enter item name (e.g., Pizza or Pizza:2)"
              value={scanInput}
              onChange={(e) => setScanInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleManualScan()}
              style={{
                flex: 1,
                padding: '10px',
                borderRadius: '5px',
                border: '1px solid #ddd',
                fontSize: '14px',
                color: '#333'
              }}
            />
            <button
              onClick={handleManualScan}
              style={{
                padding: '10px 20px',
                backgroundColor: '#2196F3',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              Process
            </button>
          </div>
        </div>

        {scanResult && (
          <div style={{
            marginTop: '20px',
            padding: '15px',
            borderRadius: '10px',
            backgroundColor: scanResult.success ? '#4CAF50' : '#f44336',
            animation: 'slideIn 0.3s ease-out'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '24px' }}>{scanResult.success ? '✅' : '❌'}</span>
              <div>
                <strong>{scanResult.message}</strong>
                {scanResult.remaining !== undefined && (
                  <div style={{ fontSize: '14px', marginTop: '5px' }}>
                    Remaining stock: {scanResult.remaining}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <nav style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '0.75rem',
        justifyContent: 'center',
        background: '#ecfdf5',
        borderRadius: '10px',
        padding: '1rem',
        marginBottom: '1.5rem'
      }}>
        <Link to="/staff/inventory" className="btn btn-primary" style={navButtonStyle}>📦 Inventory</Link>
        <Link to="/staff/notifications" className="btn btn-primary" style={navButtonStyle}>🔔 Notifications</Link>
        <Link to="/staff/users" className="btn btn-primary" style={navButtonStyle}>👥 View Users</Link>
        <button onClick={startScanner} style={{...navButtonStyle, background: '#764ba2'}}>📱 Scan QR</button>
      </nav>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.5rem',
        marginBottom: '1.5rem'
      }}>
        <div style={cardStyle('#f0f9ff', '#bae6fd')}>
          <h3 style={{ margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            📊 Inventory Overview
          </h3>
          <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '10px 0' }}>
            {inventory.length} tracked items
          </p>
          <ul style={{ margin: '10px 0 0', paddingLeft: '1.25rem' }}>
            {inventory.slice(0, 3).map((item, i) => (
              <li key={i}>
                <strong>{item.item}:</strong> {item.quantity} units
                {item.quantity < 10 && <span style={{ color: '#e74c3c', marginLeft: '5px' }}>⚠️</span>}
              </li>
            ))}
            {inventory.length > 3 && <li>...</li>}
          </ul>
        </div>

        <div style={cardStyle('#ecfdf5', '#bbf7d0')}>
          <h3 style={{ margin: '0 0 10px' }}>🔔 Recent Notifications</h3>
          <p>{notifications.length} total</p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            {notifications.slice(0, 3).map((note, i) => (
              <li key={i} style={{
                color: note.type === 'success' ? '#27ae60' : note.type === 'error' ? '#e74c3c' : '#333',
                marginBottom: '5px'
              }}>
                {note.message || note}
              </li>
            ))}
            {notifications.length > 3 && <li>...</li>}
          </ul>
        </div>

        <div style={cardStyle('#fef9c3', '#fde68a')}>
          <h3 style={{ margin: '0 0 10px' }}>🍽️ Today's Menu</h3>
          <div style={{ marginTop: '10px' }}>
            <p><strong>Breakfast:</strong> {menu.breakfast?.items?.join(', ') || 'N/A'}</p>
            <p><strong>Lunch:</strong> {menu.lunch?.items?.join(', ') || 'N/A'}</p>
            <p><strong>Dinner:</strong> {menu.dinner?.items?.join(', ') || 'N/A'}</p>
          </div>
        </div>
      </div>

      <style>
        {`
          @keyframes slideIn {
            from {
              transform: translateY(-20px);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }
          
          @keyframes pulse {
            0% {
              transform: translate(-50%, -50%) scale(1);
              opacity: 1;
            }
            50% {
              transform: translate(-50%, -50%) scale(1.05);
              opacity: 0.8;
            }
            100% {
              transform: translate(-50%, -50%) scale(1);
              opacity: 1;
            }
          }
        `}
      </style>

      <Outlet />
    </div>
  );
}

const navButtonStyle = {
  padding: '10px 20px',
  backgroundColor: '#2c3e50',
  color: 'white',
  textDecoration: 'none',
  borderRadius: '8px',
  transition: 'all 0.3s',
  border: 'none',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: '500'
};

const cardStyle = (bgColor, borderColor) => ({
  background: bgColor,
  padding: '1.25rem',
  borderRadius: '14px',
  border: `1px solid ${borderColor}`,
  transition: 'transform 0.2s',
  cursor: 'pointer'
});

export default Staff;