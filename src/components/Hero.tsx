import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Globe,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { useTheme } from "../context/useTheme";
import { heroStats, personalInfo } from "../data/portfolioData";
import { detectWebGL2Support } from "../utils/webgl";
import SceneErrorBoundary from "./SceneErrorBoundary";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import "./Hero.css";

const HeroScene3D = lazy(() => import("./HeroScene3D"));

function HeroFallbackOrb() {
  return (
    <div className="hero__fallback-stage" aria-hidden="true">
      <div className="hero__fallback-ring hero__fallback-ring--outer" />
      <div className="hero__fallback-ring hero__fallback-ring--inner" />
      <div className="hero__fallback-core glass-panel">
        <Sparkles size={34} className="hero__fallback-icon" />
      </div>
    </div>
  );
}

export default function Hero() {
  const { theme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const [taglineIdx, setTaglineIdx] = useState(0);
  const [displayed, setDisplayed] = useState(personalInfo.taglines[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 767px)").matches : false
  );
  const [webglSupport, setWebglSupport] = useState(() => detectWebGL2Support());

  // Detect mobile screen width to render lightweight 60fps fallback instead of heavy WebGL
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const onChange = (e: MediaQueryListEvent) => setIsMobileViewport(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Typing tagline animation (disabled gracefully under reduced motion)
  useEffect(() => {
    if (prefersReducedMotion) return;

    const currentTagline = personalInfo.taglines[taglineIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed.length < currentTagline.length) {
      timeout = setTimeout(
        () => setDisplayed(currentTagline.slice(0, displayed.length + 1)),
        48
      );
    } else if (!isDeleting && displayed.length === currentTagline.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2100);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 24);
    } else {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setTaglineIdx((prev) => (prev + 1) % personalInfo.taglines.length);
      }, 120);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, prefersReducedMotion, taglineIdx]);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const sceneParallaxY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const contentParallaxY = useTransform(scrollYProgress, [0, 1], [0, 42]);

  const shouldRender3D =
    !isMobileViewport && !prefersReducedMotion && webglSupport.supported;

  return (
    <section id="hero" ref={heroRef} className="hero">
      <div className="hero__container">
        <motion.div
          className="hero__content"
          style={prefersReducedMotion ? undefined : { y: contentParallaxY }}
        >
          <motion.div
            className="hero__status-pill glass-panel"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="hero__status-dot" aria-hidden="true" />
            <MapPin size={14} />
            <span>{personalInfo.location}</span>
          </motion.div>

          <motion.h1
            className="hero__name"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
          >
            <span className="gradient-text">{personalInfo.name}</span>
            <span className="hero__full-name">({personalInfo.fullName})</span>
          </motion.h1>

          <motion.p
            className="hero__role"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
          >
            {personalInfo.title}
          </motion.p>

          <motion.p
            className="hero__tagline"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
          >
            <span className="hero__tagline-prefix">&gt;_</span>
            <span className="hero__tagline-text">
              {prefersReducedMotion ? personalInfo.taglines[0] : displayed}
            </span>
          </motion.p>

          <motion.p
            className="hero__bio"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
          >
            {personalInfo.summary}
          </motion.p>

          <motion.div
            className="hero__cta-row"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.38 }}
          >
            <a
              href="#projects"
              className="hero__cta hero__cta--primary"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <span>Explore Featured Projects</span>
              <ArrowUpRight size={17} />
            </a>

            <a
              href="#contact"
              className="hero__cta hero__cta--secondary glass-panel"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <Mail size={16} />
              <span>Get in Touch</span>
            </a>
          </motion.div>

          <motion.div
            className="hero__social-row"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            <a
              className="hero__social-pill glass-panel"
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon size={15} />
              <span>GitHub</span>
            </a>
            <a
              className="hero__social-pill glass-panel"
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LinkedInIcon size={15} />
              <span>LinkedIn</span>
            </a>
            <a
              className="hero__social-pill glass-panel"
              href={personalInfo.social.portfolio}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Globe size={15} />
              <span>Live Portfolio</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Interactive Lazy-Loaded 3D Visual Stage */}
        <motion.div
          className="hero__visual"
          style={prefersReducedMotion ? undefined : { y: sceneParallaxY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="hero__scene-frame glass-panel">
            <div className="hero__scene-canvas">
              {shouldRender3D ? (
                <SceneErrorBoundary fallback={<HeroFallbackOrb />}>
                  <Suspense fallback={<HeroFallbackOrb />}>
                    <HeroScene3D
                      theme={theme}
                      antialias={webglSupport.antialias}
                      onContextError={() =>
                        setWebglSupport({ supported: false, antialias: false })
                      }
                    />
                  </Suspense>
                </SceneErrorBoundary>
              ) : (
                <HeroFallbackOrb />
              )}
            </div>

            <div className="hero__scene-chip hero__scene-chip--top glass-panel">
              <span className="hero__scene-chip-dot" />
              <span>WebRTC · SIP · PSTN</span>
            </div>

            <div className="hero__scene-chip hero__scene-chip--bottom glass-panel">
              <span className="hero__scene-chip-dot hero__scene-chip-dot--violet" />
              <span>AI Voice Pipelines · DB-per-Tenant</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Key Metrics Bar */}
      <motion.div
        className="hero__stats-grid"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.5 }}
      >
        {heroStats.map((stat) => (
          <div className="hero__stat glass-panel" key={stat.label}>
            <div className="hero__stat-value gradient-text">{stat.value}</div>
            <div className="hero__stat-label">{stat.label}</div>
          </div>
        ))}
      </motion.div>

      <a
        href="#about"
        className="hero__scroll-btn"
        aria-label="Scroll to About section"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
        }}
      >
        <span>Scroll</span>
        <ArrowDown size={15} />
      </a>
    </section>
  );
}
