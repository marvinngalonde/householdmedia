import React from 'react';
import './Clients.css';

const Clients = () => {
  // Dummy client logos using placeholders with text
  const clients = [
    { id: 1, name: 'EcoSure', logo: 'https://via.placeholder.com/150?text=EcoSure' },
    { id: 2, name: 'Zol', logo: 'https://via.placeholder.com/150?text=ZOL' },
    { id: 3, name: 'CBZ Bank', logo: 'https://via.placeholder.com/150?text=CBZ' },
    { id: 4, name: 'Spar', logo: 'https://via.placeholder.com/150?text=SPAR' },
    { id: 5, name: 'Econet', logo: 'https://via.placeholder.com/150?text=Econet' },
    { id: 6, name: 'Innscor', logo: 'https://via.placeholder.com/150?text=Innscor' },
    { id: 7, name: 'Delta', logo: 'https://via.placeholder.com/150?text=Delta' },
    { id: 8, name: 'TelOne', logo: 'https://via.placeholder.com/150?text=TelOne' },
  ];

  return (
    <div className="clients-page">
      <div className="page-header">
        <h1>Our Clients</h1>
      </div>
      <div className="container">
        <p className="clients-intro">We are proud to work with some of the most recognizable brands in Zimbabwe.</p>
        <div className="clients-grid">
          {clients.map((client) => (
            <div key={client.id} className="client-logo">
              <img src={client.logo} alt={client.name} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Clients;
