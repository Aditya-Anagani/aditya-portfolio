import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";

export default function TiltCard({
  children,
  className = "",
  maxTilt = 6,
  ...rest
}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const handlePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType === "touch" || !ref.current) {
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    const rx = (0.5 - py) * (maxTilt * 2);
    const ry = (px - 0.5) * (maxTilt * 2);

    ref.current.style.setProperty("--tilt-rx", `${rx.toFixed(2)}deg`);
    ref.current.style.setProperty("--tilt-ry", `${ry.toFixed(2)}deg`);
    ref.current.style.setProperty("--sheen-x", `${(px * 100).toFixed(1)}%`);
    ref.current.style.setProperty("--sheen-y", `${(py * 100).toFixed(1)}%`);
    ref.current.dataset.tilting = "true";
  };

  const handlePointerLeave = () => {
    if (!ref.current) return;
    ref.current.style.setProperty("--tilt-rx", "0deg");
    ref.current.style.setProperty("--tilt-ry", "0deg");
    ref.current.dataset.tilting = "false";
  };

  return (
    <motion.article
      ref={ref}
      className={`tilt-card ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...rest}
    >
      <div className="tilt-sheen" aria-hidden="true" />
      {children}
    </motion.article>
  );
}
