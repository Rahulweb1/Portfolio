import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiExternalLink, 
  FiGithub, 
  FiMaximize2, 
  FiLayers, 
  FiChevronLeft, 
  FiChevronRight,
  FiSliders,
  FiGrid,
  FiPlay,
  FiPause
} from "react-icons/fi";
import { SiHtml5, SiCss3, SiJavascript, SiReact, SiVite, SiNodedotjs, SiExpress, SiMongodb } from "react-icons/si";
import { TbCloud } from "react-icons/tb";
import Card3D from "../components/Card3D.jsx";
import MaskedHeading from "../components/MaskedHeading.jsx";
import ProjectCaseStudyModal from "../components/ProjectCaseStudyModal.jsx";

const projectList = [
  // 1st: Developer Web Showcase
  {
    id: "portfolio-craft",
    title: "Developer Web Showcase",
    category: "Frontend Engineering",
    valueProp: "A lightweight, responsive web application engineered with semantic HTML5, CSS3, and JavaScript for maximum speed and clean UI design.",
    desc: "A modern, responsive portfolio engineered to present technical projects, core engineering skills, and development journey. Built using clean modular architecture, semantic HTML5 structure, and mobile-first CSS styling.",
    problem: "Delivering an ultra-fast, accessible user experience across all screen sizes while maintaining high visual polish.",
    solution: "Engineered clean responsive CSS grid/flexbox layouts and lightweight modular JavaScript with sub-second initial paint times.",
    architecture: [
      "Semantic DOM: Clean, accessible markup optimized for search engines and screen readers.",
      "Responsive Layouts: Mobile-first CSS flexbox and grid layouts for seamless multi-device compatibility.",
      "Asset Optimization: Minified assets and lightweight styling for instant First Contentful Paint & 100% Lighthouse score."
    ],
    tech: ["HTML5", "CSS3", "JavaScript ES6+", "Responsive Design"],
    icons: [SiHtml5, SiCss3, SiJavascript],
    demo: "#",
    github: "https://github.com/Rahulweb1/Portfolio-main",
    completion: "100%",
    mockup: (
      <div className="h-44 sm:h-48 w-full rounded-2xl bg-white/[0.02] border border-white/10 relative overflow-hidden flex items-center justify-center group-hover:border-purple-500/40 transition duration-500">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.15),transparent_70%)]" />
        <div className="w-11/12 h-5/6 rounded-xl border border-white/15 bg-[#05020c]/95 p-3 space-y-2 relative z-10 flex flex-col justify-between shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
              <span className="text-[10px] font-mono text-purple-300 font-semibold">Web Performance: Optimal (100%)</span>
            </div>
            <span className="text-[9px] font-mono text-slate-400">HTML5 • CSS3 • JavaScript</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-[8px] font-mono text-slate-400">Lighthouse</p>
              <p className="text-xs font-bold text-emerald-400">100 / 100</p>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-[8px] font-mono text-slate-400">Bundle Size</p>
              <p className="text-xs font-bold text-purple-300">12 KB</p>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-[8px] font-mono text-slate-400">Load Time</p>
              <p className="text-xs font-bold text-white">0.2s</p>
            </div>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[9px] font-mono text-slate-400">
            <span>Architecture: Semantic Standards</span>
            <span className="text-purple-400">Production Ready</span>
          </div>
        </div>
      </div>
    )
  },
  // 2nd: E-Commerce Web Platform
  {
    id: "ecommerce",
    title: "E-Commerce Web Platform",
    category: "Full Stack MERN",
    valueProp: "Full stack production-grade shopping ecosystem with real-time cart persistence and RESTful product management.",
    desc: "A responsive e-commerce web platform engineered using React for smooth customer browsing, dynamic catalog search, cart operations, and checkout. Backed by Node.js, Express REST endpoints, and MongoDB.",
    problem: "Balancing client-side rendering speed with secure inventory state, schema validations, and responsive mobile checkout UX.",
    solution: "Structured a clean MVC REST API in Node.js/Express, indexed MongoDB product collections, and built an optimized React state pipeline for instant cart operations without unnecessary re-renders.",
    architecture: [
      "Client Layer: Component-driven React UI with responsive Tailwind layouts & state cache.",
      "API Layer: Express.js REST API with structured routing, request validators, and error middleware.",
      "Database Layer: MongoDB document schema with indexing for fast querying and cart transactions."
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Tailwind CSS"],
    icons: [SiReact, SiNodedotjs, SiExpress, SiMongodb],
    demo: "#",
    github: "https://github.com/Rahulweb1",
    completion: "100%",
    mockup: (
      <div className="h-44 sm:h-48 w-full rounded-2xl bg-white/[0.02] border border-white/10 relative overflow-hidden flex items-center justify-center group-hover:border-purple-500/40 transition duration-500">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.15),transparent_70%)]" />
        <div className="w-11/12 h-5/6 rounded-xl border border-white/15 bg-[#05020c]/95 p-3 space-y-2 relative z-10 flex flex-col justify-between shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
              <span className="text-[10px] font-mono text-purple-300 font-semibold">Store API Status: Online (200 OK)</span>
            </div>
            <span className="text-[9px] font-mono text-slate-400">Node.js + MongoDB</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-[8px] font-mono text-slate-400">Products</p>
              <p className="text-xs font-bold text-white">Dynamic</p>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-[8px] font-mono text-slate-400">Cart Sync</p>
              <p className="text-xs font-bold text-emerald-400">Real-time</p>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-[8px] font-mono text-slate-400">Database</p>
              <p className="text-xs font-bold text-purple-300">MongoDB</p>
            </div>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[9px] font-mono text-slate-400">
            <span>Client State: Synchronized</span>
            <span className="text-purple-400">Active Session</span>
          </div>
        </div>
      </div>
    )
  },
  // 3rd: Interactive Weather Intelligence
  {
    id: "weather-app",
    title: "Interactive Weather Intelligence",
    category: "Frontend Engineering",
    valueProp: "Real-time global meteorological dashboard with geolocation lookup and dynamic climatic UI states.",
    desc: "An interactive weather application using OpenWeatherMap API. Features real-time temperature, humidity, wind velocity, and condition-reactive visuals across all devices.",
    problem: "Handling fluctuating external API payloads gracefully while preventing UI layout shifts.",
    solution: "Designed defensive payload parsers, skeleton loaders, and responsive vector visualizers.",
    architecture: [
      "Geolocation Resolver: Browser GPS with fallback manual coordinate query.",
      "Atmospheric Cache: In-memory store preventing redundant API requests.",
      "Adaptive UI: Climate-reactive icon render engine."
    ],
    tech: ["React.js", "OpenWeather API", "Tailwind CSS", "Geolocation"],
    icons: [SiReact, TbCloud],
    demo: "#",
    github: "https://github.com/Rahulweb1",
    completion: "100%",
    mockup: (
      <div className="h-44 sm:h-48 w-full rounded-2xl bg-white/[0.02] border border-white/10 relative overflow-hidden flex items-center justify-center group-hover:border-purple-500/40 transition duration-500">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.15),transparent_70%)]" />
        <div className="w-11/12 h-5/6 rounded-xl border border-white/15 bg-[#05020c]/95 p-3 space-y-2 relative z-10 flex flex-col justify-between shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse shadow-[0_0_8px_#38bdf8]" />
              <span className="text-[10px] font-mono text-purple-300 font-semibold">Sensor Grid: Connected (200 OK)</span>
            </div>
            <span className="text-[9px] font-mono text-slate-400">OpenWeather API</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-[8px] font-mono text-slate-400">Temperature</p>
              <p className="text-xs font-bold text-white">28°C</p>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-[8px] font-mono text-slate-400">Humidity</p>
              <p className="text-xs font-bold text-sky-400">64%</p>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-[8px] font-mono text-slate-400">Wind Speed</p>
              <p className="text-xs font-bold text-purple-300">12 km/h</p>
            </div>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[9px] font-mono text-slate-400">
            <span>Location: Auto-Resolved GPS</span>
            <span className="text-purple-400">Live Telemetry</span>
          </div>
        </div>
      </div>
    )
  },
  // 4th: Dynamic QR Generator PWA
  {
    id: "qr-generator",
    title: "Dynamic QR Generator PWA",
    category: "Frontend Engineering",
    valueProp: "High-speed instant client-side QR generation engine with custom resolution scaling and PNG export.",
    desc: "Generates custom QR codes instantly with adjustable dimensions and one-click export. Lightweight PWA-ready app with clean minimal UI built in React + Vite.",
    problem: "Generating vector-accurate QR codes on-device without relying on third-party server generation.",
    solution: "Leveraged client-side canvas rendering pipelines with custom color matrix algorithms and zero network dependencies.",
    architecture: [
      "Canvas Engine: Local vector rendering with customizable error correction levels.",
      "PWA Manifest: Service worker cache enabling full offline QR encoding."
    ],
    tech: ["React.js", "Vite", "PWA", "Canvas API"],
    icons: [SiReact, SiVite],
    demo: "#",
    github: "https://github.com/Rahulweb1",
    completion: "100%",
    mockup: (
      <div className="h-44 sm:h-48 w-full rounded-2xl bg-white/[0.02] border border-white/10 relative overflow-hidden flex items-center justify-center group-hover:border-purple-500/40 transition duration-500">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.15),transparent_70%)]" />
        <div className="w-11/12 h-5/6 rounded-xl border border-white/15 bg-[#05020c]/95 p-3 space-y-2 relative z-10 flex flex-col justify-between shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-purple-400 animate-pulse shadow-[0_0_8px_#c084fc]" />
              <span className="text-[10px] font-mono text-purple-300 font-semibold">QR Canvas Engine: Ready</span>
            </div>
            <span className="text-[9px] font-mono text-slate-400">React + Vite PWA</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-[8px] font-mono text-slate-400">Export</p>
              <p className="text-xs font-bold text-white">PNG / SVG</p>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-[8px] font-mono text-slate-400">Rendering</p>
              <p className="text-xs font-bold text-emerald-400">Zero Network</p>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-[8px] font-mono text-slate-400">PWA Mode</p>
              <p className="text-xs font-bold text-purple-300">Offline</p>
            </div>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-white/5 text-[9px] font-mono text-slate-400">
            <span>Matrix: Vector Canvas API</span>
            <span className="text-purple-400">Instant Export</span>
          </div>
        </div>
      </div>
    )
  },
  // 5th: Intelligent AI Assistant
  {
    id: "ai-chatbot",
    title: "Intelligent AI Assistant",
    category: "AI & Systems",
    valueProp: "Context-aware conversational AI assistant with streaming responses, voice synthesis, and chat history.",
    desc: "Engineered an intelligent conversational AI agent integrating dynamic AI APIs, message chunk streaming, audio interactions, and contextual memory.",
    problem: "Achieving zero-delay perception during heavy AI model token streaming while preserving clean conversation threads on mobile screens.",
    solution: "Implemented asynchronous streaming response buffers, optimistic UI updates, local cache persistence, and voice API integration for natural multi-modal conversations.",
    architecture: [
      "Stream Consumer: Event-driven chunk parser providing character-by-character real-time rendering.",
      "Context Manager: Token-budgeted chat memory for multi-turn conversational accuracy.",
      "Multi-modal Voice: Web Speech API synthesis pipeline for hands-free audio assistance."
    ],
    tech: ["React.js", "AI APIs", "Node.js", "Streaming", "Web Speech API"],
    icons: [SiReact, SiNodedotjs],
    demo: "#",
    github: "https://github.com/Rahulweb1",
    completion: "100%",
    mockup: (
      <div className="h-44 sm:h-48 w-full rounded-2xl bg-white/[0.02] border border-white/10 relative overflow-hidden flex items-center justify-center group-hover:border-purple-500/40 transition duration-500">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.18),transparent_70%)]" />
        <div className="w-11/12 h-5/6 rounded-xl border border-white/15 bg-[#05020c]/95 p-3 space-y-2 relative z-10 flex flex-col justify-between shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-purple-400 animate-pulse shadow-[0_0_8px_#c084fc]" />
              <span className="text-[10px] font-mono text-purple-300 font-semibold">Stream Pipeline: Active</span>
            </div>
            <span className="text-[9px] font-mono text-slate-400">Context Window 4k</span>
          </div>
          <div className="space-y-1.5">
            <div className="text-[9px] font-mono text-slate-300 bg-white/5 p-2 rounded-lg border border-white/5 truncate">
              How do I optimize React re-renders in large state trees?
            </div>
            <div className="text-[9px] font-mono text-white bg-purple-500/10 p-2 rounded-lg ml-auto w-11/12 border border-purple-500/20 flex items-center gap-1.5 truncate">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-ping flex-shrink-0" />
              <span className="truncate">Use memoized selectors and isolate atomic leaf components...</span>
            </div>
          </div>
          <div className="flex justify-between items-center text-[9px] font-mono text-slate-400">
            <span>Latency: 45ms</span>
            <span className="text-emerald-400">Voice Synthesis Ready</span>
          </div>
        </div>
      </div>
    )
  }
];

const categories = ["All Projects", "Frontend Engineering", "Full Stack MERN", "AI & Systems"];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All Projects");
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);
  const [viewMode, setViewMode] = useState("slider"); // "slider" or "grid"
  const [activeSlide, setActiveSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const filteredProjects = selectedCategory === "All Projects"
    ? projectList
    : projectList.filter((p) => p.category === selectedCategory);

  // Keep activeSlide within bounds when category changes
  useEffect(() => {
    setActiveSlide(0);
  }, [selectedCategory]);

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % filteredProjects.length);
  };

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  // ── Automatic Slide Transition (Autoplay every 3.0s continuous loop 1->5->1) ──
  useEffect(() => {
    if (viewMode !== "slider" || !isAutoPlay || isHovered || filteredProjects.length <= 1) return;

    const interval = setInterval(() => {
      handleNext();
    }, 3000);

    return () => clearInterval(interval);
  }, [viewMode, isAutoPlay, isHovered, activeSlide, filteredProjects.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (viewMode !== "slider") return;
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [viewMode, filteredProjects.length]);

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <div className="pill-badge">
          <span className="pill-badge-tag">PORTFOLIO</span>
          <span className="text-xs font-mono font-semibold text-purple-200 tracking-wide">
            Featured Case Studies • Production Builds
          </span>
        </div>

        <div className="w-full">
          <MaskedHeading 
            text="Projects" 
            tag="h2"
            mediaType="video"
            src="/projects.mp4"
            blur={3}
            fillScale={1.35}
            objectPosition="left 20%"
            parallax={20}
            reveal="rise"
            trigger="view"
            drift={14}
            brightness={1.25}
            saturation={1.4}
            duration={1.1}
            stagger={0.09}
            align="left"
            weight={800}
            tracking={-0.03}
            lineHeight={1.06}
            textScale={0.075}
          />
        </div>
        <p className="text-slate-300 max-w-2xl text-lg leading-relaxed font-light">
          Real-world applications engineered with modern frontend craftsmanship, robust backend architectures, and production-tested API integrations.
        </p>
      </div>

      {/* Controls Bar: Category Filter Pills + View Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all font-mono select-none cursor-pointer ${
                  isActive
                    ? "bg-white text-black font-bold shadow-[0_0_20px_rgba(255,255,255,0.35)] scale-105"
                    : "bg-white/5 text-slate-400 hover:text-white border border-white/10 hover:border-purple-500/40 backdrop-blur-md"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* View Mode Switcher + AutoPlay Toggle */}
        <div className="flex items-center gap-2">
          {viewMode === "slider" && (
            <button
              type="button"
              onClick={() => setIsAutoPlay((v) => !v)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border transition-all cursor-pointer ${
                isAutoPlay
                  ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.2)]"
                  : "bg-white/5 border-white/10 text-slate-400 hover:text-white"
              }`}
              title={isAutoPlay ? "Autoplay Active (Click to Pause)" : "Autoplay Paused (Click to Play)"}
            >
              {isAutoPlay ? <FiPause className="h-3 w-3" /> : <FiPlay className="h-3 w-3" />}
              <span>{isAutoPlay ? "Auto-Play On" : "Auto-Play Off"}</span>
            </button>
          )}

          <div className="flex items-center gap-1 bg-[#05020c]/80 border border-white/10 p-1 rounded-full backdrop-blur-md">
            <button
              type="button"
              onClick={() => setViewMode("slider")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer ${
                viewMode === "slider"
                  ? "bg-purple-500/20 text-purple-300 border border-purple-500/40 font-bold shadow-[0_0_12px_rgba(168,85,247,0.25)]"
                  : "text-slate-400 hover:text-white"
              }`}
              title="Interactive Auto Slider View"
            >
              <FiSliders className="h-3.5 w-3.5" />
              <span>Slider</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono transition-all cursor-pointer ${
                viewMode === "grid"
                  ? "bg-purple-500/20 text-purple-300 border border-purple-500/40 font-bold shadow-[0_0_12px_rgba(168,85,247,0.25)]"
                  : "text-slate-400 hover:text-white"
              }`}
              title="Bento Grid Overview"
            >
              <FiGrid className="h-3.5 w-3.5" />
              <span>Grid</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Display: Interactive Slider or Bento Grid */}
      {viewMode === "slider" ? (
        <div 
          className="relative space-y-6"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Active Featured Project Hero Card with Auto-Slide */}
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#05020c]/90 backdrop-blur-2xl p-6 sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.12),transparent_60%)] pointer-events-none" />

            {/* Top AutoPlay Dynamic Progress Bar */}
            {isAutoPlay && !isHovered && (
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-white/5 overflow-hidden">
                <motion.div
                  key={activeSlide}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 3.0, ease: "linear" }}
                  className="h-full bg-gradient-to-r from-purple-500 via-cyan-400 to-emerald-400"
                />
              </div>
            )}

            <AnimatePresence mode="wait">
              {filteredProjects[activeSlide] && (
                <motion.div
                  key={filteredProjects[activeSlide].id}
                  initial={{ opacity: 0, x: 25 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -25 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="grid lg:grid-cols-12 gap-8 items-center relative z-10"
                >
                  {/* Left Column: Details & Tech */}
                  <div className="lg:col-span-6 space-y-5">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 font-semibold">
                          {filteredProjects[activeSlide].category}
                        </span>
                        <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
                          Verified Build
                        </span>
                      </div>
                      <span className="text-xs font-mono text-slate-400">
                        0{activeSlide + 1} // 0{filteredProjects.length}
                      </span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                      {filteredProjects[activeSlide].title}
                    </h3>

                    <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                      {filteredProjects[activeSlide].valueProp}
                    </p>

                    <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] text-xs font-mono space-y-1.5">
                      <div className="text-purple-400 font-semibold flex items-center gap-1.5">
                        <FiLayers className="text-purple-400" /> Architectural Pillar:
                      </div>
                      <p className="text-slate-200 font-light leading-relaxed">
                        {filteredProjects[activeSlide].architecture[0]}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {filteredProjects[activeSlide].tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs px-3 py-1 rounded-full border border-white/10 bg-white/5 text-slate-300 font-mono"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action Bar */}
                    <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveCaseStudy(filteredProjects[activeSlide])}
                        className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-purple-500/40 bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 text-xs font-mono font-semibold transition-all cursor-pointer shadow-[0_0_15px_rgba(168,85,247,0.15)]"
                      >
                        <FiMaximize2 className="h-3.5 w-3.5" />
                        <span>Inspect Architecture</span>
                      </button>

                      <div className="flex items-center gap-3">
                        <a
                          href={filteredProjects[activeSlide].github}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2.5 rounded-full border border-white/10 bg-white/5 hover:border-purple-500/40 hover:bg-white/15 text-slate-300 hover:text-white transition-all"
                          title="View Repository"
                        >
                          <FiGithub className="h-4 w-4" />
                        </a>
                        {filteredProjects[activeSlide].demo && filteredProjects[activeSlide].demo !== "#" && (
                          <a
                            href={filteredProjects[activeSlide].demo}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black text-xs font-bold hover:bg-purple-50 transition-all shadow-[0_0_20px_rgba(255,255,255,0.25)]"
                          >
                            <span>Live Demo</span>
                            <FiExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Live Mockup Box */}
                  <div className="lg:col-span-6 flex flex-col justify-center">
                    <Card3D maxTilt={6} glareOpacity={0.25}>
                      <div className="p-4 sm:p-6 rounded-3xl border border-white/10 bg-[#070312]/90 shadow-2xl">
                        {filteredProjects[activeSlide].mockup}
                      </div>
                    </Card3D>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Slider Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-2">
            <div className="flex items-center gap-2">
              {filteredProjects.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2.5 transition-all rounded-full cursor-pointer ${
                    activeSlide === idx
                      ? "w-8 bg-purple-400 shadow-[0_0_12px_#c084fc]"
                      : "w-2.5 bg-white/20 hover:bg-white/50"
                  }`}
                  title={p.title}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                className="p-2.5 rounded-full border border-white/10 bg-white/5 hover:border-purple-500/40 hover:bg-white/10 text-white transition-all cursor-pointer"
                aria-label="Previous Project"
              >
                <FiChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="p-2.5 rounded-full border border-white/10 bg-white/5 hover:border-purple-500/40 hover:bg-white/10 text-white transition-all cursor-pointer"
                aria-label="Next Project"
              >
                <FiChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Bento Grid View */
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-2">
          {filteredProjects.map((p) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex"
            >
              <Card3D maxTilt={6} glareOpacity={0.22} className="w-full flex">
                <div className="group flex flex-col justify-between w-full h-full rounded-3xl border border-white/10 bg-[#05020c]/90 hover:border-purple-500/40 hover:bg-[#070312]/95 backdrop-blur-2xl p-6 sm:p-7 transition-all duration-300 shadow-2xl relative overflow-hidden">
                  <div className="mb-5">{p.mockup}</div>

                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300">
                        {p.category}
                      </span>
                      <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
                        Verified Build
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      {p.icons.map((Icon, idx) => (
                        <Icon key={idx} className="h-4 w-4 text-slate-300 group-hover:text-purple-400 transition-colors" />
                      ))}
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-white tracking-tight mb-2 group-hover:text-purple-300 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-sm text-slate-300 font-light leading-relaxed mb-4 flex-grow">
                    {p.valueProp}
                  </p>

                  <div className="p-3.5 rounded-2xl border border-white/10 bg-white/[0.02] mb-5 text-xs text-slate-300 font-mono space-y-1 backdrop-blur-md">
                    <div className="text-purple-400 font-semibold flex items-center gap-1.5">
                      <FiLayers className="text-purple-400" /> Key Engineering Focus:
                    </div>
                    <p className="text-slate-200 font-light line-clamp-2">
                      {p.architecture[0]}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] px-2.5 py-1 rounded-full border border-white/10 bg-white/5 text-slate-300 font-mono hover:border-purple-500/30 transition-colors"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3 mt-auto">
                    <button
                      type="button"
                      onClick={() => setActiveCaseStudy(p)}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-purple-300 hover:text-purple-200 transition-colors group/btn cursor-pointer"
                    >
                      <FiMaximize2 className="h-3.5 w-3.5 group-hover/btn:scale-110 transition-transform text-purple-400" />
                      <span>Inspect Architecture</span>
                    </button>

                    <div className="flex items-center gap-3">
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-full border border-white/10 bg-white/5 hover:border-purple-500/30 hover:bg-white/15 text-slate-300 hover:text-white transition-all"
                        title="View Repository"
                      >
                        <FiGithub className="h-4 w-4" />
                      </a>
                      {p.demo && p.demo !== "#" && (
                        <a
                          href={p.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-black text-xs font-bold hover:bg-purple-50 transition-all shadow-[0_0_20px_rgba(255,255,255,0.25)]"
                        >
                          <span>Demo</span>
                          <FiExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </div>
      )}

      {/* Architecture Deep-Dive Modal */}
      <AnimatePresence>
        {activeCaseStudy && (
          <ProjectCaseStudyModal
            project={activeCaseStudy}
            onClose={() => setActiveCaseStudy(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
