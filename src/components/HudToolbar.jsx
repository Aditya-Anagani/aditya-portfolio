import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Box, SlidersHorizontal, Sparkles, Volume2, VolumeX, X } from "lucide-react";
import { sfx } from "../utils/soundFx.js";

const SPARK_PRESETS = [
  { id: "coral", label: "Coral", color: "#ff7a59", deep: "#e25835" },
  { id: "amber", label: "Amber", color: "#fbbf24", deep: "#d97706" },
  { id: "mint", label: "Mint", color: "#38ea93", deep: "#059669" },
];

export default function HudToolbar({
  grid3d,
  onToggleGrid3d,
  calmMode,
  onToggleCalmMode,
  sparkId,
  onChangeSpark,
  soundEnabled,
  onToggleSound,
}) {
  const [open, setOpen] = useState(false);

  const handleToggleOpen = () => {
    if (soundEnabled) sfx.toggle();
    setOpen((prev) => !prev);
  };

  return (
    <div className="hud-toolbar" aria-label="Site atmosphere controls">
      <AnimatePresence>
        {open && (
          <motion.div
            className="hud-panel"
            initial={{ opacity: 0, y: 12, scale: 0.94, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 10, scale: 0.95, filter: "blur(6px)" }}
            transition={{ type: "spring", stiffness: 320, damping: 24 }}
          >
            <div className="hud-panel-head">
              <span>ENGINE HUD</span>
              <button
                type="button"
                className="hud-close-btn"
                onClick={handleToggleOpen}
                aria-label="Close Engine HUD"
              >
                <X size={14} />
              </button>
            </div>

            <button
              type="button"
              className={`hud-row-btn ${grid3d ? "is-on" : ""}`}
              onClick={() => {
                if (soundEnabled) sfx.click();
                onToggleGrid3d();
              }}
              aria-pressed={grid3d}
            >
              <Box size={14} aria-hidden="true" />
              <span>3D Parallax Grid</span>
              <strong>{grid3d ? "ON" : "OFF"}</strong>
            </button>

            <button
              type="button"
              className={`hud-row-btn ${!calmMode ? "is-on" : ""}`}
              onClick={() => {
                if (soundEnabled) sfx.click();
                onToggleCalmMode();
              }}
              aria-pressed={!calmMode}
            >
              <Sparkles size={14} aria-hidden="true" />
              <span>Motion Effects</span>
              <strong>{calmMode ? "CALM" : "FULL"}</strong>
            </button>

            <button
              type="button"
              className={`hud-row-btn ${soundEnabled ? "is-on" : ""}`}
              onClick={() => {
                onToggleSound();
                if (!soundEnabled) sfx.open();
              }}
              aria-pressed={soundEnabled}
            >
              {soundEnabled ? <Volume2 size={14} aria-hidden="true" /> : <VolumeX size={14} aria-hidden="true" />}
              <span>UI Sound FX</span>
              <strong>{soundEnabled ? "ON" : "OFF"}</strong>
            </button>

            <div className="hud-spark-row">
              <span>Accent Spark</span>
              <div className="hud-spark-dots">
                {SPARK_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    className={`hud-spark-dot ${sparkId === preset.id ? "is-active" : ""}`}
                    style={{ background: preset.color }}
                    onClick={() => {
                      if (soundEnabled) sfx.toggle();
                      onChangeSpark(preset);
                    }}
                    aria-label={`Set accent spark to ${preset.label}`}
                    aria-pressed={sparkId === preset.id}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        className={`hud-toggle-pill ${open ? "is-open" : ""}`}
        onClick={handleToggleOpen}
        aria-expanded={open}
      >
        <SlidersHorizontal size={14} aria-hidden="true" />
        <span>Engine HUD</span>
      </button>
    </div>
  );
}
