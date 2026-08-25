import { education } from "../data/resume";
import "./Education.css";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="section__container">
        <div className="section__header">
          <span className="section__label">Education</span>
          <h2 className="section__title">Academic Background</h2>
          <p className="section__subtitle">
            A solid engineering foundation powering a career in software development.
          </p>
        </div>

        <div className="education__card animate-on-scroll">
          <div className="education__icon">🎓</div>
          <div className="education__degree">{education.degree}</div>
          <div className="education__institution">{education.institution}</div>
          <span className="education__year">🗓️ Class of {education.year}</span>
        </div>
      </div>
    </section>
  );
}
