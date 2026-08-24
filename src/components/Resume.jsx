import {
  FiDownload,
  FiExternalLink,
  FiFileText,
  FiBriefcase,
  FiBookOpen,
  FiCode,
} from "react-icons/fi";

function Resume() {
  return (
    <section className="resume-section" id="resume">
      <div className="container">

        <div className="resume-wrapper">

          <div className="resume-content">

            <p className="section-label">
              RESUME
            </p>

            <h2>
              A closer look at my
              <span> experience.</span>
            </h2>

            <p className="resume-description">
              Explore my academic background, professional
              experience, technical skills, projects, and
              development journey through my resume.
            </p>

            <div className="resume-highlights">

              <div className="resume-highlight">
                <div className="resume-highlight-icon">
                  <FiBriefcase />
                </div>

                <div>
                  <strong>Professional Experience</strong>
                  <span>Production Engineering</span>
                </div>
              </div>

              <div className="resume-highlight">
                <div className="resume-highlight-icon">
                  <FiBookOpen />
                </div>

                <div>
                  <strong>Education</strong>
                  <span>B.Tech in Information Technology</span>
                </div>
              </div>

              <div className="resume-highlight">
                <div className="resume-highlight-icon">
                  <FiCode />
                </div>

                <div>
                  <strong>Technical Skills</strong>
                  <span>React, JavaScript & Web Technologies</span>
                </div>
              </div>

            </div>

            <div className="resume-actions">

              <a
                href="/resume.pdf"
                download="Tamal_Banerjee_Resume.pdf"
                className="resume-button primary"
              >
                Download CV
                <FiDownload />
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="resume-button secondary"
              >
                View Resume
                <FiExternalLink />
              </a>

            </div>

          </div>


          <div className="resume-preview">

            <div className="resume-paper">

              <div className="resume-paper-top">
                <div className="resume-file-icon">
                  <FiFileText />
                </div>

                <div>
                  <span className="resume-file-label">
                    PROFESSIONAL RESUME
                  </span>

                  <h3>
                    Tamal Banerjee
                  </h3>
                </div>
              </div>

              <div className="resume-line large"></div>
              <div className="resume-line medium"></div>

              <div className="resume-paper-grid">

                <div>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <div>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

              </div>

              <div className="resume-paper-footer">
                <span>Frontend Developer</span>
                <span>2026</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Resume;