
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { X, Terminal, ArrowUpRight } from "lucide-react";
import { siteConfig } from "../data/siteConfig.js";

const commandList = [
  "help",
  "about",
  "projects",
  "skills",
  "contact",
  "resume",
  "home",
  "clear",
];

export function DeveloperTerminal({ open, onOpen, onClose }) {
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

    switch (command) {
      case "help":
        addResponse(
          "AVAILABLE COMMANDS\n\n" +
            "about     — Learn about Aditya\n" +
            "projects  — Explore my projects\n" +
            "skills    — Explore my technologies\n" +
            "contact   — Get in touch\n" +
            "resume    — Resume information\n" +
            "home      — Return to homepage\n" +
            "clear     — Clear terminal"
        );
        break;

      case "about":
        addResponse(
          "I'm Aditya, a B.Sc. (Hons) Computer Science and Game Development student.\n\n" +
            "I'm interested in game development, gameplay programming, interactive experiences and creative technology."
        );
        break;

      case "projects":
        addResponse("Opening selected projects...");
        onClose();
        navigate("/#work");
        break;

      case "skills":
        addResponse(
          "TECHNOLOGIES I'VE EXPLORED\n\n" +
            "Languages: C++, C#\n" +
            "Game engines: Unity, Unreal Engine\n" +
            "Gameplay: Enhanced Input, Cinemachine\n" +
            "Tools: Git, DaVinci Resolve\n\n" +
            "I'm continually learning and expanding my toolkit."
        );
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

                {commandList.slice(0, 6).map((command) => (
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
