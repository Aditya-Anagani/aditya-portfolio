import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

// Pure-math 3D perspective wireframe terrain + floating rotating octahedra.
// Zero extra dependencies; responds to both scroll depth and mouse parallax.

const OCTA_VERTS = [
  [0, 1, 0],
  [1, 0, 0],
  [0, 0, 1],
  [-1, 0, 0],
  [0, 0, -1],
  [0, -1, 0],
];

const OCTA_EDGES = [
  [0, 1], [0, 2], [0, 3], [0, 4],
  [5, 1], [5, 2], [5, 3], [5, 4],
  [1, 2], [2, 3], [3, 4], [4, 1],
];

export default function Scene3DBackground({ enabled = true, calm = false }) {
  const canvasRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!enabled || calm || prefersReducedMotion) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let frameId = 0;
    let width = 0;
    let height = 0;
    let targetMx = 0;
    let targetMy = 0;
    let mx = 0;
    let my = 0;
    let scrollY = window.scrollY;
    let smoothScroll = scrollY;
    let time = 0;

    const shapes = [
      { x: -340, y: -120, z: 420, size: 42, speed: 0.35, phase: 0.0, coral: false },
      { x: 370, y: -80, z: 540, size: 54, speed: -0.28, phase: 1.6, coral: true },
      { x: -240, y: 150, z: 680, size: 34, speed: 0.44, phase: 3.1, coral: true },
      { x: 260, y: 140, z: 380, size: 30, speed: -0.5, phase: 4.4, coral: false },
      { x: 20, y: -180, z: 760, size: 60, speed: 0.22, phase: 2.2, coral: false },
    ];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMove = (event) => {
      if (event.pointerType === "touch") return;
      targetMx = (event.clientX / Math.max(1, width) - 0.5) * 2;
      targetMy = (event.clientY / Math.max(1, height) - 0.5) * 2;
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    const project = (x, y, z) => {
      const fov = 560;
      const scale = fov / Math.max(80, fov + z);
      return [
        width * 0.5 + (x - mx * 46) * scale,
        height * 0.54 + (y - my * 28) * scale,
        scale,
      ];
    };

    const draw = () => {
      time += 0.012;
      mx += (targetMx - mx) * 0.06;
      my += (targetMy - my) * 0.06;
      smoothScroll += (scrollY - smoothScroll) * 0.08;

      ctx.clearRect(0, 0, width, height);

      // Compute opacity fade so the bright hero stays crisp while dark bands show full 3D depth
      const darkFactor = Math.min(1, Math.max(0, (smoothScroll - 180) / 420));
      const baseAlpha = 0.08 + darkFactor * 0.42;

      const styles = getComputedStyle(document.documentElement);
      const accentHex = styles.getPropertyValue("--accent").trim() || "#22d3ee";
      const coralHex = styles.getPropertyValue("--coral").trim() || "#ff7a59";

      // 1. 3D perspective wireframe terrain floor
      const cols = 14;
      const rows = 14;
      const spacing = 120;
      const scrollOffset = (smoothScroll * 0.65) % spacing;

      ctx.lineWidth = 1;

      for (let r = 0; r < rows; r += 1) {
        const z = r * spacing - scrollOffset + 80;
        if (z < 60) continue;
        const depthFade = Math.max(0, 1 - r / rows);
        ctx.strokeStyle = accentHex;
        ctx.globalAlpha = baseAlpha * depthFade * 0.85;
        ctx.beginPath();

        for (let c = -cols / 2; c <= cols / 2; c += 1) {
          const x = c * spacing;
          const wave =
            Math.sin(c * 0.55 + time * 1.1) * 26 +
            Math.cos((r + smoothScroll / spacing) * 0.48 + time * 0.7) * 22;
          const y = 260 + wave;
          const [px, py] = project(x, y, z);
          if (c === -cols / 2) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      // Vertical receding grid ribs
      for (let c = -cols / 2; c <= cols / 2; c += 1) {
        const x = c * spacing;
        ctx.strokeStyle = accentHex;
        ctx.globalAlpha = baseAlpha * 0.45;
        ctx.beginPath();
        for (let r = 0; r < rows; r += 1) {
          const z = r * spacing - scrollOffset + 80;
          if (z < 60) continue;
          const wave =
            Math.sin(c * 0.55 + time * 1.1) * 26 +
            Math.cos((r + smoothScroll / spacing) * 0.48 + time * 0.7) * 22;
          const y = 260 + wave;
          const [px, py] = project(x, y, z);
          if (r === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      // 2. Floating rotating wireframe octahedra
      for (const s of shapes) {
        const ay = time * s.speed + s.phase + mx * 0.55;
        const ax = time * s.speed * 0.65 + s.phase + my * 0.35;
        const driftY = Math.sin(time * 0.9 + s.phase) * 22 - ((smoothScroll * 0.08) % 160) + 40;
        const cy = Math.cos(ay);
        const sy = Math.sin(ay);
        const cx = Math.cos(ax);
        const sx = Math.sin(ax);

        const projected = OCTA_VERTS.map(([vx, vy, vz]) => {
          // Rotate Y
          let x1 = vx * cy + vz * sy;
          let z1 = -vx * sy + vz * cy;
          // Rotate X
          let y2 = vy * cx - z1 * sx;
          let z2 = vy * sx + z1 * cx;

          return project(
            s.x + x1 * s.size,
            s.y + driftY + y2 * s.size,
            s.z + z2 * s.size
          );
        });

        ctx.strokeStyle = s.coral ? coralHex : accentHex;
        ctx.lineWidth = 1.25;
        ctx.globalAlpha = baseAlpha * 1.45;
        ctx.beginPath();
        for (const [a, b] of OCTA_EDGES) {
          ctx.moveTo(projected[a][0], projected[a][1]);
          ctx.lineTo(projected[b][0], projected[b][1]);
        }
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      frameId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    frameId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [enabled, calm, prefersReducedMotion]);

  if (!enabled || calm || prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="scene-3d-canvas"
      aria-hidden="true"
    />
  );
}
