import React from 'react';
import { ExternalLink, Folder } from 'lucide-react';
import '../styles/Projects.css';

export default function Projects() {
  const projectsList = [
    {
      title: "AI Pothole Detection & Mapping System",
      description: "Spearheaded the frontend development of an AI-powered road safety platform using React.js, designing a highly responsive, user-centric dashboard to handle real-time geospatial data visualization.Integrated complex React-Leaflet maps and interactive UI layers to render live, geolocated hazard markers based on automated data streams.Collaborated on connecting backend RESTful APIs with frontend state-management workflows, ensuring lowlatency rendering of real-time pothole severity metrics without UI layout shifts. ",
      tech: ["React.js", "Leaflet Maps", "REST APIs", "State Management"],
    }
  ];

  return (
    <section className="projects-section">
      <h2 className="section-title">Projects</h2>
      <div className="projects-grid">
        {projectsList.map((proj, idx) => (
          <div className="project-card" key={idx}>
            <div className="card-header">
              <Folder className="folder-icon" size={36} />
              <ExternalLink className="link-icon" size={20} />
            </div>
            <h3 className="project-title">{proj.title}</h3>
            <p className="project-desc">{proj.description}</p>
            <div className="project-tech-list">
              {proj.tech.map((t, i) => (
                <span key={i} className="tech-pill">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}