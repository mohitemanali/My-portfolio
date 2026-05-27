import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiLinkedin, FiGithub, FiMail, FiDownload, FiArrowRight, FiMessageSquare } from "react-icons/fi";

const roles = ["AI/ML Engineer", "Data Analyst", "Python Developer"];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const currentFullText = roles[roleIndex];

    if (isDeleting) {
      // Deleting character
      timer = setTimeout(() => {
        setDisplayText(currentFullText.substring(0, displayText.length - 1));
        setTypingSpeed(40); // Faster delete
      }, typingSpeed);
    } else {
      // Adding character
      timer = setTimeout(() => {
        setDisplayText(currentFullText.substring(0, displayText.length + 1));
        setTypingSpeed(100);
      }, typingSpeed);
    }

    // Switch states based on completion
    if (!isDeleting && displayText === currentFullText) {
      // Pause at full word
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayText === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      setTypingSpeed(100);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, typingSpeed]);

  return (
    <section id="hero" className="min-h-screen relative flex items-center justify-center overflow-hidden pt-20 px-6 md:px-12 select-none">
      {/* Background Gradients & Effects */}
      <div className="absolute inset-0 grid-bg opacity-40 z-0" />
      
      {/* Glow Blobs */}
      <div className="absolute top-[20%] right-[10%] w-[300px] md:w-[450px] h-[300px] md:h-[450px] bg-accentViolet/10 rounded-full blur-[80px] md:blur-[120px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-[10%] left-[5%] w-[250px] md:w-[350px] h-[250px] md:h-[350px] bg-accentCyan/8 rounded-full blur-[70px] md:blur-[100px] animate-pulse-slow pointer-events-none" style={{ animationDelay: "2s" }} />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col justify-center"
        >
          {/* Animated Header Tag */}
          <div className="inline-flex items-center gap-2 mb-6 text-accentCyan text-xs font-mono uppercase tracking-[0.25em]">
            <span className="h-[1px] w-8 bg-accentCyan/50" />
            <span>Welcome to my universe</span>
          </div>

          {/* Name */}
          <h1 className="font-syne text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-4 leading-[1.05]">
            Manali <br />
            <span className="bg-gradient-to-r from-accentViolet via-accentFuchsia to-accentCyan bg-clip-text text-transparent glow-text-violet">
              Mohite
            </span>
          </h1>

          {/* Dynamic Typist Role */}
          <div className="h-10 md:h-12 flex items-center mb-6">
            <span className="font-mono text-lg sm:text-xl md:text-2xl text-textLight">
              I am a <span className="text-accentGold font-semibold border-r-2 border-accentGold/80 pr-1 animate-pulse">{displayText}</span>
            </span>
          </div>

          {/* Brief Bio */}
          <p className="font-poppins text-sm md:text-base text-textMuted max-w-lg leading-relaxed mb-10">
            Aspiring AI/ML Engineer and Data Analyst with internship experience building predictive models, exploratory analyses, and robust Python data pipelines.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href="#projects"
              className="btn-premium flex items-center gap-2 px-6 py-3.5 bg-accentViolet text-white font-mono text-xs uppercase tracking-widest hover:shadow-neon-violet hover:bg-accentViolet/90 transition-all rounded"
            >
              <span>View Projects</span>
              <FiArrowRight className="w-4 h-4" />
            </a>
            
            <a
              href="#contact"
              className="btn-premium flex items-center gap-2 px-6 py-3.5 bg-transparent border border-white/10 hover:border-accentFuchsia text-white font-mono text-xs uppercase tracking-widest transition-all rounded hover:shadow-neon-fuchsia"
            >
              <span>Contact Me</span>
              <FiMessageSquare className="w-4 h-4 text-accentFuchsia" />
            </a>

            <a
              href="/resume.pdf"
              download="Manali_Mohite_Resume.pdf"
              className="btn-premium flex items-center gap-2 px-6 py-3.5 bg-surfaceDark border border-accentGold/20 hover:border-accentGold text-accentGold font-mono text-xs uppercase tracking-widest transition-all rounded hover:shadow-neon-gold"
            >
              <FiDownload className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Quick Socials */}
          <div className="flex items-center gap-6">
            <span className="font-mono text-[10px] text-textMuted tracking-wider uppercase">Find me on:</span>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com/in/manalimohite"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full border border-white/5 bg-surfaceDark text-textMuted hover:text-accentViolet hover:border-accentViolet/50 transition-all"
                aria-label="LinkedIn Profile"
              >
                <FiLinkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/manalimohite"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full border border-white/5 bg-surfaceDark text-textMuted hover:text-accentCyan hover:border-accentCyan/50 transition-all"
                aria-label="GitHub Profile"
              >
                <FiGithub className="w-4 h-4" />
              </a>
              <a
                href="mailto:mohitemanali327@gmail.com"
                className="p-2.5 rounded-full border border-white/5 bg-surfaceDark text-textMuted hover:text-accentFuchsia hover:border-accentFuchsia/50 transition-all"
                aria-label="Email Address"
              >
                <FiMail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Visual Orbit/Abstract */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="flex justify-center items-center h-[350px] md:h-[450px]"
        >
          <div className="relative w-[280px] sm:w-[350px] h-[280px] sm:h-[350px]">
            {/* Outer Ring */}
            <div className="absolute inset-0 rounded-full border border-white/5 animate-spin-slow">
              <div className="absolute top-1/2 left-0 w-3 h-3 bg-accentViolet rounded-full -translate-x-1.5 -translate-y-1.5 shadow-neon-violet" />
            </div>
            {/* Middle Ring */}
            <div className="absolute inset-[30px] rounded-full border border-white/5 animate-spin-reverse">
              <div className="absolute top-0 left-1/2 w-2 h-2 bg-accentCyan rounded-full -translate-x-1.5 -translate-y-1.5 shadow-neon-cyan" />
            </div>
            {/* Inner Ring */}
            <div className="absolute inset-[60px] rounded-full border border-white/10 animate-spin-slow">
              <div className="absolute bottom-1/2 right-0 w-2.5 h-2.5 bg-accentFuchsia rounded-full translate-x-1.25 translate-y-1.25 shadow-neon-fuchsia" />
            </div>
            
            {/* Core Orb */}
            <div className="absolute inset-[90px] rounded-full border border-white/10 glass-card flex flex-col items-center justify-center shadow-glass relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-tr from-accentViolet/20 to-accentCyan/10 opacity-30 group-hover:opacity-60 transition-opacity" />
              <span className="font-syne font-bold text-2xl tracking-widest text-white relative z-10 group-hover:scale-110 transition-transform">AI</span>
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-accentGold mt-1 relative z-10">CORE</span>
            </div>

            {/* Glowing Orbit Badges */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -left-6 px-3 py-1.5 rounded bg-surfaceDark/80 border border-white/10 backdrop-blur-md shadow-glass"
            >
              <span className="font-mono text-[9px] text-accentCyan uppercase tracking-widest font-semibold">Python · Scikit-learn</span>
            </motion.div>
            
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-1/2 -right-12 px-3 py-1.5 rounded bg-surfaceDark/80 border border-white/10 backdrop-blur-md shadow-glass"
            >
              <span className="font-mono text-[9px] text-accentFuchsia uppercase tracking-widest font-semibold">EDA & Predictive ML</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -bottom-6 left-1/3 px-3 py-1.5 rounded bg-surfaceDark/80 border border-white/10 backdrop-blur-md shadow-glass"
            >
              <span className="font-mono text-[9px] text-accentGold uppercase tracking-widest font-semibold">89% R² Score</span>
            </motion.div>
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
