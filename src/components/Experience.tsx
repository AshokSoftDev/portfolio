import { experiences } from "../data/resume";
import "./Experience.css";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section__container">
        <div className="section__header">
          <span className="section__label">Experience</span>
          <h2 className="section__title">Professional Journey</h2>
          <p className="section__subtitle">
            Building enterprise-grade applications across healthcare, government, and technology domains.
          </p>
        </div>

        <div className="experience__timeline">
          {experiences.map((exp) => (
            <div className="experience__item animate-on-scroll" key={exp.company}>
              <div className="experience__dot" />
              <div className="experience__card">
                <div className="experience__header">
                  <div>
                    <div className="experience__role">{exp.role}</div>
                    <div className="experience__company">{exp.company}</div>
                  </div>
                  <span className="experience__period">📅 {exp.period}</span>
                </div>
                <ul className="experience__highlights">
                  {exp.highlights.map((h, i) => (
                    <li className="experience__highlight" key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
