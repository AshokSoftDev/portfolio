import { motion } from "framer-motion";
import { Calendar, GraduationCap } from "lucide-react";
import { education } from "../data/portfolioData";
import { fadeUpVariant, VIEWPORT_ONCE } from "../utils/motion";
import "./Education.css";

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="section__container">
        <motion.div
          className="section__header"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <span className="section__eyebrow">Education</span>
          <h2 className="section__title">Academic Foundation</h2>
        </motion.div>

        <motion.article
          className="education__card glass-panel"
          variants={fadeUpVariant}
          custom={0.08}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <div className="education__icon">
            <GraduationCap size={26} />
          </div>

          <div className="education__body">
            <h3 className="education__degree">{education.degree}</h3>
            <p className="education__institution">{education.institution}</p>
          </div>

          <span className="education__year">
            <Calendar size={14} />
            <span>Class of {education.year}</span>
          </span>
        </motion.article>
      </div>
    </section>
  );
}
