import { ArrowDown, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { assets } from "../data/assets";
import { featuredProjects, type ProjectItem } from "../data/portfolioData";
import CinematicMedia from "./CinematicMedia";
import ProjectArt from "./ProjectArt";
import Reveal from "./Reveal";
import "./Projects.css";

function TechnicalDetails({ project }: { project: ProjectItem }) {
  return (
    <details className="disclosure">
      <summary aria-label={`Technical details for ${project.title}`}>Technical details <Plus size={21} /></summary>
      <h4>Engineering challenge</h4>
      <p>{project.challenge}</p>
      <ol className="workflow" aria-label="Illustrative workflow">
        {project.architectureTags.map((step, i) =>
          <li key={step}>{i > 0 && <ArrowRight size={14} />}{step}</li>
        )}
      </ol>
      <h4>My contributions</h4>
      <ul className="contributions">{project.highlights.map(line => <li key={line}>{line}</li>)}</ul>
    </details>
  );
}

function CaseStudy({ project, index }: { project: ProjectItem; index: number }) {
  const suite = project.id === "scribe4me";
  const next = featuredProjects[index + 1];
  return (
    <article aria-labelledby={`${project.id}-title`}>
      <CinematicMedia scene={project.id} fallback={<ProjectArt id={project.id} />}>
        <div className="case wrap" id={assets[project.id].sectionId}>
          <div className="case-copy">
            <Reveal>
              <div className="eyebrow">Case study / 0{index + 1}</div>
              <h3 id={`${project.id}-title`}>{project.title}</h3>
              <p className="case-subtitle">{project.subtitle}</p>
            </Reveal>
            <Reveal delay={.05}>
              <p>{project.problem}</p>
              <p>{project.description}</p>
            </Reveal>
            <Reveal delay={.1}>
              <ul className="stack">{project.techStack.map(tech => <li key={tech}>{tech}</li>)}</ul>
            </Reveal>
            {!suite && <TechnicalDetails project={project} />}
            <div className="case-links">
              {project.domainUrl && <a href={project.domainUrl} target="_blank" rel="noreferrer">
                {project.domainLabel} <ArrowUpRight size={16} />
              </a>}
              {suite && <a href="#voiceehr">Explore the clinical workflow <ArrowDown size={16} /></a>}
              {next && <a href={`#${next.id}`}>Next project <ArrowDown size={16} /></a>}
            </div>
          </div>
        </div>
      </CinematicMedia>
      {suite && (
        <CinematicMedia scene="voiceehr" fallback={<ProjectArt id="scribe4me" />}>
          <div className="case wrap" id={assets.voiceehr.sectionId}>
            <div className="case-copy">
              <Reveal>
                <div className="eyebrow">{project.title}</div>
                <h4>From audio to SOAP notes.</h4>
                <p>For Scribe4me and VoiceEHR, I connected the live recording to the appointment so the transcript could be organized into a structured clinical note.</p>
              </Reveal>
              <TechnicalDetails project={project} />
              <div className="case-links"><a href="#systems">Explore the pipeline <ArrowDown size={16} /></a></div>
            </div>
          </div>
        </CinematicMedia>
      )}
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <CinematicMedia scene="transition">
        <div className="wrap project-index">
          <Reveal>
            <div className="eyebrow">Featured projects</div>
            <h2>Selected work.</h2>
          </Reveal>
          <nav aria-label="Case studies">
            {featuredProjects.map((project, index) => (
              <a key={project.id} href={`#${project.id}`}>
                <span>0{index + 1}</span>{project.title}<ArrowDown size={15} />
              </a>
            ))}
          </nav>
        </div>
      </CinematicMedia>
      {featuredProjects.map((project, index) => <CaseStudy key={project.id} project={project} index={index} />)}
    </section>
  );
}
