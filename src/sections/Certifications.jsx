import React from "react";
import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
import { FiAward, FiCode, FiZap } from "react-icons/fi";

const certifications = [
  {
    title: "C Programming Basics",
    provider: "Simplilearn / SkillUp",
    date: "2024",
    icon: FiCode,
    color: "text-accentCyan",
    borderColor: "hover:border-accentCyan/30"
  },
  {
    title: "React Bootcamp",
    provider: "Let’s Upgrade",
    date: "2024",
    icon: FiZap,
    color: "text-accentViolet",
    borderColor: "hover:border-accentViolet/30"
  },
  {
    title: "Hackathon Participant",
    provider: "Diyanta 2025, VTU",
    date: "2025",
    icon: FiAward,
    color: "text-accentFuchsia",
    borderColor: "hover:border-accentFuchsia/30"
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  }
};

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 md:py-28 px-6 md:px-12 relative overflow-hidden bg-surfaceDark">
      {/* Background radial glow */}
      <div className="absolute top-1/2 right-0 w-[300px] h-[300px] bg-accentFuchsia/5 rounded-full blur-[80px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Credentials"
          title="Certifications & Hackathons"
          subtitle="Validating skills through structured courses and competitive builds"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10"
        >
          {certifications.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className={`glass-card p-6 md:p-8 rounded-2xl border border-white/5 glass-card-hover ${cert.borderColor} flex flex-col justify-between min-h-[200px] group`}
              >
                {/* Header Icon */}
                <div className={`p-3 w-fit rounded-xl bg-surfaceDark border border-white/5 ${cert.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-5 h-5" />
                </div>

                {/* Info */}
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-textMuted block mb-1">
                    {cert.provider}
                  </span>
                  <h3 className="font-syne font-bold text-white text-base leading-snug mb-4 group-hover:text-accentGold transition-colors">
                    {cert.title}
                  </h3>
                  
                  {/* Footer Date */}
                  <div className="flex justify-between items-center border-t border-white/5 pt-3 font-mono text-[10px] text-textMuted">
                    <span>Verified Credential</span>
                    <span className="text-accentGold">{cert.date}</span>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
