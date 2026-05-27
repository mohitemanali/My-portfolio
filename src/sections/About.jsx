import React from "react";
import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
import { FiBookOpen, FiCpu, FiLayers, FiBriefcase } from "react-icons/fi";

const stats = [
  {
    icon: FiBookOpen,
    title: "MCA Student",
    description: "Expected Graduation: September 2026",
    color: "text-accentCyan",
    borderColor: "hover:border-accentCyan/30"
  },
  {
    icon: FiCpu,
    title: "AI/ML Internship",
    description: "Hands-on experience at Skyllx, Bangalore",
    color: "text-accentViolet",
    borderColor: "hover:border-accentViolet/30"
  },
  {
    icon: FiLayers,
    title: "Technical Projects",
    description: "Built predictive models & full-stack applications",
    color: "text-accentFuchsia",
    borderColor: "hover:border-accentFuchsia/30"
  },
  {
    icon: FiBriefcase,
    title: "Open to Work",
    description: "Available for Remote, Hybrid & Onsite roles",
    color: "text-accentGold",
    borderColor: "hover:border-accentGold/30"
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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  }
};

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 px-6 md:px-12 relative overflow-hidden bg-bgDark">
      {/* Ambient background blob */}
      <div className="absolute -bottom-20 -right-20 w-[300px] h-[300px] bg-accentFuchsia/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <SectionHeader
          label="Profile"
          title="About Me"
          subtitle="Combining mathematical logic with artificial intelligence"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start relative z-10">
          
          {/* Professional Summary */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 glass-card p-8 md:p-10 rounded-2xl relative overflow-hidden group border border-white/5"
          >
            {/* Corner glowing strip */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-accentViolet via-accentFuchsia to-accentCyan" />

            <h3 className="font-syne text-xl font-semibold text-white mb-6">
              Aspiring AI/ML Engineer & Analyst
            </h3>
            
            <div className="font-poppins text-sm md:text-base text-textMuted space-y-4 leading-relaxed">
              <p>
                I am an enthusiastic post-graduate student currently pursuing my Master of Computer Applications (MCA) at VTU, Bangalore. With hands-on internship experience in machine learning and data engineering, I specialize in transforming complex data streams into clean, actionable intelligence.
              </p>
              <p>
                My technical toolkit focuses on building predictive models, feature engineering, and model optimization using Python, Scikit-learn, Pandas, and NumPy. I thrive on performing exploratory data analysis (EDA) to uncover hidden patterns and address real-world business challenges.
              </p>
              <p>
                Whether it's designing task managers, banking databases, or predictive regression algorithms, I approach software and AI development with a drive to learn, adapt, and build scalable solutions.
              </p>
            </div>

            {/* Quick quote */}
            <div className="mt-8 pt-6 border-t border-white/5 font-cormorant italic text-base text-accentGold/80">
              "Data is the paint, and algorithms are the brush. Together, they create modern digital wisdom."
            </div>
          </motion.div>

          {/* Quick Stats Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  className={`glass-card p-6 rounded-xl border border-white/5 glass-card-hover ${stat.borderColor} flex flex-col justify-between min-h-[160px]`}
                >
                  <div className={`p-3 w-fit rounded-lg bg-surfaceDark border border-white/5 ${stat.color} mb-4`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-syne font-semibold text-white text-sm mb-1">
                      {stat.title}
                    </h4>
                    <p className="font-poppins text-[11px] text-textMuted leading-normal">
                      {stat.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
