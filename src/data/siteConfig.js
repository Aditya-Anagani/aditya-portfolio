// Update these values before publishing your portfolio.
// Use real public profile URLs. Do not put API keys or private credentials here.
export const siteConfig = {
  name: "Aditya",
  role: "Game Developer & Creative Technologist",
  email: "adityaanagani14@gmail.com",
  githubUrl: "https://github.com/Aditya-Anagani",
  linkedinUrl: "https://www.linkedin.com/in/aditya-anagani-3b329a336/",
  resumePath: "/resume.pdf",
  resumeAvailable: true, // Set to true after placing public/resume.pdf in the project.
  ogImagePath: "/og-image.png",
  description:
    "Game development student exploring gameplay programming, interactive experiences and creative technology.",
  siteUrl: "https://aditya-portfolio-xi-nine.vercel.app",
};

export function isConfigured(value) {
  if (typeof value !== "string" || !value.trim()) return false;
  return !/(YOUR_|example\.com|YOUR_DOMAIN)/i.test(value);
}
