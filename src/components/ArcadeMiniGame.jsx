import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Gamepad2, RotateCcw, Trophy, X } from "lucide-react";
import { sfx } from "../utils/soundFx.js";

const GAME_DURATION = 20;
const STORAGE_KEY = "aditya_arcade_high_score";

function randomTarget() {
  return {
    x: 12 + Math.random() * 76,
    y: 16 + Math.random() * 68,
    id: Math.random().toString(36).slice(2),
    kind: Math.random() < 0.2 ? "bonus" : "core",
  };
}

export default function ArcadeMiniGame({ open, onClose }) {
  const [phase, setPhase] = useState("idle");
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [target, setTarget] = useState(randomTarget);
  const [highScore, setHighScore] = useState(() => {
    try {
      return Number(localStorage.getItem(STORAGE_KEY) || 0);
    } catch {
      return 0;
    }
  });

  const startGame = useCallback(() => {
    sfx.open();
    setScore(0);
    setCombo(0);
    setTimeLeft(GAME_DURATION);
    setTarget(randomTarget());
    setPhase("playing");
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open || phase !== "playing") return undefined;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setPhase("done");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [open, phase]);

  const bestScore = Math.max(highScore, score);

  useEffect(() => {
    if (phase === "done" && score > 0) {
      try {
        const stored = Number(localStorage.getItem(STORAGE_KEY) || 0);
        if (score > stored) {
          localStorage.setItem(STORAGE_KEY, String(score));
          sfx.success();
        }
      } catch {
        // Ignore storage errors in restricted contexts
      }
    }
  }, [phase, score]);

  const hitTarget = (event) => {
    event.stopPropagation();
    if (phase !== "playing") return;
    const points = target.kind === "bonus" ? 3 : 1;
    if (target.kind === "bonus") sfx.bonus();
    else sfx.hit();
    const nextScore = score + points + Math.floor(combo / 4);
    setCombo((c) => c + 1);
    setScore(nextScore);
    if (nextScore > highScore) setHighScore(nextScore);
    setTarget(randomTarget());
  };

  const missClick = () => {
    if (phase === "playing") {
      sfx.miss();
      setCombo(0);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="terminal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={onClose}
        >
          <motion.section
            className="arcade-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Reflex arcade mini-game"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="arcade-header">
              <div className="arcade-title">
                <Gamepad2 size={18} aria-hidden="true" />
                <span>Core Reflex — Hidden Arcade</span>
              </div>
              <button
                type="button"
                className="terminal-close"
                onClick={onClose}
                aria-label="Close mini-game"
              >
                <X size={18} />
              </button>
            </div>

            <div className="arcade-hud">
              <div><span>SCORE</span><strong>{score}</strong></div>
              <div><span>TIME</span><strong>{timeLeft}s</strong></div>
              <div><span>COMBO</span><strong>×{1 + Math.floor(combo / 4)}</strong></div>
              <div><span><Trophy size={12} aria-hidden="true" /> BEST</span><strong>{bestScore}</strong></div>
            </div>

            <div className="arcade-arena" onMouseDown={missClick}>
              {phase === "playing" && (
                <motion.button
                  key={target.id}
                  type="button"
                  className={`arcade-target ${target.kind === "bonus" ? "is-bonus" : ""}`}
                  style={{ left: `${target.x}%`, top: `${target.y}%` }}
                  initial={{ scale: 0.3, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 420, damping: 20 }}
                  onMouseDown={hitTarget}
                  aria-label="Click target"
                >
                  {target.kind === "bonus" ? "+3" : "◈"}
                </motion.button>
              )}

              {phase === "idle" && (
                <div className="arcade-overlay-copy">
                  <p>Click cyan cores (<strong>+1</strong>) and warm coral bonus targets (<strong>+3</strong>) before the 20s clock runs out.</p>
                  <button type="button" className="primary-button" onClick={startGame}>
                    Start Game
                  </button>
                </div>
              )}

              {phase === "done" && (
                <div className="arcade-overlay-copy">
                  <p className="arcade-final-score">Final Score: <strong>{score}</strong></p>
                  <p>{score >= highScore && score > 0 ? "New personal best! Nice reflexes." : "Quick hands! Beat your best score."}</p>
                  <button type="button" className="primary-button" onClick={startGame}>
                    <RotateCcw size={15} aria-hidden="true" /> Play Again
                  </button>
                </div>
              )}
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
