import type { ComponentProps, PointerEvent } from "react";
import { Download, Mail } from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

function attract(event: PointerEvent<HTMLAnchorElement>) {
  if (!matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
  const link = event.currentTarget;
  const rect = link.getBoundingClientRect();
  const x = (event.clientX - rect.left - rect.width / 2) * .07;
  const y = (event.clientY - rect.top - rect.height / 2) * .14;
  link.style.transform = `translate(${x}px,${y}px)`;
}

export function MagneticLink({ className = "", ...props }: ComponentProps<"a">) {
  return <a {...props} className={`button ${className}`} onPointerMove={attract}
    onPointerLeave={e => e.currentTarget.style.removeProperty("transform")} />;
}

export function Resume() {
  return <MagneticLink href="/Ashok_S_Full_Stack_Developer.pdf" download>
    Download Resume <Download size={17} />
  </MagneticLink>;
}

export function SocialLinks() {
  return <div className="socials">
    <a href={personalInfo.social.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon size={21} /></a>
    <a href={personalInfo.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon size={20} /></a>
    <a href={`mailto:${personalInfo.email}`} aria-label="Email Ashok"><Mail size={21} /></a>
  </div>;
}
