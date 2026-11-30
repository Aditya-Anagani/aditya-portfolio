
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { X, Terminal, ArrowUpRight } from "lucide-react";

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
  const navigate = useNavigate();

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyboard = (event) => {
      if (
        (event.metaKey || event.ctrlKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        open ? onClose() : onOpen();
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

  // Focus the input when the terminal opens
  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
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
            "Unreal Engine is my primary game engine. I'm learning through guided Unreal prototypes and building my C++ foundations. I have also used Unity for two semesters of college coursework."
        );
        break;

      case "projects":
        addResponse("Opening selected projects...");
        onClose();
        navigate("/#work");
        break;

      case "skills":
        addResponse(
          "CURRENT TOOLKIT\n\n" +
            "Primary engine: Unreal Engine\n" +
            "Programming foundations: C++\n" +
            "Visual scripting: Unreal Blueprints\n" +
            "College coursework: Unity and C#\n" +
            "Creative tool: DaVinci Resolve\n\n" +
            "I'm continuing to build my skills through guided practice and coursework."
        );
        break;

      case "contact":
        addResponse("Opening contact section...");
        onClose();
        navigate("/#contact");
        break;

      case "resume":
        addResponse(
          "My resume is available as a PDF.\n\n" +
            "Use the Download resume link on the homepage or in the contact section."
        );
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
