import React from 'react';
import './Header.css';

function Header() {
  return (
    <header className="main-header">
      <div className="header-top">
        <div className="container">
          <div className="contact-info-header">
            <span>📞 +91 96940 84710</span>
            <span>✉️ vishnu.tiwaridsa@gmail.com</span>
            <span>📍 Jaipur, Rajasthan</span>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="header-main">
          <div className="logo">
            <div className="logo-icon">🔮</div>
            <div className="logo-text">
              <h1>NIRNAY ASTROLOGER</h1>
              <p>Pandit Vishnu Tiwari</p>
            </div>
          </div>
          <nav className="main-nav">
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/astrology">Astrology</a>
            <a href="/palmistry">Palmistry</a>
            <a href="/kundli">Kundli</a>
            <a href="/vastu">Vastu</a>
            <a href="/puja">Puja</a>
            <a href="/contact">Contact</a>
          </nav>
          <button className="mobile-menu-btn">☰</button>
        </div>
      </div>
    </header>
  );
}

export default Header;