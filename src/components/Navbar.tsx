import { useEffect, useRef, useState } from "react";
import { useProgress } from "../utils/useProgress";
import { useScroll } from "framer-motion";
import { usePlayback } from "../context/playback";
import { ArrowUpRight, Menu, Pause, Play, X } from "lucide-react";
import { useQuery } from "../utils/visibility";
import { personalInfo } from "../data/portfolioData";
import "./Navbar.css";

const sections = ["About", "Experience", "Projects", "Systems", "Skills", "Education"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const mobile = useQuery("(max-width: 940px)");
  const [active, setActive] = useState("");
  const { paused, toggle, staticOnly } = usePlayback();
  const { scrollYProgress } = useScroll();
  const progress = useProgress(scrollYProgress);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-20% 0px -60%" });
    document.querySelectorAll("main section[id]").forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const links = (
    <ul id="navigation" className={open ? "open" : ""}>
      {sections.map(label => {
        const id = label.toLowerCase();
        return <li key={id}><a href={`#${id}`} aria-current={active === id ? "location" : undefined}
          onClick={() => setOpen(false)}>{label}</a></li>;
      })}
    </ul>
  );

  return (
    <header className="navbar" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }} onKeyDown={event => {
      if (open && event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }}>
      <nav className="wrap" aria-label="Primary">
        <a className="brand" href="#hero" onClick={() => setOpen(false)}>
          <svg width="39" height="36" viewBox="0 0 39 36" fill="currentColor" aria-hidden="true">
            <path d="M0 32 16 3h7L7.5 32Z"/>
            <path fill="#9575ff" d="m12 32 12.9-24 14 24h-8.1L25 21.4 19.6 32Z"/>
          </svg>
          {personalInfo.name}
        </a>
        {!mobile && links}
        <div className="nav-actions">
          {!staticOnly && (
            <button className="motion-toggle" onClick={toggle}
              aria-label={paused ? "Resume background motion" : "Pause background motion"}
              title={paused ? "Resume background motion" : "Pause background motion"}>
              {paused ? <Play size={16} fill="currentColor" /> : <Pause size={16} fill="currentColor" />}
            </button>
          )}
          <a className="button" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={17} /></a>
          <button className="menu" ref={trigger} aria-expanded={open} aria-controls="navigation"
            onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {mobile && links}
      </nav>
      <div ref={progress} aria-hidden="true" className="scroll-progress" />
    </header>
  );
}
