import React from "react";
import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";

const skillCategories = [
  {
    title: "Programming Languages",
    shadow: "hover:shadow-neon-violet",
    border: "group-hover:border-accentViolet/30",
    glowText: "text-accentViolet",
    skills: [
      { name: "Python", level: 90 },
      { name: "SQL", level: 85 },
      { name: "C", level: 75 }
    ]
  },
  {
    title: "ML & Data Science",
    shadow: "hover:shadow-neon-cyan",
    border: "group-hover:border-accentCyan/30",
    glowText: "text-accentCyan",
    skills: [
      { name: "Machine Learning", level: 85 },
      { name: "Data Preprocessing", level: 90 },
      { name: "Exploratory Data Analysis (EDA)", level: 88 },
      { name: "Feature Engineering", level: 85 },
      { name: "Predictive Modeling", level: 84 },
      { name: "Regression & Classification", level: 87 },
      { name: "Model Evaluation", level: 82 },
      { name: "Data Cleaning", level: 90 },
      { name: "Statistical Analysis", level: 80 }
    ]
  },
  {
    title: "Libraries & Frameworks",
    shadow: "hover:shadow-neon-fuchsia",
    border: "group-hover:border-accentFuchsia/30",
    glowText: "text-accentFuchsia",
    skills: [
      { name: "NumPy", level: 88 },
      { name: "Pandas", level: 90 },
      { name: "Scikit-learn", level: 85 },
      { name: "Matplotlib", level: 82 }
    ]
  },
  {
    title: "Web Technologies",
    shadow: "hover:shadow-neon-gold",
    border: "group-hover:border-accentGold/30",
    glowText: "text-accentGold",
    skills: [
      { name: "HTML & CSS", level: 85 },
      { name: "Bootstrap", level: 80 },
      { name: "JavaScript", level: 78 },
      { name: "PHP", level: 75 },
      { name: "MySQL", level: 82 }
    ]
  },
  {
    title: "Tools & Platforms",
    shadow: "hover:shadow-neon-violet",
    border: "group-hover:border-accentViolet/30",
    glowText: "text-accentViolet",
    skills: [
      { name: "Git & GitHub", level: 85 },
      { name: "Jupyter Notebook", level: 90 },
      { name: "Google Colab", level: 90 },
      { name: "VS Code", level: 88 },
      { name: "XAMPP", level: 75 }
    ]
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  }
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 md:py-28 px-6 md:px-12 relative overflow-hidden bg-surfaceDark">
      {/* Background grids */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Expertise"
          title="Technical Skills"
          subtitle="My programming language, data engineering, and tool matrix"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10"
        >
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              variants={itemVariants}
              className={`glass-card p-6 md:p-8 rounded-2xl border border-white/5 transition-all duration-300 group ${category.shadow}`}
            >
              {/* Category Title */}
              <h3 className={`font-syne text-sm font-semibold tracking-wider uppercase mb-6 pb-3 border-b border-white/5 ${category.glowText}`}>
                {category.title}
              </h3>

              {/* Skills List */}
              <div className="space-y-5">
                {category.skills.map((skill, skIdx) => (
                  <div key={skIdx} className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-textLight hover:text-white transition-colors">{skill.name}</span>
                      <span className="text-textMuted">{skill.level}%</span>
                    </div>

                    {/* Progress Bar Track */}
                    <div className="h-1.5 w-full bg-surfaceDark2 rounded-full overflow-hidden border border-white/5">
                      {/* Animated Progress Thumb */}
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.1, ease: "easeOut" }}
                        className={`h-full rounded-full bg-gradient-to-r ${
                          catIdx % 3 === 0
                            ? "from-accentViolet to-accentFuchsia"
                            : catIdx % 3 === 1
                            ? "from-accentCyan to-accentViolet"
                            : "from-accentFuchsia to-accentGold"
                        }`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
