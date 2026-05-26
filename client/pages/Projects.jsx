import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { FaCss3 } from "react-icons/fa";
import { SiHtml5, SiJavascript, SiReact, SiVite } from "react-icons/si";
import { TbCloud } from "react-icons/tb";
import TiltCard from "../components/TiltCard.jsx";

const projects = [
  {
    title: "Portfolio Website",
    desc: "A clean, responsive personal portfolio website showcasing my development journey, projects, and skills. Built focusing on light weights and layouts.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    icons: [SiHtml5, FaCss3, SiJavascript],
    demo: "#",
    github: "https://github.com/Rahulweb1/Portfolio-main",
    glowColor: "shadow-[0_0_50px_-12px_rgba(99,102,241,0.3)] hover:border-indigo-500/40",
    completion: "100%",
    mockup: (
      <div className="h-32 w-full rounded-xl bg-gradient-to-br from-indigo-500/10 to-blue-500/5 border border-indigo-500/20 relative overflow-hidden flex items-center justify-center group-hover:border-indigo-500/40 transition duration-300">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.15),transparent_70%)]" />
        {/* Abstract mini browser */}
        <div className="w-5/6 h-4/5 rounded-lg border border-white/10 bg-[#030712]/80 p-2 space-y-1.5 relative z-10">
          <div className="flex gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          </div>
          <div className="text-[8px] font-mono text-indigo-300/80">&lt;div class="portfolio"&gt;</div>
          <div className="text-[8px] font-mono text-fuchsia-300/80 pl-2">&lt;Hero3D /&gt;</div>
          <div className="text-[8px] font-mono text-indigo-300/80">&lt;/div&gt;</div>
        </div>
      </div>
    )
  },
  {
    title: "QR Code Generator",
    desc: "A lightweight dynamic QR Code Generator application. Generates custom QR codes instantly with adjustable sizes and supports one-click PNG downloads.",
    tech: ["React.js", "Vite", "PWA"],
    icons: [SiReact, SiVite],
    demo: "#",
    github: "https://github.com/Rahulweb1",
    glowColor: "shadow-[0_0_50px_-12px_rgba(236,72,153,0.3)] hover:border-fuchsia-500/40",
    completion: "100%",
    mockup: (
      <div className="h-32 w-full rounded-xl bg-gradient-to-br from-fuchsia-500/10 to-pink-500/5 border border-fuchsia-500/20 relative overflow-hidden flex items-center justify-center group-hover:border-fuchsia-500/40 transition duration-300">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.15),transparent_70%)]" />
        {/* Abstract QR grid */}
        <div className="w-16 h-16 border border-fuchsia-500/30 rounded-lg p-1 bg-[#030712]/90 flex flex-wrap gap-0.5 relative z-10 group-hover:scale-105 transition-transform duration-300">
          <div className="w-3 h-3 bg-fuchsia-400 rounded-sm" />
          <div className="w-3 h-3 bg-transparent border border-fuchsia-400/40 rounded-sm" />
          <div className="w-3 h-3 bg-fuchsia-400 rounded-sm" />
          <div className="w-3 h-3 bg-transparent border border-fuchsia-400/40 rounded-sm" />
          <div className="w-3 h-3 bg-fuchsia-400 rounded-sm" />
          <div className="w-3 h-3 bg-transparent border border-fuchsia-400/40 rounded-sm" />
          <div className="w-3 h-3 bg-fuchsia-400 rounded-sm" />
          <div className="w-3 h-3 bg-fuchsia-400 rounded-sm" />
          {/* Glowing scanner line */}
          <div className="absolute left-0 w-full h-[1px] bg-fuchsia-400 shadow-[0_0_8px_#d946ef] animate-[bounce_2.5s_infinite]" />
        </div>
      </div>
    )
  },
  {
    title: "Weather App",
    desc: "An interactive weather application using OpenWeatherMap API. Features real-time temperature, humidity, wind speed, geolocation lookup, and dynamic weather condition icons.",
    tech: ["React.js", "API Integration", "Tailwind CSS"],
    icons: [SiReact, TbCloud],
    demo: "#",
    github: "https://github.com/Rahulweb1",
    glowColor: "shadow-[0_0_50px_-12px_rgba(16,185,129,0.3)] hover:border-emerald-500/40",
    completion: "100%",
    mockup: (
      <div className="h-32 w-full rounded-xl bg-gradient-to-br from-emerald-500/10 to-teal-500/5 border border-emerald-500/20 relative overflow-hidden flex items-center justify-center group-hover:border-emerald-500/40 transition duration-300">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.15),transparent_70%)]" />
        {/* Abstract weather capsule */}
        <div className="flex items-center gap-4 relative z-10">
          <div className="p-3 rounded-2xl bg-[#030712]/90 border border-emerald-500/30 flex items-center justify-center shadow-lg group-hover:-translate-y-1 transition-transform duration-300">
            <TbCloud className="w-8 h-8 text-emerald-400 animate-pulse" />
          </div>
          <div className="space-y-0.5">
            <p className="text-xl font-bold text-white tracking-tight">28°C</p>
            <p className="text-[10px] text-foreground/50 uppercase font-mono tracking-wider">Scattered Clouds</p>
          </div>
        </div>
      </div>
    )
  }
];

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 80, damping: 15 }
    }
  };

  return (
    <div className="space-y-16">
      {/* Title */}
      <div className="space-y-4">
        <h2 className="text-4xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-fuchsia-400 via-indigo-400 to-emerald-400">
          Projects
        </h2>
        <p className="text-foreground/70 max-w-2xl text-lg leading-relaxed font-light">
          Here are some of the key projects I have developed, focusing on modern front-end tech stack, clean styling, and smooth user interactions.
        </p>
      </div>

      {/* Grid */}
      <motion.div 
        className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
      >
        {projects.map((p, i) => (
          <motion.div key={p.title} variants={cardVariants}>
            <TiltCard 
              className={`group flex flex-col h-full rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-5 transition-all duration-300 ${p.glowColor}`}
            >
              {/* Visual Mockup Header */}
              <div className="mb-4">
                {p.mockup}
              </div>

              {/* Card Header & Icons */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-2">
                  {p.icons.map((Icon, idx) => (
                    <span key={idx} className="p-2 rounded-lg bg-white/5 border border-white/5 text-foreground/80 group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5" />
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a 
                    href={p.github} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="p-1 text-foreground/50 hover:text-white transition-colors"
                    title="View GitHub Repository"
                  >
                    <FiGithub className="h-5 w-5" />
                  </a>
                </div>
              </div>

              {/* Title & Description */}
              <div className="flex-1 space-y-2">
                <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-400 group-hover:to-fuchsia-400 transition-all duration-300">
                  {p.title}
                </h3>
                <p className="text-sm text-foreground/70 leading-relaxed font-light">
                  {p.desc}
                </p>
              </div>

              {/* Completion Progress Bar */}
              <div className="mt-4 space-y-1">
                <div className="flex justify-between text-[10px] font-mono text-foreground/50">
                  <span>Project Progress</span>
                  <span className="text-white font-bold">{p.completion}</span>
                </div>
                <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: p.completion }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-500"
                  />
                </div>
              </div>

              {/* Tech Badges */}
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span 
                    key={t} 
                    className="text-[10px] px-2 py-0.5 rounded-md border border-white/5 bg-white/5 text-foreground/60 group-hover:text-foreground/90 transition-colors font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Action Link */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-end">
                <a 
                  href={p.demo} 
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors group/link"
                >
                  Live Demo 
                  <FiExternalLink className="h-3 w-3 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
