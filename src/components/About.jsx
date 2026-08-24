import {
  FiArrowUpRight,
  FiCode,
  FiLayers,
  FiTarget,
  FiCompass,
} from "react-icons/fi";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">

        <div className="section-heading">
          <p className="section-label">
            ABOUT ME
          </p>

          <h2>
            From engineering experience
            <span> to software development.</span>
          </h2>

          <p className="section-intro">
            I am an Information Technology student with a strong
            engineering background and a growing focus on frontend
            and software development.
          </p>
        </div>


        <div className="about-grid">

          <div className="about-text">

            <p>
              I am currently pursuing a B.Tech in Information
              Technology at Asansol Engineering College. My
              development journey combines academic learning,
              hands-on software projects, and professional
              experience in engineering operations.
            </p>

            <p>
              Before moving deeper into software development,
              I worked as a Production Engineer for two years.
              That experience strengthened my approach to problem
              solving, process optimization, quality, and teamwork.
            </p>

            <p>
              Today, I enjoy creating responsive interfaces and
              practical web applications using React, JavaScript,
              HTML, CSS, and other modern development technologies.
            </p>

            <p>
              My interests include frontend development, building
              practical web applications, learning modern software
              technologies, and exploring new ways to turn ideas
              into useful digital experiences.
            </p>

            <a
              href="#projects"
              className="text-link"
            >
              Explore my projects
              <FiArrowUpRight />
            </a>

          </div>


          <div className="about-cards">

            <div className="about-card">

              <div className="about-card-icon">
                <FiCode />
              </div>

              <h3>
                Frontend Development
              </h3>

              <p>
                Building responsive and user-focused interfaces
                with React, JavaScript, HTML and CSS.
              </p>

            </div>


            <div className="about-card">

              <div className="about-card-icon">
                <FiLayers />
              </div>

              <h3>
                Project Building
              </h3>

              <p>
                Turning ideas into practical applications through
                structured development and reusable components.
              </p>

            </div>


            <div className="about-card">

              <div className="about-card-icon">
                <FiCompass />
              </div>

              <h3>
                Interests & Learning
              </h3>

              <p>
                Exploring modern web technologies, software
                development, practical projects, and continuous
                technical learning.
              </p>

            </div>


            <div className="about-card">

              <div className="about-card-icon">
                <FiTarget />
              </div>

              <h3>
                Career Objective
              </h3>

              <p>
                To grow as a software and frontend developer while
                applying my technical knowledge to build useful,
                responsive, and reliable digital solutions.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;