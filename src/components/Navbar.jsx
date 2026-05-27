import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? "glass-nav py-4 shadow-lg shadow-black/20" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <a href="#" className="font-syne text-xl font-bold tracking-widest text-white flex items-center gap-1 group">
            <span>MM</span>
            <span className="text-accentViolet transition-transform duration-300 group-hover:scale-150">.</span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-10">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="font-mono text-xs tracking-widest uppercase text-textMuted hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            {/* Social Icons */}
            <div className="flex items-center gap-4 border-l border-white/10 pl-6">
              <a
                href="https://linkedin.com/in/manalimohite"
                target="_blank"
                rel="noopener noreferrer"
                className="text-textMuted hover:text-accentViolet transition-colors duration-250"
              >
                <FiLinkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/manalimohite"
                target="_blank"
                rel="noopener noreferrer"
                className="text-textMuted hover:text-accentCyan transition-colors duration-250"
              >
                <FiGithub className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-textLight hover:text-accentViolet transition-colors focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 pt-28 px-6 pb-12 flex flex-col bg-bgDark/98 backdrop-blur-2xl md:hidden"
          >
            <ul className="flex flex-col gap-6 text-center">
              {navLinks.map((link) => (
                <motion.li
                  key={link.name}
                  whileTap={{ scale: 0.95 }}
                >
                  <a
                    href={link.href}
                    onClick={handleNavLinkClick}
                    className="font-syne text-2xl font-bold tracking-widest uppercase text-textMuted hover:text-white block py-2 transition-colors"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>

            <div className="mt-auto flex flex-col items-center gap-6 border-t border-white/5 pt-8">
              <div className="flex gap-6">
                <a
                  href="https://linkedin.com/in/manalimohite"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full border border-white/5 bg-surfaceDark text-textMuted hover:text-accentViolet hover:border-accentViolet/50 transition-all duration-200"
                >
                  <FiLinkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://github.com/manalimohite"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full border border-white/5 bg-surfaceDark text-textMuted hover:text-accentCyan hover:border-accentCyan/50 transition-all duration-200"
                >
                  <FiGithub className="w-5 h-5" />
                </a>
                <a
                  href="mailto:mohitemanali327@gmail.com"
                  className="p-3 rounded-full border border-white/5 bg-surfaceDark text-textMuted hover:text-accentFuchsia hover:border-accentFuchsia/50 transition-all duration-200"
                >
                  <FiMail className="w-5 h-5" />
                </a>
              </div>
              <p className="font-mono text-[10px] text-textMuted tracking-wider">
                mohitemanali327@gmail.com
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
