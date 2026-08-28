import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiHexagon, FiCompass, FiCode, FiCpu, FiSend } from "react-icons/fi";

const chapters = [
  { id: "home", num: "01", title: "ARRIVAL", icon: FiCompass },
  { id: "about", num: "02", title: "ORIGIN", icon: FiHexagon },
  { id: "projects", num: "03", title: "BUILDS", icon: FiCode },
  { id: "engineering", num: "04", title: "TOPOLOGY", icon: FiCpu },
  { id: "contact", num: "05", title: "DISPATCH", icon: FiSend },
];

export default function ChapterNav() {
  const [activeChapter, setActiveChapter] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hoveredChapter, setHoveredChapter] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight || 1;
      const progress = Math.min(100, Math.max(0, Math.round((scrollY / docHeight) * 100)));
      setScrollProgress(progress);

      // Determine active chapter based on section positions
      const sectionElements = chapters.map((c) => ({
        id: c.id,
        el: document.getElementById(c.id),
      }));

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const { id, el } = sectionElements[i];
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            setActiveChapter(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleGlideToChapter = (id) => {
    if (window.__lenis) {
      window.__lenis.scrollTo(`#${id}`, { offset: -70, duration: 1.4 });
    } else {
      const el = document.getElementById(id);
      if (el) {
        const offset = 70;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = el.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        window.scrollTo({
          top: elementPosition - offset,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <aside 
      aria-label="3D Chapter Navigation"
      className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-3 select-none"
    >
      {/* Percentage HUD Gauge */}
      <div className="flex flex-col items-center mb-1">
        <span className="font-mono text-[9px] font-bold text-purple-300 tracking-wider">
          {String(scrollProgress).padStart(2, "0")}%
        </span>
      </div>

      {/* Laser Track Rail */}
      <div className="relative flex flex-col items-center py-2 px-1 rounded-full bg-white/[0.03] border border-white/10 backdrop-blur-2xl shadow-[0_0_30px_rgba(0,0,0,0.8)]">
        {/* Background Track Line */}
        <div className="absolute top-3 bottom-3 w-[1px] bg-white/10" />

        {/* Active Laser Fill Line */}
        <div
          className="absolute top-3 w-[2px] bg-gradient-to-b from-purple-400 via-violet-400 to-cyan-400 rounded-full transition-all duration-300 shadow-[0_0_12px_#c084fc]"
          style={{ height: `calc(${scrollProgress}% * 0.82)` }}
        />

        {/* Chapter Nodes */}
        <div className="relative flex flex-col gap-5 my-1 z-10">
          {chapters.map((chapter) => {
            const isActive = activeChapter === chapter.id;
            const Icon = chapter.icon;

            return (
              <div
                key={chapter.id}
                className="relative flex items-center justify-center"
                onMouseEnter={() => setHoveredChapter(chapter.id)}
                onMouseLeave={() => setHoveredChapter(null)}
              >
                {/* Clickable Node Button */}
                <button
                  onClick={() => handleGlideToChapter(chapter.id)}
                  aria-label={`Jump to Chapter ${chapter.num}: ${chapter.title}`}
                  className={`group relative flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 ${
                    isActive
                      ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.6)] scale-110"
                      : "bg-white/5 text-slate-400 hover:text-white hover:bg-purple-500/20 hover:scale-105"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />

                  {/* Active Pulsing Ring */}
                  {isActive && (
                    <span className="absolute -inset-1 rounded-full border border-purple-400/60 animate-ping pointer-events-none opacity-40" />
                  )}
                </button>

                {/* Floating Chapter Tooltip Label */}
                <AnimatePresence>
                  {hoveredChapter === chapter.id && (
                    <motion.div
                      initial={{ opacity: 0, x: -8, scale: 0.95 }}
                      animate={{ opacity: 1, x: -16, scale: 1 }}
                      exit={{ opacity: 0, x: -8, scale: 0.95 }}
                      transition={{ duration: 0.18 }}
                      className="absolute right-full mr-1 px-3 py-1.5 rounded-xl border border-white/15 bg-[#0a0518]/95 backdrop-blur-2xl shadow-[0_10px_30px_rgba(0,0,0,0.9)] flex items-center gap-2 whitespace-nowrap pointer-events-none"
                    >
                      <span className="font-mono text-[10px] font-bold text-purple-400">
                        {chapter.num}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-white tracking-widest uppercase">
                        {chapter.title}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
