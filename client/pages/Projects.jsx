import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiExternalLink, 
  FiGithub, 
  FiMaximize2, 
  FiLayers, 
  FiSliders,
  FiGrid,
  FiArrowDown,
  FiCode,
  FiCpu
} from "react-icons/fi";
import { SiHtml5, SiCss as SiCss3, SiJavascript, SiReact, SiVite, SiNodedotjs, SiExpress, SiMongodb } from "react-icons/si";
import { TbCloud } from "react-icons/tb";
import Card3D from "../components/Card3D.jsx";
import MaskedHeading from "../components/MaskedHeading.jsx";
import ProjectCaseStudyModal from "../components/ProjectCaseStudyModal.jsx";
import ScrollStack, { ScrollStackItem } from "../components/ScrollStack.jsx";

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
      <div className="h-44 sm:h-52 w-full rounded-2xl bg-white/[0.02] border border-white/10 relative overflow-hidden flex items-center justify-center group-hover:border-purple-500/40 transition duration-500">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.18),transparent_70%)]" />
        <div className="w-11/12 h-5/6 rounded-xl border border-white/15 bg-[#05020c]/95 p-3.5 space-y-2 relative z-10 flex flex-col justify-between shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
              <span className="text-xs font-mono text-purple-300 font-semibold">Web Performance: 100%</span>
            </div>
            <span className="text-xs font-mono text-slate-400">HTML5 • CSS3 • JavaScript</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-xs font-mono text-slate-400">Lighthouse</p>
              <p className="text-xs font-bold text-emerald-400">100 / 100</p>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-xs font-mono text-slate-400">Bundle Size</p>
              <p className="text-xs font-bold text-purple-300">12 KB</p>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-xs font-mono text-slate-400">Load Time</p>
              <p className="text-xs font-bold text-white">0.2s</p>
            </div>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-white/5 text-xs font-mono text-slate-400">
            <span>Architecture: Semantic Standards</span>
            <span className="text-purple-400 font-semibold">Production Ready</span>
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
      <div className="h-44 sm:h-52 w-full rounded-2xl bg-white/[0.02] border border-white/10 relative overflow-hidden flex items-center justify-center group-hover:border-purple-500/40 transition duration-500">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.18),transparent_70%)]" />
        <div className="w-11/12 h-5/6 rounded-xl border border-white/15 bg-[#05020c]/95 p-3.5 space-y-2 relative z-10 flex flex-col justify-between shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
              <span className="text-xs font-mono text-purple-300 font-semibold">Store API: 200 OK</span>
            </div>
            <span className="text-xs font-mono text-slate-400">Node.js + MongoDB</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-xs font-mono text-slate-400">Products</p>
              <p className="text-xs font-bold text-white">Dynamic</p>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-xs font-mono text-slate-400">Cart Sync</p>
              <p className="text-xs font-bold text-emerald-400">Real-time</p>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-xs font-mono text-slate-400">Database</p>
              <p className="text-xs font-bold text-purple-300">MongoDB</p>
            </div>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-white/5 text-xs font-mono text-slate-400">
            <span>Client State: Synchronized</span>
            <span className="text-purple-400 font-semibold">Active Session</span>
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
      <div className="h-44 sm:h-52 w-full rounded-2xl bg-white/[0.02] border border-white/10 relative overflow-hidden flex items-center justify-center group-hover:border-purple-500/40 transition duration-500">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.18),transparent_70%)]" />
        <div className="w-11/12 h-5/6 rounded-xl border border-white/15 bg-[#05020c]/95 p-3.5 space-y-2 relative z-10 flex flex-col justify-between shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse shadow-[0_0_8px_#38bdf8]" />
              <span className="text-xs font-mono text-purple-300 font-semibold">Sensor Grid: 200 OK</span>
            </div>
            <span className="text-xs font-mono text-slate-400">OpenWeather API</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-xs font-mono text-slate-400">Temperature</p>
              <p className="text-xs font-bold text-white">28°C</p>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-xs font-mono text-slate-400">Humidity</p>
              <p className="text-xs font-bold text-sky-400">64%</p>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-xs font-mono text-slate-400">Wind Speed</p>
              <p className="text-xs font-bold text-purple-300">12 km/h</p>
            </div>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-white/5 text-xs font-mono text-slate-400">
            <span>Location: Auto-Resolved GPS</span>
            <span className="text-purple-400 font-semibold">Live Telemetry</span>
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
      <div className="h-44 sm:h-52 w-full rounded-2xl bg-white/[0.02] border border-white/10 relative overflow-hidden flex items-center justify-center group-hover:border-purple-500/40 transition duration-500">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.18),transparent_70%)]" />
        <div className="w-11/12 h-5/6 rounded-xl border border-white/15 bg-[#05020c]/95 p-3.5 space-y-2 relative z-10 flex flex-col justify-between shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-purple-400 animate-pulse shadow-[0_0_8px_#c084fc]" />
              <span className="text-xs font-mono text-purple-300 font-semibold">QR Canvas: Ready</span>
            </div>
            <span className="text-xs font-mono text-slate-400">React + Vite PWA</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-xs font-mono text-slate-400">Export</p>
              <p className="text-xs font-bold text-white">PNG / SVG</p>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-xs font-mono text-slate-400">Rendering</p>
              <p className="text-xs font-bold text-emerald-400">Zero Network</p>
            </div>
            <div className="p-2 rounded-lg bg-white/5 border border-white/5 space-y-1">
              <p className="text-xs font-mono text-slate-400">PWA Mode</p>
              <p className="text-xs font-bold text-purple-300">Offline</p>
            </div>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-white/5 text-xs font-mono text-slate-400">
            <span>Matrix: Vector Canvas API</span>
            <span className="text-purple-400 font-semibold">Instant Export</span>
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
      <div className="h-44 sm:h-52 w-full rounded-2xl bg-white/[0.02] border border-white/10 relative overflow-hidden flex items-center justify-center group-hover:border-purple-500/40 transition duration-500">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.22),transparent_70%)]" />
        <div className="w-11/12 h-5/6 rounded-xl border border-white/15 bg-[#05020c]/95 p-3.5 space-y-2 relative z-10 flex flex-col justify-between shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-purple-400 animate-pulse shadow-[0_0_8px_#c084fc]" />
              <span className="text-xs font-mono text-purple-300 font-semibold">Stream Pipeline: Active</span>
            </div>
            <span className="text-xs font-mono text-slate-400">Context Window 4k</span>
          </div>
          <div className="space-y-1.5">
            <div className="text-xs font-mono text-slate-300 bg-white/5 p-2 rounded-lg border border-white/5 truncate">
              &gt; AI: Resilient state flow initialized.
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>Streaming token rate: 42 tps</span>
            </div>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-white/5 text-xs font-mono text-slate-400">
            <span>Voice: Web Speech API</span>
            <span className="text-purple-400 font-semibold">Multi-Modal</span>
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
  const [viewMode, setViewMode] = useState("stack"); // "stack" or "grid"

  const filteredProjects = selectedCategory === "All Projects"
    ? projectList
    : projectList.filter((p) => p.category === selectedCategory);

  return (
    <div className="space-y-10">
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
            const count = cat === "All Projects" 
              ? projectList.length 
              : projectList.filter((p) => p.category === cat).length;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all font-mono select-none cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? "bg-white text-black font-bold shadow-[0_0_20px_rgba(255,255,255,0.35)] scale-105"
                    : "bg-white/5 text-slate-400 hover:text-white border border-white/10 hover:border-purple-500/40 backdrop-blur-md"
                }`}
              >
                <span>{cat}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  isActive ? "bg-black/20 text-black font-bold" : "bg-white/10 text-slate-400"
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-[#05020c]/80 border border-white/10 p-1 rounded-full backdrop-blur-md">
            <button
              type="button"
              onClick={() => setViewMode("stack")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                viewMode === "stack"
                  ? "bg-purple-500/25 text-purple-200 border border-purple-500/40 font-bold shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                  : "text-slate-400 hover:text-white"
              }`}
              title="Interactive Scroll Stack View"
            >
              <FiSliders className="h-3.5 w-3.5" />
              <span>Scroll Stack</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                viewMode === "grid"
                  ? "bg-purple-500/25 text-purple-200 border border-purple-500/40 font-bold shadow-[0_0_15px_rgba(168,85,247,0.3)]"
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

      {/* Main Display: ScrollStack (React Bits) or Bento Grid */}
      {viewMode === "stack" ? (
        <div className="relative pt-2">
          {/* Subtle scroll down indicator banner */}
          <div className="flex items-center justify-between px-2 pb-4 text-xs font-mono text-slate-400">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-purple-400 animate-pulse shadow-[0_0_8px_#c084fc]" />
              <span className="text-purple-300 font-semibold">Scroll Down to Stack Cards</span>
            </div>
            <span className="text-slate-500">
              Showing {filteredProjects.length} Projects
            </span>
          </div>

          <ScrollStack
            key={selectedCategory}
            itemDistance={60}
            itemStackDistance={18}
            topOffset={88}
          >
            {filteredProjects.map((p, idx) => (
              <ScrollStackItem key={p.id}>
                <div className="group p-6 sm:p-8 lg:p-10 relative overflow-hidden">
                  {/* Ambient Background Aura */}
                  <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none group-hover:bg-purple-600/20 transition-all duration-500" />

                  <div className="grid lg:grid-cols-12 gap-8 items-center relative z-10">
                    
                    {/* Left Column: Details & Tech */}
                    <div className="lg:col-span-6 space-y-5">
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 font-semibold">
                            {p.category}
                          </span>
                          <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#34d399]" />
                            Verified Build
                          </span>
                        </div>
                        <span className="text-xs font-mono text-purple-300/80 font-bold bg-white/5 px-2.5 py-1 rounded-full border border-white/10">
                          0{idx + 1} // 0{filteredProjects.length}
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight group-hover:text-purple-300 transition-colors">
                        {p.title}
                      </h3>

                      <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                        {p.valueProp}
                      </p>

                      <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] text-xs font-mono space-y-1.5">
                        <div className="text-purple-400 font-semibold flex items-center gap-1.5">
                          <FiLayers className="text-purple-400" /> Architectural Pillar:
                        </div>
                        <p className="text-slate-200 font-light leading-relaxed">
                          {p.architecture[0]}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {p.tech.map((t) => (
                          <span
                            key={t}
                            className="text-xs px-3 py-1 rounded-full border border-white/10 bg-white/5 text-slate-300 font-mono hover:border-purple-500/30 transition-colors"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Action Bar: Unified Grouping */}
                      <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setActiveCaseStudy(p)}
                          className="btn-secondary !text-xs"
                        >
                          <FiMaximize2 className="h-3.5 w-3.5 text-purple-300" />
                          <span>Inspect Architecture</span>
                        </button>

                        <a
                          href={p.github}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-icon"
                          title="View Repository"
                          aria-label="View Repository"
                        >
                          <FiGithub className="h-4 w-4" />
                        </a>

                        {p.demo && p.demo !== "#" && (
                          <a
                            href={p.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-primary !px-4 !py-2 !text-xs"
                          >
                            <span>Live Demo</span>
                            <FiExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Right Column: Live Mockup HUD Box */}
                    <div className="lg:col-span-6 flex flex-col justify-center">
                      <Card3D maxTilt={6} glareOpacity={0.2}>
                        <div className="p-4 sm:p-6 rounded-3xl border border-white/10 bg-[#070312]/95 shadow-2xl">
                          {p.mockup}
                        </div>
                      </Card3D>
                    </div>
                  </div>
                </div>
              </ScrollStackItem>
            ))}
          </ScrollStack>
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

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5 mt-auto">
                    <button
                      type="button"
                      onClick={() => setActiveCaseStudy(p)}
                      className="btn-secondary !text-xs !px-3.5 !py-2"
                    >
                      <FiMaximize2 className="h-3.5 w-3.5 text-purple-400" />
                      <span>Inspect</span>
                    </button>

                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-icon !p-2"
                      title="View Repository"
                      aria-label="View Repository"
                    >
                      <FiGithub className="h-4 w-4" />
                    </a>

                    {p.demo && p.demo !== "#" && (
                      <a
                        href={p.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary !px-3.5 !py-2 !text-xs"
                      >
                        <span>Demo</span>
                        <FiExternalLink className="h-3 w-3" />
                      </a>
                    )}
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
