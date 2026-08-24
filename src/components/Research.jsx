import {
  FiBookOpen,
  FiExternalLink,
  FiAward,
  FiCalendar,
} from "react-icons/fi";

function Research() {
  return (
    <section className="research-section" id="research">
      <div className="container">

        <div className="section-heading">

          <p className="section-label">
            RESEARCH PUBLICATION
          </p>

          <h2>
            Published research,
            <span> academic contribution.</span>
          </h2>

          <p className="section-intro">
            My academic work extends beyond coursework through
            research publication and participation in the National
            Conference on Computation & IoT 2026.
          </p>

        </div>

        <article className="research-publication">

          <div className="research-publication-icon">
            <FiBookOpen />
          </div>

          <div className="research-publication-content">

            <div className="research-top">

              <span className="research-badge">
                NCCCI 2.0 · 2026
              </span>

              <span className="research-status">
                Published
              </span>

            </div>

            <h3>
              Proceedings of the National Conference
              on Computation & IoT 2026
            </h3>

            <p>
              Published research work in the Proceedings of the
              National Conference on Computation & IoT 2026
              (NCCCI 2.0).
            </p>

            <div className="research-meta">

              <span>
                <FiAward />
                Conference Proceedings
              </span>

              <span>
                <FiCalendar />
                May 2026
              </span>

              <span>
                <FiBookOpen />
                Zenodo
              </span>

            </div>

            <a
              href="https://doi.org/10.5281/zenodo.20285585"
              target="_blank"
              rel="noopener noreferrer"
              className="research-link"
            >
              View Publication
              <FiExternalLink />
            </a>

          </div>

        </article>

      </div>
    </section>
  );
}

export default Research;