import React, { useState } from 'react';
import './Kundli.css';

function Kundli() {
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', dob: '', tob: '', pob: '', reportType: 'basic'
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Kundli Request:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="service-page">
      <div className="service-hero kundli-hero">
        <div className="container">
          <h1>Kundli Making & Reports</h1>
          <p>Get your detailed Janam Kundli with accurate predictions</p>
        </div>
      </div>

      <div className="container">
        {/* Report Types */}
        <div className="reports-section">
          <h2>Kundli Reports We Offer</h2>
          <div className="reports-grid">
            <div className="report-card">
              <div className="report-icon">📜</div>
              <h3>Basic Kundli Report</h3>
              <p>Birth chart with planetary positions and basic analysis</p>
              <div className="report-badge">5 days delivery</div>
            </div>
            <div className="report-card featured">
              <div className="report-icon">🔮</div>
              <h3>Detailed Kundli</h3>
              <p>Complete analysis with predictions, doshas, and remedies</p>
              <div className="report-badge">5-7 days delivery</div>
            </div>
            <div className="report-card">
              <div className="report-icon">💑</div>
              <h3>Horoscope Matching</h3>
              <p>Kundli Milan for marriage compatibility (Gun Milan)</p>
              <div className="report-badge">5 days delivery</div>
            </div>
            <div className="report-card">
              <div className="report-icon">📅</div>
              <h3>Yearly Predictions</h3>
              <p>Annual horoscope with monthly forecasts</p>
              <div className="report-badge">7 days delivery</div>
            </div>
            <div className="report-card">
              <div className="report-icon">💎</div>
              <h3>Gemstone Recommendation</h3>
              <p>Personalized gemstone suggestions based on your chart</p>
              <div className="report-badge">5 days delivery</div>
            </div>
            <div className="report-card">
              <div className="report-icon">⭐</div>
              <h3>Muhurta Selection</h3>
              <p>Auspicious dates for weddings, housewarming, business</p>
              <div className="report-badge">3 days delivery</div>
            </div>
          </div>
        </div>

        {/* What's Included */}
        <div className="included-section">
          <h2>What's Included in Your Kundli Report</h2>
          <div className="included-grid">
            <div className="included-item">✓ Birth Chart (Lagna Kundli)</div>
            <div className="included-item">✓ Planetary Positions & Analysis</div>
            <div className="included-item">✓ Dasha (Planetary Periods)</div>
            <div className="included-item">✓ Dosha Analysis (Mangal, Kaal Sarp, etc.)</div>
            <div className="included-item">✓ Remedies & Solutions</div>
            <div className="included-item">✓ Gemstone Recommendations</div>
            <div className="included-item">✓ Career & Finance Predictions</div>
            <div className="included-item">✓ Relationship & Marriage Insights</div>
          </div>
        </div>

        {/* Booking Form */}
        <div className="booking-section">
          <h2>Request Your Kundli Report</h2>
          <div className="info-note">
            <p>📌 <strong>Delivery Timeline:</strong> 5 days for online customers | 7 days for offline customers</p>
            <p>💰 <strong>Price:</strong> Discussed after receiving your birth details</p>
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

            <div className="form-row">
              <div className="form-group">
                <label>Date of Birth *</label>
                <input type="date" name="dob" onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Time of Birth *</label>
                <input type="time" name="tob" onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label>Place of Birth *</label>
              <input type="text" name="pob" onChange={handleChange} placeholder="City, State" required />
            </div>

            <div className="form-group">
              <label>Report Type *</label>
              <select name="reportType" onChange={handleChange}>
                <option value="basic">Basic Kundli Report</option>
                <option value="detailed">Detailed Kundli with Predictions</option>
                <option value="matching">Horoscope Matching</option>
                <option value="yearly">Yearly Predictions</option>
                <option value="gemstone">Gemstone Recommendation</option>
              </select>
            </div>

            <button type="submit" className="submit-btn">Request Kundli Report</button>
          </form>

          {submitted && (
            <div className="success-message">
              ✅ Your Kundli request has been received! Pandit Vishnu Tiwari will contact you within 24 hours to confirm birth details and discuss price. Delivery in 5-7 days.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Kundli;