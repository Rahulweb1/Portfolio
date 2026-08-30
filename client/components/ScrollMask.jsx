import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiLayers, FiEye, FiSliders, FiCpu } from "react-icons/fi";

const MASK_PRESETS = [
  { id: "circle", label: "Circle", getClip: (p) => `circle(${Math.max(15, p * 85)}% at 50% 50%)` },
  { id: "diamond", label: "Diamond", getClip: (p) => {
    const s = Math.max(10, p * 70);
    return `polygon(50% ${50 - s}%, ${50 + s}% 50%, 50% ${50 + s}%, ${50 - s}% 50%)`;
  }},
  { id: "pill", label: "Pill / Capsule", getClip: (p) => `inset(${Math.max(0, (1 - p) * 45)}% ${Math.max(0, (1 - p) * 30)}% round 9999px)` },
  { id: "horizontal", label: "Horizontal Shutter", getClip: (p) => `inset(0% ${Math.max(0, (1 - p) * 50)}% 0% ${Math.max(0, (1 - p) * 50)}%)` },
  { id: "polygon", label: "Octagon", getClip: (p) => {
    const s = Math.max(10, p * 50);
    return `polygon(${50 - s}% 0%, ${50 + s}% 0%, 100% ${50 - s}%, 100% ${50 + s}%, ${50 + s}% 100%, ${50 - s}% 100%, 0% ${50 + s}%, 0% ${50 - s}%)`;
  }},
  { id: "star", label: "4-Point Star", getClip: (p) => {
    const s = Math.max(8, p * 50);
    const i = s * 0.35;
    return `polygon(50% ${50 - s}%, ${50 + i}% ${50 - i}%, ${50 + s}% 50%, ${50 + i}% ${50 + i}%, 50% ${50 + s}%, ${50 - i}% ${50 + i}%, ${50 - s}% 50%, ${50 - i}% ${50 - i}%)`;
  }},
];

export default function ScrollMask({
  src = "/projects.mp4",
  title = "Core Engineering Craftsmanship",
  subtitle = "Interactive Full-Stack Architecture",
  tags = ["React.js", "JavaScript", "Node.js", "MongoDB", "Tailwind CSS"],
  className = ""
}) {
  const containerRef = useRef(null);
  const [selectedShape, setSelectedShape] = useState("circle");
  const [interactiveProgress, setInteractiveProgress] = useState(0.85);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Calculate dynamic expansion based on scroll
  const scrollClipProgress = useTransform(scrollYProgress, [0.15, 0.65], [0.2, 1.0]);

  // Current preset mask calculation
  const activePreset = MASK_PRESETS.find((m) => m.id === selectedShape) || MASK_PRESETS[0];

  return (
    <div ref={containerRef} className={`relative rounded-3xl border border-white/10 bg-[#05020c]/90 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl space-y-6 overflow-hidden ${className}`}>
      
      {/* Top Controls Header: Mask Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5 relative z-20">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 font-semibold flex items-center gap-1.5">
              <FiEye className="text-purple-400" />
              Scroll Mask Reveal (6-Way Engine)
            </span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">{title}</h3>
          <p className="text-xs text-slate-400 font-mono mt-0.5">{subtitle}</p>
        </div>

        {/* 6-Way Shape Switcher Pills */}
        <div className="flex flex-wrap items-center gap-1.5 bg-[#080315]/90 p-1.5 rounded-2xl border border-white/10">
          {MASK_PRESETS.map((preset) => {
            const isActive = selectedShape === preset.id;
            return (
              <button
                type="button"
                key={preset.id}
                onClick={() => setSelectedShape(preset.id)}
                className={`px-3 py-1 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer select-none ${
                  isActive
                    ? "bg-white text-black font-bold shadow-[0_0_15px_rgba(255,255,255,0.4)] scale-105"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Mask Display Window */}
      <div className="relative h-72 sm:h-96 w-full rounded-2xl overflow-hidden border border-white/10 bg-[#030108] group">
        
        {/* Background Visual Layer */}
        <div className="absolute inset-0 z-0">
          <video
            src={src}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-25 filter blur-sm scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030108] via-transparent to-[#030108]/80" />
        </div>

        {/* Dynamic Foreground Scroll Mask */}
        <motion.div
          className="absolute inset-0 z-10 overflow-hidden flex items-center justify-center"
          style={{
            clipPath: activePreset.getClip(interactiveProgress)
          }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <video
            src={src}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover scale-100 filter brightness-110 contrast-110 shadow-2xl"
          />
          
          {/* Internal Glow Outline */}
          <div className="absolute inset-0 bg-purple-900/10 pointer-events-none" />
        </motion.div>

        {/* HUD Info Overlay */}
        <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl border border-white/15 bg-[#05020c]/85 backdrop-blur-xl shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-purple-500/20 border border-purple-500/40 text-purple-300">
              <FiCpu className="h-4 w-4" />
            </div>
            <div>
              <span className="text-xs font-mono font-bold text-white block">Active Mask Mode: {activePreset.label}</span>
              <span className="text-xs font-mono text-purple-300">Scroll position drives dynamic mask geometry</span>
            </div>
          </div>

          {/* Quick interactive slider */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-slate-400">Expansion:</span>
            <input
              type="range"
              min="0.2"
              max="1.0"
              step="0.01"
              value={interactiveProgress}
              onChange={(e) => setInteractiveProgress(parseFloat(e.target.value))}
              className="w-24 sm:w-32 accent-purple-400 cursor-pointer"
              aria-label="Mask expansion slider"
            />
            <span className="text-xs font-mono text-purple-300 w-10 text-right">
              {Math.round(interactiveProgress * 100)}%
            </span>
          </div>
        </div>
      </div>

      {/* Tech Badges Footer */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <div className="flex flex-wrap gap-2">
          {tags.map((t) => (
            <span key={t} className="text-xs font-mono px-3 py-1 rounded-full border border-white/10 bg-white/5 text-slate-300">
              {t}
            </span>
          ))}
        </div>

        <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-purple-400 shadow-[0_0_8px_#c084fc]" />
          React Bits Pro Component // Scroll Mask
        </span>
      </div>
    </div>
  );
}
