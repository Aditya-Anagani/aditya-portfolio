// Public release metadata for each project.
// Add real URLs only after the build has been uploaded and tested.
// Use itch.io for smaller/easier-to-distribute releases and Cloudflare R2
// for large direct-download archives. Never commit private credentials here.

const plannedWindowsBuild = {
  id: "windows-x64",
  name: "Windows build",
  platform: "Windows",
  architecture: "64-bit",
  format: "ZIP",
  version: "Coming soon",
  fileSize: "To be announced",
  provider: "Hybrid distribution",
  downloadUrl: "",
  status: "coming-soon",
  updatedAt: "",
  requirements: "System requirements will be listed with the release.",
};

export const downloadsByProject = {
  "unity-rpg": {
    builds: [{ ...plannedWindowsBuild }],
  },
  "unreal-action-rpg": {
    builds: [{ ...plannedWindowsBuild }],
  },
  "math-maze": {
    builds: [{ ...plannedWindowsBuild }],
  },
  "shooter-sam": {
    builds: [{ ...plannedWindowsBuild }],
  },
  "obstacle-assault": {
    builds: [{ ...plannedWindowsBuild }],
  },
  "dungeon-escape": {
    builds: [{ ...plannedWindowsBuild }],
  },
  "battle-blaster": {
    builds: [{ ...plannedWindowsBuild }],
  },
};
