import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ finishLoading }) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    document.body.classList.add("no-scroll");
    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            document.body.classList.remove("no-scroll");
            finishLoading();
          }, 600);
          return 100;
        }
        return prev + 1;
      });
    }, 15);

    return () => {
      clearInterval(interval);
      document.body.classList.remove("no-scroll");
    };
  }, [finishLoading]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        y: -100,
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-bgDark"
    >
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(124,106,255,0.08)_0%,transparent_60%)]" />

      <div className="relative z-10 flex flex-col items-center">
        {/* Animated Brain/Network SVG Node */}
        <div className="relative mb-8 h-24 w-24 flex items-center justify-center">
          <div className="absolute inset-0 loader-spinner" />
          <div className="absolute inset-3 loader-inner-spinner" />
          <motion.div 
            animate={{ 
              scale: [1, 1.15, 1],
              opacity: [0.7, 1, 0.7]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-accentViolet font-bold font-syne text-xs"
          >
            MM
          </motion.div>
        </div>

        {/* Brand Text */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-syne text-xl font-bold tracking-widest text-textLight uppercase"
        >
          Manali Mohite
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="font-mono text-[9px] tracking-[0.25em] text-textMuted uppercase mt-2"
        >
          AI/ML Engine Initializing...
        </motion.p>

        {/* Counter */}
        <div className="mt-8 flex items-center gap-3">
          <div className="h-[2px] w-32 bg-surfaceDark2 rounded-full overflow-hidden border border-white/5">
            <motion.div 
              className="h-full bg-gradient-to-r from-accentViolet via-accentFuchsia to-accentCyan"
              style={{ width: `${percent}%` }}
            />
          </div>
          <span className="font-mono text-xs text-accentCyan w-8 text-right">
            {percent}%
          </span>
        </div>
      </div>
    </motion.div>
  );
}
