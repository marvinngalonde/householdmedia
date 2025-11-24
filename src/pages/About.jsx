import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="page-header">
        <h1>About Us</h1>
      </div>
      <div className="container about-content">
        <div className="about-text">
          <h2>Who We Are</h2>
          <p>Household Media is a leading advertising agency based in Harare, Zimbabwe. We are dedicated to making your brand impossible to ignore through innovative and strategic advertising solutions.</p>
          <p>Located at 8 Donald McDonald, Eastlea, our team of creative professionals works tirelessly to deliver top-notch services that exceed our clients' expectations.</p>

          <h3>Our Mission</h3>
          <p>To provide exceptional advertising services that help businesses grow and establish a strong market presence.</p>

          <h3>Why Choose Us?</h3>
          <ul className="why-us-list">
            <li>Experienced Team</li>
            <li>Creative Solutions</li>
            <li>Customer-Centric Approach</li>
            <li>Quality Deliverables</li>
          </ul>
        </div>
        <div className="about-image">
           <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80" alt="Our Team" />
        </div>
      </div>
    </div>
  );
};

export default About;
