import {
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiCode,
  FiDownload,
} from "react-icons/fi";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">

        <div className="hero-content">

          <p className="hero-eyebrow">
            <span></span>
            FRONTEND DEVELOPER
          </p>

          <h1>
            Hi, I'm{" "}
            <span className="hero-name">
              Tamal Banerjee
            </span>
          </h1>

          <h2>
            I build modern and responsive
            <span> web experiences.</span>
          </h2>

          <p className="hero-description">
            Information Technology student and software developer
            focused on building responsive web applications using
            React, JavaScript, and modern development technologies.
          </p>

          <div className="hero-buttons">

            <a
              href="#projects"
              className="btn btn-primary"
            >
              View My Projects
              <FiArrowUpRight />
            </a>

            <a
              href="/resume.pdf"
              className="btn btn-secondary"
              download
            >
              Download CV
              <FiDownload />
            </a>

          </div>

          <div className="hero-socials">

            <a
              href="https://github.com/Tamal456"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="social-link"
            >
              <FiGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/tamal-banerjee"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="social-link"
            >
              <FiLinkedin />
            </a>

            <a
              href="https://leetcode.com/u/Tamal456/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode"
              className="social-link"
            >
              <FiCode />
            </a>

          </div>

        </div>


        <div className="hero-visual">

          <div className="hero-card">

            <div className="hero-card-top">
              <span className="status-dot"></span>
              Available for opportunities
            </div>

           <div className="hero-avatar">
  <img
    src="/profile.jpg"
    alt="Tamal Banerjee"
  />
</div>

            <h3>
              Tamal Banerjee
            </h3>

            <p>
              Frontend Developer
            </p>

            <div className="hero-tech-stack">
              <span>React</span>
              <span>JavaScript</span>
              <span>HTML</span>
              <span>CSS</span>
            </div>

          </div>


          <div className="floating-card floating-card-one">
            <strong>3+</strong>
            <span>Projects</span>
          </div>


          <div className="floating-card floating-card-two">
            <strong>React</strong>
            <span>Frontend</span>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;