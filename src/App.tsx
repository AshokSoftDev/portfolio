import PlaybackProvider from "./context/PlaybackProvider";
import CinematicMedia from "./components/CinematicMedia";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Systems from "./components/Systems";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  return (
    <PlaybackProvider>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <CinematicMedia scene="workspace">
          <About />
          <Experience />
        </CinematicMedia>
        <Projects />
        <CinematicMedia scene="systems">
          <Systems />
          <Skills />
        </CinematicMedia>
        <Education />
        <CinematicMedia scene="contact" fallback={<div className="portal-light" />}>
          <Contact />
        </CinematicMedia>
      </main>
      <Footer />
    </PlaybackProvider>
  );
}
