import React, { useState, useEffect } from 'react';
import { ExternalLink, GitBranch } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const [projectList, setProjectList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRepos = async () => {
      // Explicitly defined repositories that should always show (e.g. private repos)
      const manualProjects = [
        {
          title: 'AI-Email-Agent',
          description: 'An intelligent AI-powered agent for automating and managing email workflows.',
          tech: ['Python', 'AI', 'Automation'],
          live: 'https://github.com/JeshwanthTagore/AI-Email-Agent',
          github: 'https://github.com/JeshwanthTagore/AI-Email-Agent',
        }
      ];

      try {
        const response = await fetch('https://api.github.com/users/JeshwanthTagore/repos?sort=updated&per_page=6');
        if (!response.ok) throw new Error('Failed to fetch');
        const data = await response.json();
        
        const formattedProjects = data.map(repo => ({
          title: repo.name,
          description: repo.description || 'No description provided.',
          tech: repo.language ? [repo.language] : ['Various'],
          live: repo.homepage || repo.html_url,
          github: repo.html_url,
        }));
        
        // Merge manual projects with dynamically fetched ones, avoiding duplicates by title
        const allProjects = [...manualProjects];
        formattedProjects.forEach(fp => {
          if (!allProjects.find(ap => ap.title.toLowerCase() === fp.title.toLowerCase())) {
            allProjects.push(fp);
          }
        });

        setProjectList(allProjects);
      } catch (error) {
        console.error('Error fetching GitHub repos:', error);
        
        // Fallback to manual + basic TagoreX placeholder
        setProjectList([
          ...manualProjects,
          {
            title: 'TagoreX',
            description: 'My primary GitHub repository.',
            tech: ['React', 'JavaScript'],
            live: 'https://github.com/JeshwanthTagore/TagoreX',
            github: 'https://github.com/JeshwanthTagore/TagoreX',
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  return (
    <section id="projects" className="projects section-padding">
      <div className="container">
        <h2 className="section-title">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        
        {loading ? (
          <div className="projects-loading"><p>Loading GitHub repositories...</p></div>
        ) : (
          <div className="projects-grid">
            {projectList.length > 0 ? (
              projectList.map((project, index) => (
                <div key={index} className="project-card glass">
                  <div className="project-image-placeholder">
                    <span className="gradient-text">{project.title.substring(0, 15)}</span>
                  </div>
                  <div className="project-content">
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="project-tech">
                      {project.tech.map((tech, idx) => (
                        <span key={idx} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      <a href={project.github} target="_blank" rel="noreferrer" className="icon-link" aria-label="GitHub">
                        <GitBranch size={20} />
                      </a>
                      <a href={project.live} target="_blank" rel="noreferrer" className="icon-link" aria-label="Live Demo">
                        <ExternalLink size={20} />
                      </a>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p>No projects found yet!</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
