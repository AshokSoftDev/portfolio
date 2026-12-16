import { personalInfo } from "../data/portfolioData";
import Reveal from "./Reveal";
import "./About.css";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <Reveal>
          <div className="eyebrow">About me</div>
          <h2>Beyond the interface.</h2>
        </Reveal>
        <div className="bio">
          <Reveal delay={.08}>
            <p>I’m {personalInfo.fullName}, a full stack developer with <em>{personalInfo.experienceYears}</em> of experience. My work connects voice AI, cloud telephony and web applications.</p>
          </Reveal>
          <Reveal delay={.16}>
            <p>{personalInfo.summary}</p>
            <p>Does the caller hear a natural pause? Can a clinician finish a note without losing track of the conversation? Those questions shape how I handle audio, move events and keep each organization’s data separate.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
