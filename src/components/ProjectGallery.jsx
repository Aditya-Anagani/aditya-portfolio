import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Film,
  Image as ImageIcon,
  Images,
  X,
} from "lucide-react";
import { galleryByProject } from "../data/projectMedia";

function GalleryPlaceholder({ kind = "image", label }) {
  const Icon = kind === "video" ? Film : ImageIcon;

  return (
    <div className="gallery-placeholder">
      <div className="gallery-placeholder-icon">
        <Icon size={25} />
      </div>
      <span>{label}</span>
      <small>MEDIA COMING SOON</small>
    </div>
  );
}

function GalleryItem({ item, index, onOpen }) {
  const isVideo = item.type === "video";

  return (
    <motion.button
      type="button"
      className={`gallery-item ${index === 0 ? "gallery-item-featured" : ""}`}
      onClick={() => onOpen(index)}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.22 }}
      aria-label={`Open ${item.caption || item.alt || `media ${index + 1}`}`}
    >
      <div className="gallery-media-frame">
        {item.src ? (
          isVideo ? (
            item.poster ? (
              <img src={item.poster} alt={item.alt || item.caption || ""} loading="lazy" />
            ) : (
              <GalleryPlaceholder kind="video" label="Gameplay video" />
            )
          ) : (
            <img src={item.src} alt={item.alt || item.caption || "Project screenshot"} loading="lazy" />
          )
        ) : (
          <GalleryPlaceholder
            kind={isVideo ? "video" : "image"}
            label={item.caption || (isVideo ? "Gameplay video" : "Project screenshot")}
          />
        )}

        {isVideo && (
          <span className="gallery-play-indicator" aria-hidden="true">
            <Film size={18} />
          </span>
        )}

        <span className="gallery-expand-indicator" aria-hidden="true">
          <Expand size={16} />
        </span>
      </div>

      <span className="gallery-item-caption">
        <span>{String(index + 1).padStart(2, "0")}</span>
        {item.caption || (isVideo ? "Gameplay video" : "Project screenshot")}
      </span>
    </motion.button>
  );
}

export function ProjectGallery({ project }) {
  const items = galleryByProject[project.slug] || project.gallery || [];
  const [activeIndex, setActiveIndex] = useState(null);
  const lightboxRef = useRef(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const isOpen = activeIndex !== null && Boolean(items[activeIndex]);
  const activeItem = isOpen ? items[activeIndex] : null;

  const closeGallery = () => setActiveIndex(null);

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === null ? null : (current - 1 + items.length) % items.length
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % items.length
    );
  };

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeGallery();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "Tab" && lightboxRef.current) {
        const focusables = lightboxRef.current.querySelectorAll(
          'button:not([disabled]), [href], video[controls], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
    // The selected media and item count determine the active lightbox controls.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, items.length]);

  return (
    <>
      <section className="project-gallery-section" aria-labelledby="project-gallery-title">
        <div className="project-gallery-heading">
          <div>
            <p className="eyebrow">VISUAL BREAKDOWN</p>
            <h2 id="project-gallery-title">
              Inside the <span>project.</span>
            </h2>
            <p className="project-gallery-description">
              Screenshots, gameplay captures and development moments from this project.
            </p>
          </div>
          <div className="gallery-count-mark" aria-label={`${items.length} media items`}>
            <Images size={22} />
            <span>{String(items.length).padStart(2, "0")} MEDIA ITEMS</span>
          </div>
        </div>

        {items.length > 0 ? (
          <div className="project-gallery-grid">
            {items.map((item, index) => (
              <GalleryItem
                key={item.id || `${project.slug}-media-${index}`}
                item={item}
                index={index}
                onOpen={setActiveIndex}
              />
            ))}
          </div>
        ) : (
          <div className="gallery-empty-state">
            <div className="gallery-empty-copy">
              <div className="gallery-empty-icon">
                <Images size={26} />
              </div>
              <p className="gallery-empty-title">The visual archive is being prepared.</p>
              <p>
                Gameplay screenshots, editor captures and video previews are being curated
                and will be published here soon.
              </p>
            </div>
            <div className="gallery-empty-slots" aria-hidden="true">
              <div><ImageIcon size={20} /><span>GAMEPLAY</span></div>
              <div><Film size={20} /><span>VIDEO</span></div>
              <div><ImageIcon size={20} /><span>DEVELOPMENT</span></div>
            </div>
          </div>
        )}
      </section>

      <AnimatePresence>
        {isOpen && activeItem && (
          <motion.div
            className="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Project media viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={closeGallery}
          >
            <motion.div
              ref={lightboxRef}
              className="gallery-lightbox-panel"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 8 }}
              transition={{ duration: 0.22 }}
              onMouseDown={(event) => event.stopPropagation()}
            >
              <div className="gallery-lightbox-header">
                <div>
                  <span>PROJECT MEDIA</span>
                  <strong>{activeItem.caption || project.title}</strong>
                </div>
                <button ref={closeButtonRef} type="button" onClick={closeGallery} aria-label="Close media viewer">
                  <X size={21} />
                </button>
              </div>

              <div className="gallery-lightbox-content">
                {activeItem.type === "video" ? (
                  <video
                    key={activeItem.src}
                    src={activeItem.src}
                    poster={activeItem.poster || undefined}
                    controls
                    autoPlay
                    playsInline
                  />
                ) : (
                  <img
                    src={activeItem.src}
                    alt={activeItem.alt || activeItem.caption || project.title}
                  />
                )}

                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="gallery-lightbox-nav gallery-lightbox-prev"
                      onClick={showPrevious}
                      aria-label="Previous media"
                    >
                      <ChevronLeft size={24} />
                    </button>
                    <button
                      type="button"
                      className="gallery-lightbox-nav gallery-lightbox-next"
                      onClick={showNext}
                      aria-label="Next media"
                    >
                      <ChevronRight size={24} />
                    </button>
                  </>
                )}
              </div>

              <div className="gallery-lightbox-footer">
                <p>{activeItem.caption || activeItem.alt || project.title}</p>
                <span>{String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
