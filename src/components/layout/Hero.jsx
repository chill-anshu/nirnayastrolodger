import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

function Hero() {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1>Pandit Vishnu Tiwari</h1>
                <h2>NIRNAY ASTROLOGER</h2>
                <p>Expert Astrologer | Palmist | Vastu Consultant | Pandit</p>
                <p className="hero-tagline">Your trusted guide for life's journey</p>
                <div className="hero-buttons">
                    <Link to="/contact" className="btn btn-primary">Book Consultation</Link>
                    <Link to="/about" className="btn btn-outline">Know More</Link>
                </div>
                <div className="hero-contact">
                    <a href="tel:+919694084710" className="phone-link">📞 Call Now: +91 96940 84710</a>
                </div>
            </div>
        </section>
    );
}

export default Hero;