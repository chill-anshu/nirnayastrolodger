import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1>About Pandit Vishnu Tiwari</h1>
          <p>NIRNAY ASTROLOGER - Your trusted guide since 1998</p>
        </div>
      </section>

      <div className="container">
        {/* Main Bio Section */}
        <div className="about-main">
          <div className="about-image-section">
            <div className="about-image-placeholder">
              <div className="placeholder-icon">🕉️</div>
              <h3>Pandit Vishnu Tiwari</h3>
              <p>Nirnay Astrologer</p>
            </div>
            <div className="experience-badge">
              <span className="years">25+</span>
              <span className="label">Years of Experience</span>
            </div>
          </div>
          
          <div className="about-bio">
            <h2>Welcome to Nirnay Astrologer</h2>
            <p>Pandit Vishnu Tiwari is a renowned astrologer, palmist, and Vastu consultant based in Jaipur, Rajasthan. With over 25 years of dedicated experience in Vedic astrology and spiritual sciences, he has guided thousands of individuals toward peace, prosperity, and happiness.</p>
            
            <p>Born into a family with deep roots in Vedic traditions, Pandit Ji developed an early interest in astrology and palmistry. His grandfather, a respected astrologer himself, was his first guru. After years of rigorous study and practice, Pandit Vishnu Tiwari has mastered multiple disciplines including <strong>Vedic Astrology, Palmistry, Vastu Shastra, and Puja Vidhi</strong>.</p>
            
            <div className="qualities-grid">
              <div className="quality">
                <span className="quality-icon">✓</span>
                <div>
                  <h4>Accurate Predictions</h4>
                  <p>Known for precise and reliable astrological guidance</p>
                </div>
              </div>
              <div className="quality">
                <span className="quality-icon">✓</span>
                <div>
                  <h4>Confidential & Trusted</h4>
                  <p>Complete privacy for all clients</p>
                </div>
              </div>
              <div className="quality">
                <span className="quality-icon">✓</span>
                <div>
                  <h4>Practical Remedies</h4>
                  <p>Simple, effective solutions based on scriptures</p>
                </div>
              </div>
              <div className="quality">
                <span className="quality-icon">✓</span>
                <div>
                  <h4>Affordable Pricing</h4>
                  <p>Quality service at reasonable rates</p>
                </div>
              </div>
            </div>
            
            <a href="/contact" className="btn-primary-gold">Book Consultation →</a>
          </div>
        </div>

        {/* Specializations Section */}
        <section className="specializations">
          <h2 className="section-title">Areas of Expertise</h2>
          <div className="expertise-grid">
            <div className="expertise-card">
              <div className="expertise-icon">🔮</div>
              <h3>Vedic Astrology</h3>
              <p>Birth chart analysis, planetary positions, and predictive astrology for all life aspects</p>
            </div>
            <div className="expertise-card">
              <div className="expertise-icon">✋</div>
              <h3>Palmistry</h3>
              <p>Reading life line, heart line, head line, and fate line for past, present, and future insights</p>
            </div>
            <div className="expertise-card">
              <div className="expertise-icon">📜</div>
              <h3>Kundli Making</h3>
              <p>Detailed Janam Kundli with dosha analysis, planetary periods, and gemstone recommendations</p>
            </div>
            <div className="expertise-card">
              <div className="expertise-icon">🏠</div>
              <h3>Vastu Shastra</h3>
              <p>Home, office, and factory Vastu consultation with practical remedies</p>
            </div>
            <div className="expertise-card">
              <div className="expertise-icon">🪔</div>
              <h3>Puja & Path</h3>
              <p>All types of pujas including Satyanarayan, Lakshmi, Navgrah, and Griha Pravesh</p>
            </div>
            <div className="expertise-card">
              <div className="expertise-icon">⭐</div>
              <h3>Horoscope Matching</h3>
              <p>Kundli Milan for marriage compatibility and relationship guidance</p>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="testimonials-section">
          <h2 className="section-title">What Our Clients Say</h2>
          <div className="testimonials-grid-about">
            <div className="testimonial-card-about">
              <div className="google-rating">
                <span className="stars">★★★★★</span>
                <span className="google-icon">Google</span>
              </div>
              <p>"Pandit Vishnu Ji's predictions were incredibly accurate. He helped me find the right career path when I was completely lost. Highly recommended!"</p>
              <div className="client-info-about">
                <strong>- Rajesh Sharma</strong>
                <span>Businessman, Jaipur</span>
              </div>
            </div>
            
            <div className="testimonial-card-about">
              <div className="google-rating">
                <span className="stars">★★★★★</span>
                <span className="google-icon">Google</span>
              </div>
              <p>"After following Pandit Ji's Vastu remedies, we saw positive changes in our home within weeks. Very grateful for his guidance and expertise."</p>
              <div className="client-info-about">
                <strong>- Meena Gupta</strong>
                <span>Homemaker, Delhi</span>
              </div>
            </div>
            
            <div className="testimonial-card-about">
              <div className="google-rating">
                <span className="stars">★★★★★</span>
                <span className="google-icon">Google</span>
              </div>
              <p>"Best astrologer in Jaipur! My Kundli was prepared with great detail and the predictions were spot on. Pandit Ji is very patient and explains everything clearly."</p>
              <div className="client-info-about">
                <strong>- Ankit Verma</strong>
                <span>Software Engineer, Bangalore</span>
              </div>
            </div>
            
            <div className="testimonial-card-about">
              <div className="google-rating">
                <span className="stars">★★★★★</span>
                <span className="google-icon">Google</span>
              </div>
              <p>"Pandit Vishnu Tiwari performed our Griha Pravesh Puja. Very professional, punctual, and knowledgeable. The entire experience was wonderful."</p>
              <div className="client-info-about">
                <strong>- Suresh Agarwal</strong>
                <span>Businessman, Mumbai</span>
              </div>
            </div>
            
            <div className="testimonial-card-about">
              <div className="google-rating">
                <span className="stars">★★★★★</span>
                <span className="google-icon">Google</span>
              </div>
              <p>"My family's palmistry session with Pandit Ji was eye-opening. He accurately described past events and gave valuable guidance for the future."</p>
              <div className="client-info-about">
                <strong>- Priya Singh</strong>
                <span>Teacher, Pune</span>
              </div>
            </div>
            
            <div className="testimonial-card-about">
              <div className="google-rating">
                <span className="stars">★★★★★</span>
                <span className="google-icon">Google</span>
              </div>
              <p>"Pandit Vishnu Ji is the real deal! His astrological remedies solved my long-standing financial problems. Forever grateful."</p>
              <div className="client-info-about">
                <strong>- Vikram Rathore</strong>
                <span>Business Owner, Jaipur</span>
              </div>
            </div>
          </div>
          
          <div className="google-review-cta">
            <p>⭐ Rated 4.9/5 based on 150+ Google Reviews</p>
            <a href="https://g.co/kgs/your-google-profile" target="_blank" rel="noopener noreferrer" className="btn-outline-gold">
              Write a Review on Google →
            </a>
          </div>
        </section>

        {/* Journey & Philosophy */}
        <section className="journey-section">
          <div className="journey-grid">
            <div className="journey-content">
              <h2>My Journey & Philosophy</h2>
              <p>Astrology, for me, is not just a profession but a calling. I believe that every person has the right to live a happy and fulfilled life. My goal is to use the ancient wisdom of Vedic sciences to help people navigate life's challenges.</p>
              <p>I provide honest, practical, and effective guidance without false promises. Every consultation is personalized based on your unique birth chart and specific concerns.</p>
              <p><strong>My promise to you:</strong> Accurate analysis, confidential service, and practical remedies that bring positive change.</p>
            </div>
            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-number">5000+</span>
                <span className="stat-label">Happy Clients</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">25+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">100%</span>
                <span className="stat-label">Confidential</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Support</span>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta-about">
          <div className="cta-content">
            <h2>Ready to Transform Your Life?</h2>
            <p>Book your consultation today and get answers to your questions</p>
            <div className="cta-buttons">
              <a href="/contact" className="btn-primary-gold">Book Consultation</a>
              <a href="tel:+919694084710" className="btn-outline-gold">📞 Call +91 96940 84710</a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default About;