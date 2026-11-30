import { useEffect, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
} from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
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
import ContactSection from "./components/ContactSection.jsx";
import { ProjectGallery } from "./components/ProjectGallery.jsx";
import PageMeta from "./components/PageMeta.jsx";
import { projects } from "./data/projects.js";
import { siteConfig, isConfigured } from "./data/siteConfig.js";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react"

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
    updateProgress();

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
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
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar" aria-label="Main navigation">
      <Link className="logo" to="/" aria-label={`${siteConfig.name} home`} onClick={closeMenu}>
        ADITYA<span>.</span>
      </Link>

      <div
        className={menuOpen ? "nav-links is-open" : "nav-links"}
        id="primary-navigation"
      >
        <Link to="/#work" onClick={closeMenu}>Work</Link>
        <Link to="/#skills" onClick={closeMenu}>Skills</Link>
        <Link to="/#about" onClick={closeMenu}>About</Link>
        <Link to="/#contact" onClick={closeMenu}>Contact</Link>
      </div>

      <div className="nav-actions">
        <button
          className="terminal-trigger"
          type="button"
          onClick={() => {
            closeMenu();
            onOpenTerminal();
          }}
          aria-label="Open developer terminal"
        >
          <span className="terminal-trigger-icon" aria-hidden="true">$_</span>
          <span>Terminal</span>
          <kbd>⌘ K</kbd>
        </button>

        <Link className="nav-cta" to="/#contact" onClick={closeMenu}>
          Let's talk <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </div>

      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
      </button>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <Link className="logo" to="/">
        ADITYA<span>.</span>
      </Link>
      <p>Designed &amp; built with curiosity. © {new Date().getFullYear()}</p>
      <Link to="/#home">BACK TO TOP ↑</Link>
    </footer>
  );
}

function ProjectCard({ project }) {
  return (
    <motion.article
      className="project-card"
      layout
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
    >
      <Link
        to={`/projects/${project.slug}`}
        className="project-card-link"
        aria-label={`View ${project.title} project details`}
      >
        <div className={`project-cover ${project.coverClass || ""}`}>
          <span className="project-number">{project.number}</span>
          <span className="project-status">{project.status}</span>
          <div className="cover-center">
            <span className="cover-symbol">{project.symbol || "✳"}</span>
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
            VIEW LEARNING NOTES
            <ArrowRight size={14} aria-hidden="true" />
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

function Projects() {
  return (
    <section className="work-section" id="work" aria-labelledby="work-title">
      <div className="section-heading">
        <div>
          <p className="eyebrow">GUIDED UNREAL ENGINE PROTOTYPES</p>
          <h2 id="work-title">
            Learning through <span>practice.</span>
          </h2>
        </div>
        <p className="section-note">
          Four small Unreal Engine prototypes completed by following
          educational video courses. These are guided learning exercises,
          not independently designed games.
        </p>
      </div>

      <motion.div layout className="project-grid">
        <AnimatePresence mode="popLayout">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

function HomePage({ onOpenTerminal }) {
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
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <a href="#main-content" className="skip-link">Skip to content</a>
      <PageMeta
        title="Aditya | Game Development Student — Unreal Engine"
        description="Aditya is a game development student focused on Unreal Engine, C++ foundations and guided Unreal prototypes, with Unity college coursework."
        path="/"
        structuredData={personSchema}
      />
      <Navbar onOpenTerminal={onOpenTerminal} />

      <main id="main-content" tabIndex={-1}>
        <HeroExperience />
        <Projects />
        <SkillsShowcase />
        <AboutSection />
        <ContactSection />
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
      <PageMeta
        title={`Project not found | ${siteConfig.name}`}
        description="The requested portfolio project could not be found."
        path="/404"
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

function ProjectDetails({ onOpenTerminal }) {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) return <ProjectNotFound onOpenTerminal={onOpenTerminal} />;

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
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <a href="#main-content" className="skip-link">Skip to content</a>
      <PageMeta
        title={`${project.title} | ${siteConfig.name}`}
        description={project.summary}
        path={`/projects/${project.slug}`}
        structuredData={projectSchema}
      />
      <Navbar onOpenTerminal={onOpenTerminal} />

      <main id="main-content" tabIndex={-1} className="project-details-page">
        <Link to="/#work" className="back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to selected work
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
            <span className="detail-art-symbol">{project.symbol || "✳"}</span>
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
            <span>LEARNING CONTEXT</span>
            <strong>{project.context || "Guided video course"}</strong>
          </div>
        </div>

        <section className="detail-content-grid">
          <div>
            <p className="eyebrow">PROJECT OVERVIEW</p>
            <h2>Behind the <span>project.</span></h2>
            <p className="detail-description">{project.description}</p>
            {project.courseNote && (
              <p className="detail-description">
                <strong>COURSE CONTEXT: </strong>
                {project.courseNote}
              </p>
            )}
          </div>
          <div className="technical-focus">
            <p className="eyebrow">TECHNICAL FOCUS</p>
            {(project.technicalFocus || []).map((item, index) => (
              <div className="focus-item" key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item}
              </div>
            ))}
          </div>
        </section>

        <ProjectGallery project={project} />
      </main>

      <Footer />
    </motion.div>
  );
}

function AnimatedRoutes({ onOpenTerminal }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage onOpenTerminal={onOpenTerminal} />} />
        <Route
          path="/projects/:slug"
          element={<ProjectDetails onOpenTerminal={onOpenTerminal} />}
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

function AppRoutes({ onOpenTerminal }) {
  return (
    <>
      <InteractionLayer />
      <ScrollToHash />
      <AnimatedRoutes onOpenTerminal={onOpenTerminal} />
    </>
  );
}

export default function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppRoutes onOpenTerminal={() => setTerminalOpen(true)} />
        <DeveloperTerminal
          open={terminalOpen}
          onOpen={() => setTerminalOpen(true)}
          onClose={() => setTerminalOpen(false)}
        />
      </BrowserRouter>
      <Analytics/>
      <SpeedInsights />
    </MotionConfig>
  );
}
