import React, { useState } from 'react';
import './ConsultationForm.css';

function ConsultationForm({ serviceName }) {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        preferredDate: '',
        preferredTime: '',
        mode: 'online',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Consultation Request:', { service: serviceName, ...formData });
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
        setFormData({
            name: '', phone: '', email: '', preferredDate: '', preferredTime: '', mode: 'online', message: ''
        });
    };

    return (
        <div className="form-container">
            <form onSubmit={handleSubmit} className="booking-form">
                <div className="form-group">
                    <label>Full Name *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                </div>

                <div className="form-group">
                    <label>Phone Number *</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
                </div>

                <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Preferred Date</label>
                        <input type="date" name="preferredDate" value={formData.preferredDate} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label>Preferred Time</label>
                        <input type="time" name="preferredTime" value={formData.preferredTime} onChange={handleChange} />
                    </div>
                </div>

                <div className="form-group">
                    <label>Consultation Mode *</label>
                    <select name="mode" value={formData.mode} onChange={handleChange} required>
                        <option value="online">Online (Phone/Video Call)</option>
                        <option value="offline">In-Person (Visit Pandit Ji)</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Your Question / Concern</label>
                    <textarea name="message" rows="4" value={formData.message} onChange={handleChange} placeholder="Briefly describe what you'd like to discuss..."></textarea>
                </div>

                <div className="info-note">
                    <p>📌 Price will be discussed after booking. Pandit Ji will call you within 24 hours to confirm.</p>
                </div>

                <button type="submit" className="submit-btn">Request Consultation</button>
            </form>

            {submitted && (
                <div className="success-message">
                    ✅ Thank you! Pandit Vishnu Tiwari will contact you within 24 hours on your phone number.
                </div>
            )}
        </div>
    );
}

export default ConsultationForm;