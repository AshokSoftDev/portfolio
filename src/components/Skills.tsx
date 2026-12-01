import { motion } from "framer-motion";
import { Cloud, Cpu, Database, Layout, Server } from "lucide-react";
import { skillCategories } from "../data/portfolioData";
import {
  fadeUpVariant,
  staggerContainerVariant,
  staggerItemVariant,
  VIEWPORT_ONCE,
} from "../utils/motion";
import "./Skills.css";

const CATEGORY_ICONS = {
  frontend: Layout,
  backend: Server,
  databases: Database,
  "ai-telephony": Cpu,
  "cloud-security": Cloud,
} as const;

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="section__container">
        <motion.div
          className="section__header"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <span className="section__eyebrow">Technical Stack</span>
          <h2 className="section__title">Categorized Engineering Toolkit</h2>
          <p className="section__subtitle">
            Full-lifecycle capabilities from modern reactive frontends to real-time AI telephony and hardened AWS infrastructure.
          </p>
        </motion.div>

        <motion.div
          className="skills__bento"
          variants={staggerContainerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          {skillCategories.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[cat.id];
            const spanClass = idx < 3 ? "skills__card--third" : "skills__card--half";

            return (
              <motion.article
                className={`skills__card glass-panel ${spanClass}`}
                key={cat.id}
                variants={staggerItemVariant}
              >
                <div className="skills__card-head">
                  <div className="skills__card-icon">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="skills__card-title">{cat.category}</h3>
                    <p className="skills__card-desc">{cat.description}</p>
                  </div>
                </div>

                <div className="skills__tags">
                  {cat.skills.map((skill) => (
                    <span className="skills__tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
