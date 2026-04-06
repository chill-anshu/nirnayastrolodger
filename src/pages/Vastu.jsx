import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import './Vastu.css';

function Vastu() {
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [formData, setFormData] = useState({
    from_name: '', from_phone: '', from_email: '', consultationType: 'online', address: '', propertyType: 'home', facing: '', message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Create complete message with all details
    let fullMessage = `Consultation Type: ${formData.consultationType}\n`;

    if (formData.consultationType === 'homevisit') {
      fullMessage += `Address: ${formData.address}\n`;
    }
    
    fullMessage += `Property Type: ${formData.propertyType}\n`;
    fullMessage += `Property Facing: ${formData.facing || 'Not specified'}\n`;
    fullMessage += `\nConcerns/Message: ${formData.message || 'No specific concerns mentioned'}`;
    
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
      setFormData({ from_name: '', from_phone: '', from_email: '', consultationType: 'online', address: '', propertyType: 'home', facing: '', message: '' });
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
      <div className="service-hero vastu-hero">
        <div className="container">
          <h1>Vastu Consultation</h1>
          <p>Harmonize your living and working spaces with ancient Vastu principles</p>
        </div>
      </div>

      <div className="container">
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

        <div className="booking-section">
          <h2>Request Vastu Consultation</h2>
          <div className="info-note">
            <p>📌 <strong>Consultation Options:</strong> Online advice OR home visit (Jaipur & nearby)</p>
            <p>🚗 <strong>Home Visit:</strong> Travel charges as per actuals</p>
          </div>
          
          <form ref={formRef} onSubmit={handleSubmit} className="professional-form">
            <input type="hidden" name="service_type" value="Vastu Consultation" />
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

            <div className="form-group">
              <label>Consultation Type *</label>
              <select name="consultationType" value={formData.consultationType} onChange={handleChange} required>
                <option value="online">Online Vastu Advice</option>
                <option value="homevisit">Home Visit (Jaipur)</option>
              </select>
            </div>

            {formData.consultationType === 'homevisit' && (
              <div className="form-group">
                <label>Complete Address *</label>
                <textarea name="address" rows="3" value={formData.address} onChange={handleChange} placeholder="Full address with landmark" required></textarea>
              </div>
            )}

            <div className="form-row">
              <div className="form-group">
                <label>Property Type</label>
                <select name="propertyType" value={formData.propertyType} onChange={handleChange}>
                  <option value="home">Home / House</option>
                  <option value="flat">Flat / Apartment</option>
                  <option value="office">Office / Shop</option>
                  <option value="factory">Factory / Warehouse</option>
                </select>
              </div>
              <div className="form-group">
                <label>Property Facing (if known)</label>
                <select name="facing" value={formData.facing} onChange={handleChange}>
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
              <textarea name="message" rows="3" value={formData.message} onChange={handleChange} placeholder="Career issues, health problems, relationship conflicts, etc."></textarea>
            </div>

            {submitStatus === 'success' && (
              <div className="success-message">✅ Your Vastu consultation request has been submitted! Pandit Vishnu Tiwari will call you within 24 hours.</div>
            )}
            {submitStatus === 'error' && (
              <div className="error-message">❌ Failed to send. Please call directly at +91 96940 84710</div>
            )}

            <button type="submit" className="submit-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Request Vastu Consultation'}
            </button>
          </form>
        </div>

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