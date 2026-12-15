import type { MotionValue } from "framer-motion";
import { useEffect, useRef } from "react";

// Keep continuous updates outside React's render cycle.
export function useProgress(value: MotionValue<number>) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const update = (progress: number) => element.style.setProperty("--progress", String(progress));
    update(value.get());
    return value.on("change", update);
  }, [value]);
  return ref;
}
