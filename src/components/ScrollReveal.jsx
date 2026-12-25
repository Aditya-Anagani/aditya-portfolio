import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

export function BlurReveal({
  children,
  className = "",
  delay = 0,
  y = 26,
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(8px)", scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function ScrollRibbon({ tone = "default" }) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 96%", "start 38%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });
  const scaleX = useTransform(smoothProgress, [0, 1], [0.06, 1]);
  const glowOpacity = useTransform(smoothProgress, [0, 0.25, 1], [0.25, 1, 0.88]);

  return (
    <div ref={ref} className={`scroll-ribbon-wrap is-${tone}`} aria-hidden="true">
      <div className="scroll-ribbon-track" />
      <motion.div
        className="scroll-ribbon-fill"
        style={prefersReducedMotion ? { scaleX: 1, opacity: 0.85 } : { scaleX, opacity: glowOpacity }}
      />
    </div>
  );
}
