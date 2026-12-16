import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useInView } from "framer-motion";
import { usePlayback } from "../context/playback";
import { assets, type Scene } from "../data/assets";
import "./CinematicMedia.css";

interface Props {
  scene: Scene;
  children: ReactNode;
  fallback?: ReactNode;
}

function Film({ scene, active }: { scene: Scene; active: boolean }) {
  const { sources, loop } = assets[scene];
  const video = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const player = video.current;
    if (!active || !player || failed || (!loop && player.ended)) return;
    let cancelled = false;
    let frame: number | undefined;
    // Skip chapters crossed during a fast anchor jump. Resume attached sources in place.
    const delay = player.childElementCount ? 0 : scene === "hero" ? 360 : 150;
    const timer = window.setTimeout(() => {
      if (!player.childElementCount) {
        for (const source of sources) {
          const element = document.createElement("source");
          element.type = source.type;
          element.src = source.src;
          player.append(element);
        }
        player.load();
      }
      player.play().then(() => {
        if (cancelled) return;
        // Hold the still through decoding, then dissolve into a presented frame.
        if (typeof player.requestVideoFrameCallback === "function") {
          frame = player.requestVideoFrameCallback(() => {
            if (!cancelled) setVisible(true);
          });
        } else setVisible(true);
      }).catch(() => {
        if (!cancelled) setVisible(false);
      });
    }, delay);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (frame !== undefined) player.cancelVideoFrameCallback(frame);
      player.pause();
    };
  }, [active, failed, loop, scene, sources]);

  return (
    <video ref={video} muted playsInline loop={loop} preload="none" disablePictureInPicture
      onError={() => setFailed(true)}
      className={visible && !failed ? "ready" : undefined} />
  );
}

export default function CinematicMedia({ scene, children, fallback }: Props) {
  const shot = assets[scene];
  const playback = usePlayback();
  const [still, setStill] = useState(shot.poster);
  // Selected Work can show two films at a boundary. Track the visible artwork
  // independently of the center band, especially above long mobile case studies.
  const work = shot.overlay === "project" || shot.overlay === "interlude";
  const artwork = useRef<HTMLDivElement>(null);
  const inView = useInView(artwork);
  const active = work ? playback.playing && inView : scene === playback.active;
  const showFilm = !playback.staticOnly && (work || !playback.mobile);
  const hero = scene === "hero";

  return (
    <div className="scene" data-scene={scene} data-overlay={shot.overlay} data-active={active}
      style={{ "--focus": shot.desktop, "--mobile-focus": shot.mobile } as CSSProperties}>
      <div className="backdrop" aria-hidden="true">
        <div className="media" ref={work ? artwork : undefined}>
          {still ? (
            <img alt="" src={still} loading={hero ? "eager" : "lazy"}
              fetchPriority={hero ? "high" : "auto"} decoding="async"
              onError={() => setStill(still !== shot.image ? shot.image : undefined)} />
          ) : (
            <div className={`fallback fallback-${shot.fallback}`}>{fallback}</div>
          )}
          {!!shot.sources.length && showFilm && <Film scene={scene} active={active} />}
        </div>
      </div>
      {children}
    </div>
  );
}
