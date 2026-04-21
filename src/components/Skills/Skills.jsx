import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: ['React', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Tailwind CSS', 'Vite', 'Next.js']
    },
    {
      title: 'Backend & DB',
      skills: ['Node.js', 'Express', 'Python', 'Django', 'MongoDB', 'PostgreSQL']
    },
    {
      title: 'Tools & Others',
      skills: ['Git & GitHub', 'Figma', 'Docker', 'AWS', 'Linux', 'RESTful APIs']
    }
  ];

  return (
    <section id="skills" className="skills section-padding">
      <div className="container">
        <h2 className="section-title">
          My <span className="gradient-text">Skills</span>
        </h2>
        
        <div className="skills-container wrapper">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category glass">
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-grid">
                {category.skills.map((skill, idx) => (
                  <div key={idx} className="skill-item">
                    <span className="skill-dot"></span>
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
