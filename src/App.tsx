import { MotionConfig } from "framer-motion";
import AmbientBackground from "./components/AmbientBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SectionDivider from "./components/SectionDivider";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="app">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <AmbientBackground />
        <Navbar />

        <main id="main-content" className="app__main">
          <Hero />
          <SectionDivider />
          <About />
          <SectionDivider />
          <Experience />
          <SectionDivider />
          <Projects />
          <SectionDivider />
          <Skills />
          <SectionDivider />
          <Education />
          <SectionDivider />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
