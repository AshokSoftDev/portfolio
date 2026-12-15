import { skillCategories } from "../data/portfolioData";
import Reveal from "./Reveal";
import "./Skills.css";

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">Skills</div>
          <h2>Technical expertise.</h2>
        </Reveal>
        <div className="skills">
          {skillCategories.map(({ category, description, skills }) => (
            <Reveal key={category}>
              <div className="skill-group">
                <h3>{category}</h3>
                <p>{description}</p>
                <ul className="stack">{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
