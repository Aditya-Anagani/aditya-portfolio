// Update these values before publishing your portfolio.
// Use real public profile URLs. Do not put API keys or private credentials here.
export const siteConfig = {
  name: "Aditya",
  role: "Game Developer & Creative Technologist",
  email: "YOUR_EMAIL@example.com",
  githubUrl: "https://github.com/YOUR_USERNAME",
  linkedinUrl: "https://www.linkedin.com/in/YOUR_PROFILE/",
  resumePath: "/resume.pdf",
  resumeAvailable: false, // Set to true after placing public/resume.pdf in the project.
  description:
    "Game development student exploring gameplay programming, interactive experiences and creative technology.",
  siteUrl: "https://YOUR_DOMAIN",
};

export function isConfigured(value) {
  if (typeof value !== "string" || !value.trim()) return false;
  return !/(YOUR_|example\.com|YOUR_DOMAIN)/i.test(value);
}
