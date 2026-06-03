import React from 'react';
import '../styles/Hero.css';

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <p className="hero-greeting">Hello .</p>
        <h1 className="hero-title">I'm Jebin</h1>
        <h2 className="hero-subtitle">Frontend Developer</h2>
        
        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">Get a project?</a>
          <a href="/resume.pdf" download className="btn btn-secondary">My resume</a>
        </div>
        
        <div className="tech-marquee">
          <span>HTML5</span>
          <span>CSS3</span>
          <span>JavaScript</span>
          <span>React.js</span>
          <span>Java</span>
          <span>MySQL</span>
        </div>
      </div>
      
      <div className="hero-image-container">
        <div className="graphic-ring"></div>
        <img src="/profile.png" alt="Jebin Jackson" className="profile-img" />
      </div>
    </section>
  );
}