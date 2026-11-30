import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const skills = [
  {
    id: "unreal",
    number: "01",
    name: "Unreal Engine",
    category: "Engines",
    type: "PRIMARY GAME ENGINE",
    summary: "My primary engine for learning and game-development practice.",
    appliedIn: "Guided Unreal Engine course prototypes",
    details:
      "Working through four small video-course prototypes to build familiarity with Unreal Engine's editor, project workflows and game-development process. These are guided exercises; no independent feature additions are claimed.",
    tags: ["Primary focus", "Guided learning"],
  },
  {
    id: "cpp",
    number: "02",
    name: "C++",
    category: "Programming",
    type: "PROGRAMMING LANGUAGE",
    summary: "Building C++ foundations in a game-development context.",
    appliedIn: "Unreal Engine learning and programming practice",
    details:
      "Developing familiarity with C++ concepts and how the language is used in game-development projects.",
    tags: ["Programming", "Game development"],
  },
  {
    id: "blueprints",
    number: "03",
    name: "Blueprints",
    category: "Gameplay",
    type: "VISUAL SCRIPTING",
    summary: "Exploring Unreal Engine's visual scripting workflow.",
    appliedIn: "Unreal Engine learning",
    details:
      "Learning how visual scripting fits into Unreal Engine project workflows through guided practice.",
    tags: ["Unreal Engine", "Visual scripting"],
  },
  {
    id: "unity",
    number: "04",
    name: "Unity",
    category: "Engines",
    type: "COLLEGE COURSEWORK",
    summary: "A secondary engine used during college coursework.",
    appliedIn: "Two semesters of college coursework",
    details:
      "Used Unity across two semesters as part of college studies. Unreal Engine remains my primary game-development focus.",
    tags: ["Academic experience", "Game engine"],
  },
  {
    id: "csharp",
    number: "05",
    name: "C#",
    category: "Programming",
    type: "PROGRAMMING LANGUAGE",
    summary: "Programming language studied alongside Unity.",
    appliedIn: "Unity college coursework",
    details:
      "Studying C# in the context of Unity and academic game-development exercises.",
    tags: ["Unity", "Programming"],
  },
  {
    id: "git",
    number: "06",
    name: "Git",
    category: "Tools",
    type: "DEVELOPMENT TOOL",
    summary: "Version control for managing development work.",
    appliedIn: "Development workflow",
    details:
      "Used Git for source control and project history while working on development projects.",
    tags: ["Version control", "Git"],
  },
  {
    id: "resolve",
    number: "07",
    name: "DaVinci Resolve",
    category: "Tools",
    type: "CREATIVE TOOL",
    summary: "Video editing and visual storytelling.",
    appliedIn: "Video editing projects",
    details:
      "Used for editing, pacing, colour grading and preparing short-form video content.",
    tags: ["Editing", "Colour grading", "Post-production"],
  },
];

const categories = ["All", "Engines", "Programming", "Gameplay", "Tools"];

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
    <section className="skills-section" id="skills">
      <div className="skills-heading">
        <div>
          <p className="eyebrow">MY DEVELOPMENT TOOLKIT</p>
          <h2>
            Skills & <span>technologies.</span>
          </h2>
        </div>

        <p className="skills-description">
          Unreal Engine is my primary game engine. Unity is part of my college
          coursework, alongside programming and creative tools.
        </p>
      </div>

      <div className="skills-filters" role="group" aria-label="Filter skills">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={
              activeCategory === category ? "skill-filter active" : "skill-filter"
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
                onClick={() => setExpandedSkill(isExpanded ? null : skill.id)}
                aria-expanded={isExpanded}
                aria-controls={`skill-detail-${skill.id}`}
              >
                <div className="skill-card-top">
                  <span className="skill-number">/{skill.number}</span>
                  <span className="skill-type">{skill.type}</span>
                </div>

                <div className="skill-name-row">
                  <h3>{skill.name}</h3>
                  <span className="skill-expand">{isExpanded ? "−" : "+"}</span>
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

      <div className="skills-bottom-note">
        <span className="availability-dot" />
        UNREAL ENGINE FOCUS · LEARNING THROUGH PRACTICE
      </div>
    </section>
  );
}
