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
import MagneticButton from "../components/MagneticButton.jsx";
import { FiArrowRight, FiGithub, FiMail, FiPhone, FiCpu, FiBookmark, FiAward, FiMapPin, FiChevronDown } from "react-icons/fi";

const titles = [
  "MERN Stack Developer",
  "Frontend Developer"
];

export default function Index() {
  const [titleIdx, setTitleIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTitleIdx((prev) => (prev + 1) % titles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 80, damping: 15 }
    }
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 70;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="relative space-y-24 md:space-y-32">
      {/* ACT 1: ARRIVAL — HERO SECTION */}
      <Section id="home" className="pt-4 md:pt-10 pb-8">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          {/* Hero text content */}
          <motion.div 
            className="lg:col-span-7 space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Status Pill */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/20 bg-white/10 text-white font-semibold text-xs tracking-wider uppercase backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Available for Opportunities • 2026
            </motion.div>
            
            {/* Rahul K Masked Video Title */}
            <motion.div variants={itemVariants} className="w-full">
              <MaskedHeading 
                text="Rahul K" 
                tag="h1" 
                mediaType="video"
                src="/hero.mp4"
                fillScale={1.25}
                parallax={26}
                reveal="rise"
                trigger="view"
                drift={18}
                brightness={1.15}
                saturation={1.3}
                duration={1.1}
                stagger={0.09}
                align="left"
                weight={900}
                tracking={-0.03}
                lineHeight={1.06}
                textScale={0.115}
              />
            </motion.div>
            
            {/* Dynamic 2-Role Title Switcher (MERN Stack Developer <-> Frontend Developer) */}
            <motion.div variants={itemVariants} className="h-10 sm:h-12 overflow-hidden relative">
              <AnimatePresence mode="wait">
                <motion.h2 
                  key={titleIdx}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeInOut" }}
                  className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight"
                >
                  {titles[titleIdx]}
                </motion.h2>
              </AnimatePresence>
            </motion.div>
            
            {/* Value Proposition */}
            <motion.p 
              variants={itemVariants}
              className="text-gray-300 leading-relaxed text-base sm:text-lg max-w-xl font-light"
            >
              Passionate Full Stack Developer with hands-on experience in building responsive web applications using ReactJS, JavaScript, HTML, CSS, and MongoDB. Skilled in developing user-friendly interfaces and continuously learning modern web technologies.
            </motion.p>

            {/* Quick Contact & Location Badges */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 text-xs sm:text-sm text-gray-400">
              <div className="flex items-center gap-1.5 hover:text-white transition-colors">
                <FiMail className="text-white" />
                <a href="mailto:rahulkandasamy7@gmail.com">rahulkandasamy7@gmail.com</a>
              </div>
              <div className="flex items-center gap-1.5 hover:text-white transition-colors">
                <FiPhone className="text-white" />
                <a href="tel:+917708598139">7708598139</a>
              </div>
              <div className="flex items-center gap-1.5 hover:text-white transition-colors">
                <FiGithub className="text-white" />
                <a href="https://github.com/Rahulweb1" target="_blank" rel="noreferrer">github.com/Rahulweb1</a>
              </div>
              <div className="flex items-center gap-1.5 text-gray-300">
                <FiMapPin className="text-white" />
                <span>Erode, Tamil Nadu, India</span>
              </div>
            </motion.div>

            {/* Quick Metrics Badges */}
            <motion.div 
              variants={itemVariants} 
              className="grid grid-cols-3 gap-3 sm:gap-4 max-w-lg border-t border-white/10 pt-5"
            >
              <GlareHover
                glareColor="#ffffff"
                glareOpacity={0.25}
                glareAngle={-35}
                borderRadius="0.75rem"
                className="h-full"
              >
                <div className="p-3.5 rounded-xl border border-white/10 bg-white/[0.03] hover:border-white/20 transition duration-300 h-full backdrop-blur-md">
                  <div className="flex items-center gap-2 mb-1">
                    <FiCpu className="text-white w-4 h-4" />
                    <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400">Core Stack</span>
                  </div>
                  <p className="text-sm font-bold text-white">MERN Architecture</p>
                </div>
              </GlareHover>

              <GlareHover
                glareColor="#ffffff"
                glareOpacity={0.25}
                glareAngle={-35}
                borderRadius="0.75rem"
                className="h-full"
              >
                <div className="p-3.5 rounded-xl border border-white/10 bg-white/[0.03] hover:border-white/20 transition duration-300 h-full backdrop-blur-md">
                  <div className="flex items-center gap-2 mb-1">
                    <FiBookmark className="text-white w-4 h-4" />
                    <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400">Degree</span>
                  </div>
                  <p className="text-sm font-bold text-white">B.Tech IT '26</p>
                </div>
              </GlareHover>

              <GlareHover
                glareColor="#ffffff"
                glareOpacity={0.25}
                glareAngle={-35}
                borderRadius="0.75rem"
                className="h-full"
              >
                <div className="p-3.5 rounded-xl border border-white/10 bg-white/[0.03] hover:border-white/20 transition duration-300 h-full backdrop-blur-md">
                  <div className="flex items-center gap-2 mb-1">
                    <FiAward className="text-white w-4 h-4" />
                    <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400">Status</span>
                  </div>
                  <p className="text-sm font-bold text-emerald-400">Open to Hire</p>
                </div>
              </GlareHover>
            </motion.div>
            
            {/* Magnetic Action Buttons & Scroll Down Trigger */}
            <motion.div 
              variants={itemVariants}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                onClick={() => scrollToSection("projects")}
                className="group rounded-2xl px-6 py-4 font-bold text-black bg-white hover:bg-gray-100 transition-all shadow-[0_0_25px_rgba(255,255,255,0.25)] hover:shadow-[0_0_35px_rgba(255,255,255,0.4)] flex items-center gap-2 text-sm"
              >
                <span>Explore Projects</span>
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </MagneticButton>

              <MagneticButton
                href="https://github.com/Rahulweb1" 
                target="_blank" 
                rel="noreferrer" 
                className="rounded-2xl px-6 py-4 font-bold bg-white/10 hover:bg-white/15 border border-white/15 backdrop-blur transition-all text-white flex items-center gap-2 text-sm"
              >
                <FiGithub className="h-4 w-4" />
                <span>GitHub Profile</span>
              </MagneticButton>

              <button
                onClick={() => scrollToSection("about")}
                className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-white transition-colors group px-3 py-2 rounded-xl bg-white/[0.02] border border-white/10 hover:border-white/20"
              >
                <span className="h-2 w-2 rounded-full bg-white group-hover:scale-125 transition-transform" />
                <span>Scroll Down</span>
                <FiChevronDown className="h-3.5 w-3.5 group-hover:translate-y-0.5 transition-transform" />
              </button>
            </motion.div>
          </motion.div>

          {/* Hero Interactive Showcase Box (3 Stages: Overview -> Skills -> All 5 Projects) */}
          <motion.div 
            className="lg:col-span-5 w-full flex justify-center lg:justify-end items-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <HeroShowcaseBox onExploreProjects={() => scrollToSection("projects")} />
          </motion.div>
        </div>
      </Section>

      {/* STATEMENT BRIDGE */}
      <div className="py-16 max-w-4xl mx-auto px-4 text-center">
        <ScrollReveal
          baseOpacity={0.15}
          enableBlur={true}
          baseRotation={2}
          blurStrength={6}
          containerClassName="my-4"
          textClassName="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white leading-relaxed"
        >
          Crafting high-performance full stack web applications with modern React craftsmanship, resilient backend architectures, and seamless user experiences.
        </ScrollReveal>
      </div>

      {/* ACT 2: DISCOVERY — ABOUT & COMPETENCIES */}
      <Section id="about" className="py-6 border-t border-white/5">
        <About />
      </Section>

      {/* ACT 3: PROOF — PROJECTS & CASE STUDIES */}
      <Section id="projects" className="py-6 border-t border-white/5">
        <Projects />
      </Section>

      {/* ACT 4: TRUST — ENGINEERING TOPOLOGY & LIFECYCLE */}
      <Section id="engineering" className="py-6 border-t border-white/5">
        <EngineeringShowcase />
      </Section>

      {/* ACT 5: CONNECTION — CONTACT & ACTION */}
      <Section id="contact" className="py-6 border-t border-white/5">
        <Contact />
      </Section>
    </div>
  );
}