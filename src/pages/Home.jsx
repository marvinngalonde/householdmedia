import React from 'react';
import './Home.css';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home">
      <div className="hero">
        <div className="hero-content">
          <h1>Making your brand <br /> <span className="highlight">impossible to ignore</span></h1>
          <p>Household Media is a premier advertising agency in Harare, Zimbabwe.</p>
          <div className="hero-btns">
            <Link to="/services" className="btn btn-primary">Our Services</Link>
            <Link to="/contact" className="btn btn-outline">Contact Us</Link>
          </div>
        </div>
      </div>

      <section className="intro-section">
        <div className="container">
          <h2>Welcome to Household Media</h2>
          <p>We specialize in outdoor advertising, large format printing, 3D motion graphics, and corporate branding. Let us help you elevate your brand visibility.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
