
import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "motion/react";

import {
  siteConfig,
} from "../data/siteConfig.js";

import { Link } from "react-router-dom";

import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Sparkles,
  Layers3,
  Download
} from "lucide-react";
import HeroParticles from "./HeroParticles.jsx";
import MagneticButton from "./MagneticButton.jsx";
import { sfx } from "../utils/soundFx.js";

const STACK_ITEMS = [
  "Unity",
  "Unreal Engine",
  "C++",
  "C# & .NET",
  "Dijkstra's Algorithm",
  "Cinemachine",
  "Enhanced Input",
  "Java (OOP)",
  "Game Math & Physics",
  "Git & Git LFS",
  "DaVinci Resolve",
];

const focusOptions = {
  gameplay: {
    label: "GAMEPLAY DEVELOPMENT",
    title: "Building systems that feel right.",
    description:
      "Character movement, camera systems, input handling and gameplay mechanics.",
    tag: "GAMEPLAY",
  },

  engineering: {
    label: "COMPUTER SCIENCE",
    title: "Algorithms, math & clean architecture.",
    description:
      "C++, C#, Java, data structures, game math, physics, and engine-independent problem solving.",
    tag: "SYSTEMS",
  },

  creative: {
    label: "CREATIVE TECHNOLOGY",
    title: "Turning ideas into experiences.",
    description:
      "Combining development, visual storytelling and interactive design.",
    tag: "CREATE",
  },
};

export default function HeroExperience() {
  const [activeFocus, setActiveFocus] = useState("gameplay");
  const [telemetry, setTelemetry] = useState({ rx: 0, ry: 0 });
  const [pulseCount, setPulseCount] = useState(0);

  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const copyParallaxY = useTransform(scrollYProgress, [0, 1], [0, -54]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.28]);
  const sceneParallaxY = useTransform(scrollYProgress, [0, 1], [0, 64]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, {
    stiffness: 120,
    damping: 20,
    mass: 0.7,
  });

  const smoothY = useSpring(pointerY, {
    stiffness: 120,
    damping: 20,
    mass: 0.7,
  });

  const rotateY = useTransform(
    smoothX,
    [-0.5, 0.5],
    [10, -10]
  );

  const rotateX = useTransform(
    smoothY,
    [-0.5, 0.5],
    [-8, 8]
  );

  const moveX = useTransform(
    smoothX,
    [-0.5, 0.5],
    [-12, 12]
  );

  const moveY = useTransform(
    smoothY,
    [-0.5, 0.5],
    [-12, 12]
  );

  const currentFocus = focusOptions[activeFocus];

  const handlePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType === "touch") {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();

    const x =
      (event.clientX - rect.left) / rect.width - 0.5;

    const y =
      (event.clientY - rect.top) / rect.height - 0.5;

    pointerX.set(x);
    pointerY.set(y);
    setTelemetry({
      rx: Number((-y * 16).toFixed(1)),
      ry: Number((x * 20).toFixed(1)),
    });
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
    setTelemetry({ rx: 0, ry: 0 });
  };

  return (
    <section ref={sectionRef} className="hero-experience" id="home">
      <HeroParticles />

      {/* LEFT CONTENT */}

      <motion.div
        className="hero-copy"
        style={prefersReducedMotion ? {} : { y: copyParallaxY, opacity: copyOpacity }}
        initial={prefersReducedMotion ? false : {
          opacity: 0,
          y: 30,
          filter: "blur(6px)",
        }}
        animate={{
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
        }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hero-status">
          <span className="hero-status-dot" />
          OPEN TO INTERNSHIPS & OPPORTUNITIES
        </div>

        <p className="hero-eyebrow">
          GAME DEVELOPER / CREATIVE TECHNOLOGIST
        </p>

        <h1 className="hero-title">
          I build
          <br />
          interactive
          <br />
          <span>worlds.</span>
        </h1>

        <p className="hero-description">
          Hey, I'm Aditya — a Computer Science &amp; Game Development student at
          ICAT Hyderabad building gameplay systems, interactive prototypes, and
          algorithmic projects across Unity, Unreal Engine, C++, and C#.
        </p>

        <div className="hero-actions">
          <MagneticButton>
            <Link to="/#work" className="primary-button">
              Explore my work
              <ArrowUpRight size={17} />
            </Link>
          </MagneticButton>
          {siteConfig.resumeAvailable && (
            <a
              href={siteConfig.resumePath}
              download="Aditya-Resume.pdf"
              className="secondary-button"
              aria-label="Download Aditya's resume as a PDF"
            >
              <Download size={16} />
              Download resume
            </a>
          )}

          <Link to="/#contact" className="secondary-button">
            Let's connect
            <ArrowDown size={16} />
          </Link>
        </div>

        <div className="hero-marquee" aria-label="Core technologies and tools">
          <div className="hero-marquee-track">
            {STACK_ITEMS.map((item) => (
              <span key={item} className="hero-marquee-pill">
                {item}
              </span>
            ))}
            {STACK_ITEMS.map((item) => (
              <span
                key={`dup-${item}`}
                className="hero-marquee-pill"
                aria-hidden="true"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="hero-focus-summary">
          <div className="hero-focus-icon">
            <Sparkles size={18} />
          </div>

          <div>
            <span>CURRENTLY · YEAR 2, SEM III</span>
            <p>Balancing cross-engine gameplay prototypes with core CS fundamentals.</p>
          </div>
        </div>
      </motion.div>

      {/* RIGHT INTERACTIVE VISUAL */}

      <motion.div
        className="hero-scene-column"
        style={prefersReducedMotion ? {} : { y: sceneParallaxY }}
      >

        <div className="hero-scene-heading">
          <span>01 / CREATIVE ENGINEERING</span>
          <span className="hero-live-indicator">
            <i />
            INTERACTIVE SCENE
          </span>
        </div>

        <div
          className="hero-scene-stage"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
        >
          <motion.div
            className="hero-scene-card"
            style={
              prefersReducedMotion
                ? {}
                : {
                  rotateX,
                  rotateY,
                  x: moveX,
                  y: moveY,
                }
            }
          >

            {/* Background layers */}

            <div className="hero-scene-background" />
            <div className="hero-scene-grid" />
            <div className="hero-scene-glow" />

            {/* Orbiting rings */}

            <motion.div
              className="hero-orbit hero-orbit-one"
              animate={
                prefersReducedMotion
                  ? {}
                  : { rotate: 360 }
              }
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            <motion.div
              className="hero-orbit hero-orbit-two"
              animate={
                prefersReducedMotion
                  ? {}
                  : { rotate: -360 }
              }
              transition={{
                duration: 45,
                repeat: Infinity,
                ease: "linear",
              }}
            />

            <div className="hero-orbit hero-orbit-three" />

            {/* Main floating object (click to pulse!) */}

            <motion.button
              type="button"
              className="hero-object"
              onClick={() => {
                sfx.pulse();
                setPulseCount((c) => c + 1);
              }}
              aria-label="Trigger pulse on AD core emblem"
              whileTap={prefersReducedMotion ? {} : { scale: 0.93 }}
              animate={
                prefersReducedMotion
                  ? {}
                  : {
                    y: [-8, 8, -8],
                    rotate: [-3, 3, -3],
                  }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {pulseCount > 0 && !prefersReducedMotion && (
                <motion.span
                  key={pulseCount}
                  className="hero-core-ripple"
                  initial={{ scale: 0.85, opacity: 0.85 }}
                  animate={{ scale: 2.05, opacity: 0 }}
                  transition={{ duration: 0.65, ease: "easeOut" }}
                  aria-hidden="true"
                />
              )}
              <div className="hero-object-inner">
                <span className="hero-object-name">AD.</span>
                <span className="hero-object-caption">
                  CLICK TO PULSE
                </span>
              </div>
            </motion.button>

            {/* Interactive floating badges */}

            <motion.button
              type="button"
              className={`hero-floating-card floating-card-one ${activeFocus === "engineering" ? "is-selected" : ""}`}
              onClick={() => {
                sfx.toggle();
                setActiveFocus("engineering");
              }}
              aria-label="Focus on Computer Science"
              animate={
                prefersReducedMotion
                  ? {}
                  : { y: [-6, 6, -6] }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Code2 size={15} />
              <span>CODE</span>
            </motion.button>

            <motion.button
              type="button"
              className={`hero-floating-card floating-card-two ${activeFocus === "gameplay" ? "is-selected" : ""}`}
              onClick={() => {
                sfx.toggle();
                setActiveFocus("gameplay");
              }}
              aria-label="Focus on Gameplay Development"
              animate={
                prefersReducedMotion
                  ? {}
                  : { y: [7, -7, 7] }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Layers3 size={15} />
              <span>SYSTEMS</span>
            </motion.button>

            <motion.button
              type="button"
              className={`hero-floating-card floating-card-three ${activeFocus === "creative" ? "is-selected" : ""}`}
              onClick={() => {
                sfx.toggle();
                setActiveFocus("creative");
              }}
              aria-label="Focus on Creative Technology"
              animate={
                prefersReducedMotion
                  ? {}
                  : { y: [-5, 5, -5] }
              }
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Sparkles size={15} />
              <span>CREATE</span>
            </motion.button>

            {/* Bottom information */}

            <div className="hero-scene-bottom">
              <div>
                <span>EXPLORING</span>
                <strong>{currentFocus.tag}</strong>
              </div>

              <span className="hero-scene-coordinate hero-telemetry">
                ROT {telemetry.rx.toFixed(1)}° / {telemetry.ry.toFixed(1)}°
              </span>
            </div>

          </motion.div>
        </div>

        {/* INTERACTIVE FOCUS SELECTOR */}

        <div className="hero-focus-selector">
          {Object.entries(focusOptions).map(([key, item]) => (
            <button
              type="button"
              key={key}
              className={
                activeFocus === key
                  ? "hero-focus-option active"
                  : "hero-focus-option"
              }
              onClick={() => {
                sfx.toggle();
                setActiveFocus(key);
              }}
              aria-pressed={activeFocus === key}
            >
              <span>{item.label}</span>
              <span className="focus-option-arrow">
                ↗
              </span>
            </button>
          ))}
        </div>

        <motion.div
          className="hero-focus-description"
          key={activeFocus}
          initial={
            prefersReducedMotion
              ? false
              : { opacity: 0, y: 8 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          aria-live="polite"
        >
          <span>{currentFocus.label}</span>
          <h3>{currentFocus.title}</h3>
          <p>{currentFocus.description}</p>
        </motion.div>

      </motion.div>

    </section>
  );
}
