import { motion } from "framer-motion";
import { ArrowRight, Bot, ExternalLink, Mic, PhoneCall, Sparkles } from "lucide-react";
import { featuredProjects } from "../data/portfolioData";
import {
  fadeUpVariant,
  staggerContainerVariant,
  staggerItemVariant,
  VIEWPORT_ONCE,
} from "../utils/motion";
import TiltCard from "./TiltCard";
import "./Projects.css";

const PROJECT_ICONS = {
  primetalk: Bot,
  primevoice: PhoneCall,
  scribe4me: Mic,
} as const;

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="section__container">
        <motion.div
          className="section__header"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <span className="section__eyebrow">Featured Projects</span>
          <h2 className="section__title">Production Platforms &amp; Voice AI Systems</h2>
          <p className="section__subtitle">
            Real-world enterprise architectures combining multi-tenant isolation, cloud telephony, and conversational AI.
          </p>
        </motion.div>

        <motion.div
          className="projects__grid"
          variants={staggerContainerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          {featuredProjects.map((project, index) => {
            const Icon = PROJECT_ICONS[project.id];
            const isFlagship = index === 0;

            return (
              <motion.div
                key={project.id}
                className={isFlagship ? "projects__item projects__item--featured" : "projects__item"}
                variants={staggerItemVariant}
              >
                <TiltCard maxTilt={5} className="projects__tilt-shell">
                  <article className="projects__card glass-panel">
                    <div className="projects__card-head">
                      <div className="projects__icon-wrap">
                        <Icon size={22} />
                      </div>

                      <div className="projects__title-group">
                        <div className="projects__title-row">
                          <h3 className="projects__title">{project.title}</h3>
                          {project.domainLabel && project.domainUrl && (
                            <a
                              href={project.domainUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="projects__domain-link"
                              aria-label={`Visit ${project.domainLabel}`}
                            >
                              <span>{project.domainLabel}</span>
                              <ExternalLink size={13} />
                            </a>
                          )}
                        </div>
                        <p className="projects__subtitle">{project.subtitle}</p>
                      </div>
                    </div>

                    <p className="projects__description">{project.description}</p>

                    <div className="projects__impact">
                      <Sparkles size={15} className="projects__impact-icon" />
                      <span>
                        <strong>Impact:</strong> {project.impact}
                      </span>
                    </div>

                    <div className="projects__arch-tags" aria-label="Architecture tags">
                      {project.architectureTags.map((tag) => (
                        <span className="projects__arch-tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    <ul className="projects__highlights">
                      {project.highlights.map((item) => (
                        <li className="projects__highlight" key={item}>
                          <ArrowRight size={15} className="projects__bullet-icon" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="projects__tech-stack" aria-label="Technology stack">
                      {project.techStack.map((tech) => (
                        <span className="projects__tech-badge" key={tech}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
