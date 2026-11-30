// Public portfolio configuration. Keep private credentials out of this file.
// Use real public profile URLs. Do not put API keys or private credentials here.
export const siteConfig = {
  name: "Aditya",
  role: "Game Development Student | Unreal Engine Focus",
  email: "adityaanagani14@gmail.com",
  githubUrl: "https://github.com/Aditya-Anagani",
  linkedinUrl: "https://www.linkedin.com/in/aditya-anagani-3b329a336/",
  resumePath: "/resume.pdf",
  resumeAvailable: true, // public/resume.pdf is present in this repository.
  description:
    "Computer Science and Game Development student focused on Unreal Engine, C++ foundations and guided game-development practice, with Unity college coursework.",
  siteUrl: "https://aditya-portfolio-xi-nine.vercel.app",
};

export function isConfigured(value) {
  if (typeof value !== "string" || !value.trim()) return false;
  return !/(YOUR_|example\.com|YOUR_DOMAIN)/i.test(value);
}
