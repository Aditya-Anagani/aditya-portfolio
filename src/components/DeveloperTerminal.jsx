
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { X, Terminal, ArrowUpRight } from "lucide-react";
import { siteConfig } from "../data/siteConfig.js";
import { projects } from "../data/projects.js";
import { learningProjects } from "../data/learningProjects.js";

const commandList = [
  "help",
  "whoami",
  "about",
  "projects",
  "practice",
  "open",
  "skills",
  "roadmap",
  "status",
  "play",
  "matrix",
  "contact",
  "resume",
  "home",
  "clear",
];

export function DeveloperTerminal({ open, onOpen, onClose, onOpenGame }) {
  const [input, setInput] = useState("");
  const [lines, setLines] = useState([
    {
      type: "system",
      text: "Welcome to Aditya's developer terminal.",
    },
    {
      type: "system",
      text: "Type 'help' to explore available commands.",
    },
  ]);

  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const inputRef = useRef(null);
  const outputRef = useRef(null);
  const windowRef = useRef(null);
  const previousFocusRef = useRef(null);
  const navigate = useNavigate();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyboard = (event) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        if (open) {
          onClose();
        } else {
          onOpen();
        }
      }

      if (event.key === "Escape" && open) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyboard);

    return () => {
      window.removeEventListener("keydown", handleKeyboard);
    };
  }, [open, onOpen, onClose]);

  // Manage focus (focus input on open, trap Tab, restore on close)
  useEffect(() => {
    if (!open) return undefined;

    previousFocusRef.current = document.activeElement;
    inputRef.current?.focus();

    const handleTabTrap = (event) => {
      if (event.key !== "Tab" || !windowRef.current) return;
      const focusables = windowRef.current.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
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
    };

    window.addEventListener("keydown", handleTabTrap);

    return () => {
      window.removeEventListener("keydown", handleTabTrap);
      previousFocusRef.current?.focus?.();
    };
  }, [open]);

  // Automatically scroll to the latest terminal output
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop =
        outputRef.current.scrollHeight;
    }
  }, [lines]);

  const addResponse = (text, type = "response") => {
    setLines((previous) => [
      ...previous,
      { type, text },
    ]);
  };

  const runCommand = (rawCommand = input) => {
    const raw = rawCommand.trim();

    if (!raw) return;

    const command = raw.toLowerCase();
    const parts = command.split(/\s+/);
    const baseCommand = parts[0];
    const arg = parts.slice(1).join(" ");

    setLines((previous) => [
      ...previous,
      {
        type: "command",
        text: `visitor@aditya:~$ ${raw}`,
      },
    ]);

    if (command !== "clear") {
      setCommandHistory((previous) => [
        ...previous,
        raw,
      ]);
    }

    setHistoryIndex(-1);
    setInput("");

    switch (baseCommand) {
      case "help":
        addResponse(
          "AVAILABLE COMMANDS\n\n" +
            "whoami      — Quick profile summary\n" +
            "about       — Education & background\n" +
            "projects    — Jump to independent projects\n" +
            "practice    — Jump to guided course prototypes\n" +
            "open <slug> — Open a project (e.g. open unity-rpg)\n" +
            "skills      — Current skills & CS foundations\n" +
            "roadmap     — Upcoming Sem IV–VIII modules\n" +
            "status      — Current build & degree status\n" +
            "play        — Launch hidden reflex mini-game\n" +
            "matrix      — Toggle cyan code rain easter egg\n" +
            "contact     — Get in touch\n" +
            "resume      — Download resume PDF\n" +
            "home        — Return to homepage\n" +
            "clear       — Clear terminal"
        );
        break;

      case "whoami":
        addResponse(
          "aditya — Game Developer & Creative Technologist\n" +
            "ICAT Hyderabad · Year 2, Sem III · Graduating 2029\n" +
            "Stack: Unity (C#), Unreal Engine (C++/BP), C++, Java"
        );
        break;

      case "status":
        addResponse(
          "CURRENT STATUS: ONLINE\n" +
            "• Open to game dev / gameplay programming internships\n" +
            "• 3 independent prototypes active (Unity, Unreal, C++)\n" +
            "• 4 guided Unreal Engine coursework builds documented\n" +
            "• Live Dijkstra visualizer active on homepage & Math Maze"
        );
        break;

      case "open": {
        const allProjects = [
          ...projects.map((p) => ({ ...p, base: "/projects" })),
          ...learningProjects.map((p) => ({ ...p, base: "/learning" })),
        ];
        if (!arg) {
          addResponse(
            "USAGE: open <slug>\n\n" +
              allProjects.map((p) => `  ${p.slug}  (${p.title})`).join("\n")
          );
          break;
        }
        const match = allProjects.find((p) => p.slug === arg);
        if (!match) {
          addResponse(
            `Unknown project slug '${arg}'. Type 'open' to list valid slugs.`,
            "error"
          );
          break;
        }
        addResponse(`Opening ${match.title}...`);
        onClose();
        navigate(`${match.base}/${match.slug}`);
        break;
      }

      case "play":
        if (onOpenGame) {
          addResponse("Launching Core Reflex mini-game...");
          onClose();
          onOpenGame();
        } else {
          addResponse("Mini-game unavailable right now.", "error");
        }
        break;

      case "matrix":
        addResponse(
          "01000001 01000100 01001001 01010100 01011001 01000001\n" +
            "  ▸ Unity.Locomotion.LockOn()     [ACTIVE]\n" +
            "  ▸ Unreal.EnhancedInput.Dodge()  [ACTIVE]\n" +
            "  ▸ Cpp.Dijkstra.ShortestPath()   [OK]\n" +
            "  ▸ Sem3.Java.OOP()               [LOADING...]\n" +
            "10110010 00101110 11010101 01101111 00111001"
        );
        break;

      case "about":
        addResponse(
          "Aditya — B.Sc. (Hons) Computer Science & Game Development\n" +
            "ICAT Design & Media College, Hyderabad (JNAFA University)\n" +
            "Current Stage: Year 2 · Semester III (Graduating 2029)\n\n" +
            "Building gameplay systems, interactive prototypes, and algorithmic projects across Unity, Unreal Engine, C++, and C#."
        );
        break;

      case "projects":
        addResponse("Opening independent projects...");
        onClose();
        navigate("/#work");
        break;

      case "practice":
        addResponse("Opening guided coursework prototypes...");
        onClose();
        navigate("/#learning");
        break;

      case "skills":
        addResponse(
          "CURRENT TOOLKIT (PROJECTS + YEAR 1 & SEM III)\n\n" +
            "Engines:       Unity, Unreal Engine\n" +
            "Languages:     C++, C# (.NET), Java (OOP)\n" +
            "CS & Math:     Data Structures, Dijkstra, Game Math & Physics, OS, DBMS\n" +
            "Gameplay:      Movement, Cinemachine, Enhanced Input, Animation, Level Design\n" +
            "Tools:         Git / Git LFS, DaVinci Resolve\n\n" +
            "Type 'roadmap' to see upcoming Sem IV–VIII modules."
        );
        break;

      case "roadmap":
      case "learning":
        addResponse(
          "UPCOMING DEGREE ROADMAP (ICAT HYDERABAD)\n\n" +
            "Year 2 · Sem IV:   Unity Advanced, Python, Data Comms, Game World Design\n" +
            "Year 3 · Sem V–VI: Graphics, Algorithms, Unreal SDK, Game AI, AR/VR, Internship\n" +
            "Year 4 · Sem VII+: QA, Game Psychology, Capstone Project, Thesis, Post-Mortem\n\n" +
            "Navigating to roadmap..."
        );
        onClose();
        navigate("/#roadmap");
        break;

      case "contact":
        addResponse("Opening contact section...");
        onClose();
        navigate("/#contact");
        break;

      case "resume":
        if (siteConfig.resumeAvailable) {
          addResponse(
            "Starting resume download (Aditya-Resume.pdf)...\n\n" +
              `If it doesn't start automatically, visit ${siteConfig.resumePath}.`
          );
          const link = document.createElement("a");
          link.href = siteConfig.resumePath;
          link.download = "Aditya-Resume.pdf";
          document.body.appendChild(link);
          link.click();
          link.remove();
        } else {
          addResponse(
            "My resume is not published yet.\n\n" +
              "A PDF will be available here once it has been added to the portfolio."
          );
        }
        break;

      case "home":
        addResponse("Returning to homepage...");
        onClose();
        navigate("/");
        break;

      case "clear":
        setLines([
          {
            type: "system",
            text: "Terminal cleared. Welcome back.",
          },
          {
            type: "system",
            text: "Type 'help' to see available commands.",
          },
        ]);
        break;

      default:
        addResponse(
          `Command not found: '${raw}'.\nType 'help' to see available commands.`,
          "error"
        );
    }
  };

  const handleInputKeyDown = (event) => {
    if (event.key === "Tab") {
      const trimmed = input.trim().toLowerCase();
      if (!trimmed) return;
      const match = commandList.find(
        (cmd) => cmd.startsWith(trimmed) && cmd !== trimmed
      );
      if (match) {
        event.preventDefault();
        setInput(match);
      }
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      runCommand();
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      const nextIndex =
        historyIndex === -1
          ? commandHistory.length - 1
          : Math.max(0, historyIndex - 1);

      if (nextIndex >= 0) {
        setHistoryIndex(nextIndex);
        setInput(commandHistory[nextIndex]);
      }
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();

      const nextIndex = historyIndex + 1;

      if (nextIndex >= commandHistory.length) {
        setHistoryIndex(-1);
        setInput("");
      } else if (nextIndex >= 0) {
        setHistoryIndex(nextIndex);
        setInput(commandHistory[nextIndex]);
      }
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
            ref={windowRef}
            className="terminal-window"
            role="dialog"
            aria-modal="true"
            aria-label="Developer terminal"
            initial={{ opacity: 0, y: 25, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            {/* Terminal header */}
            <div className="terminal-header">
              <div className="terminal-brand">
                <div className="terminal-dots">
                  <span className="dot red" />
                  <span className="dot yellow" />
                  <span className="dot green" />
                </div>

                <div className="terminal-title">
                  <Terminal size={15} />
                  <span>aditya.dev — terminal</span>
                </div>
              </div>

              <div className="terminal-header-actions">
                <span>ONLINE</span>
                <button
                  type="button"
                  className="terminal-close"
                  onClick={onClose}
                  aria-label="Close terminal"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Terminal output */}
            <div className="terminal-body">
              <div
                className="terminal-output"
                ref={outputRef}
                aria-live="polite"
                aria-relevant="additions"
              >
                {lines.map((line, index) => (
                  <div
                    className={`terminal-line ${line.type}`}
                    key={index}
                  >
                    {line.type !== "command" && (
                      <span className="terminal-marker">
                        {line.type === "error" ? "!" : "›"}
                      </span>
                    )}

                    <pre>{line.text}</pre>
                  </div>
                ))}
              </div>

              {/* Input */}
              <form
                className="terminal-input-row"
                onSubmit={(event) => {
                  event.preventDefault();
                  runCommand();
                }}
              >
                <span className="terminal-prompt">
                  visitor@aditya:~$
                </span>

                <input
                  ref={inputRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Type a command..."
                  autoComplete="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  aria-label="Terminal command"
                />

                <button
                  type="submit"
                  className="terminal-submit"
                  aria-label="Run command"
                >
                  <ArrowUpRight size={18} />
                </button>
              </form>

              {/* Suggestions */}
              <div className="terminal-suggestions">
                <span>TRY</span>

                {["help", "play", "roadmap", "status", "open unity-rpg", "matrix"].map((command) => (
                  <button
                    type="button"
                    key={command}
                    onClick={() => runCommand(command)}
                  >
                    {command}
                  </button>
                ))}
              </div>
            </div>

            <div className="terminal-footer">
              <span>ADITYA.DEV / INTERACTIVE SHELL</span>
              <span>⌘ K TO TOGGLE · ESC TO CLOSE</span>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
