import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
    Mail,
    Code2,
    BriefcaseBusiness,
    ArrowUpRight,
    Send,
    FileDown,
    Copy,
    Check
} from "lucide-react";
import { siteConfig, isConfigured } from "../data/siteConfig.js";
import { sfx } from "../utils/soundFx.js";

export default function ContactSection() {
    const [copied, setCopied] = useState(false);
    const emailReady = isConfigured(siteConfig.email);
    const resumeReady = siteConfig.resumeAvailable === true;

    const handleCopyEmail = async () => {
        if (!emailReady) return;
        try {
            await navigator.clipboard.writeText(siteConfig.email);
            sfx.success();
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // Clipboard API may be unavailable in restricted contexts
        }
    };
    const socialLinks = [
        {
            label: "GitHub",
            url: siteConfig.githubUrl,
            icon: Code2,
        },
        {
            label: "LinkedIn",
            url: siteConfig.linkedinUrl,
            icon: BriefcaseBusiness,
        },
    ].filter((item) => isConfigured(item.url));

    return (
        <section className="contact-v2" id="contact" aria-labelledby="contact-title">
            <motion.div
                className="contact-inner"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
            >
                <div className="contact-heading">
                    <p className="eyebrow">GET IN TOUCH</p>
                    <h2 id="contact-title">
                        Have something
                        <br />
                        <span>interesting in mind?</span>
                    </h2>
                    <p>
                        I&rsquo;m open to game development and gameplay programming
                        internships, game jams, and collaborations across Unity,
                        Unreal Engine, C++, and C#.
                    </p>
                </div>

                <div className="contact-action-card">
                    <div className="contact-beacon-wrap">
                        <span className="contact-beacon-ring ring-one" aria-hidden="true" />
                        <span className="contact-beacon-ring ring-two" aria-hidden="true" />
                        <div className="contact-action-icon"><Send size={23} /></div>
                    </div>
                    <span className="contact-card-label">START A CONVERSATION</span>
                    <h3>Let's build something together.</h3>
                    {emailReady ? (
                        <div className="contact-action-buttons">
                            <a
                                className="primary-button"
                                href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("Portfolio opportunity")}`}
                            >
                                <Mail size={17} /> Send me an email <ArrowUpRight size={17} />
                            </a>
                            <button
                                type="button"
                                className={`secondary-button copy-email-btn ${copied ? "is-copied" : ""}`}
                                onClick={handleCopyEmail}
                                aria-live="polite"
                            >
                                {copied ? <Check size={16} /> : <Copy size={16} />}
                                {copied ? "Email copied!" : "Copy email"}
                            </button>
                        </div>
                    ) : (
                        <p className="contact-setup-message">
                            Add your email address in src/data/siteConfig.js to activate this button.
                        </p>
                    )}
                    <AnimatePresence>
                        {copied && (
                            <motion.div
                                className="copy-toast-pill"
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 8 }}
                                role="status"
                            >
                                <Check size={14} aria-hidden="true" />
                                Copied {siteConfig.email}
                            </motion.div>
                        )}
                    </AnimatePresence>
                    {resumeReady && (
                        <a
                            className="secondary-button contact-resume-button"
                            href={siteConfig.resumePath}
                            download="Aditya-Resume.pdf"
                        >
                            <FileDown size={16} /> Download resume
                        </a>
                    )}
                </div>

                <div className="contact-bottom">
                    <div>
                        <span>DIRECT CONTACT</span>
                        {emailReady ? (
                            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
                        ) : (
                            <p>Email address not configured</p>
                        )}
                    </div>

                    <div className="contact-socials">
                        <span>ELSEWHERE ON THE INTERNET</span>
                        <div className="contact-social-links">
                            {socialLinks.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <a
                                        key={item.label}
                                        href={item.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`Visit my ${item.label} profile (opens in a new tab)`}
                                    >
                                        <Icon size={17} /> {item.label} <ArrowUpRight size={13} />
                                    </a>
                                );
                            })}
                        </div>
                        {socialLinks.length === 0 && (
                            <p className="contact-setup-message">
                                Add your GitHub and LinkedIn URLs in siteConfig.js.
                            </p>
                        )}
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
