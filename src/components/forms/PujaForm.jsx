import React, { useState } from 'react';
import { pujasData } from '../../data/pujasData';
import './PujaForm.css';

function PujaForm() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        pujaType: '',
        location: 'home',
        address: '',
        preferredDate: '',
        materials: 'client',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Puja Booking Request:', formData);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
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

                <div className="form-group">
                    <label>Type of Puja *</label>
                    <select name="pujaType" value={formData.pujaType} onChange={handleChange} required>
                        <option value="">Select Puja</option>
                        {pujasData.map(puja => (
                            <option key={puja.id} value={puja.name}>{puja.name}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Puja Location *</label>
                    <select name="location" value={formData.location} onChange={handleChange} required>
                        <option value="home">At Home</option>
                        <option value="temple">At Temple</option>
                    </select>
                </div>

                {formData.location === 'home' && (
                    <div className="form-group">
                        <label>Complete Address for Home Visit *</label>
                        <textarea name="address" rows="3" value={formData.address} onChange={handleChange} placeholder="Full address with landmark" required></textarea>
                    </div>
                )}

                <div className="form-group">
                    <label>Preferred Date *</label>
                    <input type="date" name="preferredDate" value={formData.preferredDate} onChange={handleChange} required />
                </div>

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

                <div className="info-note">
                    <p>📌 Price does NOT include puja materials. Pandit Ji will discuss all costs before confirming the booking.</p>
                </div>

                <button type="submit" className="submit-btn">Book Puja</button>
            </form>

            {submitted && (
                <div className="success-message">
                    ✅ Your puja booking request has been submitted! Pandit Vishnu Tiwari will call you within 24 hours to confirm date, discuss materials, and finalize the booking.
                </div>
            )}
        </div>
    );
}

export default PujaForm;