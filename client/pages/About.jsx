import { useState } from "react";
import { motion } from "framer-motion";
import { 
  SiReact, 
  SiJavascript, 
  SiHtml5, 
  SiMongodb, 
  SiGithub, 
  SiPostman 
} from "react-icons/si";
import { FaCss3 } from "react-icons/fa";
import { VscCode } from "react-icons/vsc";
import { 
  FiCpu, 
  FiCheckCircle, 
  FiAward, 
  FiBookOpen, 
  FiBriefcase, 
  FiMapPin, 
  FiTerminal, 
  FiCalendar, 
  FiArrowUpRight, 
  FiCode, 
  FiLayers,
  FiTrendingUp,
  FiCompass
} from "react-icons/fi";
import GlareHover from "../components/GlareHover.jsx";
import Card3D from "../components/Card3D.jsx";
import MaskedHeading from "../components/MaskedHeading.jsx";
import SectionScrollMask from "../components/SectionScrollMask.jsx";

export default function About() {
  const [activeSkill, setActiveSkill] = useState("React.js");

  const coreSkills = [
    { 
      icon: SiReact, 
      label: "React.js", 
      level: "Advanced", 
      desc: "Custom hooks, state caching, component architecture & responsive SPA lifecycle", 
      color: "text-purple-400",
      bgGlow: "rgba(168, 85, 247, 0.15)",
      badge: "Core Framework"
    },
    { 
      icon: SiJavascript, 
      label: "JavaScript", 
      level: "Advanced", 
      desc: "ES6+, Async/Await, Closures, DOM optimization & Event Delegation", 
      color: "text-amber-400",
      bgGlow: "rgba(251, 191, 36, 0.15)",
      badge: "Language Core"
    },
    { 
      icon: SiMongodb, 
      label: "MongoDB", 
      level: "Proficient", 
      desc: "Document modeling, collections, indexing, CRUD pipelines & Atlas integration", 
      color: "text-emerald-400",
      bgGlow: "rgba(52, 211, 153, 0.15)",
      badge: "Data Layer"
    },
    { 
      icon: SiHtml5, 
      label: "HTML5", 
      level: "Advanced", 
      desc: "Semantic elements, SEO optimization, high accessibility & responsive structures", 
      color: "text-orange-400",
      bgGlow: "rgba(251, 146, 60, 0.15)",
      badge: "Markup"
    },
    { 
      icon: FaCss3, 
      label: "CSS3 & Tailwind", 
      level: "Advanced", 
      desc: "Flexbox, CSS Grid, Glassmorphic UI design, Keyframe animations & design tokens", 
      color: "text-sky-400",
      bgGlow: "rgba(56, 189, 248, 0.15)",
      badge: "Styling System"
    },
  ];

  const toolsList = [
    { icon: SiGithub, label: "GitHub", role: "Version Control & CI/CD", color: "text-white" },
    { icon: VscCode, label: "VS Code", role: "IDE & Extensions", color: "text-sky-400" },
    { icon: SiPostman, label: "Postman", role: "API Testing & Docs", color: "text-orange-400" },
    { icon: FiCpu, label: "AI Workflows", role: "Modern Tooling", color: "text-purple-400" },
  ];

  const internshipAchievements = [
    {
      title: "Full Stack Architecture",
      desc: "Built responsive web applications from scratch utilizing HTML5, CSS3, JavaScript, and ReactJS with clean component modularity."
    },
    {
      title: "Interactive UI Engineering",
      desc: "Designed and implemented engaging, user-centric interfaces and responsive state-driven components to boost engagement."
    },
    {
      title: "Code Review & Optimization",
      desc: "Collaborated with senior developers to refactor state handling, reduce bundle weight, and improve render performance."
    },
    {
      title: "Live Production Deployment",
      desc: "Deployed and tested features across multiple live modules, resolving cross-browser compatibility and responsive layout bugs."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 90, damping: 15 }
    }
  };

  return (
    <SectionScrollMask className="space-y-10">
      {/* Header Section */}
      <div className="space-y-4">
        <div className="pill-badge">
          <span className="pill-badge-tag">ABOUT</span>
          <span className="text-xs font-mono font-semibold text-purple-200 tracking-wide">
            Background • Education • Technical DNA
          </span>
        </div>

        <div className="w-full">
          <MaskedHeading 
            text="About Me" 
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
        <p className="text-slate-300 max-w-3xl text-base sm:text-lg leading-relaxed font-light">
          Passionate Full Stack Developer with hands-on experience building responsive web applications using <span className="text-white font-medium">React.js, JavaScript, HTML5, CSS3, and MongoDB</span>. I specialize in turning complex requirements into clean, high-performance web products.
        </p>
      </div>

      {/* Main Bento Grid */}
      <div className="grid gap-8 lg:grid-cols-12 items-stretch">
        
        {/* LEFT COLUMN: Internship & Academic Journey (6 Cols) */}
        <motion.div 
          className="lg:col-span-6 space-y-6 flex flex-col justify-between"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Bento Card 1: Professional Internship Spotlight */}
          <motion.div variants={itemVariants}>
            <Card3D
              maxTilt={8}
              glareOpacity={0.2}
              borderRadius="1.75rem"
              className="w-full"
            >
              <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#080415]/95 via-[#05020c]/90 to-[#030108]/95 backdrop-blur-2xl p-6 sm:p-7 shadow-2xl relative overflow-hidden group hover:border-purple-500/40 transition-all duration-500">
                {/* Decorative ambient background orb */}
                <div className="absolute top-0 right-0 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl pointer-events-none group-hover:bg-purple-600/20 transition-all duration-700" />

                {/* Header with Company details */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5 relative z-10">
                  <div className="flex items-center gap-3.5">
                    <div className="p-3 rounded-2xl bg-purple-500/15 border border-purple-500/30 text-purple-300 shadow-[0_0_20px_rgba(168,85,247,0.25)]">
                      <FiBriefcase className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-purple-300 bg-purple-500/15 px-2.5 py-0.5 rounded-full border border-purple-500/30 font-bold">
                          Internship
                        </span>
                        <span className="text-xs font-mono text-purple-300 flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse shadow-[0_0_8px_#c084fc]" />
                          Verified Role
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight mt-1 group-hover:text-purple-300 transition-colors">
                        Full Stack Developer Intern
                      </h3>
                      <p className="text-sm font-semibold text-purple-400">
                        Tech Volt Software Pvt Ltd
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-slate-400">
                    <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                      <FiMapPin className="text-purple-400" />
                      <span>Coimbatore, India</span>
                    </div>
                    <span className="text-xs text-slate-400 pt-0.5">Software Engineering Division</span>
                  </div>
                </div>

                {/* Key Deliverables & Achievements Grid */}
                <div className="pt-5 space-y-4 relative z-10">
                  <h4 className="text-xs font-mono font-bold text-slate-300 flex items-center gap-2">
                    <FiLayers className="text-purple-400" /> Core Responsibilities & Impact
                  </h4>

                  <div className="grid sm:grid-cols-2 gap-3.5">
                    {internshipAchievements.map((item, idx) => (
                      <div 
                        key={idx}
                        className="p-4 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-purple-500/10 hover:border-purple-500/30 transition-all duration-300 flex flex-col justify-between group/item"
                      >
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_8px_#c084fc] group-hover/item:scale-125 transition-transform" />
                          <h5 className="text-xs font-bold text-white group-hover/item:text-purple-300 transition-colors">
                            {item.title}
                          </h5>
                        </div>
                        <p className="text-xs text-slate-300 font-light leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technology Badges Footer */}
                <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono relative z-10">
                  <span className="text-slate-400">Environment Stack:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {["ReactJS", "JavaScript ES6+", "HTML5", "CSS3", "Git", "REST APIs"].map((tech) => (
                      <span key={tech} className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Card3D>
          </motion.div>

          {/* Bento Card 2: Academic Journey */}
          <motion.div variants={itemVariants} className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_10px_#a855f7]" />
              <h3 className="text-sm font-mono font-bold text-slate-300">
                Academic Background & Qualifications
              </h3>
            </div>

            {/* University Degree Card */}
            <Card3D
              maxTilt={8}
              glareOpacity={0.2}
              borderRadius="1.5rem"
              className="w-full"
            >
              <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#080415]/95 to-[#030108]/95 backdrop-blur-2xl p-6 shadow-2xl relative overflow-hidden group hover:border-purple-500/40 transition-all duration-300">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-purple-500/15 border border-purple-500/30 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.25)]">
                      <FiBookOpen className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                        B.Tech Information Technology
                      </h4>
                      <p className="text-xs text-slate-400">
                        Erode Sengunthar Engineering College
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 font-semibold">
                      2026 Passout
                    </span>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-200 font-bold shadow-[0_0_15px_rgba(168,85,247,0.35)]">
                      GPA 7.00
                    </span>
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap items-center justify-between text-xs font-mono text-slate-400 gap-2">
                  <span className="flex items-center gap-1.5">
                    <FiMapPin className="text-purple-400" /> Erode, Tamil Nadu, India
                  </span>
                  <span className="text-slate-300">Specialization in Web & Software Engineering</span>
                </div>
              </div>
            </Card3D>

            {/* Schooling 2-Column Bento Mini Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* HSC */}
              <GlareHover
                borderRadius="1rem"
                glareOpacity={0.35}
                glareColor="#ffffff"
                className="w-full h-full"
              >
                <div className="p-5 w-full h-full rounded-2xl border border-white/10 bg-[#05020c]/80 hover:border-purple-500/30 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between space-y-3 group shadow-xl">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono text-purple-300 bg-purple-500/10 px-2.5 py-0.5 rounded-full border border-purple-500/20 font-bold">
                      Higher Secondary (12th)
                    </span>
                    <span className="text-sm font-mono text-purple-300 font-bold">61%</span>
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">Ashram Matric Hr. Sec. School</h5>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">Erode, Tamil Nadu</p>
                  </div>
                  <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-purple-400 h-full w-[61%] rounded-full shadow-[0_0_8px_#a855f7]" />
                  </div>
                </div>
              </GlareHover>

              {/* SSLC */}
              <GlareHover
                borderRadius="1rem"
                glareOpacity={0.35}
                glareColor="#ffffff"
                className="w-full h-full"
              >
                <div className="p-5 w-full h-full rounded-2xl border border-white/10 bg-[#05020c]/80 hover:border-purple-500/30 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between space-y-3 group shadow-xl">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-mono text-purple-200 bg-purple-500/15 px-2.5 py-0.5 rounded-full border border-purple-500/30 font-bold shadow-[0_0_10px_rgba(168,85,247,0.2)]">
                      Secondary (10th)
                    </span>
                    <span className="text-sm font-mono text-purple-200 font-bold">93%</span>
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">Ashram Matric Hr. Sec. School</h5>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">Erode, Tamil Nadu</p>
                  </div>
                  <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-purple-500 via-purple-400 to-indigo-400 h-full w-[93%] rounded-full shadow-[0_0_8px_#c084fc]" />
                  </div>
                </div>
              </GlareHover>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN: Skills, Tools & Certifications (6 Cols) */}
        <motion.div 
          className="lg:col-span-6 space-y-6 flex flex-col justify-between"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {/* Bento Card 3: Interactive Skills Capsule Deck */}
          <motion.div variants={itemVariants}>
            <GlareHover
              borderRadius="1.5rem"
              glareOpacity={0.35}
              glareColor="#ffffff"
              className="w-full"
            >
              <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#080415]/95 via-[#05020c]/90 to-[#030108]/95 backdrop-blur-2xl p-6 sm:p-7 shadow-2xl space-y-5 relative overflow-hidden">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
                      <FiCpu className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">Technical Proficiencies</h3>
                      <p className="text-xs font-mono text-slate-400">Core Engineering DNA</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-purple-300">
                    Interactive
                  </span>
                </div>

                {/* Skills Interactive List */}
                <div className="space-y-2.5">
                  {coreSkills.map(({ icon: Icon, label, level, desc, color, badge }) => {
                    const isSelected = activeSkill === label;
                    return (
                      <div
                        key={label}
                        onClick={() => setActiveSkill(label)}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer select-none ${
                          isSelected 
                            ? "border-purple-500/50 bg-[#0c061e] shadow-[0_0_25px_rgba(168,85,247,0.2)]" 
                            : "border-white/5 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-xl bg-white/5 border border-white/10">
                              <Icon className={`h-4 w-4 ${color}`} />
                            </div>
                            <div>
                              <span className="text-sm font-bold text-white block">{label}</span>
                              <span className="text-xs font-mono text-purple-300 block">{badge}</span>
                            </div>
                          </div>
                          <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-200">
                            {level}
                          </span>
                        </div>

                        {isSelected && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="pt-2 mt-2 border-t border-white/10 text-xs text-slate-300 font-light leading-relaxed"
                          >
                            {desc}
                          </motion.div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Developer Toolbelt Grid */}
                <div className="pt-3 border-t border-white/10 space-y-3">
                  <h4 className="text-xs font-mono font-bold text-slate-300 flex items-center gap-1.5">
                    <FiTerminal className="text-purple-400" /> Developer Environment & Toolchain
                  </h4>

                  <div className="grid grid-cols-2 gap-2.5">
                    {toolsList.map(({ icon: Icon, label, role, color }) => (
                      <div
                        key={label}
                        className="p-3 rounded-xl border border-white/10 bg-white/5 hover:border-purple-500/30 hover:bg-purple-500/10 transition-all flex items-center gap-2.5 text-white"
                      >
                        <Icon className={`h-4 w-4 flex-shrink-0 ${color}`} />
                        <div className="truncate">
                          <span className="text-xs font-bold block truncate">{label}</span>
                          <span className="text-xs text-slate-400 block truncate">{role}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </GlareHover>
          </motion.div>

          {/* Bento Card 4: Workshop & Specialized Training */}
          <motion.div variants={itemVariants}>
            <GlareHover
              borderRadius="1rem"
              glareOpacity={0.35}
              glareColor="#ffffff"
              className="w-full"
            >
              <div className="p-5 rounded-2xl border border-white/10 bg-[#05020c]/85 hover:border-purple-500/40 hover:bg-[#070312]/95 backdrop-blur-xl transition-all duration-300 space-y-2.5 shadow-xl group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-purple-500/15 text-purple-300">
                      <FiAward className="h-4 w-4" />
                    </div>
                    <h4 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                      Deep Learning for NLP Workshop
                    </h4>
                  </div>
                  <span className="text-xs font-mono text-purple-300 bg-purple-500/10 px-2.5 py-0.5 rounded-full border border-purple-500/20 font-bold">
                    10/2023
                  </span>
                </div>
                <p className="text-xs text-slate-300 font-light leading-relaxed pl-8">
                  <strong className="text-white font-medium">NIT Trichy</strong> • Intensive immersion in neural network tokenization, linguistic embeddings, and attention transformers.
                </p>
              </div>
            </GlareHover>
          </motion.div>

          {/* Bento Card 5: Official Authenticity Stamp */}
          <motion.div variants={itemVariants}>
            <GlareHover
              borderRadius="1rem"
              glareOpacity={0.35}
              glareColor="#ffffff"
              className="w-full"
            >
              <div className="p-5 rounded-2xl border border-white/10 bg-[#05020c]/85 backdrop-blur-xl space-y-3 shadow-xl">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-mono font-bold text-slate-300 flex items-center gap-1.5">
                    <FiCheckCircle className="text-purple-400" /> Authenticity Declaration
                  </h4>
                  <span className="text-xs font-mono text-purple-300 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20 font-semibold">
                    Signed
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-light italic">
                  "I hereby declare that all academic credentials, professional experiences, and technical accomplishments mentioned herein are authentic and up to date."
                </p>
                <div className="flex justify-between items-center pt-2.5 border-t border-white/10 text-xs font-mono text-slate-400">
                  <span className="flex items-center gap-1">
                    <FiMapPin className="h-3 w-3 text-purple-400" /> Erode, Tamil Nadu, India
                  </span>
                  <span className="text-white font-bold tracking-wider">RAHUL K</span>
                </div>
              </div>
            </GlareHover>
          </motion.div>
        </motion.div>
      </div>
    </SectionScrollMask>
  );
}
