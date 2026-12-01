import { Globe, Mail, Phone } from "lucide-react";
import { personalInfo } from "../data/portfolioData";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="footer__name">
            {personalInfo.name} ({personalInfo.fullName})
          </span>
          <span className="footer__role">{personalInfo.title}</span>
        </div>

        <div className="footer__links">
          <a
            className="footer__link glass-panel"
            href={`mailto:${personalInfo.email}`}
            aria-label="Send email"
          >
            <Mail size={15} />
            <span>Email</span>
          </a>
          <a
            className="footer__link glass-panel"
            href={`tel:${personalInfo.phone.replace(/\s+/g, "")}`}
            aria-label="Call phone"
          >
            <Phone size={15} />
            <span>Phone</span>
          </a>
          <a
            className="footer__link glass-panel"
            href={personalInfo.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <GitHubIcon size={15} />
            <span>GitHub</span>
          </a>
          <a
            className="footer__link glass-panel"
            href={personalInfo.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <LinkedInIcon size={15} />
            <span>LinkedIn</span>
          </a>
          <a
            className="footer__link glass-panel"
            href={personalInfo.social.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Live Portfolio"
          >
            <Globe size={15} />
            <span>Portfolio</span>
          </a>
        </div>

        <p className="footer__copy">
          © {year} <span className="footer__copy-accent">{personalInfo.name}</span>. Built with React, TypeScript, Framer Motion &amp; React Three Fiber.
        </p>
      </div>
    </footer>
  );
}
