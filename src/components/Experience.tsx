import { useRef } from "react";
import { useScroll } from "framer-motion";
import { experiences } from "../data/portfolioData";
import { useProgress } from "../utils/useProgress";
import Reveal from "./Reveal";
import "./Experience.css";

export default function Experience() {
  const rail = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: rail, offset: ["start 68%", "end 68%"] });
  const progress = useProgress(scrollYProgress);
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">Career</div>
          <h2>Experience.</h2>
        </Reveal>
        <div className="timeline" ref={rail}>
          <div ref={progress} className="progress" aria-hidden="true" />
          {experiences.map(job => (
            <article key={job.company}>
              <Reveal>
                <h3>{job.role}</h3>
                <p className="company">{job.company}</p>
                <p className="period">{job.period} · {job.location}</p>
              </Reveal>
              {job.highlights.map(line => <Reveal className="milestone" key={line}><p>{line}</p></Reveal>)}
              <p className="job-tags">{job.architectureTags.join("  /  ")}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
