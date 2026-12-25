import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

export default function HeroParticles() {
  const canvasRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let frameId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: -999, y: -999 };

    const colors = [
      "rgba(34, 211, 238, 0.42)",
      "rgba(2, 132, 199, 0.30)",
      "rgba(255, 122, 89, 0.34)",
    ];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const count = Math.min(26, Math.max(14, Math.floor(width / 55)));
    const dots = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: 2 + Math.random() * 2.5,
      color: colors[i % colors.length],
    }));

    const handleMove = (event) => {
      if (event.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };

    const handleLeave = () => {
      pointer.x = -999;
      pointer.y = -999;
    };

    const step = () => {
      ctx.clearRect(0, 0, width, height);
      for (const dot of dots) {
        const dx = dot.x - pointer.x;
        const dy = dot.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 90 && dist > 1) {
          const push = ((90 - dist) / 90) * 0.9;
          dot.x += (dx / dist) * push;
          dot.y += (dy / dist) * push;
        }

        dot.x += dot.vx;
        dot.y += dot.vy;
        if (dot.x < -10) dot.x = width + 10;
        if (dot.x > width + 10) dot.x = -10;
        if (dot.y < -10) dot.y = height + 10;
        if (dot.y > height + 10) dot.y = -10;

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
        ctx.fillStyle = dot.color;
        ctx.fill();
      }
      frameId = requestAnimationFrame(step);
    };

    window.addEventListener("resize", resize);
    const parent = canvas.parentElement;
    parent?.addEventListener("pointermove", handleMove, { passive: true });
    parent?.addEventListener("pointerleave", handleLeave);
    frameId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("pointermove", handleMove);
      parent?.removeEventListener("pointerleave", handleLeave);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return <canvas ref={canvasRef} className="hero-particles" aria-hidden="true" />;
}
