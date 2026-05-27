import React from "react";
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from "react-icons/fi";

const quickLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" }
];

export default function Footer() {
  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 px-6 md:px-12 bg-surfaceDark border-t border-white/5 relative z-10 select-none">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Left copyright / credits */}
        <div className="flex flex-col gap-1 items-center md:items-start text-center md:text-left">
          <p className="font-mono text-xs text-textLight uppercase tracking-widest font-bold">
            Manali Mohite
          </p>
          <p className="font-mono text-[10px] text-textMuted tracking-wider mt-1">
            &copy; {new Date().getFullYear()} · All rights reserved.
          </p>
          <span className="font-mono text-[9px] text-accentGold tracking-widest uppercase mt-2">
            Built with React &amp; Tailwind CSS
          </span>
        </div>

        {/* Center navigation map links */}
        <ul className="flex flex-wrap items-center justify-center gap-6">
          {quickLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="font-mono text-[10px] tracking-widest uppercase text-textMuted hover:text-white transition-colors"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Right socials & scroll back */}
        <div className="flex items-center gap-6">
          {/* Social connections */}
          <div className="flex items-center gap-3">
            <a
              href="https://linkedin.com/in/manalimohite"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-white/5 bg-surfaceDark rounded hover:border-accentViolet/50 text-textMuted hover:text-accentViolet transition-all"
              aria-label="LinkedIn"
            >
              <FiLinkedin className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/manalimohite"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 border border-white/5 bg-surfaceDark rounded hover:border-accentCyan/50 text-textMuted hover:text-accentCyan transition-all"
              aria-label="GitHub"
            >
              <FiGithub className="w-4 h-4" />
            </a>
            <a
              href="mailto:mohitemanali327@gmail.com"
              className="p-2 border border-white/5 bg-surfaceDark rounded hover:border-accentFuchsia/50 text-textMuted hover:text-accentFuchsia transition-all"
              aria-label="Email"
            >
              <FiMail className="w-4 h-4" />
            </a>
          </div>

          {/* Go to top */}
          <a
            href="#"
            onClick={handleScrollToTop}
            className="p-2.5 rounded-full bg-surfaceDark border border-white/10 hover:border-accentGold text-textMuted hover:text-accentGold hover:shadow-neon-gold transition-all"
            title="Scroll to top"
          >
            <FiArrowUp className="w-4 h-4" />
          </a>
        </div>

      </div>
    </footer>
  );
}
