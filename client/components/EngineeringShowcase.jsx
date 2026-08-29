import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiLayers, FiDatabase, FiServer, FiShield, FiCode, FiZap, FiGitBranch, FiActivity } from "react-icons/fi";
import { SiReact, SiNodedotjs, SiExpress, SiMongodb, SiJavascript } from "react-icons/si";
import Card3D from "./Card3D.jsx";
import GlareHover from "./GlareHover.jsx";
import MaskedHeading from "./MaskedHeading.jsx";

const architecturalTiers = [
  {
    id: "frontend",
    title: "Client-Side Engineering",
    icon: SiReact,
    subtitle: "React.js • State Machines • Component-Driven Architecture",
    description: "Architecting responsive, decoupled UIs prioritizing low First Input Delay (FID), atomic component reusability, and clean reactive state stores.",
    highlights: [
      "Modular functional component trees with custom React hooks",
      "Tailwind utility architectures for sub-millisecond CSS parse times",
      "Defensive API consumption with graceful loading & error states",
      "Mobile-first responsive fluid grids with full viewport coverage"
    ],
    techList: ["React.js", "JavaScript ES6+", "HTML5 Semantic", "CSS3 / Tailwind", "Framer Motion"]
  },
  {
    id: "backend",
    title: "Server & API Topologies",
    icon: SiNodedotjs,
    subtitle: "Node.js • Express • RESTful Endpoints",
    description: "Building scalable backend pipelines, middleware authentication stacks, request validation boundaries, and structured JSON communication protocols.",
    highlights: [
      "MVC routing architecture for maintainable REST resource management",
      "Middleware chains for payload sanitation and error propagation",
      "Asynchronous non-blocking event loop execution patterns",
      "Postman-tested endpoints with standardized HTTP response status codes"
    ],
    techList: ["Node.js", "Express.js", "REST Architecture", "Postman", "CORS Middleware"]
  },
  {
    id: "database",
    title: "Data Persistence & Modeling",
    icon: SiMongodb,
    subtitle: "MongoDB • Document Schemas • Query Optimization",
    description: "Structuring NoSQL document schemas, indexed collections, relational embeds, and atomic transactions for rapid document retrieval.",
    highlights: [
      "Document relationship mapping (Embedding vs. Referencing)",
      "Indexed field queries for high-throughput reads & writes",
      "Data consistency validations at the application layer",
      "Scalable document schemas designed for continuous feature iterations"
    ],
    techList: ["MongoDB", "Mongoose", "NoSQL Data Design", "Aggregation Pipelines", "Atlas"]
  }
];

const lifecyclePhases = [
  {
    step: "01",
    phase: "Architecture & Schema",
    icon: FiGitBranch,
    focus: "Wireframing, state contract definitions, and database schema structuring before writing code.",
    color: "from-purple-500 to-indigo-600"
  },
  {
    step: "02",
    phase: "Modular Development",
    icon: FiCode,
    focus: "Iterative component construction, clean separation of concerns, and reusable logic abstraction.",
    color: "from-indigo-500 to-purple-600"
  },
  {
    step: "03",
    phase: "Rigorous Verification",
    icon: FiShield,
    focus: "Postman API regression validation, mobile responsiveness tests, and edge-case boundary checks.",
    color: "from-purple-600 to-pink-600"
  },
  {
    step: "04",
    phase: "Optimization & Deployment",
    icon: FiZap,
    focus: "Bundle minimization, asset compression, SEO metadata readiness, and CI/CD hosting.",
    color: "from-purple-500 to-emerald-500"
  }
];

export default function EngineeringShowcase() {
  const [selectedTier, setSelectedTier] = useState("frontend");
  const currentTier = architecturalTiers.find((t) => t.id === selectedTier);

  return (
    <div className="space-y-16">
      {/* Section Header */}
      <div className="space-y-4">
        <div className="pill-badge">
          <span className="pill-badge-tag">ENGINEERING</span>
          <span className="text-xs font-mono font-semibold text-purple-200 tracking-wide">
            Architecture • Lifecycle • Systems
          </span>
        </div>

        <div className="w-full">
          <MaskedHeading 
            text="Engineering Philosophy" 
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
          How I approach software engineering: from systemic frontend state design to structured server logic, strict validation boundaries, and reliable data persistence.
        </p>
      </div>

      {/* Part 1: Interactive System Architecture Topology */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_10px_#a855f7]" />
          <h3 className="text-sm font-mono uppercase tracking-widest text-slate-400 font-bold">
            Full-Stack Architectural Topology
          </h3>
        </div>

        {/* Tier Selector Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {architecturalTiers.map((tier) => {
            const isSelected = selectedTier === tier.id;
            const Icon = tier.icon;
            return (
              <button
                key={tier.id}
                onClick={() => setSelectedTier(tier.id)}
                className={`p-4 rounded-2xl border text-left transition-all flex items-center gap-3.5 backdrop-blur-xl ${
                  isSelected
                    ? "border-purple-500/50 bg-[#070312]/95 shadow-[0_0_30px_rgba(168,85,247,0.25)] ring-1 ring-purple-500/40"
                    : "border-white/10 bg-[#05020c]/70 hover:border-purple-500/30 hover:bg-[#070312]/70 text-slate-400"
                }`}
              >
                <div className={`p-2.5 rounded-xl border ${
                  isSelected 
                    ? "bg-purple-500/20 border-purple-500/40 text-purple-300" 
                    : "bg-white/5 border-white/10 text-slate-400"
                }`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="truncate">
                  <h4 className={`text-sm font-bold truncate ${isSelected ? "text-white" : "text-slate-300"}`}>
                    {tier.title}
                  </h4>
                  <p className="text-[11px] font-mono text-purple-400 truncate">
                    {tier.id.toUpperCase()} LAYER
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Tier Deep-Dive Container */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedTier}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <Card3D maxTilt={5} glareOpacity={0.15}>
              <div className="p-6 sm:p-8 rounded-3xl border border-white/10 bg-[#05020c]/85 hover:border-purple-500/30 backdrop-blur-2xl shadow-2xl space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
                  <div className="space-y-1">
                    <span className="text-xs font-mono text-purple-300 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-500/10">
                      Tier Inspection
                    </span>
                    <h4 className="text-2xl font-bold text-white pt-2">{currentTier.title}</h4>
                    <p className="text-sm font-mono text-purple-400">{currentTier.subtitle}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {currentTier.techList.map((tech) => (
                      <span key={tech} className="text-xs font-mono px-3 py-1 rounded-full border border-white/10 bg-white/5 text-slate-300">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-slate-300 text-base leading-relaxed font-light">
                  {currentTier.description}
                </p>

                <div className="space-y-3">
                  <h5 className="text-xs font-mono uppercase tracking-wider text-slate-400 font-bold flex items-center gap-1.5">
                    <FiLayers className="text-purple-400" /> Key Architectural Principles:
                  </h5>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {currentTier.highlights.map((h, i) => (
                      <div key={i} className="p-3.5 rounded-2xl border border-white/5 bg-white/[0.02] flex items-start gap-2.5 text-xs text-slate-300 font-light leading-relaxed">
                        <span className="h-1.5 w-1.5 rounded-full bg-purple-400 mt-1.5 flex-shrink-0 shadow-[0_0_6px_#c084fc]" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card3D>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Part 2: 4-Stage Engineering Lifecycle */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_10px_#a855f7]" />
          <h3 className="text-sm font-mono uppercase tracking-widest text-slate-400 font-bold">
            Development Execution Pipeline
          </h3>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {lifecyclePhases.map((phase) => {
            const Icon = phase.icon;
            return (
              <GlareHover
                key={phase.step}
                borderRadius="1rem"
                glareOpacity={0.35}
                glareColor="#ffffff"
                className="w-full h-full"
              >
                <div
                  className="p-5 w-full h-full rounded-2xl border border-white/10 bg-[#05020c]/70 hover:border-purple-500/40 hover:bg-[#070312]/90 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between space-y-4 group shadow-xl"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black font-mono text-purple-400/80 group-hover:text-purple-300 transition-colors">
                      {phase.step}
                    </span>
                    <div className="p-2 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                      <Icon className="h-4 w-4 text-purple-400" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="text-base font-bold text-white group-hover:text-purple-300 transition-colors">
                      {phase.phase}
                    </h4>
                    <p className="text-xs text-slate-300 font-light leading-relaxed">
                      {phase.focus}
                    </p>
                  </div>

                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className={`h-full bg-gradient-to-r ${phase.color} w-full opacity-60 group-hover:opacity-100 transition-opacity`} />
                  </div>
                </div>
              </GlareHover>
            );
          })}
        </div>
      </div>
    </div>
  );
}
