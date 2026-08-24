import {
  FiBookOpen,
  FiAward,
  FiCalendar,
  FiMapPin,
} from "react-icons/fi";

const education = [
  {
    level: "B.Tech",
    degree: "B.Tech in Information Technology",
    institution: "Asansol Engineering College",
    organization:
      "Maulana Abul Kalam Azad University of Technology",
    location: "Asansol, West Bengal",
    period: "2023 – 2026",
    result: "7.31",
    icon: <FiBookOpen />,
  },
  {
    level: "Diploma",
    degree: "Diploma in Mechanical Engineering",
    institution: "The New Horizons Institute of Technology",
    organization:
      "West Bengal State Council of Technical Education",
    location: "Durgapur, West Bengal",
    period: "2017 – 2020",
    result: "Overall: 76.5%",
    icon: <FiAward />,
  },
  {
    level: "School",
    degree: "Higher Secondary (12th) & Secondary (10th)",
    institution: "Ushagram Boys’ High School",
    organization:
      "West Bengal Board of Secondary & Higher Secondary Education",
    location: "Asansol, West Bengal",
    period: "2015 – 2017",
    result: "HS: 62% — Secondary: 69.57%",
    icon: <FiBookOpen />,
  },
];

function Education() {
  return (
    <section className="education-section" id="education">
      <div className="container">

        <div className="section-heading">
          <p className="section-label">EDUCATION</p>

          <h2>
            My academic
            <span> journey.</span>
          </h2>

          <p className="section-intro">
            My academic journey combines information technology,
            software development, and a strong foundation in
            mechanical engineering.
          </p>
        </div>

        <div className="education-layout">

          <div className="education-timeline">

            {education.map((item) => (
              <article
                className="education-card"
                key={item.degree}
              >

                <div className="education-marker">
                  {item.icon}
                </div>

                <div className="education-card-content">

                  <div className="education-top">

                    <span className="education-type">
                      {item.level}
                    </span>

                    <span className="education-score">
                      {item.result}
                    </span>

                  </div>

                  <h3>{item.degree}</h3>

                  <p className="education-institution">
                    {item.institution}
                  </p>

                  <p className="education-university">
                    {item.organization}
                  </p>

                  <div className="education-meta">

                    <span>
                      <FiCalendar />
                      {item.period}
                    </span>

                    <span>
                      <FiMapPin />
                      {item.location}
                    </span>

                  </div>

                </div>

              </article>
            ))}

          </div>

          <div className="education-side">

            <div className="education-highlight">

              <div className="highlight-icon">
                <FiBookOpen />
              </div>

              <p className="section-label">
                ACADEMIC FOUNDATION
              </p>

              <h3>
                Technology,
                <span> engineering & learning.</span>
              </h3>

              <p>
                My academic journey combines Information Technology
                with an earlier foundation in Mechanical Engineering,
                giving me a multidisciplinary approach to learning
                and problem solving.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Education;