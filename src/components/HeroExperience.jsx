
import { useState } from "react";
import {
  motion,
  useMotionValue,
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

  const prefersReducedMotion = useReducedMotion();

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
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section className="hero-experience" id="home">

      {/* LEFT CONTENT */}

      <motion.div
        className="hero-copy"
        initial={prefersReducedMotion ? false : {
          opacity: 0,
          y: 30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{ duration: 0.75 }}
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
          <Link to="/#work" className="primary-button">
            Explore my work
            <ArrowUpRight size={17} />
          </Link>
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

      <div className="hero-scene-column">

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

            {/* Main floating object */}

            <motion.div
              className="hero-object"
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
              <div className="hero-object-inner">
                <span className="hero-object-name">AD.</span>
                <span className="hero-object-caption">
                  BUILT TO CREATE
                </span>
              </div>
            </motion.div>

            {/* Floating elements */}

            <motion.div
              className="hero-floating-card floating-card-one"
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
            </motion.div>

            <motion.div
              className="hero-floating-card floating-card-two"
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
            </motion.div>

            <motion.div
              className="hero-floating-card floating-card-three"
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
            </motion.div>

            {/* Bottom information */}

            <div className="hero-scene-bottom">
              <div>
                <span>EXPLORING</span>
                <strong>{currentFocus.tag}</strong>
              </div>

              <span className="hero-scene-coordinate">
                17° / 78°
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
              onClick={() => setActiveFocus(key)}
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

      </div>

    </section>
  );
}
