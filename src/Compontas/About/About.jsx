import React from 'react'
import './About.css'

const About = ({ embedded = false }) => {
  return (
    <div className={`about-container ${embedded ? 'about-container--embedded' : ''}`}>
      <div className="about-section">
        <h1><i className="fas fa-user" aria-hidden="true"></i> About Me</h1>

        <div className="about-bento">
          <div className="bento-cell bento-intro">
            <p className="about-text">
              I am a front-end and MERN Stack Developer passionate about React.js and Redux.
              I build scalable, high-performance web applications with Node.js, JavaScript,
              MongoDB, and Express.js — focused on solving complex problems with clean solutions.
            </p>
          </div>

          <div className="bento-cell bento-skill">
            <h3><i className="fas fa-laptop-code" aria-hidden="true"></i> Frontend</h3>
            <ul>
              <li><i className="fab fa-react" aria-hidden="true"></i> React.js</li>
              <li><i className="fab fa-html5" aria-hidden="true"></i> HTML5 & CSS3</li>
              <li><i className="fab fa-js" aria-hidden="true"></i> JavaScript (ES6+)</li>
              <li><i className="fas fa-mobile-alt" aria-hidden="true"></i> Responsive Design</li>
              <li><i className="fab fa-figma" aria-hidden="true"></i> Figma</li>
            </ul>
          </div>

          <div className="bento-cell bento-skill">
            <h3><i className="fas fa-server" aria-hidden="true"></i> Backend</h3>
            <ul>
              <li><i className="fab fa-node-js" aria-hidden="true"></i> Node.js</li>
              <li><i className="fas fa-code-branch" aria-hidden="true"></i> Express.js</li>
              <li><i className="fas fa-database" aria-hidden="true"></i> MongoDB</li>
              <li><i className="fas fa-plug" aria-hidden="true"></i> RESTful APIs</li>
            </ul>
          </div>

          <div className="bento-cell bento-skill">
            <h3><i className="fas fa-tools" aria-hidden="true"></i> Tools</h3>
            <ul>
              <li><i className="fab fa-git-alt" aria-hidden="true"></i> Git & GitHub</li>
              <li><i className="fas fa-code" aria-hidden="true"></i> VS Code</li>
              <li><i className="fas fa-paper-plane" aria-hidden="true"></i> Postman</li>
              <li><i className="fab fa-npm" aria-hidden="true"></i> npm</li>
            </ul>
          </div>

          <div className="bento-cell bento-experience">
            <h2><i className="fas fa-briefcase" aria-hidden="true"></i> Experience</h2>
            <h3><i className="fas fa-laptop-code" aria-hidden="true"></i> MERN Stack Developer</h3>
            <p className="duration"><i className="far fa-calendar-alt" aria-hidden="true"></i> 2024 — Intern</p>
            <ul>
              <li>Developed full-stack apps with React, Node.js, and MongoDB</li>
              <li>Implemented responsive designs and optimized UX</li>
              <li>Collaborated with teams to deliver high-quality solutions</li>
            </ul>
          </div>

          <div className="bento-cell bento-education">
            <h2><i className="fas fa-graduation-cap" aria-hidden="true"></i> Education</h2>
            <h3><i className="fas fa-university" aria-hidden="true"></i> B.E. Computer Engineering</h3>
            <p className="duration"><i className="far fa-calendar-alt" aria-hidden="true"></i> 2023 — Present</p>
            <h3><i className="fas fa-university" aria-hidden="true"></i> Diploma, Computer Engineering</h3>
            <p className="duration"><i className="far fa-calendar-alt" aria-hidden="true"></i> 2019 — 2023</p>
            <p className="education-note">Focused on software development and web technologies</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
