import { motion, useInView } from "framer-motion";
import { useRef } from "react";

type Props = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
};

// Entrance fade for content as it scrolls into view. Opacity and transform only, so nothing shifts layout.
// The margin shrinks only the bottom edge: a negative top margin would keep short elements near the end
// of the page from ever intersecting, leaving them invisible. Reduced motion is handled by
// <MotionConfig reducedMotion="user"> in main.tsx (the slide is dropped; the fade stays).
export default function FadeIn({ children, delay = 0, className }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.45, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
