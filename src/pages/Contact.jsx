import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';

function Contact() {
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [formData, setFormData] = useState({
    from_name: '', from_phone: '', from_email: '', message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await emailjs.sendForm(
        'service_8uy6x9s',
        'template_okdfo1s',  // Contact uses its own template
        formRef.current,
        'SU7KtqdgAhbS4lCMH'
      );
      setSubmitStatus('success');
      formRef.current.reset();
      setFormData({ from_name: '', from_phone: '', from_email: '', message: '' });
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
    <div className="contact-page">
      <div className="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Get in touch with Pandit Vishnu Tiwari for consultations and inquiries</p>
        </div>
      </div>

      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-info-side">
            <h2>Get in Touch</h2>
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div>
                  <h3>Phone / WhatsApp</h3>
                  <a href="tel:+919694084710">+91 96940 84710</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">✉️</div>
                <div>
                  <h3>Email</h3>
                  <a href="mailto:panditvishnutiwariastrolodger@gmail.com">panditvishnutiwariastrolodger@gmail.com</a>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div>
                  <h3>Office Address</h3>
                  <p>Flat No G1, Shree Ganesh Appartment</p>
                  <p>Plot No 22, Shiv Shakti Vihar</p>
                  <p>Village Sukhiya, Muhana Mandi Road</p>
                  <p>Near Gate No 3, Jaipur</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">⏰</div>
                <div>
                  <h3>Consultation Hours</h3>
                  <p>Monday - Saturday: 10:00 AM - 7:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>

            <div className="map-placeholder">
              <div className="map-inner">
                <p>📍 Google Maps Location</p>
                <small>Address: Flat No G1, Shree Ganesh Appartment, Jaipur</small>
              </div>
            </div>
          </div>

          <div className="contact-form-side">
            <h2>Send a Message</h2>
            <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name *</label>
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
                <label>Your Message *</label>
                <textarea name="message" rows="5" value={formData.message} onChange={handleChange} required></textarea>
              </div>

              {submitStatus === 'success' && (
                <div className="success-message">✅ Message sent! Pandit Vishnu Tiwari will contact you soon.</div>
              )}
              {submitStatus === 'error' && (
                <div className="error-message">❌ Failed to send. Please call directly at +91 96940 84710</div>
              )}

              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
            <p className="response-note">Pandit Ji will respond within 24 hours</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;