import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { sfx } from "../utils/soundFx.js";

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "lab", label: "Lab" },
  { id: "learning", label: "Practice" },
  { id: "skills", label: "Skills" },
  { id: "roadmap", label: "Roadmap" },
  { id: "about", label: "About" },
  { id: "faq", label: "Q&A" },
  { id: "contact", label: "Contact" },
];

export default function SectionRail() {
  const { pathname } = useLocation();
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    if (pathname !== "/") return undefined;

    const updateActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.34;
      let current = "home";

      for (const section of SECTIONS) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) {
          current = section.id;
        }
      }

      setActiveId(current);
    };

    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    updateActive();

    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, [pathname]);

  if (pathname !== "/") return null;

  const isLightBand = activeId === "home";

  const scrollToSection = (id, event) => {
    sfx.step();
    event?.currentTarget?.blur?.();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav
      className={`section-rail ${isLightBand ? "is-light" : ""}`}
      aria-label="Page section indicator"
    >
      {SECTIONS.map((section) => {
        const isActive = activeId === section.id;
        return (
          <button
            key={section.id}
            type="button"
            className={`rail-item ${isActive ? "is-active" : ""}`}
            onClick={(event) => scrollToSection(section.id, event)}
            aria-label={`Jump to ${section.label}`}
            aria-current={isActive ? "true" : undefined}
          >
            <span className="rail-tooltip">{section.label}</span>
            <span className="rail-dot" aria-hidden="true" />
          </button>
        );
      })}
    </nav>
  );
}
