import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { sfx } from "../utils/soundFx.js";

const FAQ_ITEMS = [
  {
    id: "roles",
    question: "What roles and opportunities am I looking for?",
    answer:
      "I'm open to game development and gameplay programming internships, student collaborations, game jams, and junior technical roles where I can contribute to movement systems, gameplay mechanics, tools, or prototyping.",
  },
  {
    id: "stack",
    question: "Which engines and languages am I most comfortable with?",
    answer:
      "My core hands-on focus is Unity (C#, Cinemachine, Input System), Unreal Engine (C++, Blueprints, Enhanced Input), and standalone C++ with data structures and pathfinding algorithms. I'm also strengthening Java (OOP), game math, and physics in coursework.",
  },
  {
    id: "coursework",
    question: "Are the course prototypes my own original game designs?",
    answer:
      "No — and that distinction matters. The 4 items under 'Learning through practice' are Unreal Engine exercises completed while following video courses. My 3 independent projects under 'Selected Work' are where I build and experiment on my own.",
  },
  {
    id: "builds",
    question: "When am I available, and where can I get builds or my resume?",
    answer:
      "I'm currently in Year 2, Semester III of my 4-year B.Sc. (Hons) Computer Science & Game Development degree at ICAT Hyderabad (graduating 2029). You can download my resume directly from this site, and packaged Windows builds will be published under each project page once tested.",
  },
];

export default function FaqSection() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-title">
      <div className="faq-inner">
        <div className="faq-heading">
          <div>
            <p className="eyebrow">QUICK Q&amp;A</p>
            <h2 id="faq-title">
              Before you <span>reach out.</span>
            </h2>
          </div>
          <p className="faq-note">
            Short answers to the questions recruiters and teams usually ask first.
          </p>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`faq-item ${isOpen ? "is-open" : ""}`}
              >
                <button
                  type="button"
                  className="faq-trigger"
                  onClick={() => {
                    if (isOpen) sfx.close();
                    else sfx.open();
                    setOpenId(isOpen ? null : item.id);
                  }}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                >
                  <span className="faq-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="faq-question">{item.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    <Plus size={16} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      className="faq-answer-wrap"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: "easeOut" }}
                    >
                      <p className="faq-answer">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
