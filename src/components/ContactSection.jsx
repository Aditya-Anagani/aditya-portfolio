import { motion } from "motion/react";
import {
    Mail,
    Code2,
    BriefcaseBusiness,
    ArrowUpRight,
    Send,
    FileDown
} from "lucide-react";
import { siteConfig, isConfigured } from "../data/siteConfig.js";

export default function ContactSection() {
    const emailReady = isConfigured(siteConfig.email);
    const resumeReady = siteConfig.resumeAvailable === true;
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
                    <div className="contact-action-icon"><Send size={23} /></div>
                    <span className="contact-card-label">START A CONVERSATION</span>
                    <h3>Let's build something together.</h3>
                    {emailReady ? (
                        <a
                            className="primary-button"
                            href={`mailto:${siteConfig.email}?subject=${encodeURIComponent("Portfolio opportunity")}`}
                        >
                            <Mail size={17} /> Send me an email <ArrowUpRight size={17} />
                        </a>
                    ) : (
                        <p className="contact-setup-message">
                            Add your email address in src/data/siteConfig.js to activate this button.
                        </p>
                    )}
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
