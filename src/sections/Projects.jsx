import React from "react";
import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
import { FiGithub, FiExternalLink, FiCpu, FiServer, FiTerminal } from "react-icons/fi";

const projects = [
  {
    num: "01",
    title: "Student Score Prediction System",
    category: "Machine Learning Project",
    icon: FiCpu,
    description: "Developed a predictive analytics model using Linear Regression to forecast student academic performance based on study hours. Conducted data preprocessing, normalization, and thorough Exploratory Data Analysis (EDA) to optimize data inputs.",
    highlight: "Achieved 89% R² Score on Test Data",
    techs: ["Python", "Pandas", "NumPy", "Scikit-learn", "Matplotlib", "Google Colab"],
    github: "https://github.com/manalimohite/student-score-prediction",
    demo: "https://colab.research.google.com/drive/1example"
  },
  {
    num: "02",
    title: "Work Management System",
    category: "Full-Stack Web Application",
    icon: FiServer,
    description: "Designed and developed a comprehensive workflow management tool featuring automatic profit calculations, responsive client task searching, and CSV reporting exports. Built with a responsive grid UI and secure server endpoints.",
    highlight: "Auto Profit Calculation & CSV Export",
    techs: ["PHP", "MySQL", "Bootstrap", "JavaScript", "XAMPP"],
    github: "https://github.com/manalimohite/work-management-system",
    demo: "https://example.com/work-manager"
  },
  {
    num: "03",
    title: "Bank Management System",
    category: "Console-Based Application",
    icon: FiTerminal,
    description: "Created a command-line banking interface using C programming, handling fundamental functions like account creations, balance modifications, deposits, and withdrawals. Utilized structures and file stream inputs for security.",
    highlight: "Procedural Logic & Secure File Storage",
    techs: ["C Programming", "File Handling", "Structures", "Procedural Logic"],
    github: "https://github.com/manalimohite/bank-management-c",
    demo: null
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
  }
};

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-28 px-6 md:px-12 relative overflow-hidden bg-surfaceDark">
      {/* Background radial glow */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-accentCyan/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Portfolio"
          title="Selected Projects"
          subtitle="Explore some of my data modeling and application development builds"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10"
        >
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                className="glass-card p-6 md:p-8 rounded-2xl border border-white/5 relative flex flex-col justify-between group overflow-hidden transition-all duration-300 hover:border-accentViolet/30 hover:shadow-neon-violet"
              >
                {/* Visual Top Glow */}
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accentViolet/30 to-transparent group-hover:via-accentViolet/70 transition-all duration-500" />

                <div>
                  {/* Top Meta info */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="font-mono text-4xl font-light text-white/5 group-hover:text-accentViolet/10 transition-colors duration-300">
                      {project.num}
                    </div>
                    <div className="p-2.5 rounded-lg bg-surfaceDark border border-white/5 text-accentGold">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Project Category & Title */}
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-accentCyan block mb-1">
                    {project.category}
                  </span>
                  
                  <h3 className="font-syne text-lg font-bold text-white mb-3 group-hover:text-accentViolet transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="font-poppins text-xs text-textMuted leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Statistical highlight */}
                  {project.highlight && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-accentGold/5 border border-accentGold/20 font-mono text-[10px] text-accentGold mb-6">
                      <span className="w-1.5 h-1.5 rounded-full bg-accentGold animate-pulse" />
                      {project.highlight}
                    </div>
                  )}
                </div>

                <div>
                  {/* Tech stack pills */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.techs.map((tech, idx) => (
                      <span
                        key={idx}
                        className="font-mono text-[9px] px-2.5 py-1 bg-surfaceDark2 border border-white/5 text-textMuted rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action links */}
                  <div className="flex items-center justify-between border-t border-white/5 pt-4">
                    {/* GitHub Code Button */}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-textMuted hover:text-white transition-colors py-1 group/btn"
                    >
                      <FiGithub className="w-4 h-4 text-accentCyan group-hover/btn:scale-120 transition-transform" />
                      <span>Code</span>
                    </a>

                    {/* Live Demo Button */}
                    {project.demo ? (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-accentViolet hover:text-accentFuchsia transition-colors py-1 group/btn"
                      >
                        <span>Demo</span>
                        <FiExternalLink className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      </a>
                    ) : (
                      <span className="font-mono text-[10px] text-white/20 select-none">
                        Terminal App
                      </span>
                    )}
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
