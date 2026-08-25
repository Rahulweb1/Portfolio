import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiLayers, FiServer, FiDatabase, FiCpu, FiCheckCircle, FiCode, FiGlobe, FiTarget } from "react-icons/fi";
import MaskedHeading from "./MaskedHeading.jsx";
import TiltCard from "./TiltCard.jsx";
import GlareHover from "./GlareHover.jsx";

const architectureNodes = [
  {
    id: "frontend",
    title: "Client & Presentation",
    subtitle: "React.js • Tailwind CSS • Framer Motion",
    icon: FiLayers,
    badge: "Layer 01",
    description: "Responsive, accessible component architecture with client-side routing, optimistic state mutations, and hardware-accelerated 60 FPS animation pipelines.",
    metrics: ["Atomic Components", "Tailwind Design System", "GPU Compositing"]
  },
  {
    id: "backend",
    title: "API & Business Logic",
    subtitle: "Node.js • Express.js • REST APIs",
    icon: FiServer,
    badge: "Layer 02",
    description: "Modular Express middleware architecture handling request sanitization, authentication tokens, asynchronous dispatching, and RESTful routing.",
    metrics: ["RESTful Standards", "Error Middleware", "Asynchronous Handlers"]
  },
  {
    id: "database",
    title: "Persistence & Data Store",
    subtitle: "MongoDB Atlas • Mongoose Schemas",
    icon: FiDatabase,
    badge: "Layer 03",
    description: "Document-oriented schemas with indexing for fast read/write throughput, payload validation, and relational referencing for products and user sessions.",
    metrics: ["BSON Schemas", "Compound Indexing", "Connection Pooling"]
  }
];

const lifecycleSteps = [
  {
    id: 1,
    title: "Architect & Model",
    desc: "Drafting schema contracts, UX state trees, and component boundaries before writing code.",
    icon: FiTarget
  },
  {
    id: 2,
    title: "Full Stack Build",
    desc: "Developing decoupled React interfaces and robust Node.js/Express REST endpoints.",
    icon: FiCode
  },
  {
    id: 3,
    title: "Performance & UX",
    desc: "Eliminating DOM re-renders, profiling WebGL shaders, and refining micro-interactions.",
    icon: FiCpu
  },
  {
    id: 4,
    title: "Deploy & Scale",
    desc: "Deploying to production cloud environments with automated builds and health monitoring.",
    icon: FiGlobe
  }
];

const techFrontier = [
  { name: "Next.js 14", type: "Fullstack Framework", progress: "85%" },
  { name: "TypeScript", type: "Type Safety", progress: "70%" },
  { name: "Three.js & WebGL", type: "Interactive Graphics", progress: "65%" },
  { name: "AI API Integration", type: "Streaming LLMs & Vision", progress: "60%" }
];

export default function EngineeringShowcase() {
  const [activeNode, setActiveNode] = useState(architectureNodes[0]);

  return (
    <div className="space-y-20">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="flex justify-center w-full">
          <MaskedHeading 
            text="Engineering Philosophy" 
            tag="h2"
            mediaType="video"
            src="/workflow.mp4"
            fillScale={1.25}
            parallax={26}
            reveal="rise"
            trigger="view"
            drift={18}
            brightness={1.15}
            saturation={1.3}
            duration={1.1}
            stagger={0.09}
            align="center"
            weight={800}
            tracking={-0.03}
            lineHeight={1.06}
            textScale={0.065}
          />
        </div>
        <p className="text-gray-300 text-lg leading-relaxed font-light">
          How I architect full stack web applications — prioritizing clean separation of concerns, fast rendering, and maintainable systems.
        </p>
      </div>

      {/* Proof of Engineering: Interactive Full Stack Architecture */}
      <div className="rounded-3xl border border-white/15 bg-white/[0.02] backdrop-blur-2xl p-6 sm:p-8 shadow-2xl space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-5">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-gray-400">Interactive Model</span>
            <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Full Stack System Topology</h3>
          </div>
          <span className="text-xs font-mono text-gray-400 px-3 py-1 rounded-full border border-white/10 bg-white/5 w-fit">
            Select a tier to inspect
          </span>
        </div>

        {/* Architecture Node Switcher Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {architectureNodes.map((node) => {
            const isSelected = activeNode.id === node.id;
            const Icon = node.icon;
            return (
              <button
                key={node.id}
                onClick={() => setActiveNode(node)}
                className={`text-left p-5 rounded-2xl border transition-all relative overflow-hidden group ${
                  isSelected
                    ? "border-white bg-white/10 shadow-[0_0_25px_rgba(255,255,255,0.15)]"
                    : "border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/20"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2.5 rounded-xl border ${isSelected ? "bg-white text-black border-white" : "bg-white/5 text-white border-white/10"}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                    {node.badge}
                  </span>
                </div>
                <h4 className="font-bold text-white text-base mb-1">{node.title}</h4>
                <p className="text-xs font-mono text-gray-400">{node.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Active Node Detail Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="p-6 rounded-2xl border border-white/10 bg-[#030712]/90 space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <activeNode.icon className="h-5 w-5 text-white" />
                {activeNode.title} Implementation
              </h4>
              <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                <FiCheckCircle className="h-4 w-4" /> Production Best Practice
              </span>
            </div>

            <p className="text-sm text-gray-300 font-light leading-relaxed">
              {activeNode.description}
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {activeNode.metrics.map((m) => (
                <span
                  key={m}
                  className="text-xs px-3 py-1 rounded-xl border border-white/10 bg-white/5 text-white font-mono"
                >
                  ✓ {m}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 4-Stage Development Lifecycle */}
      <div className="space-y-8">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
          <h3 className="text-sm font-mono uppercase tracking-widest text-gray-400 font-bold">
            Development Lifecycle
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {lifecycleSteps.map((step) => {
            const Icon = step.icon;
            return (
              <GlareHover
                key={step.id}
                glareColor="#ffffff"
                glareOpacity={0.2}
                glareAngle={-45}
                borderRadius="1.25rem"
                className="h-full"
              >
                <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-white/20 transition-all h-full flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center text-white">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider block">
                      Phase 0{step.id}
                    </span>
                    <h4 className="text-lg font-bold text-white">{step.title}</h4>
                    <p className="text-xs text-gray-300 font-light leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </GlareHover>
            );
          })}
        </div>
      </div>

      {/* Tech Frontier */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-white/60" />
          <h3 className="text-sm font-mono uppercase tracking-widest text-gray-400 font-bold">
            Continuous Expansion Frontier
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {techFrontier.map((tech) => (
            <div
              key={tech.name}
              className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-white/20 transition-all space-y-3"
            >
              <div>
                <p className="text-[10px] font-mono text-gray-400 uppercase">{tech.type}</p>
                <h5 className="text-base font-bold text-white">{tech.name}</h5>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-mono text-gray-400">
                  <span>Proficiency</span>
                  <span className="text-white">{tech.progress}</span>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-white rounded-full"
                    style={{ width: tech.progress }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
