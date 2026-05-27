import React from "react";
import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
import { FiUsers, FiTrendingUp, FiTarget } from "react-icons/fi";

const achievements = [
  {
    icon: FiUsers,
    title: "Event Head — Yuvothsava (YUKTI)",
    description: "Organized and managed major technical and cultural events at VTU Belagavi. Handled logistics, team coordination, and student outreach, building strong leadership and presentation skills.",
    color: "text-accentViolet",
    borderColor: "hover:border-accentViolet/30",
    badge: "Event Leadership"
  },
  {
    icon: FiTrendingUp,
    title: "Continuous Self-Learning & Growth",
    description: "Actively building advanced AI/ML, Data Analyst, and Python systems knowledge through structured coursework, intensive self-study, and practical hands-on application prototyping.",
    color: "text-accentCyan",
    borderColor: "hover:border-accentCyan/30",
    badge: "Skills Development"
  },
  {
    icon: FiTarget,
    title: "Collaborative Projects & Hackathons",
    description: "Participating in collaborative team challenges and hackathons. Experienced in leveraging Git version control and online workspaces to rapidly build and ship code iterations.",
    color: "text-accentFuchsia",
    borderColor: "hover:border-accentFuchsia/30",
    badge: "Team Collaboration"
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

export default function Leadership() {
  return (
    <section id="leadership" className="py-20 md:py-28 px-6 md:px-12 relative overflow-hidden bg-bgDark">
      {/* Background radial glow */}
      <div className="absolute top-[20%] left-1/3 w-[400px] h-[400px] bg-accentViolet/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Activities"
          title="Leadership & Core Contributions"
          subtitle="Collaborating, coordinating events, and driving team success"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10"
        >
          {achievements.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className={`glass-card p-6 md:p-8 rounded-2xl border border-white/5 glass-card-hover ${item.borderColor} flex flex-col justify-between group`}
              >
                <div>
                  {/* Badge */}
                  <span className="font-mono text-[9px] uppercase tracking-widest text-accentGold block mb-4 bg-accentGold/5 border border-accentGold/20 px-2 py-1 w-fit rounded">
                    {item.badge}
                  </span>

                  {/* Title */}
                  <h3 className="font-syne font-bold text-white text-base leading-snug mb-3 group-hover:text-accentCyan transition-colors">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="font-poppins text-xs text-textMuted leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Footer Icon */}
                <div className={`mt-6 pt-4 border-t border-white/5 flex justify-end ${item.color}`}>
                  <Icon className="w-5 h-5 group-hover:scale-125 transition-transform duration-300" />
                </div>

              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
