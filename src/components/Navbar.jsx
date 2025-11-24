import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../assets/logo.png';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <img src={logo} alt="Household Media" />
        </Link>
        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </div>
        <ul className={isOpen ? 'nav-menu active' : 'nav-menu'}>
          <li className="nav-item">
            <NavLink to="/" className={({ isActive }) => "nav-links" + (isActive ? " active-link" : "")} onClick={toggleMenu}>
              Home
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/about" className={({ isActive }) => "nav-links" + (isActive ? " active-link" : "")} onClick={toggleMenu}>
              About Us
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/services" className={({ isActive }) => "nav-links" + (isActive ? " active-link" : "")} onClick={toggleMenu}>
              Services
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/projects" className={({ isActive }) => "nav-links" + (isActive ? " active-link" : "")} onClick={toggleMenu}>
              Projects
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/clients" className={({ isActive }) => "nav-links" + (isActive ? " active-link" : "")} onClick={toggleMenu}>
              Our Clients
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/gallery" className={({ isActive }) => "nav-links" + (isActive ? " active-link" : "")} onClick={toggleMenu}>
              Gallery
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
