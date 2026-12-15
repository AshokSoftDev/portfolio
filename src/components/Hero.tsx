import { lazy, Suspense, useEffect, useState } from "react";
import { usePlayback } from "../context/playback";
import { ArrowDown, ArrowDownRight, MapPin } from "lucide-react";
import { useQuery } from "../utils/visibility";
import { detectWebGL2Support } from "../utils/webgl";
import { coreFallback } from "../data/manifest";
import { personalInfo } from "../data/portfolioData";
import { assets } from "../data/assets";
import { MagneticLink, Resume, SocialLinks } from "./Actions";
import CinematicMedia from "./CinematicMedia";
import SceneErrorBoundary from "./SceneErrorBoundary";
import "./Hero.css";

const HeroScene3D = lazy(() => import("./HeroScene3D"));

function Core({ active }: { active: boolean }) {
  const desktop = useQuery("(min-width: 960px) and (pointer: fine)");
  const [supported, setSupported] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!desktop || !active || supported || failed || assets.hero.poster || assets.hero.sources.length) return;
    const timeout = setTimeout(() => {
      if (detectWebGL2Support().supported) setSupported(true);
      else setFailed(true);
    }, 1200);
    return () => clearTimeout(timeout);
  }, [desktop, active, supported, failed]);

  return <div className="core">
    <picture>
      <source media={coreFallback.media} srcSet={coreFallback.mobile} />
      <img src={coreFallback.desktop} width="2160" height="1440" alt="" fetchPriority="high" />
    </picture>
    {supported && desktop && !failed && (
      <SceneErrorBoundary fallback={null}>
        <Suspense fallback={null}>
          <HeroScene3D active={active} onContextError={() => setFailed(true)} />
        </Suspense>
      </SceneErrorBoundary>
    )}
  </div>;
}

export default function Hero() {
  const { active } = usePlayback();
  return (
    <CinematicMedia scene="hero" fallback={<Core active={active === "hero"} />}>
      <section id="hero" className="hero">
        <div className="wrap hero-layout">
          <div className="intro">
            <div className="eyebrow">Engineering Intelligence</div>
            <h1>{["I engineer", "intelligent", "systems."].map(line =>
              <span className="mask" key={line}><span>{line} </span></span>
            )}</h1>
            <p>I’m {personalInfo.name}, a Full Stack Developer specializing in AI-powered applications, real-time communication, and scalable digital systems.</p>
            <div className="hero-actions">
              <MagneticLink href="#projects" className="primary">Explore My Work <ArrowDownRight size={19} /></MagneticLink>
              <Resume />
            </div>
          </div>
          <div className="hero-base">
            <div className="profiles">
              <SocialLinks />
              <span><MapPin size={15} /> Chennai, India</span>
            </div>
            <a href="#about" className="scroll-link"><ArrowDown size={16} /> Scroll to explore</a>
          </div>
        </div>
      </section>
    </CinematicMedia>
  );
}
