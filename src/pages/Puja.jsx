import React, { useState } from 'react';
import './Puja.css';

const pujasList = [
  "Satyanarayan Puja", "Ganesh Puja", "Lakshmi Puja", "Navgrah Shanti Puja",
  "Rudrabhishek", "Maha Mrityunjay Puja", "Vastu Shanti Puja", "Griha Pravesh Puja",
  "Durga Saptashati Path", "Shiv Mahapuran Path", "Ramcharitmanas Path", "Sunderkand Path"
];

function Puja() {
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', pujaType: '', location: 'home', address: '', preferredDate: '', materials: 'client', message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Puja Booking Request:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="service-page">
      <div className="service-hero puja-hero">
        <div className="container">
          <h1>Puja & Path Booking</h1>
          <p>Authentic pujas performed by experienced Pandit Vishnu Tiwari</p>
        </div>
      </div>

      <div className="container">
        {/* Pujas List */}
        <div className="pujas-section">
          <h2>Pujas We Perform</h2>
          <div className="pujas-grid">
            {pujasList.map((puja, index) => (
              <div key={index} className="puja-card">
                <span className="puja-icon">🪔</span>
                <span className="puja-name">{puja}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Booking Form */}
        <div className="booking-section">
          <h2>Book Your Puja</h2>
          <div className="info-note">
            <p>📌 <strong>Important:</strong> Price does NOT include puja materials. Materials can be arranged by client or by Pandit Ji (extra cost).</p>
            <p>📍 <strong>Location:</strong> Available at Home or Temple</p>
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
              <label>Type of Puja *</label>
              <select name="pujaType" onChange={handleChange} required>
                <option value="">Select Puja</option>
                {pujasList.map((puja, index) => (
                  <option key={index} value={puja}>{puja}</option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Puja Location *</label>
                <select name="location" onChange={handleChange}>
                  <option value="home">At Home</option>
                  <option value="temple">At Temple</option>
                </select>
              </div>
              <div className="form-group">
                <label>Preferred Date *</label>
                <input type="date" name="preferredDate" onChange={handleChange} required />
              </div>
            </div>

            {formData.location === 'home' && (
              <div className="form-group">
                <label>Complete Address *</label>
                <textarea name="address" rows="3" onChange={handleChange} placeholder="Full address with landmark" required></textarea>
              </div>
            )}

            <div className="form-row">
              <div className="form-group">
                <label>Puja Materials *</label>
                <select name="materials" onChange={handleChange}>
                  <option value="client">Client will arrange materials</option>
                  <option value="pandit">Pandit Ji will arrange (extra cost)</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Special Instructions</label>
              <textarea name="message" rows="3" onChange={handleChange} placeholder="Any specific rituals, number of people, etc."></textarea>
            </div>

            <button type="submit" className="submit-btn">Book Puja</button>
          </form>

          {submitted && (
            <div className="success-message">
              ✅ Your puja booking request has been submitted! Pandit Vishnu Tiwari will call you within 24 hours to confirm date and discuss details.
            </div>
          )}
        </div>

        {/* Why Choose Us */}
        <div className="why-pandit">
          <h2>Why Choose Pandit Vishnu Tiwari for Puja?</h2>
          <div className="why-grid">
            <div className="why-item">✓ Authentic Vedic Rituals</div>
            <div className="why-item">✓ Experienced & Knowledgeable</div>
            <div className="why-item">✓ Punctual & Professional</div>
            <div className="why-item">✓ Affordable Pricing</div>
            <div className="why-item">✓ Available Worldwide</div>
            <div className="why-item">✓ Home & Temple Services</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Puja;