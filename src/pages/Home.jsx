import React from 'react';
import './Home.css';

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <div className="hero-badge">✨ 25+ Years of Experience ✨</div>
          <h1>Pandit Vishnu Tiwari</h1>
          <h2>NIRNAY ASTROLOGER</h2>
          <div className="hero-tags">
            <span>🔮 Vedic Astrologer</span>
            <span>✋ Expert Palmist</span>
            <span>🏠 Vastu Consultant</span>
            <span>🪔 Pandit for Puja</span>
          </div>
          <p className="hero-description">
            Guiding thousands toward peace, prosperity, and happiness with authentic astrological solutions
          </p>
          <div className="hero-buttons">
            <a href="/contact" className="btn-primary-gold">Book Consultation →</a>
            <a href="tel:+919694084710" className="btn-outline-gold">📞 Call Now</a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">5000+</span>
              <span className="stat-label">Happy Clients</span>
            </div>
            <div className="stat">
              <span className="stat-number">25+</span>
              <span className="stat-label">Years Experience</span>
            </div>
            <div className="stat">
              <span className="stat-number">100%</span>
              <span className="stat-label">Satisfaction</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">What I Offer</span>
            <h2 className="section-title">My Professional Services</h2>
            <p className="section-desc">Authentic solutions for every aspect of your life</p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🔮</div>
              <h3>Astrology Consultation</h3>
              <p>Personalized guidance for career, love, finance, and health based on your birth chart</p>
              <ul className="service-features">
                <li>✓ Online & In-person</li>
                <li>✓ Birth chart analysis</li>
                <li>✓ Remedies & solutions</li>
              </ul>
              <a href="/astrology" className="service-link">Learn More →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">✋</div>
              <h3>Palmistry Reading</h3>
              <p>Understand your past, present, and future through the ancient art of palm reading</p>
              <ul className="service-features">
                <li>✓ Life line analysis</li>
                <li>✓ Career & wealth</li>
                <li>✓ Relationship insights</li>
              </ul>
              <a href="/palmistry" className="service-link">Learn More →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">📜</div>
              <h3>Kundli Making</h3>
              <p>Detailed Janam Kundli with accurate predictions and planetary analysis</p>
              <ul className="service-features">
                <li>✓ Birth chart creation</li>
                <li>✓ Dosha analysis</li>
                <li>✓ Gemstone recommendations</li>
              </ul>
              <a href="/kundli" className="service-link">Learn More →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">🏠</div>
              <h3>Vastu Consultation</h3>
              <p>Harmonize your home or office with ancient Vastu principles</p>
              <ul className="service-features">
                <li>✓ Home & office Vastu</li>
                <li>✓ Online & site visit</li>
                <li>✓ Remedies & corrections</li>
              </ul>
              <a href="/vastu" className="service-link">Learn More →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">🪔</div>
              <h3>Puja & Path</h3>
              <p>All types of pujas performed at home or temple with proper rituals</p>
              <ul className="service-features">
                <li>✓ All pujas available</li>
                <li>✓ Home or temple</li>
                <li>✓ Auspicious dates</li>
              </ul>
              <a href="/puja" className="service-link">Learn More →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">⭐</div>
              <h3>Horoscope Matching</h3>
              <p>Kundli matching for marriage compatibility and relationship advice</p>
              <ul className="service-features">
                <li>✓ Gun Milan analysis</li>
                <li>✓ Compatibility report</li>
                <li>✓ Marriage guidance</li>
              </ul>
              <a href="/kundli" className="service-link">Learn More →</a>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="about-preview">
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <span className="section-subtitle">About Pandit Vishnu Tiwari</span>
              <h2>Your Trusted Guide for Life's Journey</h2>
              <p>With over 25 years of experience in Vedic astrology, palmistry, and Vastu Shastra, Pandit Vishnu Tiwari has helped thousands of people find solutions to their life's challenges.</p>
              <p>Known for accurate predictions and practical remedies, Pandit Ji provides honest, confidential, and personalized guidance to every seeker.</p>
              <div className="about-highlights">
                <div>✓ Expert in Vedic Astrology</div>
                <div>✓ Certified Palmistry Expert</div>
                <div>✓ Renowned Vastu Consultant</div>
                <div>✓ Trusted by 5000+ Clients</div>
              </div>
              <a href="/about" className="btn-primary-gold">Read Full Bio →</a>
            </div>
            <div className="about-image-placeholder">
              <div className="image-placeholder-inner">
                <div className="placeholder-icon">🕉️</div>
                <p>Pandit Vishnu Tiwari</p>
                <small>Photo will be added here</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Why Choose Me</span>
            <h2 className="section-title">What Makes Me Different</h2>
          </div>
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">🎯</div>
              <h3>100% Accurate</h3>
              <p>Precise predictions based on authentic astrological calculations</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🤝</div>
              <h3>Confidential</h3>
              <p>Complete privacy and confidentiality for all clients</p>
            </div>
            <div className="feature">
              <div className="feature-icon">⏰</div>
              <h3>On-Time Service</h3>
              <p>Timely consultations and report delivery as promised</p>
            </div>
            <div className="feature">
              <div className="feature-icon">💰</div>
              <h3>Reasonable Price</h3>
              <p>Quality service at affordable rates. Price on request</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🌍</div>
              <h3>Online & Offline</h3>
              <p>Available worldwide via online consultations</p>
            </div>
            <div className="feature">
              <div className="feature-icon">📿</div>
              <h3>Authentic Remedies</h3>
              <p>Practical and effective solutions based on scriptures</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Client Testimonials</span>
            <h2 className="section-title">What Clients Say</h2>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="quote-icon">"</div>
              <p>Pandit Ji's predictions were incredibly accurate. He helped me navigate through a difficult phase in my career. Highly recommended!</p>
              <div className="client-info">
                <strong>- Rajesh Sharma</strong>
                <span>Businessman, Jaipur</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="quote-icon">"</div>
              <p>My family's Vastu consultation with Pandit Vishnu Ji brought positive changes in our home. Very satisfied with his guidance.</p>
              <div className="client-info">
                <strong>- Meena Gupta</strong>
                <span>Homemaker, Delhi</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="quote-icon">"</div>
              <p>Got my Kundli made and the predictions were spot on. Pandit Ji is very patient and explains everything clearly.</p>
              <div className="client-info">
                <strong>- Ankit Verma</strong>
                <span>Software Engineer, Bangalore</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Find Solutions?</h2>
          <p>Book your consultation today and get clarity on your life's path</p>
          <div className="cta-buttons">
            <a href="/contact" className="btn-primary-white">Book Consultation</a>
            <a href="tel:+919694084710" className="btn-outline-white">📞 Call +91 96940 84710</a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;