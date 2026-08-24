import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigation = (event, sectionId) => {
    event.preventDefault();

    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      window.history.pushState(
        null,
        "",
        `#${sectionId}`
      );
    }

    setMenuOpen(false);
  };

  const navigation = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Experience", id: "experience" },
    { label: "Skills", id: "skills" },
    { label: "Projects", id: "projects" },
    { label: "Education", id: "education" },
    { label: "Research", id: "research" },
    { label: "Contact", id: "contact" },
    { label: "Resume", id: "resume" },
  ];

  return (
    <header className="navbar">
      <div className="container navbar-container">

        <a
          href="#home"
          className="navbar-logo"
          onClick={(event) =>
            handleNavigation(event, "home")
          }
        >
          TB<span>.</span>
        </a>

        <nav
          className={`navbar-menu ${
            menuOpen ? "active" : ""
          }`}
        >

          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(event) =>
                handleNavigation(event, item.id)
              }
            >
              {item.label}
            </a>
          ))}

        </nav>

        <button
          type="button"
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={
            menuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

      </div>
    </header>
  );
}

export default Navbar;