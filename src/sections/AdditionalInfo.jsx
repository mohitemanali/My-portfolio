import React from "react";
import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
import { FiCheck, FiNavigation, FiActivity } from "react-icons/fi";

const details = [
  {
    icon: FiNavigation,
    title: "Target Roles",
    color: "text-accentCyan",
    borderColor: "hover:border-accentCyan/30",
    items: ["AI / ML Engineer", "Data Analyst", "Python Developer"]
  },
  {
    icon: FiActivity,
    title: "Availability Modes",
    color: "text-accentViolet",
    borderColor: "hover:border-accentViolet/30",
    items: ["Remote Work", "Hybrid Office", "Onsite (Bangalore)"]
  },
  {
    icon: FiCheck,
    title: "Professional Attributes",
    color: "text-accentFuchsia",
    borderColor: "hover:border-accentFuchsia/30",
    items: ["Immediate Learner", "Problem-Solving Mindset", "Analytical Reasoning"]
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

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  }
};

export default function AdditionalInfo() {
  return (
    <section id="additional-info" className="py-20 md:py-28 px-6 md:px-12 relative overflow-hidden bg-surfaceDark">
      {/* Background radial glow */}
      <div className="absolute bottom-[-10%] right-[-10%] w-[350px] h-[350px] bg-accentCyan/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Profile Meta"
          title="Career Overview"
          subtitle="Operational parameters, targets, and strengths at a glance"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10"
        >
          {details.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                className={`glass-card p-6 md:p-8 rounded-2xl border border-white/5 glass-card-hover ${group.borderColor} flex flex-col justify-between`}
              >
                <div>
                  {/* Icon & Title */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-2.5 rounded-lg bg-surfaceDark border border-white/5 ${group.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-syne font-bold text-white text-base">
                      {group.title}
                    </h3>
                  </div>

                  {/* List of items */}
                  <ul className="space-y-3">
                    {group.items.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 font-poppins text-xs text-textMuted">
                        <span className="w-1.5 h-1.5 rounded-full bg-accentGold" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
