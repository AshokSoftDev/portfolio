import { summary } from "../data/resume";
import "./About.css";

const aboutHighlights = [
  { icon: "🚀", title: "Full Stack Development", desc: "End-to-end web apps with React, Angular, Node.js" },
  { icon: "🤖", title: "AI Integration", desc: "LangChain, LLMs, STT/TTS into enterprise apps" },
  { icon: "📞", title: "Cloud Telephony", desc: "Voice, SMS, conferencing, call routing systems" },
  { icon: "☁️", title: "Cloud Deployment", desc: "AWS EC2, S3, Nginx, SSL, CI/CD pipelines" },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section__container">
        <div className="section__header">
          <span className="section__label">About Me</span>
          <h2 className="section__title">Turning Ideas Into Scalable Solutions</h2>
          <p className="section__subtitle">
            A passionate developer who bridges the gap between AI innovation and enterprise reliability.
          </p>
        </div>

        <div className="about__grid animate-on-scroll">
          {/* Left — Text */}
          <div className="about__text-block">
            <p className="about__summary">{summary}</p>
            <div className="about__highlights">
              {aboutHighlights.map((h) => (
                <div className="about__highlight" key={h.title}>
                  <div className="about__highlight-icon">{h.icon}</div>
                  <div className="about__highlight-title">{h.title}</div>
                  <div className="about__highlight-desc">{h.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Code Visual */}
          <div className="about__visual">
            <div className="about__code-block">
              <div><span className="about__code-bracket">{"{"}</span></div>
              <div>&nbsp;&nbsp;<span className="about__code-key">"name"</span>: <span className="about__code-string">"Ashok S"</span>,</div>
              <div>&nbsp;&nbsp;<span className="about__code-key">"role"</span>: <span className="about__code-string">"Full Stack AI Developer"</span>,</div>
              <div>&nbsp;&nbsp;<span className="about__code-key">"experience"</span>: <span className="about__code-string">"3.5+ years"</span>,</div>
              <div>&nbsp;&nbsp;<span className="about__code-key">"location"</span>: <span className="about__code-string">"Chennai, India"</span>,</div>
              <div>&nbsp;&nbsp;<span className="about__code-key">"specialization"</span>: <span className="about__code-bracket">[</span></div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="about__code-string">"Enterprise Web Apps"</span>,</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="about__code-string">"Agentic AI Solutions"</span>,</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="about__code-string">"Cloud Telephony"</span>,</div>
              <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="about__code-string">"Real-Time Systems"</span></div>
              <div>&nbsp;&nbsp;<span className="about__code-bracket">]</span>,</div>
              <div>&nbsp;&nbsp;<span className="about__code-key">"passion"</span>: <span className="about__code-string">"Building impactful software"</span></div>
              <div><span className="about__code-bracket">{"}"}</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
