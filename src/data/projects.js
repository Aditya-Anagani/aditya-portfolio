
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
      "A third-person RPG prototype exploring character movement, camera controls and interactive gameplay.",

    description:
      "A personal game development project focused on building a responsive third-person character controller and experimenting with different gameplay systems.",

    engine: "Unity",

    technologies: [
      "Unity",
      "C#",
      "Cinemachine",
      "Input System"
    ],

    technicalFocus: [
      "Third-person character movement",
      "Camera control and hard lock-on",
      "Dodge and jump animation systems",
      "Animation and movement integration"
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
      "An action RPG prototype focused on gameplay programming, character movement and animation systems.",

    description:
      "A project exploring Unreal Engine gameplay development using C++, Enhanced Input and animation-driven character mechanics.",

    engine: "Unreal Engine",

    technologies: [
      "Unreal Engine",
      "C++",
      "Blueprints",
      "Enhanced Input"
    ],

    technicalFocus: [
      "Character movement and sprinting",
      "Enhanced Input integration",
      "Directional dodge animations",
      "Animation montage workflows",
      "Character animation retargeting"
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
      "A C++ maze game exploring pathfinding and algorithmic problem-solving.",

    description:
      "An educational game development project built around maze navigation and shortest-path exploration using Dijkstra's algorithm.",

    engine: "C++",

    technologies: [
      "C++",
      "Dijkstra's Algorithm",
      "Data Structures"
    ],

    technicalFocus: [
      "Dijkstra shortest-path algorithm",
      "Maze navigation logic",
      "C++ game logic",
      "Algorithmic problem-solving"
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
