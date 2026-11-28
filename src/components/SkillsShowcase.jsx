
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const skills = [
  {
    id: "unity",
    number: "01",
    name: "Unity",
    category: "Engines",
    type: "GAME ENGINE",
    summary: "Building third-person gameplay experiences.",
    appliedIn: "Third-Person RPG",
    details:
      "Used for character movement, camera controls, player input, animation integration and lock-on mechanics.",
    tags: ["C#", "Cinemachine", "Input System"],
  },
  {
    id: "unreal",
    number: "02",
    name: "Unreal Engine",
    category: "Engines",
    type: "GAME ENGINE",
    summary: "Developing gameplay systems with Unreal Engine.",
    appliedIn: "Unreal Action RPG",
    details:
      "Exploring C++ gameplay programming, Enhanced Input, character movement, animation montages and combat foundations.",
    tags: ["C++", "Enhanced Input", "Animation"],
  },
  {
    id: "cpp",
    number: "03",
    name: "C++",
    category: "Programming",
    type: "PROGRAMMING LANGUAGE",
    summary: "Game logic and algorithmic problem-solving.",
    appliedIn: "Math Maze Escape / Unreal Action RPG",
    details:
      "Used for maze game logic, pathfinding concepts and Unreal Engine gameplay programming.",
    tags: ["Game Logic", "Algorithms", "OOP"],
  },
  {
    id: "csharp",
    number: "04",
    name: "C#",
    category: "Programming",
    type: "PROGRAMMING LANGUAGE",
    summary: "Programming gameplay systems in Unity.",
    appliedIn: "Third-Person RPG",
    details:
      "Used for third-person character controls, camera behaviour, input handling and gameplay mechanics.",
    tags: ["Unity", "Gameplay", "Input System"],
  },
  {
    id: "dijkstra",
    number: "05",
    name: "Dijkstra's Algorithm",
    category: "Programming",
    type: "ALGORITHM",
    summary: "Shortest-path finding and navigation logic.",
    appliedIn: "Math Maze Escape",
    details:
      "Explored shortest-path calculations for maze navigation and algorithmic game mechanics.",
    tags: ["Pathfinding", "Graph Theory", "C++"],
  },
  {
    id: "input",
    number: "06",
    name: "Enhanced Input",
    category: "Gameplay",
    type: "GAMEPLAY SYSTEM",
    summary: "Handling responsive player input.",
    appliedIn: "Unreal Action RPG",
    details:
      "Used to map and handle gameplay actions for character movement and player controls.",
    tags: ["Unreal Engine", "Input Actions"],
  },
  {
    id: "cinemachine",
    number: "07",
    name: "Cinemachine",
    category: "Gameplay",
    type: "CAMERA SYSTEM",
    summary: "Developing third-person camera behaviour.",
    appliedIn: "Third-Person RPG",
    details:
      "Explored camera control, look behaviour and hard lock-on camera mechanics.",
    tags: ["Unity", "Camera", "Lock-on"],
  },
  {
    id: "animation",
    number: "08",
    name: "Animation Systems",
    category: "Gameplay",
    type: "GAMEPLAY SYSTEM",
    summary: "Connecting animations with gameplay.",
    appliedIn: "Unity / Unreal Projects",
    details:
      "Worked with animation retargeting, blend spaces, animation montages, transitions and root-motion troubleshooting.",
    tags: ["Retargeting", "Blend Spaces", "Montages"],
  },
  {
    id: "movement",
    number: "09",
    name: "Character Movement",
    category: "Gameplay",
    type: "GAMEPLAY SYSTEM",
    summary: "Creating responsive third-person controls.",
    appliedIn: "Unity / Unreal Projects",
    details:
      "Explored movement, sprinting, directional dodging, camera-relative controls and animation integration.",
    tags: ["Movement", "Sprint", "Dodge"],
  },
  {
    id: "git",
    number: "10",
    name: "Git",
    category: "Tools",
    type: "DEVELOPMENT TOOL",
    summary: "Version control for development projects.",
    appliedIn: "Development Workflow",
    details:
      "Used for managing project changes and working with Git repositories and large-file workflows.",
    tags: ["Version Control", "Git LFS"],
  },
  {
    id: "resolve",
    number: "11",
    name: "DaVinci Resolve",
    category: "Tools",
    type: "CREATIVE TOOL",
    summary: "Video editing and visual storytelling.",
    appliedIn: "Video Editing Projects",
    details:
      "Used for video editing, colour grading, footage processing and short-form content production.",
    tags: ["Editing", "Color Grading", "Post Production"],
  },
];

const categories = [
  "All",
  "Engines",
  "Programming",
  "Gameplay",
  "Tools",
];

export default function SkillsShowcase() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [expandedSkill, setExpandedSkill] = useState(null);

  const filteredSkills =
    activeCategory === "All"
      ? skills
      : skills.filter(
          (skill) => skill.category === activeCategory
        );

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
          The tools, systems and technologies I've explored
          while building games and creative projects.
        </p>
      </div>

      <div
        className="skills-filters"
        role="group"
        aria-label="Filter skills"
      >
        {categories.map((category) => (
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
                className={`skill-card ${
                  isExpanded ? "expanded" : ""
                }`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.25 }}
                onClick={() =>
                  setExpandedSkill(
                    isExpanded ? null : skill.id
                  )
                }
                aria-expanded={isExpanded}
                aria-controls={`skill-detail-${skill.id}`}
              >
                <div className="skill-card-top">
                  <span className="skill-number">
                    /{skill.number}
                  </span>

                  <span className="skill-type">
                    {skill.type}
                  </span>
                </div>

                <div className="skill-name-row">
                  <h3>{skill.name}</h3>

                  <span className="skill-expand">
                    {isExpanded ? "−" : "+"}
                  </span>
                </div>

                <p className="skill-summary">
                  {skill.summary}
                </p>

                <div className="skill-card-bottom">
                  <span>{skill.category}</span>

                  <span>
                    {isExpanded
                      ? "CLOSE DETAILS"
                      : "EXPLORE"}
                  </span>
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

        PROJECT-BASED EXPERIENCE · ALWAYS LEARNING
      </div>
    </section>
  );
}
