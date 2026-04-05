import React, { useState } from 'react';
import './KundliForm.css';

function KundliForm() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        dob: '',
        tob: '',
        pob: '',
        reportType: 'basic'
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
        <div className="form-container">
            <form onSubmit={handleSubmit} className="booking-form">
                <div className="form-group">
                    <label>Your Full Name *</label>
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

                <div className="form-group">
                    <label>Date of Birth *</label>
                    <input type="date" name="dob" value={formData.dob} onChange={handleChange} required />
                </div>

                <div className="form-group">
                    <label>Time of Birth *</label>
                    <input type="time" name="tob" value={formData.tob} onChange={handleChange} required />
                    <small>If exact time unknown, please mention approximate time</small>
                </div>

                <div className="form-group">
                    <label>Place of Birth *</label>
                    <input type="text" name="pob" value={formData.pob} onChange={handleChange} placeholder="City, State" required />
                </div>

                <div className="form-group">
                    <label>Report Type</label>
                    <select name="reportType" value={formData.reportType} onChange={handleChange}>
                        <option value="basic">Basic Kundli Report</option>
                        <option value="detailed">Detailed Kundli with Predictions</option>
                        <option value="matching">Horoscope Matching</option>
                        <option value="yearly">Yearly Predictions</option>
                    </select>
                </div>

                <div className="info-note">
                    <p>📌 Delivery Time: <strong>5 days for online customers | 7 days for offline</strong></p>
                    <p>💰 Price will be discussed after receiving your request</p>
                </div>

                <button type="submit" className="submit-btn">Request Kundli</button>
            </form>

            {submitted && (
                <div className="success-message">
                    ✅ Your Kundli request has been received! Pandit Vishnu Tiwari will contact you within 24 hours for birth details confirmation and price discussion. Delivery in 5-7 days.
                </div>
            )}
        </div>
    );
}

export default KundliForm;