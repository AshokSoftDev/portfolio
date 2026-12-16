import { useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

interface Props {
  className?: string;
  delay?: number;
  children: ReactNode;
}

export default function Reveal({ className, delay = 0, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const entered = useInView(ref, { once: true });
  return (
    <div ref={ref} className={className} data-reveal={entered}
      style={{ animationDelay: `${delay}s` }}>
      {children}
    </div>
  );
}
