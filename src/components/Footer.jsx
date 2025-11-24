import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Household Media</h3>
          <p>Making your brand impossible to ignore.</p>
        </div>
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>8 Donald McDonald, Eastlea, Harare, Zimbabwe</p>
          <p>071 944 4497</p>
          <p>sales@household.co.zw</p>
        </div>
        <div className="footer-section">
          <h3>Services</h3>
          <ul>
            <li>Outdoor Advertising</li>
            <li>Large Format Printing</li>
            <li>3D Motion Graphics</li>
            <li>Corporate Branding</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Household Media. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
