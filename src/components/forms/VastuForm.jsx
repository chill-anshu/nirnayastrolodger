import React, { useState } from 'react';
import './VastuForm.css';

function VastuForm() {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        consultationType: 'online',
        address: '',
        propertyType: 'home',
        facing: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Vastu Request:', formData);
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
                    <label>Consultation Type *</label>
                    <select name="consultationType" value={formData.consultationType} onChange={handleChange} required>
                        <option value="online">Online Vastu Advice</option>
                        <option value="homevisit">Home Visit (Jaipur & Nearby)</option>
                    </select>
                </div>

                {formData.consultationType === 'homevisit' && (
                    <div className="form-group">
                        <label>Full Address for Visit *</label>
                        <textarea name="address" rows="3" value={formData.address} onChange={handleChange} placeholder="Complete address with landmark" required></textarea>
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
                    <textarea name="message" rows="3" value={formData.message} onChange={handleChange} placeholder="Any specific issues you're facing (career, health, relationships, etc.)"></textarea>
                </div>

                <div className="info-note">
                    <p>📌 For home visits: Travel charges as per actuals. Pandit Ji will discuss all details on call.</p>
                </div>

                <button type="submit" className="submit-btn">Request Vastu Consultation</button>
            </form>

            {submitted && (
                <div className="success-message">
                    ✅ Your Vastu consultation request has been submitted! Pandit Vishnu Tiwari will call you within 24 hours to discuss your requirements and schedule the consultation.
                </div>
            )}
        </div>
    );
}

export default VastuForm;