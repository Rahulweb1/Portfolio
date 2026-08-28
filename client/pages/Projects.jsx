import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiGithub, FiMaximize2, FiCpu, FiShoppingBag, FiMessageSquare, FiLayers, FiCheck } from "react-icons/fi";
import { SiHtml5, SiCss3, SiJavascript, SiReact, SiVite, SiNodedotjs, SiExpress, SiMongodb } from "react-icons/si";
import { TbCloud } from "react-icons/tb";
import TiltCard from "../components/TiltCard.jsx";
import Card3D from "../components/Card3D.jsx";
import MaskedHeading from "../components/MaskedHeading.jsx";
import ProjectCaseStudyModal from "../components/ProjectCaseStudyModal.jsx";
import MagneticButton from "../components/MagneticButton.jsx";

const projectList = [
  {
    id: "ecommerce",
    title: "E-Commerce Web Platform",
    category: "Full Stack MERN",
    featured: true,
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
  {
    id: "ai-chatbot",
    title: "Intelligent AI Assistant",
    category: "AI & Systems",
    featured: true,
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
    icons: [SiReact, FiMessageSquare, SiNodedotjs],
    demo: "#",
    github: "https://github.com/Rahulweb1",
    completion: "100%",
    mockup: (
      <div className="h-44 sm:h-52 w-full rounded-2xl bg-white/[0.02] border border-white/10 relative overflow-hidden flex items-center justify-center group-hover:border-purple-500/40 transition duration-500">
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
            <div className="text-[9px] font-mono text-slate-300 bg-white/5 p-2 rounded-lg border border-white/5">
              How do I optimize React re-renders in large state trees?
            </div>
            <div className="text-[9px] font-mono text-white bg-purple-500/10 p-2 rounded-lg ml-auto w-11/12 border border-purple-500/20 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-ping" />
              Use memoized selectors and isolate atomic leaf components...
            </div>
          </div>
          <div className="flex justify-between items-center text-[9px] font-mono text-slate-400">
            <span>Latency: 45ms</span>
            <span className="text-emerald-400">Voice Synthesis Ready</span>
          </div>
        </div>
      </div>
    )
  },
  {
    id: "weather-app",
    title: "Interactive Weather Intelligence",
    category: "Frontend & Utilities",
    featured: false,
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
      <div className="h-36 w-full rounded-xl bg-white/[0.02] border border-white/10 relative overflow-hidden flex items-center justify-center group-hover:border-purple-500/30 transition duration-300">
        <div className="flex items-center gap-4 relative z-10">
          <div className="p-3 rounded-2xl bg-[#05020c]/90 border border-purple-500/30 flex items-center justify-center shadow-lg group-hover:-translate-y-1 transition-transform duration-300">
            <TbCloud className="w-8 h-8 text-purple-400 animate-pulse" />
          </div>
          <div className="space-y-0.5">
            <p className="text-xl font-bold text-white tracking-tight">28°C</p>
            <p className="text-[10px] text-purple-300 uppercase font-mono tracking-wider">Live Sensor Data</p>
          </div>
        </div>
      </div>
    )
  },
  {
    id: "qr-generator",
    title: "Dynamic QR Generator PWA",
    category: "Frontend & Utilities",
    featured: false,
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
      <div className="h-36 w-full rounded-xl bg-white/[0.02] border border-white/10 relative overflow-hidden flex items-center justify-center group-hover:border-purple-500/30 transition duration-300">
        <div className="w-16 h-16 border border-white/20 rounded-lg p-1.5 bg-[#05020c]/90 flex flex-wrap gap-0.5 relative z-10 group-hover:scale-105 transition-transform duration-300">
          <div className="w-3 h-3 bg-purple-400 rounded-sm" />
          <div className="w-3 h-3 bg-transparent border border-white/40 rounded-sm" />
          <div className="w-3 h-3 bg-purple-400 rounded-sm" />
          <div className="w-3 h-3 bg-transparent border border-white/40 rounded-sm" />
          <div className="w-3 h-3 bg-white rounded-sm" />
          <div className="w-3 h-3 bg-transparent border border-white/40 rounded-sm" />
          <div className="w-3 h-3 bg-purple-400 rounded-sm" />
          <div className="w-3 h-3 bg-purple-400 rounded-sm" />
          <div className="absolute left-0 w-full h-[1px] bg-purple-400 shadow-[0_0_8px_#c084fc] animate-[bounce_2.5s_infinite]" />
        </div>
      </div>
    )
  },
  {
    id: "portfolio-craft",
    title: "Vanilla Crafted Portfolio",
    category: "Frontend & Utilities",
    featured: false,
    valueProp: "High-performance personal web showcase crafted in pure vanilla web technologies.",
    desc: "Personal portfolio showcasing projects, skills, and development journey. Custom-built with vanilla HTML/CSS/JS — no heavy frameworks, fully responsive layout.",
    problem: "Demonstrating mastery of fundamental DOM APIs, native layout algorithms, and zero-framework performance.",
    solution: "Engineered responsive CSS grid/flexbox layouts and lightweight vanilla DOM manipulation.",
    architecture: [
      "Native DOM: Zero runtime dependencies for instant first contentful paint.",
      "Semantic HTML5: Accessible markup with high contrast design tokens."
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    icons: [SiHtml5, SiCss3, SiJavascript],
    demo: "#",
    github: "https://github.com/Rahulweb1/Portfolio-main",
    completion: "100%",
    mockup: (
      <div className="h-36 w-full rounded-xl bg-white/[0.02] border border-white/10 relative overflow-hidden flex items-center justify-center group-hover:border-purple-500/30 transition duration-300">
        <div className="w-5/6 h-4/5 rounded-lg border border-white/10 bg-[#05020c]/90 p-2 space-y-1.5 relative z-10">
          <div className="flex gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
            <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
            <span className="w-1.5 h-1.5 rounded-full bg-purple-300" />
          </div>
          <div className="text-[8px] font-mono text-slate-400">&lt;div class="portfolio"&gt;</div>
          <div className="text-[8px] font-mono text-purple-300 pl-2">&lt;VanillaCraft /&gt;</div>
          <div className="text-[8px] font-mono text-slate-400">&lt;/div&gt;</div>
        </div>
      </div>
    )
  }
];

const categories = ["All Projects", "Full Stack MERN", "AI & Systems", "Frontend & Utilities"];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All Projects");
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);

  const filteredProjects = selectedCategory === "All Projects"
    ? projectList
    : projectList.filter((p) => p.category === selectedCategory);

  const featuredProjects = filteredProjects.filter((p) => p.featured);
  const secondaryProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <div className="space-y-16">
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

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2 pt-2">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all font-mono select-none ${
                isActive
                  ? "bg-white text-black font-bold shadow-[0_0_25px_rgba(255,255,255,0.35)] scale-105"
                  : "bg-white/5 text-slate-400 hover:text-white border border-white/10 hover:border-purple-500/40 backdrop-blur-md"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Featured Projects Grid */}
      {featuredProjects.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
            <h3 className="text-sm font-mono uppercase tracking-widest text-slate-400 font-bold">
              Featured Case Studies
            </h3>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {featuredProjects.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Card3D maxTilt={10} glareOpacity={0.2} className="h-full">
                  <div className="group flex flex-col h-full rounded-3xl border border-white/10 bg-[#05020c]/80 hover:border-purple-500/40 hover:bg-[#070312]/90 backdrop-blur-2xl p-6 sm:p-7 transition-all duration-300 shadow-2xl relative overflow-hidden">
                    {/* Visual Mockup */}
                    <div className="mb-5">
                      {p.mockup}
                    </div>

                    {/* Metadata Header */}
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

                    {/* Title & Value Proposition */}
                    <h3 className="text-2xl font-bold text-white tracking-tight mb-2 group-hover:text-purple-300 transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-sm text-slate-300 font-light leading-relaxed mb-4 flex-grow">
                      {p.valueProp}
                    </p>

                    {/* Architecture Bullet Highlight */}
                    <div className="p-3.5 rounded-2xl border border-white/10 bg-white/[0.02] mb-5 text-xs text-slate-300 font-mono space-y-1 backdrop-blur-md">
                      <div className="text-purple-400 font-semibold flex items-center gap-1.5">
                        <FiLayers className="text-purple-400" /> Key Engineering Focus:
                      </div>
                      <p className="text-slate-200 font-light">
                        {p.architecture[0]}
                      </p>
                    </div>

                    {/* Tech Badges */}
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

                    {/* Action Bar */}
                    <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                      <button
                        onClick={() => setActiveCaseStudy(p)}
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-purple-300 hover:text-purple-200 transition-colors group/btn"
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
        </div>
      )}

      {/* Secondary Projects Grid */}
      {secondaryProjects.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-purple-400/60" />
            <h3 className="text-sm font-mono uppercase tracking-widest text-slate-400 font-bold">
              Utilities & Experiments
            </h3>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {secondaryProjects.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card3D maxTilt={10} glareOpacity={0.2} className="h-full">
                  <div className="group flex flex-col h-full rounded-3xl border border-white/10 bg-[#05020c]/80 hover:border-purple-500/30 hover:bg-[#070312]/90 backdrop-blur-2xl p-5 transition-all duration-300 shadow-xl">
                    <div className="mb-4">
                      {p.mockup}
                    </div>

                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono px-3 py-1 rounded-full border border-white/10 bg-white/5 text-slate-300">
                        {p.category}
                      </span>
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-400 hover:text-purple-300 transition-colors"
                        title="GitHub"
                      >
                        <FiGithub className="h-4 w-4" />
                      </a>
                    </div>

                    <h4 className="text-lg font-bold text-white tracking-tight mb-1 group-hover:text-purple-300 transition-colors">
                      {p.title}
                    </h4>
                    <p className="text-xs text-slate-300 font-light leading-relaxed mb-4 flex-grow">
                      {p.desc}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="text-[9px] px-2.5 py-1 rounded-full border border-white/10 bg-white/5 text-slate-400 font-mono"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                      <button
                        onClick={() => setActiveCaseStudy(p)}
                        className="text-xs font-mono text-purple-300 hover:text-white flex items-center gap-1"
                      >
                        <FiMaximize2 className="h-3 w-3" /> Details
                      </button>
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs font-semibold text-white hover:text-purple-300 inline-flex items-center gap-1"
                      >
                        Source <FiExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </Card3D>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Case Study Modal */}
      {activeCaseStudy && (
        <ProjectCaseStudyModal
          project={activeCaseStudy}
          onClose={() => setActiveCaseStudy(null)}
        />
      )}
    </div>
  );
}
