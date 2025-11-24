import React from 'react';
import './Services.css';
import { MapPin, Printer, Video, Briefcase } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: 'Outdoor Advertising',
      description: 'Strategic placement of billboards and bus ads to maximize visibility and reach your target audience effectively.',
      icon: <MapPin size={48} />
    },
    {
      title: 'Large Format Printing',
      description: 'High-quality printing for banners, exhibition stands, and other large-scale promotional materials.',
      icon: <Printer size={48} />
    },
    {
      title: '3D Motion Graphics',
      description: 'Engaging and creative 3D animations to bring your brand story to life and captivate your audience.',
      icon: <Video size={48} />
    },
    {
      title: 'Corporate Branding',
      description: 'Comprehensive branding solutions including logo design, stationery, and promotional materials to build a strong corporate identity.',
      icon: <Briefcase size={48} />
    }
  ];

  return (
    <div className="services-page">
      <div className="page-header">
        <h1>Our Services</h1>
      </div>
      <div className="container services-container">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <div className="service-icon">
              {service.icon}
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
