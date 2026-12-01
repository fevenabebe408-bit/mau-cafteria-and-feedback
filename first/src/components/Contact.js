function Contact() {
  const handleCopyEmail = () => {
    navigator.clipboard.writeText("EFF4312@mau.edu.et");
    alert("📧 Email copied to clipboard!");
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText("+251-98648-1821");
    alert("📱 Number copied to clipboard!");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✨ Message sent! We'll get back to you soon.");
  };

  return (
    <>
      <style>{`
        :root {
            --mau-blue: #0099cc;
            --mau-dark-blue: #003366;
            --mau-gold: #f1c40f;
            --mau-red: #e74c3c;
            --light-bg: #f4f7f6;
            --white: #ffffff;
            --text: #333;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            margin: 0;
            padding: 0;
            background-color: var(--light-bg);
            color: var(--text);
            padding-bottom: 60px;
        }

        /* Header & Logo */
        header {
            background-color: var(--mau-dark-blue);
            color: white;
            padding: 1.5em 1em;
            text-align: center;
            border-bottom: 4px solid var(--mau-gold);
        }

        .logo-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 10px;
        }

        header img.logo {
            max-height: 100px;
            width: auto;
            background: white;
            padding: 5px;
            border-radius: 50%;
        }

        header h1 {
            margin: 0;
            font-size: 1.8em;
            letter-spacing: 1px;
        }

        /* Navigation */
        nav {
            background-color: var(--mau-blue);
            position: sticky;
            top: 0;
            z-index: 1000;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }

        nav ul {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
        }

        nav ul li a, nav ul li select {
            color: white;
            text-decoration: none;
            padding: 15px 20px;
            display: block;
            font-weight: bold;
            transition: background 0.3s;
            border: none;
            background: transparent;
            font-size: 1em;
            cursor: pointer;
        }

        nav ul li a:hover, nav ul li a.active-link {
            background-color: rgba(255, 255, 255, 0.2);
            color: var(--mau-gold);
        }

        /* Main Content */
        main {
            max-width: 1200px;
            margin: 20px auto;
            padding: 0 20px;
        }

        section {
            display: none;
            background: var(--white);
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.05);
            margin-bottom: 30px;
            animation: fadeIn 0.5s;
        }

        section.active { display: block; }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        h2 {
            color: var(--mau-dark-blue);
            border-bottom: 3px solid var(--mau-gold);
            padding-bottom: 10px;
            margin-top: 0;
        }

        /* Cards & Grids */
        .dashboard-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 20px;
            margin: 20px 0;
        }

        .card {
            background: #fff;
            padding: 20px;
            border-radius: 10px;
            border-left: 5px solid var(--mau-blue);
            box-shadow: 0 2px 8px rgba(0,0,0,0.1);
            transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .card:hover {
            transform: translateY(-4px);
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
        }

        .stat-card {
            text-align: center;
            padding: 20px;
            color: white;
            border-radius: 10px;
        }

        /* Menu Styling */
        .menu-category {
            margin-bottom: 25px;
            padding: 15px;
            background: #f9f9f9;
            border-radius: 8px;
        }

        .menu-item {
            display: flex;
            justify-content: space-between;
            padding: 10px 0;
            border-bottom: 1px dashed #ccc;
        }

        .badge {
            padding: 4px 10px;
            border-radius: 20px;
            font-size: 0.8em;
            font-weight: bold;
        }
        .badge-success { background: #27ae60; color: white; }
        .badge-info { background: #3498db; color: white; }
        .badge-warning { background: #f39c12; color: white; }

        /* Forms */
        .form-container {
            max-width: 600px;
            margin: 0 auto;
            background: var(--white);
            padding: 25px;
            border-radius: 12px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        }

        .form-group { margin-bottom: 15px; }
        label { display: block; margin-bottom: 5px; font-weight: bold; }
        input, select, textarea {
            width: 100%;
            padding: 12px;
            border: 1px solid #ddd;
            border-radius: 5px;
            box-sizing: border-box;
            font-family: inherit;
        }
        input:focus, select:focus, textarea:focus {
            outline: none;
            border-color: var(--mau-blue);
            box-shadow: 0 0 0 2px rgba(0,153,204,0.2);
        }

        .btn {
            background: var(--mau-blue);
            color: white;
            border: none;
            padding: 12px 25px;
            border-radius: 5px;
            cursor: pointer;
            font-weight: bold;
            transition: 0.3s;
            display: inline-block;
            text-align: center;
            text-decoration: none;
        }

        .btn:hover { background: var(--mau-dark-blue); transform: translateY(-2px); }
        .btn-success { background: #27ae60; }
        .btn-outline {
            background: transparent;
            border: 1px solid var(--mau-blue);
            color: var(--mau-blue);
        }
        .btn-outline:hover {
            background: var(--mau-blue);
            color: white;
        }

        /* Footer */
        footer {
            background: var(--mau-dark-blue);
            color: white;
            text-align: center;
            padding: 15px 0;
            position: fixed;
            bottom: 0;
            width: 100%;
        }

        /* Table */
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { padding: 12px; border: 1px solid #eee; text-align: left; }
        th { background: #f2f2f2; color: var(--mau-dark-blue); }

        .demo-notice {
            background: #fff3cd;
            border: 1px solid #ffeeba;
            padding: 15px;
            border-radius: 5px;
            margin-bottom: 20px;
            font-size: 0.9em;
        }

        /* Contact page additional styles */
        .contact-header {
            text-align: center;
            margin-bottom: 2rem;
        }
        .contact-header h1 {
            color: var(--mau-dark-blue);
            font-size: 2rem;
            margin-bottom: 0.5rem;
        }
        .contact-header p {
            color: #555;
            max-width: 600px;
            margin: 0 auto;
        }
        .card-icon {
            font-size: 2.5rem;
            margin-bottom: 0.75rem;
        }
        .contact-detail {
            font-weight: bold;
            color: var(--mau-dark-blue);
            margin: 0.5rem 0 0.25rem;
        }
        .response-time {
            font-size: 0.8rem;
            color: #777;
            margin-bottom: 1rem;
        }
        .emergency-card {
            background: linear-gradient(135deg, var(--mau-red), #c0392b);
            border-radius: 12px;
            padding: 1.25rem;
            display: flex;
            align-items: center;
            gap: 1rem;
            color: white;
            margin: 2rem 0;
        }
        .emergency-icon {
            font-size: 2rem;
        }
        .emergency-info strong {
            font-size: 1rem;
        }
        .emergency-number {
            font-weight: bold;
            display: inline-block;
            margin-top: 0.25rem;
        }
        .hours-section {
            background: var(--white);
            border-radius: 12px;
            padding: 1.5rem;
            margin: 1.5rem 0;
            box-shadow: 0 2px 6px rgba(0,0,0,0.05);
        }
        .hours-section h3 {
            margin-top: 0;
            color: var(--mau-dark-blue);
        }
        .hour-row {
            display: flex;
            justify-content: space-between;
            padding: 0.6rem 0;
            border-bottom: 1px solid #eee;
        }
        .day {
            font-weight: 500;
        }
        .time {
            color: var(--mau-dark-blue);
            font-weight: 500;
        }
        .closed {
            color: var(--mau-red);
        }
        .social-section {
            text-align: center;
            margin: 2rem 0;
        }
        .social-label {
            font-weight: 500;
            margin-bottom: 1rem;
            color: #555;
        }
        .social-buttons {
            display: flex;
            justify-content: center;
            gap: 1rem;
            flex-wrap: wrap;
        }
        .social-link {
            background: var(--white);
            padding: 0.5rem 1.2rem;
            border-radius: 30px;
            text-decoration: none;
            color: var(--mau-dark-blue);
            font-weight: 500;
            border: 1px solid #ddd;
            transition: all 0.2s;
        }
        .social-link:hover {
            border-color: var(--mau-blue);
            background: var(--mau-blue);
            color: white;
            transform: translateY(-2px);
        }
        .contact-footer {
            text-align: center;
            margin-top: 2rem;
            padding-top: 1rem;
            border-top: 1px solid #ddd;
            color: #777;
            font-size: 0.85rem;
        }
        @media (max-width: 768px) {
            .hour-row {
                flex-direction: column;
                gap: 0.25rem;
            }
            .emergency-card {
                flex-direction: column;
                text-align: center;
            }
        }
      `}</style>

      <main>
        {/* Header Section */}
        <div className="contact-header">
          <div className="badge badge-info" style={{ display: 'inline-block', marginBottom: '1rem' }}>📬 Get in Touch</div>
          <h1>We'd Love to Hear<br />From You</h1>
          <p>
            Whether you have a question, feedback, or just want to say hello — 
            we're here and ready to help.
          </p>
        </div>

        {/* Contact Cards using dashboard-grid and card classes */}
        <div className="dashboard-grid">
          <div className="card">
            <div className="card-icon">✉️</div>
            <h3>Email Us</h3>
            <p className="contact-detail">EFF4312@mau.edu.et</p>
            <p className="response-time">Usually replies within 24 hours</p>
            <button className="btn" onClick={handleCopyEmail}>
              Copy Email
            </button>
          </div>

          <div className="card">
            <div className="card-icon">📞</div>
            <h3>Call Us</h3>
            <p className="contact-detail">+251-98648-1821</p>
            <p className="response-time">Mon-Fri, 8am - 5pm</p>
            <button className="btn" onClick={handleCopyPhone}>
              Copy Number
            </button>
          </div>

          <div className="card">
            <div className="card-icon">📍</div>
            <h3>Visit Us</h3>
            <p className="contact-detail">Mekdela Amba University</p>
            <p className="response-time">Main Campus, Ethiopia</p>
            <a 
              href="https://maps.google.com/?q=Mekdela+Amba+University+Ethiopia" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn"
            >
              Open in Maps →
            </a>
          </div>
        </div>

        {/* Quick Contact Form */}
        <div className="form-container">
          <h3 style={{ textAlign: 'center', marginBottom: '1rem', color: 'var(--mau-dark-blue)' }}>📝 Send Us a Message</h3>
          <p style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#555' }}>Fill out the form below and we'll get back to you as soon as possible</p>
          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <input type="text" placeholder="Your name" className="form-input" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your email" className="form-input" required />
              </div>
            </div>
            <div className="form-group">
              <input type="text" placeholder="Subject" className="form-input" required />
            </div>
            <div className="form-group">
              <textarea placeholder="Your message..." rows="4" className="form-textarea" required></textarea>
            </div>
            <button type="submit" className="btn" style={{ width: '100%' }}>
              Send Message ✨
            </button>
          </form>
        </div>

        {/* Office Hours */}
        <div className="hours-section">
          <h3>🕒 Office Hours</h3>
          <div className="hour-row">
            <span className="day">Monday - Thursday</span>
            <span className="time">8:00 AM – 5:00 PM</span>
          </div>
          <div className="hour-row">
            <span className="day">Friday</span>
            <span className="time">8:00 AM – 1:00 PM</span>
          </div>
          <div className="hour-row">
            <span className="day">Saturday - Sunday</span>
            <span className="time closed">Closed</span>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="emergency-card">
          <div className="emergency-icon">🚨</div>
          <div className="emergency-info">
            <strong>Emergency Support (24/7)</strong>
            <p>For urgent cafeteria issues outside business hours, contact campus security</p>
            <span className="emergency-number">📞 +251-911-234567</span>
          </div>
        </div>

        {/* Social Media */}
        <div className="social-section">
          <p className="social-label">Connect with us on social media</p>
          <div className="social-buttons">
            <a href="#" className="social-link">📘 Facebook</a>
            <a href="#" className="social-link">📸 Instagram</a>
            <a href="#" className="social-link">🐦 Twitter</a>
            <a href="#" className="social-link">💼 LinkedIn</a>
          </div>
        </div>

        {/* Footer Note */}
        <div className="contact-footer">
          <p>💚 We reply to every message — even if it takes a little time</p>
        </div>
      </main>
    </>
  );
}

export default Contact;