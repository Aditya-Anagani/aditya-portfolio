
export const projects = [
  {
    slug: "unity-rpg",
    number: "01",
    title: "Third-Person RPG",
    category: "Game Development",
    status: "In Development",
    coverClass: "unity",
    symbol: "◈",

    summary:
      "A third-person RPG prototype in Unity exploring responsive locomotion, lock-on camera behavior, and animation-driven gameplay.",

    description:
      "An independent Unity (C#) prototype focused on building a cohesive third-person character controller from the ground up — balancing player input responsiveness, Cinemachine camera framing, and clean animation state transitions.",

    engine: "Unity (C#)",

    technologies: [
      "Unity",
      "C#",
      "Cinemachine",
      "Input System"
    ],

    technicalFocus: [
      "Camera-relative third-person movement",
      "Cinemachine camera framing and hard lock-on",
      "Dodge, jump, and locomotion state transitions",
      "Modular Input System action integration"
    ],

    build: {
      platform: "Windows",
      host: "itch.io / Cloudflare R2",
      size: null,
      url: ""
    },

    itchUrl: "",
    sourceUrl: ""
  },

  {
    slug: "unreal-action-rpg",
    number: "02",
    title: "Unreal Action RPG",
    category: "Gameplay Programming",
    status: "In Development",
    coverClass: "unreal",
    symbol: "✳",

    summary:
      "An action RPG prototype built with Unreal Engine C++ and Blueprints, focused on movement feel, Enhanced Input, and montage workflows.",

    description:
      "An independent Unreal Engine prototype combining C++ gameplay architecture with Blueprint iteration to explore sprinting, directional dodging, animation retargeting, and combat-ready locomotion foundations.",

    engine: "Unreal Engine (C++ / BP)",

    technologies: [
      "Unreal Engine",
      "C++",
      "Blueprints",
      "Enhanced Input"
    ],

    technicalFocus: [
      "C++ character movement and sprinting states",
      "Enhanced Input mapping and action callbacks",
      "Directional dodge timing and montage triggers",
      "Animation retargeting and blend integration"
    ],

    build: {
      platform: "Windows",
      host: "itch.io / Cloudflare R2",
      size: null,
      url: ""
    },

    itchUrl: "",
    sourceUrl: ""
  },

  {
    slug: "math-maze",
    number: "03",
    title: "Math Maze Escape",
    category: "Algorithms",
    status: "Prototype",
    coverClass: "maze",
    symbol: "▦",

    summary:
      "A standalone C++ maze game built around graph pathfinding and shortest-path navigation using Dijkstra's algorithm.",

    description:
      "A computer science and game development prototype applying data structures and Dijkstra's shortest-path algorithm to drive interactive maze logic without relying on a commercial game engine.",

    engine: "C++ (Standalone)",

    technologies: [
      "C++",
      "Dijkstra's Algorithm",
      "Data Structures"
    ],

    technicalFocus: [
      "Dijkstra shortest-path solver implementation",
      "Grid representation and maze navigation rules",
      "Standalone C++ game loop and state logic",
      "Algorithmic problem-solving without an engine"
    ],

    build: {
      platform: "Windows",
      host: "itch.io / Cloudflare R2",
      size: null,
      url: ""
    },

    itchUrl: "",
    sourceUrl: ""
  }
];
