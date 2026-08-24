import { useState } from "react";

import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
  FiGithub,
  FiLinkedin,
} from "react-icons/fi";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container">

        <div className="section-heading contact-heading">

          <p className="section-label">
            GET IN TOUCH
          </p>

          <h2>
            Let's build something
            <span> meaningful.</span>
          </h2>

          <p className="section-intro">
            Whether you have an opportunity, a project idea,
            or simply want to connect, feel free to reach out.
          </p>

        </div>

        <div className="contact-layout">

          {/* CONTACT INFORMATION */}

          <div className="contact-info">

            <div className="contact-card">

              <div className="contact-card-icon">
                <FiMail />
              </div>

              <div>
                <span className="contact-card-label">
                  EMAIL
                </span>

                <a href="mailto:banerjeetamal408@gmail.com">
                  banerjeetamal408@gmail.com
                </a>
              </div>

            </div>


            <div className="contact-card">

              <div className="contact-card-icon">
                <FiPhone />
              </div>

              <div>
                <span className="contact-card-label">
                  PHONE
                </span>

                <a href="tel:+917872033210">
                  +917872033210
                </a>
              </div>

            </div>


            <div className="contact-card">

              <div className="contact-card-icon">
                <FiMapPin />
              </div>

              <div>
                <span className="contact-card-label">
                  LOCATION
                </span>

                <p>
                  Asansol, West Bengal, India
                </p>
              </div>

            </div>


            <div className="contact-socials">

              <span>
                FIND ME ONLINE
              </span>

              <div>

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


          {/* CONTACT FORM */}

          <div className="contact-form-wrapper">

            <form
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate={false}
            >

              <div className="form-row">

                <div className="form-group">

                  <label htmlFor="name">
                    Your Name
                  </label>

                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your name"
                    required
                  />

                </div>


                <div className="form-group">

                  <label htmlFor="email">
                    Email Address
                  </label>

                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    required
                  />

                </div>

              </div>


              <div className="form-group">

                <label htmlFor="subject">
                  Subject
                </label>

                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="What would you like to discuss?"
                  required
                />

              </div>


              <div className="form-group">

                <label htmlFor="message">
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  placeholder="Write your message..."
                  required
                ></textarea>

              </div>


              <button
                type="submit"
                className="contact-submit"
              >
                {submitted
                  ? "Message Ready to Send ✓"
                  : "Send Message"}

                {!submitted && <FiSend />}
              </button>


              {submitted && (
                <p className="form-success">
                  Thanks! Your message has been captured
                  successfully.
                </p>
              )}

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;