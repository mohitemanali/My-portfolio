import React from "react";
import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
import { FiBriefcase, FiCalendar, FiMapPin, FiCheckCircle } from "react-icons/fi";

const internship = {
  role: "AI / ML Intern",
  company: "Skyllx",
  location: "Bangalore, India (Onsite)",
  period: "2025 – Present",
  bullets: [
    "Worked on real-world datasets using Python, Pandas, and NumPy for data preprocessing and analysis.",
    "Performed data cleaning, feature scaling, normalization, and feature engineering techniques.",
    "Built and evaluated Machine Learning models using Scikit-learn to make accurate predictive forecasts.",
    "Gained practical exposure to supervised learning algorithms including Linear Regression and Classification models.",
    "Conducted Exploratory Data Analysis (EDA) to identify patterns and improve model accuracy.",
    "Collaborated in an onsite internship environment using Google Colab and Git-based workflows."
  ],
  techs: ["Python", "Pandas", "NumPy", "Scikit-learn", "EDA", "Google Colab", "Git"]
};

export default function Experience() {
  return (
    <section id="experience" className="py-20 md:py-28 px-6 md:px-12 relative overflow-hidden bg-bgDark">
      {/* Background radial gradient */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-accentViolet/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2" />

      <div className="max-w-4xl mx-auto">
        <SectionHeader
          label="Journey"
          title="Internship Experience"
          subtitle="My professional career stepping stones in artificial intelligence"
        />

        {/* Timeline Container */}
        <div className="relative border-l border-white/10 ml-4 md:ml-8 pl-8 md:pl-12 py-4 space-y-12">
          
          {/* Timeline Dot Indicator */}
          <div className="absolute top-6 left-0 -translate-x-1/2 flex items-center justify-center">
            {/* Glowing outer circle */}
            <div className="w-8 h-8 rounded-full bg-bgDark border-2 border-accentViolet flex items-center justify-center shadow-neon-violet relative">
              <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-r from-accentViolet to-accentFuchsia animate-ping absolute" />
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-accentViolet to-accentFuchsia relative z-10" />
            </div>
          </div>

          {/* Internship Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card p-6 md:p-10 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-accentViolet/30 transition-all duration-300"
          >
            {/* Gradient Glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-accentViolet/10 to-transparent opacity-50 group-hover:opacity-100 transition-opacity pointer-events-none" />

            {/* Role / Company Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <span className="font-mono text-xs text-accentGold font-semibold uppercase tracking-widest flex items-center gap-1.5 mb-1">
                  <FiBriefcase className="w-3.5 h-3.5" />
                  {internship.company}
                </span>
                <h3 className="font-syne text-xl md:text-2xl font-bold text-white tracking-tight">
                  {internship.role}
                </h3>
              </div>

              {/* Badges */}
              <div className="flex flex-wrap gap-3 font-mono text-[10px] text-textMuted uppercase tracking-wider">
                <span className="flex items-center gap-1 bg-surfaceDark px-3 py-1.5 rounded border border-white/5">
                  <FiCalendar className="w-3.5 h-3.5 text-accentFuchsia" />
                  {internship.period}
                </span>
                <span className="flex items-center gap-1 bg-surfaceDark px-3 py-1.5 rounded border border-white/5">
                  <FiMapPin className="w-3.5 h-3.5 text-accentCyan" />
                  {internship.location}
                </span>
              </div>
            </div>

            {/* Responsibilities bullets */}
            <ul className="space-y-4 mb-8">
              {internship.bullets.map((bullet, idx) => (
                <motion.li
                  key={idx}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  className="flex items-start gap-3"
                >
                  <FiCheckCircle className="w-4 h-4 text-accentViolet mt-1 flex-shrink-0" />
                  <span className="font-poppins text-xs md:text-sm text-textMuted leading-relaxed">
                    {bullet}
                  </span>
                </motion.li>
              ))}
            </ul>

            {/* Applied Tech Stack */}
            <div className="border-t border-white/5 pt-6">
              <h4 className="font-mono text-[10px] uppercase text-textMuted tracking-widest mb-3">
                Core Technologies Practiced:
              </h4>
              <div className="flex flex-wrap gap-2">
                {internship.techs.map((tech, idx) => (
                  <span
                    key={idx}
                    className="font-mono text-[10px] px-3 py-1 bg-surfaceDark border border-white/5 hover:border-accentViolet/30 text-accentCyan transition-colors rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
