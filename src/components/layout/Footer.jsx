import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="main-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <h3>NIRNAY ASTROLOGER</h3>
            <p>Pandit Vishnu Tiwari - Your trusted astrologer, palmist, Vastu consultant, and pandit based in Jaipur.</p>
            <div className="social-links">
              <a href="#">📘 Facebook</a>
              <a href="#">📸 Instagram</a>
              <a href="#">▶️ YouTube</a>
            </div>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/about">About</a></li>
              <li><a href="/astrology">Astrology</a></li>
              <li><a href="/palmistry">Palmistry</a></li>
              <li><a href="/kundli">Kundli</a></li>
              <li><a href="/vastu">Vastu</a></li>
              <li><a href="/puja">Puja</a></li>
              <li><a href="/contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-contact">
            <h4>Contact Info</h4>
            <p>📞 <a href="tel:+919694084710">+91 96940 84710</a></p>
            <p>💬 WhatsApp: Same number</p>
            <p>📧 <a href="mailto:vishnu.tiwaridsa@gmail.com">vishnu.tiwaridsa@gmail.com</a></p>
            <p>📍 Flat No G1, Shree Ganesh Appartment</p>
            <p>Plot No 22, Shiv Shakti Vihar</p>
            <p>Muhana Mandi Road, Near Gate No 3, Jaipur</p>
          </div>
          <div className="footer-hours">
            <h4>Consultation Hours</h4>
            <p>Monday - Saturday: 10:00 AM - 7:00 PM</p>
            <p>Sunday: Closed</p>
            <p>📅 Same-day appointments available</p>
            <p>🌐 Online consultations worldwide</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Nirnay Astrologer | Pandit Vishnu Tiwari. All rights reserved.</p>
          <p>Price on request | Call for consultation</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;