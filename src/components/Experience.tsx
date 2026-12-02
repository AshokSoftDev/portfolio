import { motion } from "framer-motion";
import { Building2, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { experiences } from "../data/portfolioData";
import {
  fadeUpVariant,
  staggerContainerVariant,
  staggerItemVariant,
  VIEWPORT_ONCE,
} from "../utils/motion";
import TiltCard from "./TiltCard";
import "./Experience.css";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="section__container">
        <motion.div
          className="section__header"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <span className="section__eyebrow">Experience</span>
          <h2 className="section__title">Production Engineering Experience</h2>
          <p className="section__subtitle">
            Architecting multi-tenant healthcare platforms, AI voice pipelines, and hardened AWS systems.
          </p>
        </motion.div>

        <div className="experience__timeline">
          {experiences.map((exp) => (
            <motion.div
              className="experience__item"
              key={`${exp.company}-${exp.role}`}
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
            >
              <div className="experience__marker" aria-hidden="true">
                <span className="experience__marker-pulse" />
              </div>

              <TiltCard maxTilt={4}>
                <article className="experience__card glass-panel">
                  <div className="experience__top">
                    <div>
                      <h3 className="experience__role">{exp.role}</h3>
                      <div className="experience__company">
                        <Building2 size={16} />
                        <span>{exp.company}</span>
                      </div>
                    </div>

                    <div className="experience__meta">
                      <span className="experience__badge experience__badge--period">
                        <Calendar size={14} />
                        <span>{exp.period}</span>
                      </span>
                      <span className="experience__badge">
                        <MapPin size={14} />
                        <span>{exp.location}</span>
                      </span>
                    </div>
                  </div>

                  <div className="experience__tags">
                    {exp.architectureTags.map((tag) => (
                      <span className="experience__tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <motion.ul
                    className="experience__highlights"
                    variants={staggerContainerVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={VIEWPORT_ONCE}
                  >
                    {exp.highlights.map((highlight) => (
                      <motion.li
                        className="experience__highlight"
                        key={highlight}
                        variants={staggerItemVariant}
                      >
                        <CheckCircle2 size={17} className="experience__bullet-icon" />
                        <span>{highlight}</span>
                      </motion.li>
                    ))}
                  </motion.ul>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
