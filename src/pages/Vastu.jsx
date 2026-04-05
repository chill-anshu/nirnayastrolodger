import React, { useState } from 'react';
import './Vastu.css';

function Vastu() {
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', consultationType: 'online', address: '', propertyType: 'home', facing: '', message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Vastu Request:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="service-page">
      <div className="service-hero vastu-hero">
        <div className="container">
          <h1>Vastu Consultation</h1>
          <p>Harmonize your living and working spaces with ancient Vastu principles</p>
        </div>
      </div>

      <div className="container">
        {/* Benefits */}
        <div className="benefits-section">
          <h2>Benefits of Vastu Consultation</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">🏠</div>
              <h3>Peaceful Home</h3>
              <p>Create harmony and positive energy in your living space</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">📈</div>
              <h3>Business Growth</h3>
              <p>Attract prosperity and success in your workplace</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">❤️</div>
              <h3>Better Relationships</h3>
              <p>Improve family bonds and understanding</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">💰</div>
              <h3>Financial Stability</h3>
              <p>Remove financial blocks and attract wealth</p>
            </div>
          </div>
        </div>

        {/* Services */}
        <div className="services-offered">
          <h2>Vastu Services Offered</h2>
          <div className="services-grid">
            <div className="service-item">🏠 Home Vastu</div>
            <div className="service-item">🏢 Office Vastu</div>
            <div className="service-item">🏭 Factory Vastu</div>
            <div className="service-item">🏪 Shop Vastu</div>
            <div className="service-item">📐 Plot/Land Vastu</div>
            <div className="service-item">🔧 Vastu Remedies</div>
          </div>
        </div>

        {/* Booking Form */}
        <div className="booking-section">
          <h2>Request Vastu Consultation</h2>
          <div className="info-note">
            <p>📌 <strong>Consultation Options:</strong> Online advice OR home visit (Jaipur & nearby)</p>
            <p>🚗 <strong>Home Visit:</strong> Travel charges as per actuals</p>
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
              <label>Consultation Type *</label>
              <select name="consultationType" onChange={handleChange} required>
                <option value="online">Online Vastu Advice</option>
                <option value="homevisit">Home Visit (Jaipur)</option>
              </select>
            </div>

            {formData.consultationType === 'homevisit' && (
              <div className="form-group">
                <label>Complete Address *</label>
                <textarea name="address" rows="3" onChange={handleChange} placeholder="Full address with landmark" required></textarea>
              </div>
            )}

            <div className="form-row">
              <div className="form-group">
                <label>Property Type</label>
                <select name="propertyType" onChange={handleChange}>
                  <option value="home">Home / House</option>
                  <option value="flat">Flat / Apartment</option>
                  <option value="office">Office / Shop</option>
                  <option value="factory">Factory / Warehouse</option>
                </select>
              </div>
              <div className="form-group">
                <label>Property Facing (if known)</label>
                <select name="facing" onChange={handleChange}>
                  <option value="">Select facing</option>
                  <option value="north">North</option>
                  <option value="south">South</option>
                  <option value="east">East</option>
                  <option value="west">West</option>
                  <option value="northeast">North-East</option>
                  <option value="northwest">North-West</option>
                  <option value="southeast">South-East</option>
                  <option value="southwest">South-West</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Specific Concerns</label>
              <textarea name="message" rows="3" onChange={handleChange} placeholder="Career issues, health problems, relationship conflicts, etc."></textarea>
            </div>

            <button type="submit" className="submit-btn">Request Vastu Consultation</button>
          </form>

          {submitted && (
            <div className="success-message">
              ✅ Your Vastu consultation request has been submitted! Pandit Vishnu Tiwari will call you within 24 hours.
            </div>
          )}
        </div>

        {/* Vastu Tips */}
        <div className="tips-section">
          <h2>Simple Vastu Tips for Your Home</h2>
          <div className="tips-grid">
            <div className="tip-card">
              <h3>📍 Main Entrance</h3>
              <p>North or East-facing entrance brings prosperity</p>
            </div>
            <div className="tip-card">
              <h3>🧭 Bedroom Direction</h3>
              <p>Sleep with your head towards South or East</p>
            </div>
            <div className="tip-card">
              <h3>🍳 Kitchen Location</h3>
              <p>Kitchen should be in South-East corner</p>
            </div>
            <div className="tip-card">
              <h3>💼 Home Office</h3>
              <p>Face North or East while working</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Vastu;