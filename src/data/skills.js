// Current skills & coursework (Year 1 + Sem III at ICAT Hyderabad, plus hands-on projects)
// separated from upcoming semesters (Sem IV–VIII) in `learningRoadmap` below.

export const skillCategories = [
  "All",
  "Engines",
  "Programming",
  "CS & Math",
  "Gameplay & Design",
  "Tools",
];

export const skills = [
  {
    id: "unity",
    number: "01",
    name: "Unity",
    category: "Engines",
    type: "GAME ENGINE",
    status: "Project",
    summary: "Building 3D third-person gameplay prototypes in C#.",
    appliedIn: "Third-Person RPG · Engine Programming I",
    details:
      "Used for character movement, camera-relative controls, Cinemachine lock-on, input handling, and animation integration across coursework and personal prototyping.",
    tags: ["C#", "Cinemachine", "Input System"],
  },
  {
    id: "unreal",
    number: "02",
    name: "Unreal Engine",
    category: "Engines",
    type: "GAME ENGINE",
    status: "Project",
    summary: "Action RPG prototyping with C++, Blueprints, and Enhanced Input.",
    appliedIn: "Unreal Action RPG · Guided Coursework",
    details:
      "Exploring C++ gameplay classes, Blueprint workflows, Enhanced Input actions, animation montages, retargeting, and packaged Windows prototypes.",
    tags: ["C++", "Blueprints", "Enhanced Input"],
  },
  {
    id: "cpp",
    number: "03",
    name: "C++ & Data Structures",
    category: "Programming",
    type: "CORE LANGUAGE",
    status: "Project",
    summary: "Object-oriented programming, memory-aware logic, and data structures.",
    appliedIn: "Math Maze Escape · Unreal Action RPG · Sem I–II",
    details:
      "Core focus across Year 1 (C++ Programming & Advanced C++ with Data Structures), applied to standalone algorithmic game logic and Unreal Engine gameplay code.",
    tags: ["OOP", "Data Structures", "Game Logic"],
  },
  {
    id: "csharp",
    number: "04",
    name: "C# & .NET Framework",
    category: "Programming",
    type: "LANGUAGE & FRAMEWORK",
    status: "Project",
    summary: "Clean gameplay scripting in Unity and .NET foundations.",
    appliedIn: "Third-Person RPG · Sem III",
    details:
      "Applied to player controllers, input callbacks, state transitions, and modular gameplay scripting inside Unity alongside .NET coursework.",
    tags: ["Unity", ".NET", "Scripting"],
  },
  {
    id: "java",
    number: "05",
    name: "Java (OOP)",
    category: "Programming",
    type: "PROGRAMMING LANGUAGE",
    status: "Coursework",
    summary: "Object-oriented design principles, encapsulation, and inheritance.",
    appliedIn: "ICAT Sem III — OOP with Java",
    details:
      "Practicing structured class hierarchies, interfaces, polymorphism, and reusable software patterns relevant to scalable game architectures.",
    tags: ["OOP", "Design Patterns", "Sem III"],
  },
  {
    id: "algorithms",
    number: "06",
    name: "Pathfinding & Algorithms",
    category: "CS & Math",
    type: "COMPUTER SCIENCE",
    status: "Project",
    summary: "Graph traversal and shortest-path logic applied to gameplay.",
    appliedIn: "Math Maze Escape",
    details:
      "Implemented Dijkstra's shortest-path algorithm and maze navigation logic in C++, building toward broader AI pathfinding and optimization coursework.",
    tags: ["Dijkstra", "Graphs", "C++"],
  },
  {
    id: "game-math-physics",
    number: "07",
    name: "Game Math & Physics",
    category: "CS & Math",
    type: "FOUNDATIONS",
    status: "Coursework",
    summary: "Vectors, coordinate spaces, and simulation math for games.",
    appliedIn: "ICAT Sem II — Math & Physics for Gaming",
    details:
      "Covers mathematical and physical principles behind movement, direction vectors, forces, collisions, and camera-space calculations used in 3D engines.",
    tags: ["Vectors", "Kinematics", "3D Spaces"],
  },
  {
    id: "os-dbms",
    number: "08",
    name: "Operating Systems & DBMS",
    category: "CS & Math",
    type: "CS SYSTEMS",
    status: "Coursework",
    summary: "Processes, memory management, and structured data storage.",
    appliedIn: "ICAT Sem I–II Core CS",
    details:
      "Foundational computer science coursework covering how operating systems schedule resources and how relational databases organize persistent data.",
    tags: ["OS", "DBMS", "SQL"],
  },
  {
    id: "movement",
    number: "09",
    name: "Character & Camera Systems",
    category: "Gameplay & Design",
    type: "GAMEPLAY SYSTEMS",
    status: "Project",
    summary: "Responsive movement, sprinting, dodging, and lock-on cameras.",
    appliedIn: "Third-Person RPG · Unreal Action RPG",
    details:
      "Hands-on experimentation with camera-relative locomotion, Cinemachine hard lock-on, Enhanced Input mapping, and directional dodge responsiveness.",
    tags: ["Locomotion", "Cinemachine", "Input"],
  },
  {
    id: "animation",
    number: "10",
    name: "Animation Integration",
    category: "Gameplay & Design",
    type: "GAMEPLAY SYSTEMS",
    status: "Project",
    summary: "Connecting character state machines to smooth visual feedback.",
    appliedIn: "Unity & Unreal Prototypes",
    details:
      "Worked with blend spaces, animation montages, character retargeting, transition timing, and root-motion troubleshooting.",
    tags: ["Blend Spaces", "Montages", "Retargeting"],
  },
  {
    id: "level-design",
    number: "11",
    name: "Level & Pipeline Design",
    category: "Gameplay & Design",
    type: "GAME DESIGN",
    status: "Coursework",
    summary: "Production workflows, game genres, and spatial level pacing.",
    appliedIn: "ICAT Sem I–III Design Modules",
    details:
      "Studied game genres, history, production pipelines, and level-design fundamentals to align technical programming with player experience.",
    tags: ["Level Design", "Pipeline", "Game Feel"],
  },
  {
    id: "git",
    number: "12",
    name: "Git & Version Control",
    category: "Tools",
    type: "DEVELOPMENT WORKFLOW",
    status: "Project",
    summary: "Source control workflows suited to code and large game assets.",
    appliedIn: "All Development Projects",
    details:
      "Daily workflow using Git branches, clean commits, GitHub previews, and Git LFS considerations for binary engine assets.",
    tags: ["Git", "GitHub", "Git LFS"],
  },
  {
    id: "resolve",
    number: "13",
    name: "DaVinci Resolve",
    category: "Tools",
    type: "CREATIVE TOOL",
    status: "Project",
    summary: "Video editing, pacing, and color grading for reels & events.",
    appliedIn: "Creative & Event Footage",
    details:
      "Used to cut short-form edits, process event footage, and grade visuals — helpful for presenting gameplay captures and portfolio trailers.",
    tags: ["Editing", "Color Grading", "Trailers"],
  },
];

// Upcoming ICAT Hyderabad curriculum modules (Sem IV–VIII) — transparently presented
// as future/upcoming learning goals rather than completed skills.
export const learningRoadmap = [
  {
    stage: "NEXT UP",
    period: "Year 2 · Semester IV",
    title: "Advanced Unity, Python & World Design",
    modules: [
      "Game Engine Programming II — Unity Advanced",
      "Python Programming Language",
      "Data Communications",
      "Game World Design",
    ],
    electives: "Elective track: UI & UX for Games / Unreal Blueprints / HCI",
  },
  {
    stage: "YEAR 3",
    period: "Semesters V–VI",
    title: "Graphics, AI, AR/VR & Industry Internship",
    modules: [
      "Computer Graphics",
      "Design & Analysis of Algorithms",
      "Game Engine Programming III — Unreal SDK",
      "Artificial Intelligence for Games",
      "Augmented Reality (AR) & Virtual Reality (VR)",
      "Game Project Management & Monetisation",
    ],
    electives: "Includes Industry Internship & Portfolio I",
  },
  {
    stage: "YEAR 4",
    period: "Semesters VII–VIII",
    title: "QA, Capstone Production & Graduation Thesis",
    modules: [
      "Game Quality Assurance (QA)",
      "Game Psychology & Gamification",
      "Capstone Game Project",
      "Graduation Thesis",
      "Game Production, Post-Mortem & Review",
    ],
    electives: "Includes Portfolio II & Documentation / Marketing electives",
  },
];
