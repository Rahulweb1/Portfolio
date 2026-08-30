import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiLayers, 
  FiTerminal, 
  FiCpu, 
  FiArrowRight, 
  FiCode, 
  FiDatabase,
  FiServer,
  FiExternalLink,
  FiPlay,
  FiCheck,
  FiCopy
} from "react-icons/fi";
import { 
  SiReact, 
  SiJavascript, 
  SiMongodb, 
  SiNodedotjs, 
  SiExpress,
  SiHtml5,
  SiCss as SiCss3,
  SiGithub,
  SiPostman
} from "react-icons/si";

const showcaseTabs = [
  {
    id: "architecture",
    tabLabel: "SYS_ARCH",
    title: "MERN Stack Blueprint",
    badge: "Production Ready",
    tagline: "Component-driven React UI backed by resilient Node.js services.",
    points: [
      { label: "Frontend", val: "React.js • Tailwind CSS • SPA Routing", icon: SiReact, color: "text-purple-400" },
      { label: "Backend API", val: "Node.js • Express REST Endpoints", icon: SiNodedotjs, color: "text-emerald-400" },
      { label: "Data Layer", val: "MongoDB Atlas • Document Collections", icon: SiMongodb, color: "text-emerald-400" },
    ],
    codeSnippet: `// System Architecture Topology
const DeveloperProfile = {
  developer: "Rahul K",
  qualification: "B.Tech IT (2026)",
  coreStack: ["React.js", "Node.js", "Express.js", "MongoDB"],
  systemHealth: "100% Operational",
  status: "Open for Opportunities"
};`
  },
  {
    id: "projects",
    tabLabel: "BUILDS",
    title: "Featured Case Studies",
    badge: "5 Projects",
    tagline: "Full stack e-commerce, AI assistants, meteorological engines, and utilities.",
    points: [
      { label: "E-Commerce", val: "MERN Store with Real-time Cart", icon: FiLayers, color: "text-purple-400" },
      { label: "AI Assistant", val: "Streaming API & Context Memory", icon: FiCpu, color: "text-purple-400" },
      { label: "Weather App", val: "OpenWeather Dynamic Visualizer", icon: FiServer, color: "text-purple-400" },
    ],
    codeSnippet: `// Verified Project Builds
const projects = [
  { name: "E-Commerce Platform", stack: "MERN", status: "Live" },
  { name: "Intelligent AI Assistant", stack: "React + AI", status: "Live" },
  { name: "Weather Intelligence", stack: "React + API", status: "Live" },
  { name: "QR Generator PWA", stack: "Vite + Canvas", status: "Live" }
];`
  },
  {
    id: "terminal",
    tabLabel: "TERMINAL",
    title: "Interactive Live Console",
    badge: "CLI v2.4",
    tagline: "Live developer environment runtime & build status.",
    points: [
      { label: "Runtime", val: "Node.js v24 • React 18 • Vite 7", icon: FiTerminal, color: "text-purple-300" },
      { label: "Repository", val: "github.com/Rahulweb1", icon: SiGithub, color: "text-white" },
      { label: "Verification", val: "B.Tech IT '26 • GPA: 7.00", icon: FiCode, color: "text-purple-400" },
    ],
    codeSnippet: `$ rahul-k --status
✔ System: React 18 + TailwindCSS 3 + WebGL
✔ Build Pipeline: Compiled in 572ms (0 errors)
✔ Availability: Ready for Hire (2026)`
  }
];

export default function HeroShowcaseBox({ onExploreProjects }) {
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveTabIdx((prev) => (prev + 1) % showcaseTabs.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isHovered]);

  const currentTab = showcaseTabs[activeTabIdx];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(currentTab.codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div 
      className="relative w-full max-w-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Radiant Glowing Ambient Aura */}
      <div className="absolute -inset-1.5 rounded-[2rem] bg-gradient-to-r from-purple-600/40 via-violet-500/30 to-indigo-600/40 blur-2xl opacity-75 group-hover:opacity-100 transition duration-700 pointer-events-none" />

      {/* Main Terminal Shell */}
      <div className="relative rounded-[1.75rem] border border-white/15 bg-gradient-to-b from-[#0a0518]/95 via-[#060210]/95 to-[#030108]/98 backdrop-blur-2xl p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-5 overflow-hidden">
        
        {/* Decorative corner light */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Top Window Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3.5 relative z-10">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red-500/80 inline-block shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/80 inline-block shadow-[0_0_8px_rgba(234,179,8,0.5)]" />
            <span className="h-3 w-3 rounded-full bg-emerald-500/80 inline-block shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            <span className="ml-2 text-xs font-mono text-purple-300 font-semibold flex items-center gap-1.5">
              <FiTerminal className="w-3.5 h-3.5 text-purple-400" />
              rahul-k.dev
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border border-purple-500/30 bg-purple-500/15 text-purple-200 shadow-[0_0_10px_rgba(168,85,247,0.2)]">
              {currentTab.badge}
            </span>
          </div>
        </div>

        {/* Tab Selection Header */}
        <div className="flex rounded-xl bg-white/[0.04] border border-white/10 p-1.5 gap-1.5 relative z-10" role="tablist" aria-label="Console System Views">
          {showcaseTabs.map((tab, idx) => {
            const isActive = idx === activeTabIdx;
            return (
              <button
                type="button"
                key={tab.id}
                onClick={() => setActiveTabIdx(idx)}
                role="tab"
                aria-selected={isActive}
                className={`flex-1 py-2 px-3 rounded-lg text-xs font-mono font-bold tracking-wider transition-all cursor-pointer select-none ${
                  isActive
                    ? "bg-white text-black shadow-[0_0_20px_rgba(255,255,255,0.3)] scale-[1.02]"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {tab.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Dynamic Tab Body */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="space-y-4 relative z-10"
          >
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-white tracking-tight">
                  {currentTab.title}
                </h3>
                <span className="text-xs font-mono text-purple-300">Live Status</span>
              </div>
              <p className="text-xs text-slate-300 font-light mt-0.5 leading-relaxed">
                {currentTab.tagline}
              </p>
            </div>

            {/* Architecture / Point List */}
            <div className="space-y-2">
              {currentTab.points.map((pt, i) => {
                const Icon = pt.icon;
                return (
                  <div 
                    key={i}
                    className="p-2.5 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-purple-500/10 hover:border-purple-500/30 flex items-center justify-between text-xs transition-all duration-200"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-white/5 border border-white/10">
                        <Icon className={`w-3.5 h-3.5 ${pt.color}`} />
                      </div>
                      <span className="font-semibold text-slate-200">{pt.label}</span>
                    </div>
                    <span className="font-mono text-xs text-purple-300 text-right whitespace-nowrap pl-2">
                      {pt.val}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Interactive Code / Live Terminal Box */}
            <div className="relative rounded-xl border border-white/10 bg-[#030108]/95 p-3.5 font-mono text-xs text-purple-200 overflow-x-auto shadow-inner">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10">
                <span className="text-xs font-mono text-slate-400">Terminal Output</span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="btn-ghost !px-2.5 !py-1 !text-xs text-slate-300 hover:text-white"
                  title="Copy snippet"
                  aria-label="Copy snippet"
                >
                  {copied ? <FiCheck className="w-3.5 h-3.5 text-emerald-400" /> : <FiCopy className="w-3.5 h-3.5 text-purple-400" />}
                  <span className={copied ? "text-emerald-400 font-bold" : "text-slate-300"}>
                    {copied ? "Copied" : "Copy"}
                  </span>
                </button>
              </div>
              <pre className="text-slate-300 whitespace-pre-wrap leading-relaxed text-xs">
                {currentTab.codeSnippet}
              </pre>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Action Footer */}
        <div className="pt-3 border-t border-white/10 flex items-center justify-between relative z-10">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
            <span className="text-xs font-mono text-slate-400">Environment Ready</span>
          </div>

          <button
            type="button"
            onClick={onExploreProjects}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-white hover:text-purple-300 transition-colors group cursor-pointer"
          >
            <span>Inspect Deliverables</span>
            <FiArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform text-purple-400" />
          </button>
        </div>
      </div>
    </div>
  );
}
