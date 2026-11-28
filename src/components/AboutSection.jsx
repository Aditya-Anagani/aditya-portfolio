
import { motion } from "motion/react";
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
    title: "Programming foundations",
    description:
      "Exploring computer science, programming fundamentals, C++, C# and problem-solving through practical projects.",
    tags: ["C++", "C#", "Algorithms"],
  },
  {
    number: "02",
    icon: Gamepad2,
    title: "Game development",
    description:
      "Experimenting with Unity and Unreal Engine, building character controllers, camera systems and gameplay mechanics.",
    tags: ["Unity", "Unreal Engine", "Gameplay"],
  },
  {
    number: "03",
    icon: Terminal,
    title: "Systems & experimentation",
    description:
      "Exploring gameplay architecture, animation workflows, input systems and algorithms through independent development.",
    tags: ["Game Systems", "Animation", "Pathfinding"],
  },
  {
    number: "04",
    icon: Sparkles,
    title: "Creative exploration",
    description:
      "Combining technical development with visual storytelling, video editing and creative collaboration.",
    tags: ["DaVinci Resolve", "Editing", "Creative Work"],
  },
];

const experiences = [
  {
    icon: Gamepad2,
    label: "PERSONAL DEVELOPMENT",
    title: "Independent Game Development",
    description:
      "Developing personal game projects using Unity, Unreal Engine and C++. Exploring gameplay mechanics, character movement, camera systems and algorithms.",
    highlights: [
      "Unity third-person RPG",
      "Unreal Engine Action RPG",
      "Math Maze Escape",
    ],
  },
  {
    icon: Users,
    label: "EVENT VOLUNTEERING",
    title: "Anime India Expo",
    description:
      "Volunteer involvement in event and booth activities, alongside creative exploration related to the event's visual identity.",
    highlights: [
      "Event participation",
      "Booth-related activities",
      "Creative collaboration",
    ],
  },
  {
    icon: Clapperboard,
    label: "CREATIVE PROJECTS",
    title: "Video Editing & Visual Storytelling",
    description:
      "Working with DaVinci Resolve to develop editing, pacing and colour-grading skills through video and event footage.",
    highlights: [
      "DaVinci Resolve",
      "Short-form video editing",
      "Colour grading",
    ],
  },
];

function JourneyCard({ item, index }) {
  const Icon = item.icon;

  return (
    <motion.article
      className="journey-card"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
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
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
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
            I'm Aditya, a Computer Science and Game
            Development student with an interest in
            building interactive experiences.
          </p>

          <p className="about-body">
            I enjoy understanding how things work,
            experimenting with different technologies
            and turning ideas into functional projects.
            My interests span gameplay programming,
            game systems, algorithms and creative
            technology.
          </p>

          <p className="about-body">
            I'm currently focused on improving my
            development skills through hands-on projects
            and exploring opportunities to learn,
            collaborate and contribute.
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
              ICAT Design & Media
            </p>

            <div className="education-divider" />

            <div className="education-meta">
              <div>
                <span>GRADUATION</span>
                <strong>2029</strong>
              </div>

              <div>
                <span>FIELD</span>
                <strong>Game Development</strong>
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

        <div className="experience-list">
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
