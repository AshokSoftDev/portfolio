import { useEffect, useState, type ReactNode } from "react";
import { assets, type Scene } from "../data/assets";
import { usePageVisible, useQuery, useConstrainedDevice } from "../utils/visibility";
import { PlaybackContext } from "./playback";

export default function PlaybackProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState<Scene | null>(null);
  const [paused, setPaused] = useState(false);
  const visible = usePageVisible();
  const constrained = useConstrainedDevice();
  const mobile = useQuery("(max-width: 760px)");
  const staticOnly = useQuery("(prefers-reduced-motion: reduce)") || constrained;

  useEffect(() => {
    if (staticOnly || mobile || paused) return;
    let cancelled = false;
    let dispose: (() => void) | undefined;
    const timer = window.setTimeout(() => {
      import("../utils/chapterMotion").then(({ mountChapterMotion }) => {
        if (!cancelled) dispose = mountChapterMotion();
      }).catch(() => {
        // Headings are visible by default even when the optional chunk is offline.
      });
    }, 850);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      dispose?.();
    };
  }, [paused, staticOnly, mobile]);

  useEffect(() => {
    // Observe a narrow band instead of comparing ratios of unequal chapter heights.
    let observer: IntersectionObserver;
    const scenes = document.querySelectorAll<HTMLElement>("[data-scene]");
    function observe() {
      observer?.disconnect();
      // Keep the incumbent while two scenes share the band to avoid rapid toggles.
      const top = Math.floor(innerHeight * .46);
      const bottom = top;
      const owners = new Set<Element>();
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) owners.add(entry.target);
          else owners.delete(entry.target);
        }
        const key = owners.values().next().value?.getAttribute("data-scene");
        setCurrent(key && key in assets ? key as Scene : null);
      }, { rootMargin: `-${top}px 0px -${bottom}px` });
      scenes.forEach(scene => observer.observe(scene));
    }
    observe();
    window.addEventListener("resize", observe);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observe);
    };
  }, []);

  const playing = visible && !paused && !staticOnly;
  const active = playing && !mobile ? current : null;
  return (
    <PlaybackContext.Provider value={{ active, paused, staticOnly, mobile, playing, toggle: () => setPaused(value => !value) }}>
      {children}
    </PlaybackContext.Provider>
  );
}
