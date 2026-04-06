import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import './Kundli.css';

const reportTypes = [
  { value: 'basic', label: 'Basic Kundli Report', desc: 'Birth chart with planetary positions and basic analysis' },
  { value: 'detailed', label: 'Detailed Kundli with Predictions', desc: 'Complete analysis with predictions, doshas, and remedies' },
  { value: 'matching', label: 'Horoscope Matching', desc: 'Kundli Milan for marriage compatibility (Gun Milan)' },
  { value: 'yearly', label: 'Yearly Predictions', desc: 'Annual horoscope with monthly forecasts' },
  { value: 'gemstone', label: 'Gemstone Recommendation', desc: 'Personalized gemstone suggestions based on your chart' }
];

function Kundli() {
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [formData, setFormData] = useState({
    from_name: '', from_phone: '', from_email: '', dob: '', tob: '', pob: '', reportType: 'basic'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const fullMessage = `Date of Birth: ${formData.dob}
Time of Birth: ${formData.tob}
Place of Birth: ${formData.pob}
Report Type: ${formData.reportType}
Delivery: 5 days (online) | 7 days (offline)`;
    
    formRef.current.message.value = fullMessage;

    try {
      await emailjs.sendForm(
        'service_8uy6x9s',
        'template_740y2ug',
        formRef.current,
        'SU7KtqdgAhbS4lCMH'
      );
      setSubmitStatus('success');
      formRef.current.reset();
      setFormData({ from_name: '', from_phone: '', from_email: '', dob: '', tob: '', pob: '', reportType: 'basic' });
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      console.error('Failed:', error);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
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
        <div className="reports-section">
          <h2>Kundli Reports We Offer</h2>
          <div className="reports-grid">
            {reportTypes.map((report, idx) => (
              <div key={idx} className={`report-card ${idx === 1 ? 'featured' : ''}`}>
                <div className="report-icon">{idx === 0 ? '📜' : idx === 1 ? '🔮' : idx === 2 ? '💑' : idx === 3 ? '📅' : '💎'}</div>
                <h3>{report.label}</h3>
                <p>{report.desc}</p>
                <div className="report-badge">{idx === 1 ? 'Most Popular' : idx === 2 ? 'For Marriage' : 'Available'}</div>
              </div>
            ))}
          </div>
        </div>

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

        <div className="booking-section">
          <h2>Request Your Kundli Report</h2>
          <div className="info-note">
            <p>📌 <strong>Delivery Timeline:</strong> 5 days for online customers | 7 days for offline customers</p>
            <p>💰 <strong>Price:</strong> Discussed after receiving your birth details</p>
          </div>
          
          <form ref={formRef} onSubmit={handleSubmit} className="professional-form">
            <input type="hidden" name="service_type" value="Kundli Report" />
            <input type="hidden" name="message" />
            
            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input type="text" name="from_name" value={formData.from_name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Phone Number *</label>
                <input type="tel" name="from_phone" value={formData.from_phone} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" name="from_email" value={formData.from_email} onChange={handleChange} />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Date of Birth *</label>
                <input type="date" name="dob" value={formData.dob} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Time of Birth *</label>
                <input type="time" name="tob" value={formData.tob} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label>Place of Birth *</label>
              <input type="text" name="pob" value={formData.pob} onChange={handleChange} placeholder="City, State" required />
            </div>

            <div className="form-group">
              <label>Report Type *</label>
              <select name="reportType" value={formData.reportType} onChange={handleChange}>
                {reportTypes.map((report, idx) => (
                  <option key={idx} value={report.value}>{report.label}</option>
                ))}
              </select>
            </div>

            {submitStatus === 'success' && (
              <div className="success-message">✅ Your Kundli request has been received! Pandit Vishnu Tiwari will contact you within 24 hours to confirm birth details and discuss price. Delivery in 5-7 days.</div>
            )}
            {submitStatus === 'error' && (
              <div className="error-message">❌ Failed to send. Please call directly at +91 96940 84710</div>
            )}

            <button type="submit" className="submit-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Request Kundli Report'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Kundli;