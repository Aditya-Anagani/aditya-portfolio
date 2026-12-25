
import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Link } from "react-router-dom";

import {
  GraduationCap,
  Gamepad2,
  Code2,
  Users,
  Clapperboard,
  ArrowUpRight,
  Sparkles,
  Terminal,
} from "lucide-react";

const journey = [
  {
    number: "01",
    icon: Code2,
    title: "Computer science foundations",
    description:
      "Core coursework in C++, data structures, C#/.NET, OOP with Java, operating systems, DBMS, and math & physics for games.",
    tags: ["C++", "C#", "Java", "Data Structures"],
  },
  {
    number: "02",
    icon: Gamepad2,
    title: "Cross-engine game dev",
    description:
      "Building playable prototypes in both Unity and Unreal Engine — player controllers, camera framing, input mapping, and animation.",
    tags: ["Unity", "Unreal Engine", "Gameplay"],
  },
  {
    number: "03",
    icon: Terminal,
    title: "Systems & algorithms",
    description:
      "Applying graph algorithms like Dijkstra's shortest path, state transitions, and level-design principles to real gameplay problems.",
    tags: ["Pathfinding", "Game Feel", "Level Design"],
  },
  {
    number: "04",
    icon: Sparkles,
    title: "Creative technology",
    description:
      "Pairing engineering with pacing, visual storytelling, event collaboration, and DaVinci Resolve video editing for trailers and reels.",
    tags: ["DaVinci Resolve", "Editing", "Storytelling"],
  },
];

const experiences = [
  {
    icon: Gamepad2,
    label: "INDEPENDENT PROJECTS",
    title: "Game Development & Prototyping",
    description:
      "Designing and programming personal prototypes across Unity, Unreal Engine, and standalone C++ — focused on movement feel, camera behavior, and algorithmic logic.",
    highlights: [
      "Unity Third-Person RPG",
      "Unreal Action RPG",
      "Math Maze Escape (C++)",
    ],
  },
  {
    icon: Users,
    label: "EVENT VOLUNTEERING",
    title: "Anime India Expo",
    description:
      "Supported event operations and booth activities while collaborating around visual identity and audience-facing creative work.",
    highlights: [
      "Booth coordination",
      "Team collaboration",
      "Event visual identity",
    ],
  },
  {
    icon: Clapperboard,
    label: "CREATIVE WORK",
    title: "Video Editing & Visual Storytelling",
    description:
      "Using DaVinci Resolve for editing, pacing, and color grading across event footage and short-form video projects.",
    highlights: [
      "DaVinci Resolve",
      "Short-form editing",
      "Color grading",
    ],
  },
];

function JourneyCard({ item, index }) {
  const Icon = item.icon;

  return (
    <motion.article
      className="journey-card"
      initial={{ opacity: 0, y: 28, filter: "blur(6px)", scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="journey-card-header">
        <span>{item.number}</span>
        <Icon size={21} />
      </div>

      <h3>{item.title}</h3>

      <p>{item.description}</p>

      <div className="about-tags">
        {item.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </motion.article>
  );
}

function ExperienceCard({ item, index }) {
  const Icon = item.icon;

  return (
    <motion.article
      className="experience-card"
      initial={{ opacity: 0, x: 24, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ x: 4 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="experience-icon">
        <Icon size={21} />
      </div>

      <div className="experience-content">
        <span className="about-eyebrow">{item.label}</span>

        <h3>{item.title}</h3>

        <p>{item.description}</p>

        <div className="experience-highlights">
          {item.highlights.map((highlight) => (
            <span key={highlight}>
              <i />
              {highlight}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function AboutSection() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 45%"],
  });
  const spineScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section className="about-v2" id="about">

      {/* INTRODUCTION */}

      <div className="about-intro-grid">

        <motion.div
          className="about-intro-copy"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow">A LITTLE ABOUT ME</p>

          <h2>
            Curious by nature.
            <br />
            <span>Developer by choice.</span>
          </h2>

          <p className="about-lead">
            I&rsquo;m Aditya, a Computer Science and Game Development student
            at ICAT Design &amp; Media College, Hyderabad.
          </p>

          <p className="about-body">
            My work bridges software engineering and interactive design —
            from standalone C++ pathfinding and data structures to 3D
            gameplay prototypes in Unity and Unreal Engine.
          </p>

          <p className="about-body">
            I enjoy understanding how game systems work beneath the surface
            and turning technical concepts into responsive, playable
            experiences. Right now I&rsquo;m strengthening my fundamentals
            through coursework, independent builds, and collaboration.
          </p>

          <div className="about-intro-links">
            <Link to="/#work" className="about-work-link">
              Explore my projects
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </motion.div>

        {/* EDUCATION */}

        <motion.div
          className="education-card"
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="education-card-top">
            <div className="education-icon">
              <GraduationCap size={25} />
            </div>

            <span>EDUCATION</span>
          </div>

          <div className="education-details">
            <span className="education-degree">
              UNDERGRADUATE
            </span>

            <h3>
              B.Sc. (Hons)
            </h3>

            <h4>
              Computer Science & Game Development
            </h4>

            <p className="education-college">
              ICAT Design &amp; Media College, Hyderabad
            </p>
            <p className="education-affiliation">
              Affiliated with JNAFA University · 4-Year Program
            </p>

            <div className="education-divider" />

            <div className="education-meta">
              <div>
                <span>TIMELINE</span>
                <strong>2025 – 2029</strong>
              </div>

              <div>
                <span>CURRENT STAGE</span>
                <strong>Year 2 · Sem III</strong>
              </div>
            </div>
          </div>

          <div className="education-card-footer">
            <Sparkles size={15} />
            <span>Learning through building.</span>
          </div>
        </motion.div>

      </div>

      {/* DEVELOPMENT JOURNEY */}

      <div className="journey-section">

        <div className="about-section-heading">
          <div>
            <p className="eyebrow">THE DEVELOPMENT JOURNEY</p>
            <h2>
              Always learning.
              <br />
              <span>Always building.</span>
            </h2>
          </div>

          <p>
            A look at the areas I've been exploring
            through education and hands-on development.
          </p>
        </div>

        <div className="journey-grid">
          {journey.map((item, index) => (
            <JourneyCard
              key={item.number}
              item={item}
              index={index}
            />
          ))}
        </div>

      </div>

      {/* EXPERIENCE */}

      <div className="experience-section">

        <div className="about-section-heading">
          <div>
            <p className="eyebrow">PROJECTS & EXPERIENCE</p>
            <h2>
              Things I've been <span>involved in.</span>
            </h2>
          </div>

          <p>
            My experience so far comes from independent
            projects, creative work and volunteering.
          </p>
        </div>

        <div className="experience-list has-spine" ref={timelineRef}>
          <motion.span
            className="experience-spine"
            style={{ scaleY: spineScale }}
            aria-hidden="true"
          />
          {experiences.map((item, index) => (
            <ExperienceCard
              key={item.title}
              item={item}
              index={index}
            />
          ))}
        </div>

      </div>

      {/* CLOSING STATEMENT */}

      <motion.div
        className="about-closing"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div>
          <p className="eyebrow">WHAT'S NEXT?</p>

          <h3>
            Still learning.
            <br />
            <span>Just getting started.</span>
          </h3>

          <p>
            I'm interested in internships, collaborations
            and opportunities where I can grow as a
            developer while contributing to meaningful work.
          </p>
        </div>

        <Link to="/#contact" className="primary-button">
          Let's connect
          <ArrowUpRight size={17} />
        </Link>
      </motion.div>

    </section>
  );
}
