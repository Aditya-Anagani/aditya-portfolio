import { useState } from "react";
import { motion } from "motion/react";
import { sfx } from "../utils/soundFx.js";

const STAGES = [
  {
    id: "concept",
    label: "Concept",
    note: "Core design goal, mechanics loop, and technical scope defined.",
  },
  {
    id: "prototype",
    label: "Prototype",
    note: "Greybox testbed running with input, movement, or core algorithm logic.",
  },
  {
    id: "systems",
    label: "Core Systems",
    note: "Camera, animation integration, states, and modular gameplay code.",
  },
  {
    id: "playtest",
    label: "Playtest & Polish",
    note: "Tuning game feel, debugging edge cases, and packaging testable builds.",
  },
  {
    id: "release",
    label: "Public Build",
    note: "Final downloadable archive published with screenshots and notes.",
  },
];

function getStageIndex(status = "") {
  const s = status.toLowerCase();
  if (s.includes("course")) return 3;
  if (s.includes("prototype")) return 1;
  if (s.includes("released") || s.includes("complete")) return 4;
  return 2;
}

export default function ProjectStepper({ status }) {
  const currentIndex = getStageIndex(status);
  const [selectedIndex, setSelectedIndex] = useState(currentIndex);
  const fillPct = (currentIndex / (STAGES.length - 1)) * 100;

  return (
    <section className="stepper-section" aria-label="Build progress milestones">
      <div className="stepper-header">
        <span className="eyebrow">BUILD PIPELINE</span>
        <span className="stepper-current">
          Stage {currentIndex + 1} of {STAGES.length} ·{" "}
          <strong>{STAGES[currentIndex].label}</strong>
        </span>
      </div>

      <div className="stepper-track-wrap">
        <div className="stepper-track" aria-hidden="true">
          <motion.div
            className="stepper-fill"
            initial={{ width: 0 }}
            whileInView={{ width: `${fillPct}%` }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
        </div>

        <div className="stepper-nodes" role="group" aria-label="Select stage">
          {STAGES.map((stage, idx) => {
            const state =
              idx < currentIndex
                ? "is-done"
                : idx === currentIndex
                  ? "is-current"
                  : "is-upcoming";
            const isSelected = idx === selectedIndex;

            return (
              <button
                key={stage.id}
                type="button"
                className={`stepper-node ${state} ${isSelected ? "is-selected" : ""}`}
                onClick={() => {
                  sfx.step();
                  setSelectedIndex(idx);
                }}
                aria-pressed={isSelected}
              >
                <span className="stepper-circle">{idx + 1}</span>
                <span className="stepper-label">{stage.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p className="stepper-note" aria-live="polite">
        <strong>{STAGES[selectedIndex].label}:</strong>{" "}
        {STAGES[selectedIndex].note}
      </p>
    </section>
  );
}
