import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Compass } from "lucide-react";
import {
  skills,
  skillCategories,
  learningRoadmap,
} from "../data/skills.js";

export default function SkillsShowcase() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [expandedSkill, setExpandedSkill] = useState(null);

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  const handleCategoryChange = (category) => {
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
        {skillCategories.map((category) => (
          <button
            key={category}
            type="button"
            className={
              activeCategory === category
                ? "skill-filter active"
                : "skill-filter"
            }
            onClick={() => handleCategoryChange(category)}
            aria-pressed={activeCategory === category}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="skills-grid">
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill) => {
            const isExpanded = expandedSkill === skill.id;

            return (
              <motion.button
                key={skill.id}
                type="button"
                layout
                className={`skill-card ${isExpanded ? "expanded" : ""}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.25 }}
                onClick={() =>
                  setExpandedSkill(isExpanded ? null : skill.id)
                }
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
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      {/* UPCOMING CURRICULUM — LEARNING ROADMAP */}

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
            listed transparently as what I&rsquo;m learning next.
          </p>
        </div>

        <div className="roadmap-grid">
          {learningRoadmap.map((phase, index) => (
            <motion.article
              key={phase.period}
              className="roadmap-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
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
            </motion.article>
          ))}
        </div>
      </div>

      <div className="skills-bottom-note">
        <span className="availability-dot" />
        PROJECT-TESTED SKILLS · TRANSPARENT LEARNING ROADMAP
      </div>
    </section>
  );
}
