import {
  FiArrowUpRight,
  FiExternalLink,
  FiGithub,
} from "react-icons/fi";

const projects = [
  {
    number: "01",
    title: "MindMate",
    category: "AI-Powered Application",
    description:
      "An AI-powered conversational application featuring multimodal interaction, advanced responsiveness, computer vision, and hand-tracking capabilities.",
    technologies: [
      "Python",
      "React",
      "Flask",
      "OpenCV",
      "MediaPipe",
    ],
    github:
      "https://github.com/Tamal456/-Mind-Mate",
    featured: true,
  },
  {
    number: "02",
    title: "Edusity University Site",
    category: "Educational Platform",
    description:
      "A responsive institutional portal designed to present degree tracks, campus information, student feedback, and a structured university experience.",
    technologies: [
      "React",
      "HTML",
      "CSS",
      "JavaScript",
      "MySQL",
    ],
    github:
      "https://github.com/Tamal456/EDUSITY_UNIVERSITY-_SITE",
    featured: false,
  },
  {
    number: "03",
    title: "Travel & Tourism Website",
    category: "Travel Platform",
    description:
      "A responsive travel exploration platform for browsing holiday itineraries and exploring a tour-booking experience across different screen sizes.",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
    ],
    github:
      "https://github.com/Tamal456/Travel_Tourism",
    featured: false,
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="container">

        <div className="section-heading projects-heading">

          <div>
            <p className="section-label">
              SELECTED PROJECTS
            </p>

            <h2>
              Things I've
              <span> built.</span>
            </h2>
          </div>

          <p className="section-intro">
            A selection of academic and personal projects
            demonstrating my experience with frontend development,
            application building, and practical problem solving.
          </p>

        </div>


        <div className="projects-list">

          {projects.map((project) => (
            <article
              className={`project-card ${
                project.featured
                  ? "project-featured"
                  : ""
              }`}
              key={project.title}
            >

              <div className="project-number">
                {project.number}
              </div>


              <div className="project-content">

                <p className="project-category">
                  {project.category}
                </p>

                <h3>
                  {project.title}
                </h3>

                <p className="project-description">
                  {project.description}
                </p>


                <div className="project-technologies">

                  {project.technologies.map(
                    (technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    )
                  )}

                </div>


                <div className="project-actions">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                    aria-label={`View ${project.title} project on GitHub`}
                  >
                    View Project
                    <FiArrowUpRight />
                  </a>


                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-github"
                    aria-label={`View ${project.title} GitHub repository`}
                  >
                    <FiGithub />
                    GitHub
                  </a>

                </div>

              </div>


              <div className="project-visual">

                <div className="project-window">

                  <div className="window-bar">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>


                  <div className="project-preview">

                    {project.number === "01" && (
                      <>
                        <div className="preview-circle">
                          AI
                        </div>

                        <div className="preview-lines">
                          <span></span>
                          <span></span>
                          <span></span>
                        </div>
                      </>
                    )}


                    {project.number === "02" && (
                      <>
                        <div className="preview-header"></div>

                        <div className="preview-grid">
                          <span></span>
                          <span></span>
                          <span></span>
                        </div>
                      </>
                    )}


                    {project.number === "03" && (
                      <>
                        <div className="preview-landscape"></div>

                        <div className="preview-travel-cards">
                          <span></span>
                          <span></span>
                          <span></span>
                        </div>
                      </>
                    )}

                  </div>

                </div>

              </div>

            </article>
          ))}

        </div>


        <div className="projects-footer">

          <p>
            More projects and internship work will be added
            as they are completed.
          </p>

          <a href="#contact">
            Let's work together
            <FiExternalLink />
          </a>

        </div>

      </div>
    </section>
  );
}

export default Projects;