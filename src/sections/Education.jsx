import React from "react";
import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
import { FiBookOpen, FiAward, FiBookmark } from "react-icons/fi";

export default function Education() {
  return (
    <section id="education" className="py-20 md:py-28 px-6 md:px-12 relative overflow-hidden bg-bgDark">
      {/* Background glow */}
      <div className="absolute top-[30%] left-[10%] w-[350px] h-[350px] bg-accentGold/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        <SectionHeader
          label="Academic Background"
          title="Education"
          subtitle="My post-graduate studies and academic foundation"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card p-6 md:p-10 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-accentGold/30 transition-all duration-300"
        >
          {/* Top border neon stripe */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-accentGold via-accentFuchsia to-accentViolet" />
          
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-3.5 rounded-xl bg-surfaceDark border border-white/5 text-accentGold mt-1">
                <FiBookOpen className="w-6 h-6" />
              </div>
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-accentCyan block mb-1">
                  Post-Graduate Degree
                </span>
                <h3 className="font-syne text-xl md:text-2xl font-bold text-white mb-2 leading-tight">
                  Master of Computer Applications (MCA)
                </h3>
                <p className="font-poppins text-sm text-textLight mb-2">
                  Visvesvaraya Technological University (VTU)
                </p>
                <p className="font-mono text-xs text-textMuted flex items-center gap-1">
                  <span>Bangalore, India</span>
                </p>
              </div>
            </div>

            {/* Date Tag */}
            <div className="font-mono text-xs text-accentGold border border-accentGold/20 bg-accentGold/5 px-4 py-2 rounded h-fit self-start md:self-auto">
              Expected Graduation: Sep 2026
            </div>
          </div>

          {/* Academic details */}
          <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-mono text-[10px] uppercase text-textMuted tracking-widest mb-3 flex items-center gap-1.5">
                <FiBookmark className="text-accentFuchsia" />
                Key Coursework
              </h4>
              <ul className="space-y-2 font-poppins text-xs text-textMuted list-inside list-disc">
                <li>Design & Analysis of Algorithms</li>
                <li>Database Management Systems (DBMS)</li>
                <li>Machine Learning Concepts</li>
                <li>Object-Oriented Programming (Python/Java)</li>
                <li>Software Engineering Workflows</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-mono text-[10px] uppercase text-textMuted tracking-widest mb-3 flex items-center gap-1.5">
                <FiAward className="text-accentCyan" />
                Academic Focus
              </h4>
              <p className="font-poppins text-xs text-textMuted leading-relaxed">
                Focusing on data mining, data modeling, and practical problem-solving using computational systems. Participating in laboratory work for query design, database optimization, and algorithm tuning.
              </p>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
