import {
  FiCheckCircle,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="container">

        <div className="section-heading">
          <p className="section-label">EXPERIENCE</p>

          <h2>
            Professional experience
            <span> beyond the code.</span>
          </h2>

          <p className="section-intro">
            My professional experience has helped me develop
            practical problem-solving, process improvement and
            collaboration skills.
          </p>
        </div>

        <div className="experience-card">

          <div className="experience-header">

            <div>
              <p className="experience-period">
                2 YEARS EXPERIENCE
              </p>

              <h3>Production Engineer</h3>

              <p className="experience-company">
                Sigma Electrical Manufacturing Corporation Pvt. Ltd.
              </p>

              <p className="experience-location">
                Pune, Maharashtra
              </p>
            </div>

            <div className="experience-badge">
              Engineering
            </div>

          </div>

          <div className="experience-divider"></div>

          <div className="experience-content">

            <p className="experience-summary">
              Worked on production workflows, manufacturing process
              optimization and quality-focused operations while
              collaborating with cross-functional teams.
            </p>

            <div className="experience-points">

              <div className="experience-point">
                <FiCheckCircle />

                <div>
                  <h4>Production Workflow</h4>

                  <p>
                    Managed production workflows and supported
                    efficient manufacturing operations.
                  </p>
                </div>
              </div>

              <div className="experience-point">
                <FiTrendingUp />

                <div>
                  <h4>Process Optimization</h4>

                  <p>
                    Contributed to process improvements aimed at
                    reducing downtime and improving operational flow.
                  </p>
                </div>
              </div>

              <div className="experience-point">
                <FiUsers />

                <div>
                  <h4>Cross-functional Collaboration</h4>

                  <p>
                    Worked with different teams to coordinate
                    mechanical operations and maintain quality standards.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Experience;