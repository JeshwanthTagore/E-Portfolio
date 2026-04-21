import React from 'react';
import { GitBranch, Briefcase, MessageCircle } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-logo">
          Jeshwanth<span className="gradient-text">.dev</span>
        </div>
        
        <div className="footer-social">
          <a href="https://github.com/JeshwanthTagore" target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub">
            <GitBranch size={20} />
          </a>
          <a href="#" className="social-link" aria-label="LinkedIn">
            <Briefcase size={20} />
          </a>
          <a href="#" className="social-link" aria-label="Twitter">
            <MessageCircle size={20} />
          </a>
        </div>
        
        <div className="footer-copyright">
          &copy; {new Date().getFullYear()} Jeshwanth Tagore. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
