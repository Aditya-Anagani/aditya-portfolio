import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, X } from "lucide-react";
import { Link } from "react-router-dom";
import ProjectStepper from "./ProjectStepper.jsx";
import ProjectArt from "./ProjectArt.jsx";

export default function ProjectQuickPeek({ item, basePath = "/projects", onClose }) {
  const closeRef = useRef(null);
  const prevFocusRef = useRef(null);

  useEffect(() => {
    if (!item) return undefined;
    prevFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      prevFocusRef.current?.focus?.();
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="quickpeek-overlay"
          initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
          animate={{ opacity: 1, backdropFilter: "blur(16px)" }}
          exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
          transition={{ duration: 0.24 }}
          onMouseDown={onClose}
        >
          <motion.section
            className="quickpeek-modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Quick preview of ${item.title}`}
            initial={{ opacity: 0, y: 28, scale: 0.94, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 18, scale: 0.96, filter: "blur(6px)" }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className={`quickpeek-banner ${item.coverClass || ""}`}>
              <span className="quickpeek-badge">{item.category} · {item.status}</span>
              <ProjectArt slug={item.slug} className="is-quickpeek" />
              <button
                ref={closeRef}
                type="button"
                className="quickpeek-close"
                onClick={onClose}
                aria-label="Close quick preview"
              >
                <X size={18} />
              </button>
            </div>

            <div className="quickpeek-body">
              <div className="quickpeek-head">
                <div>
                  <span className="quickpeek-engine">{item.engine}</span>
                  <h3>{item.title}</h3>
                </div>
                <span className="quickpeek-num">/{item.number}</span>
              </div>

              <p className="quickpeek-desc">{item.description || item.summary}</p>

              <div className="quickpeek-focus">
                <p className="eyebrow">KEY TECHNICAL FOCUS</p>
                <ul>
                  {(item.technicalFocus || []).map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <ProjectStepper status={item.status} />

              <div className="quickpeek-actions">
                <div className="technology-list">
                  {(item.technologies || []).map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                <Link
                  to={`${basePath}/${item.slug}`}
                  className="primary-button"
                  onClick={onClose}
                >
                  Open Full Page <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
