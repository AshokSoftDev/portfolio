import { motion, useScroll, useTransform } from "framer-motion";
import "./AmbientBackground.css";

export default function AmbientBackground() {
  const { scrollYProgress } = useScroll();
  const yLayerOne = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const yLayerTwo = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yLayerThree = useTransform(scrollYProgress, [0, 1], [0, -90]);

  return (
    <div className="ambient-bg" aria-hidden="true">
      <div className="ambient-bg__grid" />
      <div className="ambient-bg__mesh" />

      <motion.div className="ambient-bg__orb-layer" style={{ y: yLayerOne }}>
        <div className="ambient-bg__orb ambient-bg__orb--indigo" />
      </motion.div>

      <motion.div className="ambient-bg__orb-layer" style={{ y: yLayerTwo }}>
        <div className="ambient-bg__orb ambient-bg__orb--cyan" />
      </motion.div>

      <motion.div className="ambient-bg__orb-layer" style={{ y: yLayerThree }}>
        <div className="ambient-bg__orb ambient-bg__orb--violet" />
      </motion.div>
    </div>
  );
}
