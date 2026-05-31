import "./Home.css"
import "../../styles/project-card.css"
import darshan from "../../assets/darshan2.jpg"
import { Link } from 'react-router-dom'
import About from '../About/About'
import port from "../../assets/portfolio.png"
import ai from "../../assets/aicodeimg.png"
import cv from "../../assets/DarshanlinkCV.pdf"

const Home = () => {
  return (
    <div className='home-container'>
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Hi, I'm Darshan</h1>
            <h2>MERN Stack Developer</h2>
            <p className="hero-description">
              Passionate about building interactive web apps.
              Transforming ideas into responsive web experiences with React, Node.js & MongoDB
            </p>
            <div className="hero-buttons">
              <Link to="/contact" className="cta-button primary">Get in Touch</Link>
              <Link to="/projects" className="cta-button secondary">View Projects</Link>
              <a
                href={cv}
                download="Darshan-Raval-CV.pdf"
                className="cta-button outline"
              >
                <i className="fas fa-file-arrow-down" aria-hidden="true"></i>
                Download CV
              </a>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-container">
              <img src={darshan} alt="Darshan Raval" />
            </div>
          </div>
        </div>
      </section>

      <div className="scrolltext">
        <h4>
          <span>Web Developer</span>
          <span className="separator">•</span>
          <span>MERN Stack</span>
          <span className="separator">•</span>
          <span>Full Stack Developer</span>
          <span className="separator">•</span>
          <span>React Specialist</span>
          <span className="separator">•</span>
        </h4>
      </div>

      <section id="skills" className="skills-preview">
        <h2>What I Do</h2>
        <div className="skills-bento">
          <div className="skill-card skill-card--featured">
            <i className="fas fa-code" aria-hidden="true"></i>
            <h3>Frontend Development</h3>
            <p>Creating responsive and interactive user interfaces with React.js</p>
          </div>
          <div className="skill-card">
            <i className="fas fa-server" aria-hidden="true"></i>
            <h3>Backend Development</h3>
            <p>Building robust server-side applications with Node.js and Express</p>
          </div>
          <div className="skill-card skill-card--wide">
            <i className="fas fa-database" aria-hidden="true"></i>
            <h3>Database Management</h3>
            <p>Designing and implementing MongoDB databases for optimal performance</p>
          </div>
        </div>
      </section>

      <section id="about" className="about-embed">
        <About embedded />
      </section>

      <section id="projects" className="featured-projects">
        <h2>Featured Projects</h2>
        <div className="projects-grid">
          <article className="project-card project-card--engineering">
            <div className="project-media-frame">
              <img src={ai} alt="AI Code Reviewer" />
            </div>
            <div className="project-info">
              <a href="https://aicodereviewer1.netlify.app" target="_blank" rel="noopener noreferrer">
                <h3>AI Code Reviewer</h3>
              </a>
              <p>AI Code Review tool corrects code and suggests improvements.</p>
              <div className="project-tags">
                <span>React</span>
                <span>Node.js</span>
                <span>Google AI Studio</span>
                <span>MERN</span>
              </div>
            </div>
          </article>
          <article className="project-card project-card--engineering">
            <div className="project-media-frame">
              <img src={port} alt="Portfolio" />
            </div>
            <div className="project-info">
              <a href="https://portfolio-three-peach-74.vercel.app/" target="_blank" rel="noopener noreferrer">
                <h3>Portfolio</h3>
              </a>
              <p>Responsive website application</p>
              <div className="project-tags">
                <span>React</span>
                <span>Node.js</span>
                <span>CSS</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="contact" className="cta-section">
        <h2>Let's Work Together</h2>
        <p>I'm always open to discussing new projects and opportunities</p>
        <Link to="/contact" className="cta-button primary">Get in Touch</Link>
      </section>
    </div>
  )
}

export default Home
