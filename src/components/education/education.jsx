import React from 'react';
import './education.css';

const Education = () => {
  const educationData = [
    {
      id: 1,
      degree: "B.Tech - Computer Science and Engineering",
      institution: "G H Raisoni Institute of Engineering and Technology, Nagpur",
      period: "2020 - 2024",
      score: "CGPA: 7.46",
    },
    {
      id: 2,
      degree: "Higher Secondary Education (12th)",
      institution: "Jijamata Junior College, Sindkhed Raja",
      period: "2019 - 2020",
      score: "Percentage: 87.08%",
    },
    {
      id: 3,
      degree: "Secondary School (10th)",
      institution: "Jijamata High School, Sindkhed Raja",
      period: "2017 - 2018",
      score: "Percentage: 89.40%",
    }
  ];

  return (
    <section className="education-section">
      <div className="education-container">

        <h2 className="section-title">Education</h2>

        <div className="timeline">

          {educationData.map((edu) => (
            <div key={edu.id} className="timeline-item">

              <div className="timeline-dot"></div>

              <div className="timeline-content">
                <h3>{edu.degree}</h3>
                <h4>{edu.institution}</h4>
                <span className="timeline-period">{edu.period}</span>
                <p className="timeline-score">{edu.score}</p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Education;