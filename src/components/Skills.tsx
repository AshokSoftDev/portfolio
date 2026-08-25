import { skillCategories } from "../data/resume";
import "./Skills.css";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section__container">
        <div className="section__header">
          <span className="section__label">Technical Skills</span>
          <h2 className="section__title">My Technology Toolkit</h2>
          <p className="section__subtitle">
            A versatile skill set spanning frontend, backend, AI, telephony, and cloud technologies.
          </p>
        </div>

        <div className="skills__grid">
          {skillCategories.map((cat) => (
            <div className="skills__card animate-on-scroll" key={cat.category}>
              <div className="skills__card-header">
                <span className="skills__card-icon">{cat.icon}</span>
                <span className="skills__card-title">{cat.category}</span>
              </div>
              <div className="skills__tags">
                {cat.skills.map((skill) => (
                  <span className="skills__tag" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
