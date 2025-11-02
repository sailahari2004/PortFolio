import { ExternalLink, Github } from 'lucide-react';
import './Projects.css';
import AgriConnectImg from './AgriConnect.png';
import SmartBusIDImg from './SmartBusID.png';
import GWLImg from './GWL.png';



export default function Projects() {
  const projects = [
    {
      title: 'AgriConnect',
      description:
        'MERN stack e-commerce platform connecting farmers directly with consumers. Features include product listings, shopping cart, order management, and secure payment integration.',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Redux', 'Stripe'],
      github: 'https://github.com/sailahari2004/AgriConnect',
      demo: 'https://agriconnectecommerce.netlify.app/',
      image: AgriConnectImg,
    },
    {
      title: 'SmartBusID',
      description:
        'AI-powered bus pass management system with separate admin, student, and conductor panels. Includes automated pass generation, face verification, and QR verification.',
      technologies: ['Flask', 'React', 'YOLOv8', 'DeepFace'],
      github: 'https://github.com/sailahari2004/SmartBusID',
      demo: '', // No demo for this project
      image: SmartBusIDImg,
    },
    {
      title: 'Predicting Groundwater Levels',
      description:
        'An SVR-based machine learning model predicts groundwater levels using rainfall, land use, and hydrogeological data, enhancing prediction accuracy through optimized feature selection and error evaluation metrics.',
      technologies: ['Machine Learning', 'SVR', 'Python'],
      github: '', // No GitHub
      demo: '', // No demo
      image: GWLImg,
    },
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">Some of my recent work</p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div
                className="project-image"
                style={{
                  backgroundImage: `url(${project.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                {/* Show overlay icons only if links exist */}
                {(project.github || project.demo) && (
                  <div className="project-overlay">
                    <div className="project-links">
                      {project.github && (
                        <a
                          href={project.github}
                          className="project-link"
                          aria-label="View GitHub"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github size={24} />
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          className="project-link"
                          aria-label="View Live Demo"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink size={24} />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Show buttons only if links exist */}
                {(project.github || project.demo) && (
                  <div className="project-actions">
                    {project.github && (
                      <a
                        href={project.github}
                        className="project-button"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github size={18} />
                        <span>Code</span>
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        className="project-button primary"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink size={18} />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
