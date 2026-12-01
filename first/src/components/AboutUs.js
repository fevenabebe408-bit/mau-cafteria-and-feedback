function AboutUs() {
  return (
    <>
      <style>{`
        /* ===== MAU DESIGN SYSTEM ===== */
        :root {
          --mau-blue: #0099cc;
          --mau-dark-blue: #003366;
          --mau-gold: #f1c40f;
          --mau-red: #e74c3c;
          --light-bg: #f4f7f6;
          --white: #ffffff;
          --text: #333;
          --shadow-sm: 0 2px 5px rgba(0,0,0,0.05);
          --shadow-md: 0 4px 12px rgba(0,0,0,0.08);
          --shadow-lg: 0 8px 24px rgba(0,0,0,0.12);
          --radius-md: 10px;
          --radius-lg: 16px;
        }

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background-color: var(--light-bg);
          color: var(--text);
          line-height: 1.5;
        }

        /* Utility Classes */
        .badge {
          display: inline-block;
          padding: 0.4rem 1rem;
          border-radius: 50px;
          font-size: 0.85rem;
          font-weight: 600;
        }
        .badge-info {
          background: rgba(0, 153, 204, 0.12);
          color: var(--mau-dark-blue);
        }
        .badge-success {
          background: #27ae60;
          color: white;
        }
        .badge-warning {
          background: #f39c12;
          color: white;
        }

        .btn {
          background: var(--mau-blue);
          color: white;
          border: none;
          padding: 0.7rem 1.6rem;
          border-radius: 40px;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s ease;
          display: inline-block;
          text-decoration: none;
        }
        .btn:hover {
          background: var(--mau-dark-blue);
          transform: translateY(-2px);
          box-shadow: var(--shadow-sm);
        }

        /* About Us Layout */
        .about-wrapper {
          max-width: 1200px;
          margin: 0 auto;
          padding: 3rem 1.5rem;
        }

        /* Hero Section */
        .hero-section {
          text-align: center;
          margin-bottom: 4rem;
          padding: 1rem;
        }
        .hero-title {
          font-size: 3rem;
          font-weight: 700;
          color: var(--mau-dark-blue);
          margin: 1rem 0;
          line-height: 1.2;
        }
        .highlight {
          color: var(--mau-blue);
          border-bottom: 3px solid var(--mau-gold);
          display: inline-block;
          padding-bottom: 4px;
        }
        .hero-description {
          font-size: 1.1rem;
          color: #555;
          max-width: 700px;
          margin: 0 auto;
        }

        /* Story Section (card style) */
        .story-section {
          display: flex;
          gap: 2rem;
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 2rem;
          margin-bottom: 3rem;
          box-shadow: var(--shadow-md);
          transition: transform 0.2s;
        }
        .story-section:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow-lg);
        }
        .story-image {
          flex: 1;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .image-placeholder {
          width: 200px;
          height: 200px;
          background: linear-gradient(135deg, #d9f0fa, #b0dfef);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 5rem;
          box-shadow: var(--shadow-sm);
        }
        .story-content {
          flex: 2;
        }
        .story-content h2 {
          color: var(--mau-dark-blue);
          border-bottom: 3px solid var(--mau-gold);
          padding-bottom: 0.5rem;
          margin-bottom: 1rem;
          display: inline-block;
        }
        .story-content p {
          margin-bottom: 1rem;
          color: #444;
        }

        /* Beliefs Section */
        .beliefs-section {
          margin-bottom: 3rem;
        }
        .beliefs-section h2 {
          text-align: center;
          color: var(--mau-dark-blue);
          border-bottom: 3px solid var(--mau-gold);
          display: inline-block;
          width: auto;
          margin: 0 auto 2rem auto;
          padding-bottom: 0.5rem;
        }
        .beliefs-section h2 {
          display: block;
          text-align: center;
        }
        .beliefs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.8rem;
        }
        .belief-card {
          background: var(--white);
          padding: 1.6rem;
          border-radius: var(--radius-md);
          text-align: center;
          border-top: 4px solid var(--mau-gold);
          box-shadow: var(--shadow-sm);
          transition: all 0.2s;
        }
        .belief-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-lg);
        }
        .belief-emoji {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }
        .belief-card h3 {
          color: var(--mau-dark-blue);
          margin-bottom: 0.5rem;
        }
        .belief-card p {
          color: #666;
          font-size: 0.9rem;
        }

        /* Features Section */
        .features-section {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 2rem;
          margin-bottom: 3rem;
          box-shadow: var(--shadow-md);
        }
        .features-section h2 {
          text-align: center;
          color: var(--mau-dark-blue);
          border-bottom: 3px solid var(--mau-gold);
          display: inline-block;
          width: auto;
          margin: 0 auto 2rem auto;
          padding-bottom: 0.5rem;
        }
        .features-section h2 {
          display: block;
        }
        .features-list {
          display: flex;
          flex-direction: column;
          gap: 1.2rem;
        }
        .feature-item {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
          padding: 0.8rem;
          border-bottom: 1px solid #e9ecef;
        }
        .feature-num {
          font-size: 1.8rem;
          font-weight: 700;
          color: var(--mau-blue);
          min-width: 60px;
        }
        .feature-info h3 {
          color: var(--mau-dark-blue);
          margin-bottom: 0.25rem;
        }
        .feature-info p {
          color: #555;
        }

        /* Facts Section */
        .facts-section {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.2rem;
          margin-bottom: 3rem;
        }
        .fact-card {
          background: var(--white);
          padding: 1.3rem 0.8rem;
          text-align: center;
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          transition: all 0.2s;
        }
        .fact-card:hover {
          transform: translateY(-3px);
          background: var(--mau-blue);
          color: white;
        }
        .fact-card:hover .fact-number,
        .fact-card:hover .fact-label {
          color: white;
        }
        .fact-number {
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--mau-dark-blue);
          margin-bottom: 0.3rem;
        }
        .fact-label {
          font-size: 0.85rem;
          color: #777;
        }

        /* Help Section (CTA) */
        .help-section {
          margin-bottom: 2rem;
        }
        .help-content {
          background: linear-gradient(135deg, var(--mau-dark-blue), var(--mau-blue));
          border-radius: var(--radius-lg);
          padding: 2.2rem;
          text-align: center;
          color: white;
          box-shadow: var(--shadow-md);
        }
        .help-emoji {
          font-size: 2.8rem;
          margin-bottom: 0.5rem;
        }
        .help-content h3 {
          color: white;
          margin-bottom: 0.5rem;
          font-size: 1.6rem;
        }
        .help-content p {
          margin-bottom: 1.2rem;
          opacity: 0.9;
        }
        .help-button {
          background: var(--mau-gold);
          color: var(--mau-dark-blue);
          border: none;
          padding: 0.7rem 1.8rem;
          border-radius: 40px;
          font-weight: bold;
          cursor: pointer;
          transition: 0.2s;
        }
        .help-button:hover {
          background: #ffdb4d;
          transform: translateX(4px);
        }

        /* Footer */
        .footer-note {
          text-align: center;
          padding-top: 1.5rem;
          border-top: 1px solid #ddd;
          margin-top: 1rem;
          color: #777;
          font-size: 0.85rem;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .about-wrapper {
            padding: 1.5rem;
          }
          .hero-title {
            font-size: 2rem;
          }
          .story-section {
            flex-direction: column;
            text-align: center;
          }
          .story-content h2 {
            display: block;
            text-align: center;
          }
          .facts-section {
            grid-template-columns: repeat(2, 1fr);
          }
          .feature-item {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
          .feature-num {
            margin-bottom: 0.3rem;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 1.6rem;
          }
          .facts-section {
            gap: 0.8rem;
          }
          .fact-card {
            padding: 1rem 0.5rem;
          }
        }
      `}</style>

      <div className="about-wrapper">
        {/* Hero Section */}
        <div className="hero-section">
          <div className="badge badge-info">✨ Welcome to MAU Cafeteria</div>
          <h1 className="hero-title">
            Making Campus Meals<br />
            <span className="highlight">Better, Together</span>
          </h1>
          <p className="hero-description">
            A digital space where good food meets great service – built with love for Mekdela Amba University
          </p>
        </div>

        {/* Our Story */}
        <div className="story-section">
          <div className="story-image">
            <div className="image-placeholder">
              <span>🍽️</span>
            </div>
          </div>
          <div className="story-content">
            <h2>Our Story</h2>
            <p>
              Hey there! 👋 We're a team of students and staff who noticed something – 
              getting info about cafeteria food shouldn't feel like solving a puzzle. 
              So we built this system to make things simpler, clearer, and way more convenient.
            </p>
            <p>
              Whether you're rushing between classes, planning your lunch break, or just 
              curious about today's specials – we've got your back. No more guessing games, 
              just real-time updates and honest feedback.
            </p>
          </div>
        </div>

        {/* What We Believe */}
        <div className="beliefs-section">
          <h2>What We Believe In</h2>
          <div className="beliefs-grid">
            <div className="belief-card">
              <div className="belief-emoji">🎯</div>
              <h3>Simple & Honest</h3>
              <p>No complicated stuff. Just clear menus, real updates, and straight talk.</p>
            </div>
            <div className="belief-card">
              <div className="belief-emoji">💚</div>
              <h3>Your Voice Matters</h3>
              <p>Every feedback counts. We actually read what you say and try to make things better.</p>
            </div>
            <div className="belief-card">
              <div className="belief-emoji">⚡</div>
              <h3>Fast & Reliable</h3>
              <p>Because waiting for info is as annoying as waiting in long lines.</p>
            </div>
            <div className="belief-card">
              <div className="belief-emoji">🤝</div>
              <h3>Built for Everyone</h3>
              <p>Students, staff, admin – we made sure it works for all of you.</p>
            </div>
          </div>
        </div>

        {/* What You Can Do Here */}
        <div className="features-section">
          <h2>What You Can Do Here</h2>
          <div className="features-list">
            <div className="feature-item">
              <span className="feature-num">01</span>
              <div className="feature-info">
                <h3>Check Today's Menu</h3>
                <p>See breakfast, lunch, and dinner options – all in one place. No more wandering around wondering what's cooking.</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-num">02</span>
              <div className="feature-info">
                <h3>Share Your Thoughts</h3>
                <p>Loved the pasta? Hated the soup? Let us know. Good or bad, we want to hear it.</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-num">03</span>
              <div className="feature-info">
                <h3>Get Real-Time Updates</h3>
                <p>Menu changed? New item added? We'll notify you so you're never out of the loop.</p>
              </div>
            </div>
            <div className="feature-item">
              <span className="feature-num">04</span>
              <div className="feature-info">
                <h3>See What Others Think</h3>
                <p>Check out feedback from fellow students – it's like having a foodie friend who's tried everything.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Facts */}
        <div className="facts-section">
          <div className="fact-card">
            <div className="fact-number">24/7</div>
            <div className="fact-label">Support Available</div>
          </div>
          <div className="fact-card">
            <div className="fact-number">100%</div>
            <div className="fact-label">Free to Use</div>
          </div>
          <div className="fact-card">
            <div className="fact-number">Real-Time</div>
            <div className="fact-label">Updates</div>
          </div>
          <div className="fact-card">
            <div className="fact-number">Student</div>
            <div className="fact-label">Designed</div>
          </div>
        </div>

        {/* Need Help? */}
        <div className="help-section">
          <div className="help-content">
            <div className="help-emoji">💬</div>
            <h3>Got Questions? We're Here!</h3>
            <p>Having trouble with something? Want to suggest a feature? Just want to say hi?</p>
            <button className="help-button" onClick={() => window.location.href = '/contact'}>
              Reach Out to Us →
            </button>
          </div>
        </div>

        {/* Footer Note */}
        <div className="footer-note">
          <p>Made with ☕ and good intentions by the MAU team</p>
        </div>
      </div>
    </>
  );
}

export default AboutUs;