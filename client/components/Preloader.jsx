import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// 12 Slim, compact columns for refined shutter box animation
const NUM_COLUMNS = 12;

export default function Preloader({
  onComplete,
  progressDuration = 2000 // 2.0s wait & progress
}) {
  const [progress, setProgress] = useState(0);
  const [isRevealing, setIsRevealing] = useState(false);

  useEffect(() => {
    // 0 to 100% Counter over 2.0s
    const stepTime = progressDuration / 100;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, stepTime);

    // After 2.0s progress completes, trigger 2.0s shutter reveal transition (4.0s total)
    const timer = setTimeout(() => {
      triggerReveal();
    }, progressDuration);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [progressDuration]);

  const triggerReveal = () => {
    setIsRevealing(true);
    // 2.0s reveal transition completes -> unmount and reveal page
    setTimeout(() => {
      onComplete?.();
    }, 2000);
  };

  return (
    <AnimatePresence>
      {!isRevealing ? (
        // Phase 1: 2.0s Initial Loading Screen with Centered Typography
        <div className="fixed inset-0 z-[99999] pointer-events-auto flex flex-col justify-between select-none overflow-hidden bg-[#030108]">
          {/* Subtle Grid & Radial Glow */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-purple-600/20 rounded-full blur-[160px] pointer-events-none" />

          {/* Foreground Content */}
          <div className="relative z-10 h-full flex flex-col justify-between p-6 sm:p-12 text-white">
            {/* Top Bar */}
            <div className="flex items-center justify-between font-mono text-xs text-slate-400">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-purple-400 animate-ping shadow-[0_0_8px_#c084fc]" />
                <span className="tracking-widest uppercase text-white font-semibold">
                  SYSTEM // INITIALIZING
                </span>
              </div>

              <button
                type="button"
                onClick={triggerReveal}
                className="btn-ghost !px-3.5 !py-1 !text-xs font-mono tracking-wider uppercase text-slate-300 hover:text-white"
                aria-label="Skip preloader"
              >
                Skip ↗
              </button>
            </div>

            {/* Center: Refined Balanced Typography */}
            <div className="flex flex-col items-center justify-center text-center space-y-3 my-auto">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="space-y-2"
              >
                <h1
                  className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight uppercase text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-purple-300"
                  style={{
                    letterSpacing: "-0.03em",
                    textShadow: "0 0 35px rgba(168,85,247,0.3)"
                  }}
                >
                  RAHUL K
                </h1>

                <div className="flex items-center gap-3 sm:gap-4 justify-center">
                  <div className="h-[1px] w-6 sm:w-12 bg-gradient-to-r from-transparent to-purple-500/60" />
                  <span className="text-xs sm:text-sm font-mono tracking-[0.3em] uppercase text-purple-300 font-bold">
                    PORTFOLIO 2026
                  </span>
                  <div className="h-[1px] w-6 sm:w-12 bg-gradient-to-l from-transparent to-purple-500/60" />
                </div>
              </motion.div>
            </div>

            {/* Footer: 2.0s Monospace Counter & Fluid Line */}
            <div className="space-y-3 font-mono text-xs max-w-2xl mx-auto w-full">
              <div className="flex items-center justify-between text-slate-400">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  FULL STACK MERN ARCHITECT
                </span>
                <span className="text-xl sm:text-2xl font-black font-mono text-white tabular-nums tracking-tight">
                  {progress < 10 ? `0${progress}` : progress}%
                </span>
              </div>

              {/* Progress Line */}
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden backdrop-blur-md">
                <motion.div
                  className="h-full bg-gradient-to-r from-purple-500 via-violet-400 to-cyan-400 shadow-[0_0_20px_#a855f7]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        // Phase 2: 2.0s Staggered Shutter Box Transition (12 Slim Deep Dark Black-Violet Refined Columns)
        <div className="fixed inset-0 z-[99999] pointer-events-none flex h-full w-full select-none overflow-hidden">
          {[...Array(NUM_COLUMNS)].map((_, i) => (
            <motion.div
              key={i}
              className="h-full flex-1 relative bg-gradient-to-b from-[#110324] via-[#080112] to-[#020005] border-r border-purple-500/15 border-l border-white/[0.03] shadow-[inset_0_0_15px_rgba(168,85,247,0.15)] backdrop-blur-3xl overflow-hidden"
              initial={{ y: 0 }}
              animate={{ y: "-100%" }}
              transition={{
                duration: 1.15, // 1.15s slide
                ease: [0.76, 0, 0.24, 1],
                delay: i * 0.07 // 12 * 0.07s stagger = 0.84s + 1.15s = ~2.0s total open transition
              }}
            >
              {/* Soft, Subtle Sheen Accent */}
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.04)_0%,transparent_40%,rgba(168,85,247,0.08)_70%,transparent_100%)] opacity-40 pointer-events-none" />

              {/* Minimal Dark Violet Edge Line */}
              <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-purple-500/30 via-purple-500/10 to-transparent" />
            </motion.div>
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
