import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Compass } from "lucide-react";
import { Link } from "react-router-dom";
import {
  skills,
  skillCategories,
  learningRoadmap,
} from "../data/skills.js";
import { sfx } from "../utils/soundFx.js";

const SKILL_LINKS = {
  unity: [{ label: "Third-Person RPG", to: "/projects/unity-rpg" }],
  unreal: [
    { label: "Unreal Action RPG", to: "/projects/unreal-action-rpg" },
    { label: "ShooterSam (Course)", to: "/learning/shooter-sam" },
  ],
  cpp: [
    { label: "Math Maze Escape", to: "/projects/math-maze" },
    { label: "Unreal Action RPG", to: "/projects/unreal-action-rpg" },
  ],
  csharp: [{ label: "Third-Person RPG", to: "/projects/unity-rpg" }],
  algorithms: [{ label: "Math Maze Escape", to: "/projects/math-maze" }],
  movement: [
    { label: "Third-Person RPG", to: "/projects/unity-rpg" },
    { label: "Unreal Action RPG", to: "/projects/unreal-action-rpg" },
  ],
  animation: [
    { label: "Third-Person RPG", to: "/projects/unity-rpg" },
    { label: "Unreal Action RPG", to: "/projects/unreal-action-rpg" },
  ],
};

export default function SkillsShowcase() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [expandedSkill, setExpandedSkill] = useState(null);
  const [activePhase, setActivePhase] = useState(0);

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  const handleCategoryChange = (category) => {
    sfx.toggle();
    setActiveCategory(category);
    setExpandedSkill(null);
  };

  return (
    <section className="skills-section" id="skills" aria-labelledby="skills-title">
      <div className="skills-heading">
        <div>
          <p className="eyebrow">MY DEVELOPMENT TOOLKIT</p>

          <h2 id="skills-title">
            Skills &amp; <span>foundations.</span>
          </h2>
        </div>

        <p className="skills-description">
          Languages, engines, computer science foundations, and design
          workflows built through independent projects and ICAT coursework
          (Year 1 &amp; Sem III).
        </p>
      </div>

      <div
        className="skills-filters"
        role="group"
        aria-label="Filter skills"
      >
        {skillCategories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              className={isActive ? "skill-filter active" : "skill-filter"}
              onClick={() => handleCategoryChange(category)}
              aria-pressed={isActive}
            >
              {isActive && (
                <motion.span
                  layoutId="skill-filter-pill"
                  className="filter-active-bg"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  aria-hidden="true"
                />
              )}
              <span className="filter-label">{category}</span>
            </button>
          );
        })}
      </div>

      <div className="skills-grid">
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill) => {
            const isExpanded = expandedSkill === skill.id;
            const links = SKILL_LINKS[skill.id] || [];

            return (
              <motion.div
                key={skill.id}
                layout
                className={`skill-card ${isExpanded ? "expanded" : ""}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.25 }}
              >
                <button
                  type="button"
                  className="skill-card-trigger"
                  onClick={() => {
                    if (isExpanded) sfx.close();
                    else sfx.open();
                    setExpandedSkill(isExpanded ? null : skill.id);
                  }}
                  aria-expanded={isExpanded}
                  aria-controls={`skill-detail-${skill.id}`}
                >
                  <div className="skill-card-top">
                    <span className="skill-number">/{skill.number}</span>

                    <span
                      className={`skill-status-pill ${
                        skill.status === "Project" ? "is-project" : "is-coursework"
                      }`}
                    >
                      {skill.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="skill-name-row">
                    <h3>{skill.name}</h3>

                    <span className="skill-expand" aria-hidden="true">
                      {isExpanded ? "−" : "+"}
                    </span>
                  </div>

                  <p className="skill-summary">{skill.summary}</p>

                  <div className="skill-card-bottom">
                    <span>{skill.category}</span>

                    <span>{isExpanded ? "CLOSE DETAILS" : "EXPLORE"}</span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={`skill-detail-${skill.id}`}
                      className="skill-detail"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="skill-detail-inner">
                        <span>APPLIED IN</span>

                        <strong>{skill.appliedIn}</strong>

                        <p>{skill.details}</p>

                        <div className="skill-tags">
                          {skill.tags.map((tag) => (
                            <span key={tag}>{tag}</span>
                          ))}
                        </div>

                        {links.length > 0 && (
                          <div className="skill-project-links">
                            {links.map((link) => (
                              <Link
                                key={link.to}
                                to={link.to}
                                className="skill-project-link"
                              >
                                Open {link.label}
                                <ArrowUpRight size={13} aria-hidden="true" />
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* UPCOMING CURRICULUM — INTERACTIVE LEARNING ROADMAP */}

      <div className="roadmap-block" id="roadmap" aria-labelledby="roadmap-title">
        <div className="roadmap-heading">
          <div>
            <p className="eyebrow">LEARNING NEXT · SEMESTERS IV–VIII</p>
            <h3 id="roadmap-title">
              Upcoming <span>degree roadmap.</span>
            </h3>
          </div>
          <p className="roadmap-note">
            Future modules from the 4-year B.Sc. Computer Science &amp; Game
            Development curriculum at ICAT Hyderabad (JNAFA University) —
            click any stage to inspect it.
          </p>
        </div>

        {/* Interactive degree progress bar */}
        <div className="roadmap-progress-wrap" aria-label="Degree timeline progress">
          <div className="roadmap-progress-labels">
            <span className="is-now">● You are here: Year 2 · Sem III (37.5%)</span>
            <span>Graduation: 2029</span>
          </div>
          <div className="roadmap-progress-track">
            <motion.div
              className="roadmap-progress-fill"
              initial={{ width: 0 }}
              whileInView={{ width: `${37.5 + activePhase * 20.8}%` }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ type: "spring", stiffness: 120, damping: 20 }}
            />
          </div>
        </div>

        <div className="roadmap-grid">
          {learningRoadmap.map((phase, index) => {
            const isSelected = activePhase === index;
            return (
              <motion.button
                key={phase.period}
                type="button"
                className={`roadmap-card ${isSelected ? "is-selected" : ""}`}
                onClick={() => {
                  sfx.step();
                  setActivePhase(index);
                }}
                aria-pressed={isSelected}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
              >
                <div className="roadmap-card-top">
                  <span className="roadmap-stage">{phase.stage}</span>
                  <span className="roadmap-period">{phase.period}</span>
                </div>

                <h4>{phase.title}</h4>

                <ul className="roadmap-list">
                  {phase.modules.map((mod) => (
                    <li key={mod}>{mod}</li>
                  ))}
                </ul>

                <p className="roadmap-electives">
                  <Compass size={14} aria-hidden="true" />
                  <span>{phase.electives}</span>
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="skills-bottom-note">
        <span className="availability-dot" />
        PROJECT-TESTED SKILLS · TRANSPARENT LEARNING ROADMAP
      </div>
    </section>
  );
}
