import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import './Puja.css';

const pujasList = [
  { name: "Satyanarayan Puja", duration: "2-3 hours", benefits: "Prosperity, peace, and happiness" },
  { name: "Ganesh Puja", duration: "1-2 hours", benefits: "Removes obstacles, new beginnings" },
  { name: "Lakshmi Puja", duration: "2 hours", benefits: "Wealth, prosperity, and abundance" },
  { name: "Navgrah Shanti Puja", duration: "3-4 hours", benefits: "Pacifies all 9 planets" },
  { name: "Rudrabhishek", duration: "2-3 hours", benefits: "Lord Shiva blessings, removes negativity" },
  { name: "Maha Mrityunjay Puja", duration: "2 hours", benefits: "Health, longevity, protection" },
  { name: "Vastu Shanti Puja", duration: "3 hours", benefits: "Harmony in home/office" },
  { name: "Griha Pravesh Puja", duration: "2 hours", benefits: "Blessings for new home" },
  { name: "Durga Saptashati Path", duration: "3-4 hours", benefits: "Protection, courage, success" },
  { name: "Shiv Mahapuran Path", duration: "5-6 hours", benefits: "Spiritual growth, peace" }
];

function Puja() {
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [formData, setFormData] = useState({
    from_name: '', from_phone: '', from_email: '', pujaType: '', location: 'home', address: '', preferredDate: '', materials: 'client', message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const fullMessage = `Puja Type: ${formData.pujaType}
Location: ${formData.location}
Address: ${formData.address}
Preferred Date: ${formData.preferredDate}
Materials: ${formData.materials}
Special Instructions: ${formData.message}`;
    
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
      setFormData({ from_name: '', from_phone: '', from_email: '', pujaType: '', location: 'home', address: '', preferredDate: '', materials: 'client', message: '' });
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
      <div className="service-hero puja-hero">
        <div className="container">
          <h1>Puja & Path Booking</h1>
          <p>Authentic pujas performed by experienced Pandit Vishnu Tiwari</p>
        </div>
      </div>

      <div className="container">
        <div className="pujas-section">
          <h2>Pujas We Perform</h2>
          <div className="pujas-grid">
            {pujasList.map((puja, idx) => (
              <div key={idx} className="puja-card">
                <span className="puja-icon">🪔</span>
                <div className="puja-info">
                  <span className="puja-name">{puja.name}</span>
                  <span className="puja-duration">{puja.duration}</span>
                  <span className="puja-benefits">{puja.benefits}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="booking-section">
          <h2>Book Your Puja</h2>
          <div className="info-note">
            <p>📌 <strong>Important:</strong> Price does NOT include puja materials. Materials can be arranged by client or by Pandit Ji (extra cost).</p>
            <p>📍 <strong>Location:</strong> Available at Home or Temple</p>
            <p>📞 <strong>Confirmation:</strong> Pandit Ji will call within 24 hours to confirm date and discuss details</p>
          </div>
          
          <form ref={formRef} onSubmit={handleSubmit} className="professional-form">
            <input type="hidden" name="service_type" value="Puja Booking" />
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
              <label>Type of Puja *</label>
              <select name="pujaType" value={formData.pujaType} onChange={handleChange} required>
                <option value="">Select Puja</option>
                {pujasList.map((puja, idx) => (
                  <option key={idx} value={puja.name}>{puja.name}</option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Puja Location *</label>
                <select name="location" value={formData.location} onChange={handleChange} required>
                  <option value="home">At Home</option>
                  <option value="temple">At Temple</option>
                </select>
              </div>
              <div className="form-group">
                <label>Preferred Date *</label>
                <input type="date" name="preferredDate" value={formData.preferredDate} onChange={handleChange} required />
              </div>
            </div>

            {formData.location === 'home' && (
              <div className="form-group">
                <label>Complete Address *</label>
                <textarea name="address" rows="3" value={formData.address} onChange={handleChange} placeholder="Full address with landmark" required></textarea>
              </div>
            )}

            <div className="form-group">
              <label>Puja Materials *</label>
              <select name="materials" value={formData.materials} onChange={handleChange} required>
                <option value="client">Client will arrange materials</option>
                <option value="pandit">Pandit Ji will arrange (extra cost)</option>
              </select>
            </div>

            <div className="form-group">
              <label>Special Instructions (Optional)</label>
              <textarea name="message" rows="3" value={formData.message} onChange={handleChange} placeholder="Any specific rituals, number of people, etc."></textarea>
            </div>

            {submitStatus === 'success' && (
              <div className="success-message">✅ Your puja booking request has been submitted! Pandit Vishnu Tiwari will call you within 24 hours to confirm date and discuss details.</div>
            )}
            {submitStatus === 'error' && (
              <div className="error-message">❌ Failed to send. Please call directly at +91 96940 84710</div>
            )}

            <button type="submit" className="submit-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Book Puja'}
            </button>
          </form>
        </div>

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