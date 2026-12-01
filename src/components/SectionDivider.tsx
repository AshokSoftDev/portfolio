import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "./SectionDivider.css";

export default function SectionDivider() {
  const dividerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: dividerRef,
    offset: ["start end", "end start"],
  });

  const nodeX = useTransform(scrollYProgress, [0, 1], [-180, 180]);
  const lineScaleX = useTransform(scrollYProgress, [0, 0.5, 1], [0.75, 1, 0.85]);

  return (
    <div ref={dividerRef} className="section-divider" aria-hidden="true">
      <motion.div className="section-divider__line" style={{ scaleX: lineScaleX }} />
      <motion.div className="section-divider__node" style={{ x: nodeX }} />
    </div>
  );
}
