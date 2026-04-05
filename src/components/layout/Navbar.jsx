import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { navLinks } from '../../data/navLinks';
import './Navbar.css';

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="navbar">
            <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
                ☰
            </button>
            <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
                {navLinks.map((link, index) => (
                    <li key={index}>
                        <Link to={link.path} onClick={() => setIsOpen(false)}>
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default Navbar;