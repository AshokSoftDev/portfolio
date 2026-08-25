import { projects } from "../data/resume";
import "./Projects.css";

const PROJECT_ICONS: Record<string, string> = {
  "AI Customer Support Assistant": "🤖",
  "Cloud Telephony Management System": "📞",
};

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section__container">
        <div className="section__header">
          <span className="section__label">Projects</span>
          <h2 className="section__title">What I've Built</h2>
          <p className="section__subtitle">
            Hands-on projects showcasing AI integration, real-time communication, and enterprise architecture.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((proj) => (
            <div className="projects__card animate-on-scroll" key={proj.title}>
              <div className="projects__card-icon">{PROJECT_ICONS[proj.title] ?? "💻"}</div>
              <h3 className="projects__card-title">{proj.title}</h3>
              <div className="projects__tech-stack">
                {proj.techStack.map((t) => (
                  <span className="projects__tech-badge" key={t}>{t}</span>
                ))}
              </div>
              <ul className="projects__highlights">
                {proj.highlights.map((h, i) => (
                  <li className="projects__highlight" key={i}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
