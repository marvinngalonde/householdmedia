import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    { id: 1, title: 'Billboards Campaign', category: 'Outdoor', image: 'https://images.unsplash.com/photo-1563207153-f403bf289096?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80' },
    { id: 2, title: 'Corporate Rebranding', category: 'Branding', image: 'https://images.unsplash.com/photo-1558655146-d09347e0b7a9?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80' },
    { id: 3, title: 'Tech Expo Booth', category: 'Exhibition', image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80' },
    { id: 4, title: 'Product Launch Video', category: 'Motion Graphics', image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80' },
    { id: 5, title: 'City Bus Ads', category: 'Outdoor', image: 'https://images.unsplash.com/photo-1570126618953-d437176e8c79?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80' },
    { id: 6, title: 'Annual Report Design', category: 'Printing', image: 'https://images.unsplash.com/photo-1586717791821-3f44a5638d0f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80' },
  ];

  return (
    <div className="projects-page">
      <div className="page-header">
        <h1>Recent Projects</h1>
      </div>
      <div className="container projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-item">
            <img src={project.image} alt={project.title} />
            <div className="project-info">
              <h3>{project.title}</h3>
              <span>{project.category}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
