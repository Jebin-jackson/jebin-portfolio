import React from 'react';
import '../styles/About.css'; // Shared layout variables

export default function Experience() {
  const experiences = [
    {
      role: "Data Analytics Simulation",
      company: "Tata Group (Forage)",
      date: "June 2025",
      details: "Spearheaded comprehensive Exploratory Data Analysis (EDA) utilizing advanced generative analytics tools to engineer, clean, and optimize high-dimensional datasets for predictive financial risk forecasting. Architected an automated, constraint-driven predictive modeling framework using GenAI logic parameters to systematically identify, benchmark, and rank customer delinquency risk metrics.Designed a scalable, production-ready collections architecture embedding Agentic AI workflows and automated pipelines to optimize operational efficiency while maintaining strict regulatory compliance"
    },
    {
      role: "Cybersecurity Analyst Simulation",
      company: "Tata Consultancy Services (Forage)",
      date: "December 2024",
      details: "Completed an intensive cybersecurity consulting simulation for Tata Consultancy Services, executing advanced Identity and Access Management (IAM) framework alignments.Formulated strategic access control policies, risk-mitigation protocols, and authentication standards to securely align enterprise data defense with overarching business objectives.Authored comprehensive technical documentation and delivered architecture presentations, effectively translating complex cryptographic and security concepts into actionable stakeholder strategies."
}
  ];

  return (
    <section className="experience-section">
      <h2 className="section-title">Experience</h2>
      <div className="services-list" style={{ maxWidth: '800px', marginTop: '20px' }}>
        {experiences.map((exp, idx) => (
          <div className="service-item" key={idx} style={{ borderLeft: '2px solid var(--accent)', paddingLeft: '20px', marginBottom: '15px' }}>
            <div>
              <span style={{ fontSize: '0.85rem', color: 'var(--accent)' }}>{exp.date}</span>
              <h3 style={{ margin: '3px 0' }}>{exp.role} — <span style={{ fontWeight: '400', color: 'var(--text-secondary)' }}>{exp.company}</span></h3>
              <p style={{ marginTop: '5px' }}>{exp.details}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}