import React, { useState } from 'react';
import './Palmistry.css';

function Palmistry() {
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', palmPhoto: '', question: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Palmistry Request:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="service-page">
      <div className="service-hero palmistry-hero">
        <div className="container">
          <h1>Palmistry Reading</h1>
          <p>Discover your destiny through the lines of your palm</p>
        </div>
      </div>

      <div className="container">
        {/* What Palmistry Reveals */}
        <div className="lines-section">
          <h2>What Your Palm Reveals</h2>
          <div className="lines-grid">
            <div className="line-card">
              <div className="line-icon">❤️</div>
              <h3>Heart Line</h3>
              <p>Relationships, emotions, and love life</p>
            </div>
            <div className="line-card">
              <div className="line-icon">🧠</div>
              <h3>Head Line</h3>
              <p>Intelligence, mindset, and decision making</p>
            </div>
            <div className="line-card">
              <div className="line-icon">✨</div>
              <h3>Life Line</h3>
              <p>Vitality, health, and major life events</p>
            </div>
            <div className="line-card">
              <div className="line-icon">💰</div>
              <h3>Fate Line</h3>
              <p>Career, success, and life path</p>
            </div>
            <div className="line-card">
              <div className="line-icon">💍</div>
              <h3>Marriage Line</h3>
              <p>Relationships and marriage timing</p>
            </div>
            <div className="line-card">
              <div className="line-icon">⭐</div>
              <h3>Sun Line</h3>
              <p>Fame, recognition, and achievements</p>
            </div>
          </div>
        </div>

        {/* How to Prepare */}
        <div className="preparation-section">
          <h2>How to Prepare for Palmistry Reading</h2>
          <div className="preparation-steps">
            <div className="prep-step">
              <span className="prep-num">1</span>
              <p>Take clear photos of both palms (left and right)</p>
            </div>
            <div className="prep-step">
              <span className="prep-num">2</span>
              <p>Ensure good lighting so lines are visible</p>
            </div>
            <div className="prep-step">
              <span className="prep-num">3</span>
              <p>Share your dominant hand (the one you write with)</p>
            </div>
            <div className="prep-step">
              <span className="prep-num">4</span>
              <p>Mention any specific questions you have</p>
            </div>
          </div>
        </div>

        {/* Booking Form */}
        <div className="booking-section">
          <h2>Book Your Palmistry Session</h2>
          <div className="info-note">
            <p>📸 <strong>Photo Instructions:</strong> After booking, Pandit Ji will guide you on how to share clear palm photos via WhatsApp.</p>
          </div>
          
          <form onSubmit={handleSubmit} className="professional-form">
            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input type="text" name="name" onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Phone Number *</label>
                <input type="tel" name="phone" onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" name="email" onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>What would you like to know?</label>
              <textarea name="question" rows="4" onChange={handleChange} placeholder="Career, love, finance, health, or any specific concern..."></textarea>
            </div>

            <button type="submit" className="submit-btn">Request Palmistry Reading</button>
          </form>

          {submitted && (
            <div className="success-message">
              ✅ Thank you! Pandit Ji will contact you within 24 hours for palmistry consultation.
            </div>
          )}
        </div>

        {/* FAQ */}
        <div className="faq-section">
          <h2>Common Questions About Palmistry</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>Can palmistry predict the future?</h3>
              <p>Palmistry shows potential and tendencies, not fixed destiny. It helps you make better decisions.</p>
            </div>
            <div className="faq-item">
              <h3>Do palm lines change over time?</h3>
              <p>Yes, lines can change based on your actions, thoughts, and life experiences.</p>
            </div>
            <div className="faq-item">
              <h3>Which hand should be read?</h3>
              <p>Your dominant hand shows your current life path, while the other shows inherited potential.</p>
            </div>
            <div className="faq-item">
              <h3>Is online palmistry accurate?</h3>
              <p>Yes, with clear photos, online palmistry is very accurate.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Palmistry;