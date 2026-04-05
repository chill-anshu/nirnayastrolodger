import React from 'react';
import { Link } from 'react-router-dom';
import './ServiceCard.css';

function ServiceCard({ service }) {
    return (
        <div className="service-card">
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <div className="service-badge">{service.availability}</div>
            <Link to={service.link} className="btn btn-outline btn-small">Book Now</Link>
        </div>
    );
}

export default ServiceCard;