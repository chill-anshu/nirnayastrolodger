import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact Message:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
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
          {/* Contact Info */}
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
                  <a href="mailto:vishnu.tiwaridsa@gmail.com">vishnu.tiwaridsa@gmail.com</a>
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

          {/* Contact Form */}
          <div className="contact-form-side">
            <h2>Send a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label>Your Name *</label>
                <input type="text" name="name" onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Phone Number *</label>
                <input type="tel" name="phone" onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" name="email" onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Your Message *</label>
                <textarea name="message" rows="5" onChange={handleChange} placeholder="Please describe your inquiry or concern..." required></textarea>
              </div>
              <button type="submit" className="submit-btn">Send Message</button>
            </form>
            <p className="response-note">Pandit Ji will respond to your message within 24 hours</p>
            {submitted && (
              <div className="success-message">
                ✅ Message sent! Pandit Vishnu Tiwari will contact you soon.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;