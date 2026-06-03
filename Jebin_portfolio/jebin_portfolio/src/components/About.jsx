import React from 'react';
import { Monitor, Smartphone, Database } from 'lucide-react';
import '../styles/About.css';

export default function About() {
  return (
    <section className="about-section">
      <h2 className="section-title">About me</h2>
      
      <div className="about-grid">
        <div className="services-list">
          <div className="service-item">
            <Monitor className="service-icon" />
            <div>
              <h3>Website Development</h3>
              <p>Specializing in modern React client-side web architectures.</p>
            </div>
          </div>
          <div className="service-item">
            <Smartphone className="service-icon" />
            <div>
              <h3>Responsive Interface Layouts</h3>
              <p>Ensuring cross-browser stability and comprehensive structural fluidity.</p>
            </div>
          </div>
          <div className="service-item">
            <Database className="service-icon" />
            <div>
              <h3>Automated Systems & DB</h3>
              <p>Experienced in basic SQL administration alongside DevOps practices.</p>
            </div>
          </div>
        </div>
        
        <div className="about-bio">
          <p className="bio-text">
           Technical Frontend Developer pursuing a BCA in DevOps and Automation, specializing in React.js, state management, and real-time data visualization. Demonstrates strong expertise in integrating machine learning/AI models into client-side platforms while maintaining flawless cross-browser compatibility. Combines deep knowledge of automated software configuration with user-centric design principles to deliver highly secure, scalable digital products. 
          </p>
          
          <div className="metrics-row">
            <div className="metric-box">
              <h4>1+</h4>
              <p>Years of Journey</p>
            </div>
            <div className="metric-box">
              <h4>2+</h4>
              <p>Job Simulations Completed</p>
            </div>
            <div className="metric-box">
              <h4>100%</h4>
              <p>Dedication & Focus</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}