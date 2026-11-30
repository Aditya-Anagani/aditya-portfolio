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
    icon: Gamepad2,
    title: "Unreal Engine focus",
    description:
      "Unreal Engine is my primary game engine. I'm building familiarity with its tools and workflows through small, guided video-course prototypes.",
    tags: ["Unreal Engine", "Primary focus", "Guided learning"],
  },
  {
    number: "02",
    icon: Code2,
    title: "Programming foundations",
    description:
      "Developing my programming foundations with C++ and exploring how code supports interactive game experiences.",
    tags: ["C++", "Programming", "Game development"],
  },
  {
    number: "03",
    icon: Terminal,
    title: "Unity coursework",
    description:
      "Using Unity as part of my college studies, with two semesters of coursework alongside my main focus on Unreal Engine.",
    tags: ["Unity", "C#", "College"],
  },
  {
    number: "04",
    icon: Sparkles,
    title: "Creative exploration",
    description:
      "Combining technical learning with visual storytelling, video editing and creative collaboration.",
    tags: ["DaVinci Resolve", "Editing", "Creative work"],
  },
];

const experiences = [
  {
    icon: Gamepad2,
    label: "GUIDED GAME DEVELOPMENT",
    title: "Unreal Engine Course Prototypes",
    description:
      "Completed four small, playable Unreal Engine prototypes by following educational video courses. They are guided learning exercises; I am not presenting them as independently designed or extended games.",
    highlights: [
      "ShooterSam",
      "ObstacleAssault",
      "DungeonEscape",
      "Fourth Unreal course prototype",
    ],
  },
  {
    icon: Code2,
    label: "COLLEGE COURSEWORK",
    title: "Unity — Two Semesters",
    description:
      "Used Unity during two semesters of college coursework. This is my academic experience with a second game engine; Unreal Engine remains my primary focus.",
    highlights: ["Unity", "C#", "Academic game development"],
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
            I'm Aditya, a Computer Science and Game Development student with
            Unreal Engine as my primary game-development focus.
          </p>

          <p className="about-body">
            I enjoy understanding how games and interactive systems work.
            I'm currently learning through small Unreal Engine prototypes
            completed by following video courses, while building my
            programming foundations with C++.
          </p>

          <p className="about-body">
            I've also used Unity across two semesters of college coursework.
            It gives me academic experience with another engine, while my
            main direction remains Unreal Engine.
          </p>

          <div className="about-intro-links">
            <Link to="/#work" className="about-work-link">
              Explore my learning projects
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </motion.div>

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
            <span className="education-degree">UNDERGRADUATE</span>
            <h3>B.Sc. (Hons)</h3>
            <h4>Computer Science & Game Development</h4>
            <p className="education-college">ICAT Design & Media</p>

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
            The engines, programming foundations and creative areas I've been
            exploring through education and guided practice.
          </p>
        </div>

        <div className="journey-grid">
          {journey.map((item, index) => (
            <JourneyCard key={item.number} item={item} index={index} />
          ))}
        </div>
      </div>

      <div className="experience-section">
        <div className="about-section-heading">
          <div>
            <p className="eyebrow">LEARNING & EXPERIENCE</p>
            <h2>
              How I'm <span>developing.</span>
            </h2>
          </div>
          <p>
            A transparent look at my guided game-development practice,
            academic coursework and creative activities.
          </p>
        </div>

        <div className="experience-list">
          {experiences.map((item, index) => (
            <ExperienceCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>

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
            I'm interested in game-development internships, collaborations and
            opportunities to keep learning while contributing to a team.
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
