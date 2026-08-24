import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Research from "./components/Research";
import Resume from "./components/Resume";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Experience />

        <Skills />

        <Projects />
        <Education />
         <Research />
         <Resume />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;