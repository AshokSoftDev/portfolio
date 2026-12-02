import { motion } from "framer-motion";
import { AudioWaveform, Bot, Layers, ShieldCheck, Terminal } from "lucide-react";
import { aboutPillars, developerBlueprint, personalInfo } from "../data/portfolioData";
import {
  fadeUpVariant,
  staggerContainerVariant,
  staggerItemVariant,
  VIEWPORT_ONCE,
} from "../utils/motion";
import "./About.css";

const PILLAR_ICONS = {
  "multi-tenant": Layers,
  "voice-ai": Bot,
  telephony: AudioWaveform,
  "cloud-security": ShieldCheck,
} as const;

export default function About() {
  return (
    <section id="about" className="section">
      <div className="section__container">
        <motion.div
          className="section__header"
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <span className="section__eyebrow">About</span>
          <h2 className="section__title">Architecting Reliable Multi-Tenant &amp; Voice AI Systems</h2>
          <p className="section__subtitle">
            Bridging low-latency telephony, conversational AI pipelines, and production AWS infrastructure.
          </p>
        </motion.div>

        <div className="about__grid">
          <motion.div
            className="about__left"
            variants={staggerContainerVariant}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            <motion.p className="about__summary glass-panel" variants={staggerItemVariant}>
              {personalInfo.summary}
            </motion.p>

            <div className="about__pillars">
              {aboutPillars.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.id];
                return (
                  <motion.div
                    className="about__pillar glass-panel"
                    key={pillar.id}
                    variants={staggerItemVariant}
                  >
                    <div className="about__pillar-icon">
                      <Icon size={20} />
                    </div>
                    <h3 className="about__pillar-title">{pillar.title}</h3>
                    <p className="about__pillar-desc">{pillar.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            className="about__blueprint glass-panel"
            variants={fadeUpVariant}
            custom={0.12}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            <div className="about__blueprint-bar">
              <div className="about__blueprint-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div className="about__blueprint-title font-mono">
                <Terminal size={14} />
                <span>architecture.profile.json</span>
              </div>
            </div>

            <pre className="about__code font-mono">
              <code>
                <span className="about__code-brace">{"{"}</span>
                {"\n"}
                {"  "}
                <span className="about__code-key">&quot;developer&quot;</span>:{" "}
                <span className="about__code-str">&quot;{developerBlueprint.developer}&quot;</span>,
                {"\n"}
                {"  "}
                <span className="about__code-key">&quot;role&quot;</span>:{" "}
                <span className="about__code-str">&quot;{developerBlueprint.role}&quot;</span>,
                {"\n"}
                {"  "}
                <span className="about__code-key">&quot;experience&quot;</span>:{" "}
                <span className="about__code-str">&quot;{developerBlueprint.experience}&quot;</span>,
                {"\n"}
                {"  "}
                <span className="about__code-key">&quot;location&quot;</span>:{" "}
                <span className="about__code-str">&quot;{developerBlueprint.location}&quot;</span>,
                {"\n"}
                {"  "}
                <span className="about__code-key">&quot;coreStack&quot;</span>: [
                {developerBlueprint.coreStack.map((item, idx) => (
                  <span key={item}>
                    {"\n    "}
                    <span className="about__code-str">&quot;{item}&quot;</span>
                    {idx < developerBlueprint.coreStack.length - 1 ? "," : ""}
                  </span>
                ))}
                {"\n  "}],
                {"\n"}
                {"  "}
                <span className="about__code-key">&quot;voiceAndTelephony&quot;</span>: [
                {developerBlueprint.voiceAndTelephony.map((item, idx) => (
                  <span key={item}>
                    {"\n    "}
                    <span className="about__code-str">&quot;{item}&quot;</span>
                    {idx < developerBlueprint.voiceAndTelephony.length - 1 ? "," : ""}
                  </span>
                ))}
                {"\n  "}],
                {"\n"}
                {"  "}
                <span className="about__code-key">&quot;architecture&quot;</span>: [
                {developerBlueprint.architecture.map((item, idx) => (
                  <span key={item}>
                    {"\n    "}
                    <span className="about__code-str">&quot;{item}&quot;</span>
                    {idx < developerBlueprint.architecture.length - 1 ? "," : ""}
                  </span>
                ))}
                {"\n  "}]
                {"\n"}
                <span className="about__code-brace">{"}"}</span>
              </code>
            </pre>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
