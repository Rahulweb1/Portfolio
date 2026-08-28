import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import About from "./About.jsx";
import Projects from "./Projects.jsx";
import Contact from "./Contact.jsx";
import EngineeringShowcase from "../components/EngineeringShowcase.jsx";
import { Section } from "../components/Section.jsx";
import HeroShowcaseBox from "../components/HeroShowcaseBox.jsx";
import MaskedHeading from "../components/MaskedHeading.jsx";
import ScrollReveal from "../components/ScrollReveal.jsx";
import GlareHover from "../components/GlareHover.jsx";
import Card3D from "../components/Card3D.jsx";
import MagneticButton from "../components/MagneticButton.jsx";
import { 
  FiArrowRight, 
  FiGithub, 
  FiMail, 
  FiPhone, 
  FiCpu, 
  FiBookmark, 
  FiAward, 
  FiMapPin, 
  FiChevronDown, 
  FiCheck,
  FiExternalLink,
  FiCode,
  FiLayers
} from "react-icons/fi";

const titles = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "Frontend Developer"
];

export default function Index() {
  const [titleIdx, setTitleIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTitleIdx((prev) => (prev + 1) % titles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText("rahulkandasamy7@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText("7708598139");
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { y: 22, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 85, damping: 15 }
    }
  };

  const scrollToSection = (id) => {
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
          behavior: "smooth"
        });
      }
    }
  };

  return (
    <div className="relative space-y-24 md:space-y-36">
      {/* ACT 1: ARRIVAL — HERO SECTION */}
      <Section id="home" className="pt-6 md:pt-12 pb-8 relative">
        {/* Subtle Chapter Counter Accent */}
        <div className="flex items-center gap-2 mb-3">
          <span className="font-mono text-[10px] uppercase tracking-widest text-purple-400 font-bold bg-purple-500/10 px-2.5 py-0.5 rounded-full border border-purple-500/20">
            CHAPTER // 01
          </span>
          <span className="font-mono text-[10px] text-slate-500 tracking-wider uppercase">
            ARRIVAL & IDENTITY
          </span>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 items-center">
          
          {/* Left Column: Hero Interactive Content */}
          <motion.div 
            className="lg:col-span-7 space-y-6 relative"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Ambient Background Aura behind Title */}
            <div className="absolute -top-12 -left-12 w-80 h-80 bg-purple-600/20 rounded-full blur-[100px] pointer-events-none" />

            {/* React Bits Style Pill Status Badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-2xl shadow-[0_0_30px_rgba(168,85,247,0.25)] select-none">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-purple-400 shadow-[0_0_10px_#c084fc]"></span>
              </span>
              <span className="pill-badge-tag">2026</span>
              <span className="text-xs font-mono font-semibold text-purple-200 tracking-wide">
                Available for Full-Time & Internship Roles
              </span>
            </motion.div>
            
            {/* Rahul K Masked Video Title */}
            <motion.div variants={itemVariants} className="w-full relative">
              <MaskedHeading 
                text="Rahul K" 
                tag="h1" 
                mediaType="video"
                src="/projects.mp4"
                blur={3}
                fillScale={1.35}
                objectPosition="left 20%"
                parallax={20}
                reveal="rise"
                trigger="view"
                drift={14}
                brightness={1.3}
                saturation={1.4}
                duration={1.1}
                stagger={0.09}
                align="left"
                weight={900}
                tracking={-0.035}
                lineHeight={1.02}
                textScale={0.14}
              />
            </motion.div>
            
            {/* Dynamic Title Switcher */}
            <motion.div variants={itemVariants} className="h-10 sm:h-12 overflow-hidden relative">
              <AnimatePresence mode="wait">
                <motion.h2 
                  key={titleIdx}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-purple-200 to-purple-400 tracking-tight"
                >
                  {titles[titleIdx]}
                </motion.h2>
              </AnimatePresence>
            </motion.div>
            
            {/* High-Impact Value Proposition */}
            <motion.p 
              variants={itemVariants}
              className="text-slate-300 leading-relaxed text-base sm:text-lg max-w-xl font-light"
            >
              Full Stack Developer specializing in high-performance web applications with <span className="text-white font-medium">ReactJS, JavaScript ES6+, Node.js, Express, and MongoDB</span>. Crafting responsive user interfaces with resilient architecture and modern UI design.
            </motion.p>

            {/* Interactive Contact Capsule Dock */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-2.5 pt-1">
              {/* Email Capsule */}
              <button
                onClick={handleCopyEmail}
                className="group px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] hover:border-purple-500/40 hover:bg-purple-500/10 backdrop-blur-xl transition-all duration-200 flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-white cursor-pointer"
                title="Click to copy email"
              >
                <FiMail className="text-purple-400 group-hover:scale-110 transition-transform" />
                <span>rahulkandasamy7@gmail.com</span>
                {copiedEmail && <span className="text-[10px] text-purple-300 font-bold bg-purple-500/20 px-1.5 py-0.5 rounded">Copied!</span>}
              </button>

              {/* Phone Capsule */}
              <a
                href="tel:+917708598139"
                className="group px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] hover:border-purple-500/40 hover:bg-purple-500/10 backdrop-blur-xl transition-all duration-200 flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-white cursor-pointer"
              >
                <FiPhone className="text-purple-400 group-hover:scale-110 transition-transform" />
                <span>+91 77085 98139</span>
              </a>

              {/* GitHub Capsule */}
              <a
                href="https://github.com/Rahulweb1" 
                target="_blank" 
                rel="noreferrer"
                className="group px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] hover:border-purple-500/40 hover:bg-purple-500/10 backdrop-blur-xl transition-all duration-200 flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-white cursor-pointer"
              >
                <FiGithub className="text-purple-400 group-hover:scale-110 transition-transform" />
                <span>Rahulweb1</span>
                <FiExternalLink className="h-3 w-3 text-slate-500 group-hover:text-purple-400" />
              </a>

              {/* Location Capsule */}
              <div className="px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-xl flex items-center gap-2 text-xs font-mono text-slate-400 select-none">
                <FiMapPin className="text-purple-400" />
                <span>Erode, TN, India</span>
              </div>
            </motion.div>

            {/* 3D Holographic HUD Metrics Grid */}
            <motion.div 
              variants={itemVariants} 
              className="grid grid-cols-3 gap-3 sm:gap-4 max-w-xl border-t border-white/10 pt-5"
            >
              <Card3D
                maxTilt={12}
                glareOpacity={0.22}
                borderRadius="1.25rem"
                className="h-full"
              >
                <div className="p-4 rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] hover:border-purple-500/40 transition-all duration-300 h-full backdrop-blur-xl shadow-xl flex flex-col justify-between space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-purple-500/15 text-purple-300">
                      <FiLayers className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">Stack</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">MERN Arch</p>
                    <p className="text-[10px] font-mono text-purple-300">React • Node • Mongo</p>
                  </div>
                </div>
              </Card3D>

              <Card3D
                maxTilt={12}
                glareOpacity={0.22}
                borderRadius="1.25rem"
                className="h-full"
              >
                <div className="p-4 rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] hover:border-purple-500/40 transition-all duration-300 h-full backdrop-blur-xl shadow-xl flex flex-col justify-between space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-purple-500/15 text-purple-300">
                      <FiBookmark className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">Education</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">B.Tech IT '26</p>
                    <p className="text-[10px] font-mono text-purple-300">GPA: 7.00 • ESEC</p>
                  </div>
                </div>
              </Card3D>

              <Card3D
                maxTilt={12}
                glareOpacity={0.22}
                borderRadius="1.25rem"
                className="h-full"
              >
                <div className="p-4 rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-white/[0.01] hover:border-purple-500/40 transition-all duration-300 h-full backdrop-blur-xl shadow-xl flex flex-col justify-between space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-purple-500/15 text-purple-300">
                      <FiAward className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">Status</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-purple-300 flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-purple-400 animate-pulse shadow-[0_0_8px_#c084fc]" />
                      Open to Hire
                    </p>
                    <p className="text-[10px] font-mono text-slate-400">Immediate Start</p>
                  </div>
                </div>
              </Card3D>
            </motion.div>
            
            {/* Magnetic High-Impact Action Row */}
            <motion.div 
              variants={itemVariants}
              className="pt-3 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={() => scrollToSection("projects")}
                className="group rounded-full px-8 py-4 font-bold text-black bg-white hover:bg-purple-50 transition-all shadow-[0_0_35px_rgba(255,255,255,0.35)] hover:shadow-[0_0_45px_rgba(168,85,247,0.6)] flex items-center gap-2.5 text-sm cursor-pointer"
              >
                <span>Explore Case Studies</span>
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </MagneticButton>

              <MagneticButton
                href="https://github.com/Rahulweb1" 
                target="_blank" 
                rel="noreferrer" 
                className="rounded-full px-8 py-4 font-bold bg-white/5 hover:bg-white/10 border border-white/15 hover:border-purple-500/50 backdrop-blur-2xl transition-all text-white hover:text-purple-300 flex items-center gap-2.5 text-sm shadow-xl cursor-pointer"
              >
                <FiGithub className="h-4 w-4" />
                <span>GitHub Repositories</span>
                <FiExternalLink className="h-3 w-3 text-slate-400" />
              </MagneticButton>

              <button
                onClick={() => scrollToSection("about")}
                className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white transition-colors group px-4 py-3 rounded-full bg-white/[0.02] border border-white/10 hover:border-purple-500/30 backdrop-blur-md cursor-pointer"
              >
                <span className="h-2 w-2 rounded-full bg-purple-400 group-hover:scale-125 transition-transform shadow-[0_0_6px_#c084fc]" />
                <span>Discover Craft</span>
                <FiChevronDown className="h-3.5 w-3.5 group-hover:translate-y-0.5 transition-transform text-purple-400" />
              </button>
            </motion.div>
          </motion.div>

          {/* Right Column: Hero Interactive Developer Showcase Box with 3D Depth */}
          <motion.div 
            className="lg:col-span-5 w-full flex justify-center lg:justify-end items-center"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.65, ease: "easeOut" }}
          >
            <Card3D maxTilt={8} glareOpacity={0.18} borderRadius="1.75rem" className="w-full max-w-lg">
              <HeroShowcaseBox onExploreProjects={() => scrollToSection("projects")} />
            </Card3D>
          </motion.div>
        </div>
      </Section>

      {/* STATEMENT 3D BRIDGE */}
      <div className="py-16 max-w-4xl mx-auto px-4 text-center">
        <ScrollReveal
          baseOpacity={0.15}
          enableBlur={true}
          baseRotation={2}
          blurStrength={6}
          containerClassName="my-4"
          textClassName="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-relaxed font-unbounded"
        >
          Crafting high-performance full stack web applications with modern React craftsmanship, resilient backend architectures, and seamless user experiences.
        </ScrollReveal>
      </div>

      {/* ACT 2: DISCOVERY — ABOUT & COMPETENCIES */}
      <Section id="about" className="py-8 border-t border-white/10 relative">
        <div className="flex items-center gap-2 mb-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-purple-400 font-bold bg-purple-500/10 px-2.5 py-0.5 rounded-full border border-purple-500/20">
            CHAPTER // 02
          </span>
          <span className="font-mono text-[10px] text-slate-500 tracking-wider uppercase">
            ORIGIN & TECHNICAL DNA
          </span>
        </div>
        <About />
      </Section>

      {/* ACT 3: PROOF — PROJECTS & CASE STUDIES */}
      <Section id="projects" className="py-8 border-t border-white/10 relative">
        <div className="flex items-center gap-2 mb-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-purple-400 font-bold bg-purple-500/10 px-2.5 py-0.5 rounded-full border border-purple-500/20">
            CHAPTER // 03
          </span>
          <span className="font-mono text-[10px] text-slate-500 tracking-wider uppercase">
            FEATURED BUILDS & CASE STUDIES
          </span>
        </div>
        <Projects />
      </Section>

      {/* ACT 4: TRUST — ENGINEERING TOPOLOGY & LIFECYCLE */}
      <Section id="engineering" className="py-8 border-t border-white/10 relative">
        <div className="flex items-center gap-2 mb-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-purple-400 font-bold bg-purple-500/10 px-2.5 py-0.5 rounded-full border border-purple-500/20">
            CHAPTER // 04
          </span>
          <span className="font-mono text-[10px] text-slate-500 tracking-wider uppercase">
            SYSTEMS TOPOLOGY & ENGINEERING LIFECYCLE
          </span>
        </div>
        <EngineeringShowcase />
      </Section>

      {/* ACT 5: CONNECTION — CONTACT & ACTION */}
      <Section id="contact" className="py-8 border-t border-white/10 relative">
        <div className="flex items-center gap-2 mb-4">
          <span className="font-mono text-[10px] uppercase tracking-widest text-purple-400 font-bold bg-purple-500/10 px-2.5 py-0.5 rounded-full border border-purple-500/20">
            CHAPTER // 05
          </span>
          <span className="font-mono text-[10px] text-slate-500 tracking-wider uppercase">
            DIRECT TRANSMISSION & DISPATCH
          </span>
        </div>
        <Contact />
      </Section>
    </div>
  );
}