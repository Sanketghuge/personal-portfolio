import React from 'react';
import './experience.css';

const Experience = () => {
  const experienceData = [
    
      {
    id: 1,
    role: "Software Engineer Trainee",
    company: "Infimatrix Technology Pvt. Ltd.",
    location: "Baner, Pune",
    period: "March 2025 – Present",
    tech: ["Java", "Spring Boot", "Angular", "TypeScript", "MySQL", "MongoDB"],
    points: [
      "Developing and maintaining full-stack applications using Java, Spring Boot, and Angular",
      "Designing and implementing RESTful APIs with secure authentication and RBAC",
      "Managing and optimizing databases using MySQL and MongoDB",
      "Working on real-world modules like FollowUp, Reminder systems, and E-commerce platforms",
      "Implementing features such as file upload, PDF generation, and cloud-based data handling"
    ]
    },
    
    {
      id: 2,
      role: "Java Developer Trainee",
      company: "Hefshine Softwares",
      period: "July 2024 – Feb 2025",
      tech: ["Java", "Spring Boot", "MySQL", "JavaScript", "HTML", "CSS"],
      points: [
        "Completed full-stack training",
        "Developed REST APIs and tested with Postman",
        "Worked on DB operations",
        "Improved debugging and backend skills"
      ]
    }
  ];

  return (
    <section className="experience-section">
      <div className="experience-container">

        <h2 className="section-title">Work Experience</h2>

        <div className="timeline">

          {experienceData.map((exp) => (
            <div key={exp.id} className="timeline-item">

              <div className="timeline-dot"></div>

              <div className="experience-card">

                <h3>{exp.role}</h3>
                <h4>{exp.company}</h4>
                <span className="experience-period">{exp.period}</span>

                {/* TECH STACK */}
                <div className="tech-stack">
                  {exp.tech.map((tech, i) => (
                    <span key={i} className="tech-badge">{tech}</span>
                  ))}
                </div>

                {/* BULLET POINTS */}
                <ul>
                  {exp.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Experience;