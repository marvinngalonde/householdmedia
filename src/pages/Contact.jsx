import React from 'react';
import './Contact.css';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <div className="contact-page">
      <div className="page-header">
        <h1>Contact Us</h1>
      </div>
      <div className="container contact-container">
        <div className="contact-info">
          <h2>Get In Touch</h2>
          <p>We'd love to hear from you. Reach out to us for any inquiries or to start a project.</p>

          <div className="contact-item">
            <div className="contact-icon">
              <MapPin size={24} />
            </div>
            <div>
              <h3>Visit Us</h3>
              <p>8 Donald McDonald, Eastlea, Harare, Zimbabwe</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">
              <Phone size={24} />
            </div>
            <div>
              <h3>Call Us</h3>
              <p>071 944 4497</p>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon">
              <Mail size={24} />
            </div>
            <div>
              <h3>Email Us</h3>
              <p>sales@household.co.zw</p>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
          <h2>Send a Message</h2>
          <form className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" placeholder="Your Name" />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="Your Email" />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" placeholder="How can we help you?"></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
