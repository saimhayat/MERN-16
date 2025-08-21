// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3 className="footer-brand-title">ZappyMart</h3>
            <p className="footer-brand-slogan">Premium e-commerce experience</p>
          </div>
          <div className="footer-links">
            <Link to="/about" className="footer-link">About</Link>
            <Link to="/contact" className="footer-link">Contact</Link>
            <Link to="/services" className="footer-link">Services</Link>
          </div>
        </div>
        <div className="footer-copyright">
          &copy; {new Date().getFullYear()} ZappyMart. All rights reserved.
        </div>
      </div>
    </footer>
  );
};


