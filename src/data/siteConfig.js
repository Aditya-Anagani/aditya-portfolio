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
  bgMusicUrl: "/audio/bg-music.mp3",
  musicCredit: {
    title: "miffy cafe",
    artist: "sakuracloud",
    url: "https://ncs.io/miffycafe",
  },
  description:
    "B.Sc. Computer Science & Game Development student at ICAT Hyderabad building gameplay systems, interactive prototypes, and algorithmic projects across Unity, Unreal Engine, C++, and C#.",
  siteUrl: "https://aditya-portfolio-xi-nine.vercel.app",
};

export function isConfigured(value) {
  if (typeof value !== "string" || !value.trim()) return false;
  return !/(YOUR_|example\.com|YOUR_DOMAIN)/i.test(value);
}
