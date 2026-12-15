import { education } from "../data/portfolioData";
import Reveal from "./Reveal";
import "./Education.css";

export default function Education() {
  return (
    <section id="education" className="section">
      <Reveal className="wrap split">
        <h2 className="eyebrow">Education</h2>
        <div className="degree">
          <div>
            <h3>{education.degree}</h3>
            <p>{education.institution}</p>
          </div>
          <time>{education.year}</time>
        </div>
      </Reveal>
    </section>
  );
}
