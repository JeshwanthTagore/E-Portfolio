import React from 'react';
import { Download, Mail, ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-background">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="pulse-dot"></span>
            Available for Opportunities
          </div>
          <h1 className="hero-title">
            Hi, I'm <br />
            <span className="gradient-text">Jeshwanth Tagore</span>
          </h1>
          <h2 className="hero-subtitle">
            Software Engineer <span className="separator">|</span> Tech Enthusiast
          </h2>
          <p className="hero-description">
            I craft visually stunning, highly interactive web applications. 
            Blending solid engineering principles with beautiful modern design 
            to create memorable user experiences.
          </p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Let's Talk <Mail size={18} />
            </a>
            <a href="#projects" className="btn btn-outline">
              View Work <ArrowRight size={18} />
            </a>
          </div>
        </div>
        <div className="hero-image-wrapper">
          <div className="hero-image-container glass">
            <img src="/profile.jpg" alt="Jeshwanth Tagore" className="profile-img" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
