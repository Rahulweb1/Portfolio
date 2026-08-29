import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function PortfolioIntro({ onComplete }) {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    // Smooth 2.0s progress loader
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 3;
      });
    }, 45);

    const t1 = setTimeout(() => setStep(1), 250);
    const t2 = setTimeout(() => setStep(2), 750);
    const t3 = setTimeout(() => {
      handleFinish();
    }, 2000); // 2.0s total

    return () => {
      clearInterval(interval);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const handleFinish = () => {
    setExiting(true);
    setTimeout(() => {
      onComplete?.();
    }, 450);
  };

  return (
    <AnimatePresence>
      {!exiting ? (
        <motion.div
          key="intro-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] bg-[#030108] flex flex-col justify-between p-6 sm:p-12 text-white select-none overflow-hidden"
        >
          {/* Subtle grid */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

          {/* TOP BAR */}
          <div className="relative z-10 flex items-center justify-between font-mono text-xs text-neutral-400">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-purple-400 animate-pulse" />
              <span className="tracking-widest uppercase text-white font-semibold text-[11px]">
                SYSTEM // 2026
              </span>
            </div>

            <button
              onClick={handleFinish}
              className="px-3 py-1 rounded-full border border-white/20 hover:border-white text-neutral-300 hover:text-white bg-white/5 backdrop-blur-md transition-all text-[10px] uppercase tracking-wider cursor-pointer"
            >
              Skip →
            </button>
          </div>

          {/* CENTER: RAHUL K • PORTFOLIO */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center space-y-3 my-auto">
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter uppercase text-white"
              style={{
                letterSpacing: "-0.03em",
                textShadow: "0 0 35px rgba(192,132,252,0.3)"
              }}
            >
              RAHUL K
            </motion.h1>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="flex items-center gap-3 sm:gap-4 justify-center"
            >
              <div className="h-[1px] w-6 sm:w-12 bg-purple-500/40" />
              <span className="text-xs sm:text-sm md:text-base font-mono tracking-[0.4em] uppercase text-purple-300 font-bold">
                PORTFOLIO
              </span>
              <div className="h-[1px] w-6 sm:w-12 bg-purple-500/40" />
            </motion.div>
          </div>

          {/* BOTTOM BAR: 2s Progress */}
          <div className="relative z-10 space-y-2 font-mono text-xs text-neutral-500">
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-neutral-400 tracking-wider">
                INITIALIZING ENVIRONMENT
              </span>
              <span className="text-purple-300 font-bold">{progress}%</span>
            </div>

            <div className="w-full h-[2px] bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-purple-500 to-cyan-400"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.05 }}
              />
            </div>

            <div className="flex justify-between items-center text-[9px] text-neutral-600">
              <span>REACT 18 • NODE.JS • MONGODB</span>
              <span>READY</span>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
