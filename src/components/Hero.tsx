import { useState, useEffect } from "react";
import { personalInfo, highlights } from "../data/resume";
import "./Hero.css";

export default function Hero() {
  const [taglineIdx, setTaglineIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typing effect
  useEffect(() => {
    const currentTagline = personalInfo.taglines[taglineIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed.length < currentTagline.length) {
      timeout = setTimeout(() => setDisplayed(currentTagline.slice(0, displayed.length + 1)), 60);
    } else if (!isDeleting && displayed.length === currentTagline.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
    } else if (isDeleting && displayed.length === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setTaglineIdx((prev) => (prev + 1) % personalInfo.taglines.length);
      }, 0);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, taglineIdx]);

  return (
    <section id="hero" className="hero">
      {/* Decorative orbs */}
      <div className="hero__orb hero__orb--1" />
      <div className="hero__orb hero__orb--2" />
      <div className="hero__orb hero__orb--3" />

      <div className="hero__content">
        <p className="hero__greeting">Hello, I'm</p>
        <h1 className="hero__name gradient-text">{personalInfo.name}</h1>
        <p className="hero__title">{personalInfo.title}</p>
        <p className="hero__tagline">
          <span className="hero__tagline-text">{displayed}</span>
        </p>

        <div className="hero__cta-group">
          <a href="#contact" className="hero__cta hero__cta--primary" onClick={(e) => {
            e.preventDefault();
            document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
          }}>
            <span>✉️</span> Get in Touch
          </a>
          <a href="#experience" className="hero__cta hero__cta--secondary" onClick={(e) => {
            e.preventDefault();
            document.querySelector("#experience")?.scrollIntoView({ behavior: "smooth" });
          }}>
            <span>📄</span> View Experience
          </a>
        </div>

        <div className="hero__stats">
          {highlights.map((h) => (
            <div className="hero__stat" key={h.label}>
              <div className="hero__stat-value">{h.value}</div>
              <div className="hero__stat-label">{h.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="hero__scroll-indicator">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}
