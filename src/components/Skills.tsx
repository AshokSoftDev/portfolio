import { useRef, type ComponentType } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Cloud, Cpu, Database, Layout, Server } from "lucide-react";
import { skillCategories, type SkillCategory } from "../data/portfolioData";
import { fadeUpVariant, VIEWPORT_ONCE } from "../utils/motion";
import "./Skills.css";

const CATEGORY_ICONS: Record<SkillCategory["id"], ComponentType<{ size?: number }>> = {
  frontend: Layout,
  backend: Server,
  databases: Database,
  "ai-telephony": Cpu,
  "cloud-security": Cloud,
};

// Apple-style scroll scrub configuration (easy to tune zoom speed & inertia)
const SKILL_SCROLL_OFFSET: ["start end", "center 60%"] = ["start end", "center 60%"];
const SKILL_SPRING_CONFIG = {
  stiffness: 110,
  damping: 24,
  mass: 0.4,
} as const;

interface SkillScrollCardProps {
  category: SkillCategory;
  index: number;
}

function SkillScrollCard({ category, index }: SkillScrollCardProps) {
  // Measure the static outer slot so inner transforms never jitter scroll offsets
  const slotRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const rowIndex = index < 3 ? 0 : 1;
  const colIndex = index < 3 ? index : index - 3;
  const spanClass = index < 3 ? "skills__slot--third" : "skills__slot--half";

  // Slight staggered arrival & horizontal depth offset per card in the same row
  const startProgress = colIndex * 0.06;
  const focusReachProgress = 0.74 + colIndex * 0.08;
  const inputRange: [number, number, number] = [startProgress, focusReachProgress, 1];

  const xStart = rowIndex === 0 ? (colIndex - 1) * 18 : colIndex === 0 ? -16 : 16;
  const yStart = 48 + colIndex * 6;

  const { scrollYProgress } = useScroll({
    target: slotRef,
    offset: SKILL_SCROLL_OFFSET,
  });

  const smoothProgress = useSpring(scrollYProgress, SKILL_SPRING_CONFIG);

  const scale = useTransform(smoothProgress, inputRange, [0.8, 1, 1]);
  const opacity = useTransform(smoothProgress, inputRange, [0.35, 1, 1]);
  const y = useTransform(smoothProgress, inputRange, [yStart, 0, 0]);
  const x = useTransform(smoothProgress, inputRange, [xStart, 0, 0]);
  const rotateX = useTransform(smoothProgress, inputRange, [8, 0, 0]);

  const Icon = CATEGORY_ICONS[category.id];

  return (
    <div ref={slotRef} className={`skills__slot ${spanClass}`}>
      <motion.div
        className="skills__motion-frame"
        style={
          prefersReducedMotion
            ? undefined
            : {
                transformPerspective: 1100,
                scale,
                opacity,
                x,
                y,
                rotateX,
              }
        }
      >
        <article className="skills__card glass-panel">
          <div className="skills__card-head">
            <div className="skills__card-icon">
              <Icon size={20} />
            </div>
            <div>
              <h3 className="skills__card-title">{category.category}</h3>
              <p className="skills__card-desc">{category.description}</p>
            </div>
          </div>

          <div className="skills__tags">
            {category.skills.map((skill) => (
              <span className="skills__tag" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </article>
      </motion.div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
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

        <div className="skills__bento">
          {skillCategories.map((cat, idx) => (
            <SkillScrollCard key={cat.id} category={cat} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
