import React from 'react'
import './Projects.css'
import '../../styles/project-card.css'
import ecom from "../../assets/e-commrece.png"
import port from "../../assets/portfolio.png"
import ai from "../../assets/aicodeimg.png"
import store from "../../assets/store.png"

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce with authentication, product management, cart, and payments.",
      image: ecom,
      technologies: ["React", "Node.js", "MongoDB", "Express", "Redux"],
      liveLink: "https://e-commerce-mu-ebon.vercel.app/",
      githubLink: "https://github.com/DARSHAN-6674/E-commerce-"
    },
    {
      id: 2,
      title: "StoreHub",
      description: "Modern e-commerce with inventory management, auth, and a seamless shopping flow.",
      image: store,
      technologies: ["React", "Node.js", "Express", "MongoDB", "JWT"],
      liveLink: "#",
      githubLink: "https://github.com/Darshanraval2/StoreHub-.git"
    },
    {
      id: 3,
      title: "AI Code Reviewer",
      description: "AI-powered code review that analyzes quality, suggests fixes, and flags issues.",
      image: ai,
      technologies: ["React", "Node.js", "Express", "Google AI Studio", "MERN"],
      liveLink: "https://aicodereviewer1.netlify.app",
      githubLink: "https://github.com/Darshanraval2/AI-Code-Reviewer-.git"
    },
    {
      id: 4,
      title: "Portfolio Website",
      description: "Responsive portfolio showcasing projects and skills with a modern engineering UI.",
      image: port,
      technologies: ["React", "JavaScript", "CSS"],
      liveLink: "https://darshan-portfolio-darshan-6674s-projects.vercel.app/",
      githubLink: "https://github.com/DARSHAN-6674/Portfolio"
    }
  ]

  return (
    <div className="projects-container projects-page">
      <div className="projects-content">
        <header className="projects-header">
          <p className="projects-eyebrow">Selected work</p>
          <h1>My Projects</h1>
          <p className="projects-intro">
            Production-ready builds across the MERN stack, e-commerce, and AI tooling —
            each project reflects real-world constraints and clean architecture.
          </p>
        </header>

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.id} className="project-card project-card--engineering">
              <div className="project-media-frame">
                <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" />
                <div className="project-overlay">
                  <div className="project-links">
                    {project.liveLink && project.liveLink !== '#' && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        <i className="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
                        Live
                      </a>
                    )}
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link project-link--outline"
                    >
                      <i className="fab fa-github" aria-hidden="true"></i>
                      Code
                    </a>
                  </div>
                </div>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-technologies">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Projects
