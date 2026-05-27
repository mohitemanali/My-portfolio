import React from "react";
import { motion } from "framer-motion";

export default function SectionHeader({ label, title, subtitle }) {
  return (
    <div className="mb-10 md:mb-16 select-none relative z-10">
      {/* Label */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 text-accentViolet font-mono text-[10px] tracking-[0.25em] uppercase mb-3 font-semibold"
      >
        <span>{label}</span>
        <span className="w-12 h-[1px] bg-accentViolet/50" />
      </motion.div>

      {/* Main Title */}
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="font-syne text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight"
      >
        {title}{" "}
        {subtitle && (
          <span className="font-cormorant italic font-light text-accentGold block mt-1">
            {subtitle}
          </span>
        )}
      </motion.h2>
    </div>
  );
}
