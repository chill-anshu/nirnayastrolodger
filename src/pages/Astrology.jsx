import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import './Astrology.css';

function Astrology() {
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [formData, setFormData] = useState({
    from_name: '', from_phone: '', from_email: '', dob: '', tob: '', pob: '', question: ''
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
Question: ${formData.question}`;
    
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
      setFormData({ from_name: '', from_phone: '', from_email: '', dob: '', tob: '', pob: '', question: '' });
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
      <div className="service-hero astrology-hero">
        <div className="container">
          <h1>Astrology Consultation</h1>
          <p>Unlock the secrets of your destiny with Vedic Astrology</p>
        </div>
      </div>

      <div className="container">
        <div className="benefits-section">
          <h2>Why Choose Astrology Consultation?</h2>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">🎯</div>
              <h3>Career Guidance</h3>
              <p>Find the right career path and job opportunities based on your planetary positions</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">❤️</div>
              <h3>Relationship Advice</h3>
              <p>Understand compatibility and get solutions for relationship challenges</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">💰</div>
              <h3>Financial Prosperity</h3>
              <p>Learn about wealth periods and remedies for financial stability</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🏥</div>
              <h3>Health Insights</h3>
              <p>Identify potential health concerns and preventive measures</p>
            </div>
          </div>
        </div>

        <div className="how-it-works">
          <h2>How It Works</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Fill the Form</h3>
              <p>Share your birth details and questions</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Get a Call Back</h3>
              <p>Pandit Ji calls within 24 hours</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Discuss & Fix Price</h3>
              <p>Understand your concerns and finalize the consultation</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3>Get Solutions</h3>
              <p>Receive personalized guidance and remedies</p>
            </div>
          </div>
        </div>

        <div className="options-section">
          <h2>Consultation Options</h2>
          <div className="options-grid">
            <div className="option-card">
              <div className="option-icon">📱</div>
              <h3>Online Consultation</h3>
              <p>Phone or Video Call</p>
              <ul>
                <li>✓ Available worldwide</li>
                <li>✓ Flexible timings</li>
                <li>✓ Same-day appointment</li>
              </ul>
            </div>
            <div className="option-card">
              <div className="option-icon">🏠</div>
              <h3>In-Person Visit</h3>
              <p>Visit Pandit Ji in Jaipur</p>
              <ul>
                <li>✓ Face-to-face consultation</li>
                <li>✓ Deeper connection</li>
                <li>✓ Physical remedies available</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="booking-section">
          <h2>Book Your Astrology Consultation</h2>
          <div className="info-note">
            <p>📌 <strong>Note:</strong> Price will be discussed after booking. Pandit Ji will call you within 24 hours to confirm your appointment.</p>
          </div>
          
          <form ref={formRef} onSubmit={handleSubmit} className="professional-form">
            <input type="hidden" name="service_type" value="Astrology Consultation" />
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

            <div className="form-row">
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" name="from_email" value={formData.from_email} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Date of Birth *</label>
                <input type="date" name="dob" value={formData.dob} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Time of Birth *</label>
                <input type="time" name="tob" value={formData.tob} onChange={handleChange} required />
                <small>If exact time unknown, please mention approximate</small>
              </div>
              <div className="form-group">
                <label>Place of Birth *</label>
                <input type="text" name="pob" value={formData.pob} onChange={handleChange} placeholder="City, State" required />
              </div>
            </div>

            <div className="form-group">
              <label>Your Questions / Concerns</label>
              <textarea name="question" rows="4" value={formData.question} onChange={handleChange} placeholder="Please describe what you'd like to discuss..."></textarea>
            </div>

            {submitStatus === 'success' && (
              <div className="success-message">✅ Request sent! Pandit Vishnu Tiwari will call you within 24 hours.</div>
            )}
            {submitStatus === 'error' && (
              <div className="error-message">❌ Failed to send. Please call directly at +91 96940 84710</div>
            )}

            <button type="submit" className="submit-btn" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Request Consultation'}
            </button>
          </form>
        </div>

        <div className="faq-section">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>What information do I need for astrology consultation?</h3>
              <p>You need your exact date of birth, time of birth, and place of birth for accurate chart analysis.</p>
            </div>
            <div className="faq-item">
              <h3>How long is the consultation?</h3>
              <p>Duration is flexible based on your needs. Discuss with Pandit Ji during booking.</p>
            </div>
            <div className="faq-item">
              <h3>Can I get remedies for my problems?</h3>
              <p>Yes, Pandit Ji provides practical remedies based on your birth chart analysis.</p>
            </div>
            <div className="faq-item">
              <h3>Is online consultation effective?</h3>
              <p>Absolutely! Online consultations are just as effective as in-person sessions.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Astrology;