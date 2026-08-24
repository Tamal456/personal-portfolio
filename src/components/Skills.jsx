import {
  FiCode,
  FiLayers,
  FiTool,
} from "react-icons/fi";

const skillGroups = [
  {
    icon: <FiCode />,
    title: "Programming & Web",
    description:
      "Languages and core technologies used to build applications.",
    skills: [
      "JavaScript",
      "Python",
      "Java",
      "C",
      "HTML",
      "CSS",
      "SQL",
    ],
  },
  {
    icon: <FiLayers />,
    title: "Frameworks & Backend",
    description:
      "Frameworks and technologies used across application development.",
    skills: [
      "React",
      "Bootstrap",
      "Flask",
      "Spring Boot",
      "MySQL",
    ],
  },
  {
    icon: <FiTool />,
    title: "Developer Tools",
    description:
      "Tools I use for development and project workflow.",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
    ],
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="container">

        <div className="section-heading">

          <p className="section-label">
            TECHNICAL SKILLS
          </p>

          <h2>
            Tools I use to
            <span> build and learn.</span>
          </h2>

          <p className="section-intro">
            A growing technical toolkit covering frontend development,
            programming, backend technologies, databases, and developer tools.
          </p>

        </div>


        <div className="skills-grid">

          {skillGroups.map((group) => (
            <article
              className="skill-card"
              key={group.title}
            >

              <div className="skill-icon">
                {group.icon}
              </div>

              <h3>
                {group.title}
              </h3>

              <p className="skill-description">
                {group.description}
              </p>

              <div className="skill-list">

                {group.skills.map((skill) => (
                  <span
                    className="skill-tag"
                    key={skill}
                  >
                    {skill}
                  </span>
                ))}

              </div>

            </article>
          ))}

        </div>


        <div className="skills-highlight">

          <div>

            <span className="highlight-label">
              CURRENT FOCUS
            </span>

            <h3>
              Frontend development with React & JavaScript
            </h3>

          </div>

          <a
            href="#projects"
            className="skills-link"
          >
            See my projects →
          </a>

        </div>

      </div>
    </section>
  );
}

export default Skills;