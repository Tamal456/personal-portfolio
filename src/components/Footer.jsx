import {
  FiArrowUp,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiFileText,
} from "react-icons/fi";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-main">

          {/* BRAND */}

          <div className="footer-brand">

            <a href="#home" className="footer-logo">
              TB<span>.</span>
            </a>

            <p>
              Information Technology student and aspiring
              frontend developer focused on building modern,
              responsive, and user-friendly web experiences.
            </p>

          </div>


          {/* NAVIGATION */}

          <div className="footer-links">

            <div>
              <p className="footer-title">
                NAVIGATION
              </p>

              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#experience">Experience</a>
              <a href="#skills">Skills</a>
            </div>


            <div>
              <p className="footer-title">
                EXPLORE
              </p>

              <a href="#projects">Projects</a>
              <a href="#education">Education</a>
              <a href="#research">Research</a>
              <a href="#contact">Contact</a>
            </div>

          </div>


          {/* CONNECT */}

          <div className="footer-connect">

            <p className="footer-title">
              CONNECT
            </p>

            <a
              href="mailto:banerjeetamal408@gmail.com"
              className="footer-contact-link"
            >
              <FiMail />
              Email me
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-link"
            >
              <FiFileText />
              View Resume
            </a>


            <div className="footer-socials">

             <a
  href="https://github.com/Tamal456"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="GitHub"
>
  <FiGithub />
</a>

             <a
  href="https://www.linkedin.com/in/tamal-banerjee"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="LinkedIn"
>
  <FiLinkedin />
</a>

            </div>

          </div>

        </div>


        {/* FOOTER BOTTOM */}

        <div className="footer-bottom">

          <p>
            © {new Date().getFullYear()} Tamal Banerjee.
            All rights reserved.
          </p>

          <button
            type="button"
            className="back-to-top"
            onClick={scrollToTop}
          >
            Back to top
            <FiArrowUp />
          </button>

        </div>

      </div>
    </footer>
  );
}

export default Footer;