import { Suspense, lazy, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
  Eye,
  Mail,
} from "lucide-react";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useLocation,
  useParams,
} from "react-router-dom";

import { DeveloperTerminal } from "./components/DeveloperTerminal.jsx";
import HeroExperience from "./components/HeroExperience.jsx";
import SkillsShowcase from "./components/SkillsShowcase.jsx";
import AboutSection from "./components/AboutSection.jsx";
import FaqSection from "./components/FaqSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import SectionRail from "./components/SectionRail.jsx";
import TiltCard from "./components/TiltCard.jsx";
import DijkstraDemo from "./components/DijkstraDemo.jsx";
import ProjectStepper from "./components/ProjectStepper.jsx";
import Scene3DBackground from "./components/Scene3DBackground.jsx";
import HudToolbar from "./components/HudToolbar.jsx";
import ProjectQuickPeek from "./components/ProjectQuickPeek.jsx";
import MagneticButton from "./components/MagneticButton.jsx";
import { BlurReveal, ScrollRibbon } from "./components/ScrollReveal.jsx";
import ProjectArt from "./components/ProjectArt.jsx";
import { bgm, setSfxEnabled, sfx, unlockAudio } from "./utils/soundFx.js";
import { ProjectGallery } from "./components/ProjectGallery.jsx";

const ArcadeMiniGame = lazy(() => import("./components/ArcadeMiniGame.jsx"));
import { ProjectDownloads } from "./components/ProjectDownloads.jsx";
import PageMeta from "./components/PageMeta.jsx";
import { projects } from "./data/projects.js";
import { learningProjects } from "./data/learningProjects.js";
import { skills } from "./data/skills.js";
import { siteConfig, isConfigured } from "./data/siteConfig.js";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";

const CURRENT_YEAR = new Date().getFullYear();

function InteractionLayer() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    const ro = new ResizeObserver(updateProgress);
    ro.observe(document.documentElement);
    updateProgress();

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    const handlePointerMove = (event) => {
      if (event.pointerType === "touch") return;
      document.documentElement.style.setProperty(
        "--pointer-x",
        `${event.clientX}px`
      );
      document.documentElement.style.setProperty(
        "--pointer-y",
        `${event.clientY}px`
      );
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX: scrollProgress }}
      aria-hidden="true"
    />
  );
}

function Navbar({ onOpenTerminal }) {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <Link className="logo" to="/" aria-label={`${siteConfig.name} home`}>
        ADITYA<span>.</span>
      </Link>

      <div className="nav-links">
        <Link to="/#work">Work</Link>
        <Link to="/#learning">Practice</Link>
        <Link to="/#skills">Skills</Link>
        <Link to="/#about">About</Link>
        <Link to="/#contact">Contact</Link>
      </div>

      <button
        className="terminal-trigger"
        type="button"
        onClick={onOpenTerminal}
        aria-label="Open developer terminal"
      >
        <span className="terminal-trigger-icon" aria-hidden="true">$_</span>
        <span>Terminal</span>
        <kbd>⌘ K</kbd>
      </button>

      <MagneticButton>
        <Link className="nav-cta" to="/#contact">
          Let's talk <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </MagneticButton>
    </nav>
  );
}

function Footer() {
  const emailReady = isConfigured(siteConfig.email);
  const githubReady = isConfigured(siteConfig.githubUrl);
  const linkedinReady = isConfigured(siteConfig.linkedinUrl);

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-wordmark-col">
          <Link className="footer-wordmark" to="/">
            ADITYA<span>.</span>
          </Link>
          <p className="footer-tagline">
            Game Development &amp; Computer Science · ICAT Hyderabad (Class of 2029)
          </p>
        </div>

        <div className="footer-columns">
          <div className="footer-col">
            <span>EXPLORE</span>
            <Link to="/#work">Selected Work</Link>
            <Link to="/#learning">Course Practice</Link>
            <Link to="/#skills">Skills &amp; Roadmap</Link>
            <Link to="/#about">About &amp; Education</Link>
            <Link to="/#faq">Quick Q&amp;A</Link>
          </div>

          <div className="footer-col">
            <span>CONNECT</span>
            {emailReady && (
              <a href={`mailto:${siteConfig.email}`}>
                <Mail size={13} aria-hidden="true" /> Email
              </a>
            )}
            {siteConfig.resumeAvailable && (
              <a href={siteConfig.resumePath} download="Aditya-Resume.pdf">
                <Download size={13} aria-hidden="true" /> Resume PDF
              </a>
            )}
            {githubReady && (
              <a href={siteConfig.githubUrl} target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            )}
            {linkedinReady && (
              <a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer">
                LinkedIn <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          Designed &amp; built with curiosity. © {CURRENT_YEAR} {siteConfig.name}
          {siteConfig.musicCredit && (
            <>
              {" · Music: "}
              <a
                href={siteConfig.musicCredit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-music-credit"
              >
                {siteConfig.musicCredit.artist} — {siteConfig.musicCredit.title}
              </a>
            </>
          )}
        </p>
        <Link to="/#home">BACK TO TOP ↑</Link>
      </div>
    </footer>
  );
}

function CountUpStat({ value, startFrom = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(startFrom);

  useEffect(() => {
    if (!inView || prefersReducedMotion) return undefined;

    const duration = 650;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(startFrom + (value - startFrom) * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, prefersReducedMotion, startFrom, value]);

  return <span ref={ref}>{prefersReducedMotion ? value : display}</span>;
}

function AtAGlanceStrip() {
  const stats = [
    {
      value: projects.length,
      startFrom: 0,
      label: "Independent prototypes",
      detail: "Unity · Unreal · Standalone C++",
      tone: "cyan",
    },
    {
      value: learningProjects.length,
      startFrom: 0,
      label: "Guided course builds",
      detail: "Unreal Engine practice exercises",
      tone: "coral",
    },
    {
      value: skills.length,
      startFrom: 0,
      label: "Skills & CS foundations",
      detail: "Year 1 & Sem III + projects",
      tone: "mint",
    },
    {
      value: 2029,
      startFrom: 2020,
      label: "Expected graduation",
      detail: "B.Sc. CS & Game Dev · ICAT Hyd",
      tone: "ice",
    },
  ];

  return (
    <section className="kpi-strip-section" aria-label="Portfolio snapshot">
      <div className="kpi-grid">
        {stats.map((stat) => (
          <div className={`kpi-cell is-${stat.tone}`} key={stat.label}>
            <strong className="kpi-value">
              <CountUpStat value={stat.value} startFrom={stat.startFrom} />
            </strong>
            <span className="kpi-label">{stat.label}</span>
            <span className="kpi-detail">{stat.detail}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeaturedProjectSpotlight({ project, onQuickPeek }) {
  return (
    <TiltCard
      className="spotlight-card"
      maxTilt={3.5}
      initial={{ opacity: 0, y: 26, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <button
        type="button"
        className="card-quickpeek-btn"
        onClick={() => onQuickPeek(project, "/projects")}
        aria-label={`Quick preview ${project.title}`}
      >
        <Eye size={13} aria-hidden="true" /> Quick Preview
      </button>
      <Link
        to={`/projects/${project.slug}`}
        className="spotlight-link"
        aria-label={`Explore featured project ${project.title}`}
      >
        <div className={`spotlight-cover ${project.coverClass || ""}`}>
          <span className="spotlight-pill">FEATURED · {project.number}</span>
          <ProjectArt slug={project.slug} className="is-spotlight" />
          <span className="cover-category">{project.category}</span>
        </div>

        <div className="spotlight-body">
          <div className="spotlight-meta-row">
            <span className="spotlight-engine">{project.engine}</span>
            <span className="spotlight-status">{project.status}</span>
          </div>

          <h3>{project.title}</h3>
          <p className="spotlight-summary">{project.summary}</p>

          <ul className="spotlight-highlights">
            {(project.technicalFocus || []).slice(0, 3).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="technology-list">
            {(project.technologies || []).map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>

          <div className="spotlight-cta">
            EXPLORE FEATURED PROJECT
            <ArrowRight size={15} aria-hidden="true" />
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}

function ProjectCard({
  project,
  basePath = "/projects",
  ctaLabel = "EXPLORE PROJECT",
  onQuickPeek,
}) {
  return (
    <TiltCard
      className="project-card"
      maxTilt={5.5}
      layout
      initial={{ opacity: 0, y: 26, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {onQuickPeek && (
        <button
          type="button"
          className="card-quickpeek-btn"
          onClick={() => onQuickPeek(project, basePath)}
          aria-label={`Quick preview ${project.title}`}
        >
          <Eye size={13} aria-hidden="true" /> Preview
        </button>
      )}
      <Link
        to={`${basePath}/${project.slug}`}
        className="project-card-link"
        aria-label={`View ${project.title} details`}
      >
        <div className={`project-cover ${project.coverClass || ""}`}>
          <span className="project-number">{project.number}</span>
          <span className="project-status">{project.status}</span>
          <div className="cover-center">
            <ProjectArt slug={project.slug} />
          </div>
          <span className="cover-category">{project.category}</span>
        </div>

        <div className="project-info">
          <div className="project-heading">
            <h3>{project.title}</h3>
            <ArrowUpRight size={19} aria-hidden="true" />
          </div>
          <p>{project.summary}</p>
          <div className="technology-list">
            {(project.technologies || []).map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
          <div className="card-discover">
            {ctaLabel}
            <ArrowRight size={14} aria-hidden="true" />
          </div>
        </div>
      </Link>
    </TiltCard>
  );
}

function Projects({ onQuickPeek }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = [
    "All",
    ...new Set(projects.map((project) => project.category).filter(Boolean)),
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const featuredProject =
    activeFilter === "All"
      ? projects.find((project) => project.slug === "unity-rpg") || null
      : null;

  const gridProjects = featuredProject
    ? filteredProjects.filter((project) => project.slug !== featuredProject.slug)
    : filteredProjects;

  return (
    <section className="work-section" id="work" aria-labelledby="work-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">A SELECTION OF MY WORK</p>
          <h2 id="work-title">
            Things I've been <span>building.</span>
          </h2>
        </div>
        <p className="section-note">
          Independent games, gameplay prototypes, and algorithmic projects —
          each with a clear engineering focus.
        </p>
      </div>

      <div className="project-filters" role="group" aria-label="Filter projects">
        {filters.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              className={isActive ? "filter-chip active" : "filter-chip"}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={isActive}
            >
              {isActive && (
                <motion.span
                  layoutId="work-filter-pill"
                  className="filter-active-bg"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  aria-hidden="true"
                />
              )}
              <span className="filter-label">{filter}</span>
            </button>
          );
        })}
      </div>

      {featuredProject && (
        <FeaturedProjectSpotlight
          project={featuredProject}
          onQuickPeek={onQuickPeek}
        />
      )}

      <motion.div
        layout
        className={`project-grid ${featuredProject ? "is-paired-grid" : ""}`}
      >
        <AnimatePresence mode="popLayout">
          {gridProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onQuickPeek={onQuickPeek}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

function LearningSection({ onQuickPeek }) {
  return (
    <section
      className="work-section learning-section"
      id="learning"
      aria-labelledby="learning-title"
    >
      <BlurReveal className="section-heading">
        <div>
          <p className="eyebrow">GUIDED UNREAL ENGINE COURSEWORK</p>
          <h2 id="learning-title">
            Learning through <span>practice.</span>
          </h2>
        </div>
        <p className="section-note">
          Completed while following educational video courses. These are
          guided learning exercises, not independently designed games.
        </p>
      </BlurReveal>

      <div className="project-grid learning-grid">
        {learningProjects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            basePath="/learning"
            ctaLabel="VIEW LEARNING NOTES"
            onQuickPeek={onQuickPeek}
          />
        ))}
      </div>
    </section>
  );
}

function HomePage({ onOpenTerminal, onQuickPeek }) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    description: siteConfig.description,
    sameAs: [siteConfig.githubUrl, siteConfig.linkedinUrl].filter(isConfigured),
  };

  return (
    <motion.div
      className="site-shell"
      initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <a href="#main-content" className="skip-link">Skip to content</a>
      <PageMeta
        title="Aditya | Game Developer & Creative Technologist"
        description="B.Sc. Computer Science & Game Development student at ICAT Hyderabad building gameplay systems, prototypes, and algorithms across Unity, Unreal Engine, C++, and C#."
        path="/"
        structuredData={personSchema}
      />
      <Navbar onOpenTerminal={onOpenTerminal} />

      <main id="main-content" tabIndex={-1}>
        <HeroExperience />
        <ScrollRibbon tone="hero" />
        <Projects onQuickPeek={onQuickPeek} />
        <ScrollRibbon />
        <AtAGlanceStrip />
        <ScrollRibbon />
        <section className="lab-section" id="lab" aria-label="Interactive algorithm lab">
          <BlurReveal>
            <DijkstraDemo />
          </BlurReveal>
        </section>
        <ScrollRibbon />
        <LearningSection onQuickPeek={onQuickPeek} />
        <ScrollRibbon />
        <SkillsShowcase />
        <ScrollRibbon />
        <AboutSection />
        <ScrollRibbon />
        <FaqSection />
        <ScrollRibbon />
        <ContactSection />
        <ScrollRibbon />
      </main>

      <Footer />
    </motion.div>
  );
}

function ProjectNotFound({ onOpenTerminal }) {
  return (
    <motion.div
      className="site-shell"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
    >
      <a href="#main-content" className="skip-link">Skip to content</a>
      <PageMeta
        title={`Project not found | ${siteConfig.name}`}
        description="The requested portfolio project could not be found."
        path="/404"
        noIndex
      />
      <Navbar onOpenTerminal={onOpenTerminal} />
      <main id="main-content" tabIndex={-1} className="not-found">
        <p className="eyebrow">404 / NOT FOUND</p>
        <h1>That project isn't here.</h1>
        <Link to="/" className="primary-button">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to portfolio
        </Link>
      </main>
      <Footer />
    </motion.div>
  );
}

function ProjectDetails({
  onOpenTerminal,
  items = projects,
  basePath = "/projects",
  backTo = "/#work",
  backLabel = "Back to selected work",
  overviewEyebrow = "PROJECT OVERVIEW",
  overviewAccent = "project.",
  focusEyebrow = "TECHNICAL FOCUS",
}) {
  const { slug } = useParams();
  const currentIndex = items.findIndex((item) => item.slug === slug);
  const project = currentIndex >= 0 ? items[currentIndex] : null;

  if (!project) return <ProjectNotFound onOpenTerminal={onOpenTerminal} />;

  const previousItem =
    items.length > 1
      ? items[(currentIndex - 1 + items.length) % items.length]
      : null;
  const nextItem =
    items.length > 1 ? items[(currentIndex + 1) % items.length] : null;

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    creator: { "@type": "Person", name: siteConfig.name },
  };

  return (
    <motion.div
      className="site-shell"
      initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <a href="#main-content" className="skip-link">Skip to content</a>
      <PageMeta
        title={`${project.title} | ${siteConfig.name}`}
        description={project.summary}
        path={`${basePath}/${project.slug}`}
        structuredData={projectSchema}
      />
      <Navbar onOpenTerminal={onOpenTerminal} />

      <main id="main-content" tabIndex={-1} className="project-details-page">
        <Link to={backTo} className="back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          {backLabel}
        </Link>

        <motion.section
          className="detail-hero"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="detail-intro">
            <p className="eyebrow">{(project.category || "PROJECT").toUpperCase()}</p>
            <span className="detail-status">{project.status}</span>
            <h1>{project.title}</h1>
            <p className="detail-summary">{project.summary}</p>
            <div className="detail-technologies">
              {(project.technologies || []).map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </div>

          <motion.div
            className={`detail-art project-cover ${project.coverClass || ""}`}
            whileHover={{ scale: 1.015 }}
          >
            <ProjectArt slug={project.slug} className="is-detail" />
          </motion.div>
        </motion.section>

        <div className="detail-metadata">
          <div>
            <span>ENGINE / PLATFORM</span>
            <strong>{project.engine || "Not specified"}</strong>
          </div>
          <div>
            <span>PROJECT STATUS</span>
            <strong>{project.status || "In progress"}</strong>
          </div>
          <div>
            <span>DISTRIBUTION</span>
            <strong>{project.build?.host || "Not published yet"}</strong>
          </div>
        </div>

        <section className="detail-content-grid">
          <div>
            <p className="eyebrow">{overviewEyebrow}</p>
            <h2>Behind the <span>{overviewAccent}</span></h2>
            <p className="detail-description">{project.description}</p>
          </div>
          <div className="technical-focus">
            <p className="eyebrow">{focusEyebrow}</p>
            {(project.technicalFocus || []).map((item, index) => (
              <div className="focus-item" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item}
              </div>
            ))}
          </div>
        </section>

        <ProjectStepper status={project.status} />

        {project.slug === "math-maze" && (
          <div className="detail-demo-wrap">
            <DijkstraDemo embedded />
          </div>
        )}

        <ProjectGallery project={project} />
        <ProjectDownloads project={project} />

        {(previousItem || nextItem) && (
          <nav className="detail-pagination" aria-label="Browse entries">
            {previousItem && (
              <Link
                to={`${basePath}/${previousItem.slug}`}
                className="detail-page-link"
              >
                <ArrowLeft size={16} aria-hidden="true" />
                <div>
                  <span>PREVIOUS</span>
                  <strong>{previousItem.title}</strong>
                </div>
              </Link>
            )}
            {nextItem && (
              <Link
                to={`${basePath}/${nextItem.slug}`}
                className="detail-page-link is-next"
              >
                <div>
                  <span>NEXT</span>
                  <strong>{nextItem.title}</strong>
                </div>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
          </nav>
        )}
      </main>

      <Footer />
    </motion.div>
  );
}

function AnimatedRoutes({ onOpenTerminal, onQuickPeek }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <HomePage onOpenTerminal={onOpenTerminal} onQuickPeek={onQuickPeek} />
          }
        />
        <Route
          path="/projects/:slug"
          element={<ProjectDetails onOpenTerminal={onOpenTerminal} />}
        />
        <Route
          path="/learning/:slug"
          element={
            <ProjectDetails
              onOpenTerminal={onOpenTerminal}
              items={learningProjects}
              basePath="/learning"
              backTo="/#learning"
              backLabel="Back to learning exercises"
              overviewEyebrow="LEARNING NOTES"
              overviewAccent="exercise."
              focusEyebrow="WHAT WAS PRACTICED"
            />
          }
        />
        <Route path="*" element={<ProjectNotFound onOpenTerminal={onOpenTerminal} />} />
      </Routes>
    </AnimatePresence>
  );
}

function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    let frameId = 0;
    let attempts = 0;
    let cancelled = false;

    const findAndScroll = () => {
      if (cancelled) return;

      if (!location.hash) {
        window.scrollTo({ top: 0, behavior: "auto" });
        return;
      }

      const id = decodeURIComponent(location.hash.slice(1));
      const target = document.getElementById(id);

      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      if (attempts < 90) {
        attempts += 1;
        frameId = requestAnimationFrame(findAndScroll);
      }
    };

    frameId = requestAnimationFrame(findAndScroll);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frameId);
    };
  }, [location.pathname, location.hash]);

  return null;
}

function AppRoutes({ onOpenTerminal, onQuickPeek }) {
  return (
    <>
      <InteractionLayer />
      <ScrollToHash />
      <SectionRail />
      <AnimatedRoutes onOpenTerminal={onOpenTerminal} onQuickPeek={onQuickPeek} />
    </>
  );
}

export default function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [arcadeOpen, setArcadeOpen] = useState(false);
  const [quickPeek, setQuickPeek] = useState(null);
  const [grid3d, setGrid3d] = useState(true);
  const [calmMode, setCalmMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [musicEnabled, setMusicEnabled] = useState(true);
  const [musicVolume, setMusicVolume] = useState(0.22);
  const [sparkId, setSparkId] = useState("coral");
  const musicEnabledRef = useRef(musicEnabled);

  useEffect(() => {
    bgm.configure(siteConfig.bgMusicUrl);
  }, []);

  useEffect(() => {
    bgm.setVolume(musicVolume);
  }, [musicVolume]);

  useEffect(() => {
    setSfxEnabled(soundEnabled);
  }, [soundEnabled]);

  useEffect(() => {
    musicEnabledRef.current = musicEnabled;
  }, [musicEnabled]);

  // Unlock Web Audio & start ambient music cleanly on the first user gesture
  useEffect(() => {
    const unlock = () => {
      unlockAudio();
      if (musicEnabledRef.current) bgm.start();
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };

    const handleHover = (event) => {
      if (event.pointerType === "touch") return;
      const target = event.target?.closest?.("a, button");
      if (target) sfx.hover();
    };

    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock);
    window.addEventListener("pointerover", handleHover, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("pointerover", handleHover);
    };
  }, []);

  // Fade music smoothly when toggled or when tab visibility changes
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden) bgm.stop();
      else if (musicEnabled) bgm.start();
    };
    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, [musicEnabled]);

  const handleToggleMusic = () => {
    setMusicEnabled((prev) => {
      const next = !prev;
      if (next) bgm.start();
      else bgm.stop();
      return next;
    });
  };

  const handleOpenQuickPeek = (item, basePath) => {
    sfx.open();
    setQuickPeek({ item, basePath });
  };

  const handleCloseQuickPeek = () => {
    sfx.close();
    setQuickPeek(null);
  };

  const handleChangeSpark = (preset) => {
    setSparkId(preset.id);
    document.documentElement.style.setProperty("--coral", preset.color);
    document.documentElement.style.setProperty("--coral-deep", preset.deep);
  };

  return (
    <MotionConfig reducedMotion={calmMode ? "always" : "user"}>
      <Scene3DBackground enabled={grid3d} calm={calmMode} />
      <BrowserRouter>
        <AppRoutes
          onOpenTerminal={() => {
            sfx.open();
            setTerminalOpen(true);
          }}
          onQuickPeek={handleOpenQuickPeek}
        />
        <DeveloperTerminal
          open={terminalOpen}
          onOpen={() => setTerminalOpen(true)}
          onClose={() => {
            sfx.close();
            setTerminalOpen(false);
          }}
          onOpenGame={() => {
            sfx.open();
            setArcadeOpen(true);
          }}
        />
        <ProjectQuickPeek
          item={quickPeek?.item || null}
          basePath={quickPeek?.basePath || "/projects"}
          onClose={handleCloseQuickPeek}
        />
        <Suspense fallback={null}>
          <ArcadeMiniGame
            open={arcadeOpen}
            onClose={() => {
              sfx.close();
              setArcadeOpen(false);
            }}
          />
        </Suspense>
        <HudToolbar
          grid3d={grid3d}
          onToggleGrid3d={() => setGrid3d((v) => !v)}
          calmMode={calmMode}
          onToggleCalmMode={() => setCalmMode((v) => !v)}
          sparkId={sparkId}
          onChangeSpark={handleChangeSpark}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((v) => !v)}
          musicEnabled={musicEnabled}
          onToggleMusic={handleToggleMusic}
          musicVolume={musicVolume}
          onChangeMusicVolume={setMusicVolume}
        />
      </BrowserRouter>
      <Analytics/>
      <SpeedInsights />
    </MotionConfig>
  );
}
