import React from 'react';
import { User, GraduationCap, MapPin, Briefcase } from 'lucide-react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about section-padding">
      <div className="container">
        <h2 className="section-title">
          About <span className="gradient-text">Me</span>
        </h2>
        
        <div className="about-content glass">
          <div className="about-text">
            <p className="lead-text">
              Hello! I'm Jeshwanth Tagore, a passionate Software Engineer focused on building exceptional digital experiences.
            </p>
            <p>
              My journey in tech started with a curiosity about how things work under the hood. Fast forward to today, I've had the privilege of building high-quality web applications, exploring the intricacies of frontend and backend development, and continuously learning new technologies.
            </p>
            <p>
              I believe in clean code, accessible design, and user-centric problem-solving. When I'm not at the computer, I'm usually exploring new tech trends, contributing to open-source, or reading about the future of AI.
            </p>
          </div>
          
          <div className="about-details">
            <div className="detail-item">
              <div className="detail-icon">
                <User size={20} />
              </div>
              <div className="detail-info">
                <h4>Name</h4>
                <p>Jeshwanth Tagore</p>
              </div>
            </div>
            
            <div className="detail-item">
              <div className="detail-icon">
                <MapPin size={20} />
              </div>
              <div className="detail-info">
                <h4>Location</h4>
                <p>India</p>
              </div>
            </div>
            
            <div className="detail-item">
              <div className="detail-icon">
                <Briefcase size={20} />
              </div>
              <div className="detail-info">
                <h4>Role</h4>
                <p>Software Engineer</p>
              </div>
            </div>
            
            <div className="detail-item">
              <div className="detail-icon">
                <GraduationCap size={20} />
              </div>
              <div className="detail-info">
                <h4>Education</h4>
                <p>Computer Science</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
