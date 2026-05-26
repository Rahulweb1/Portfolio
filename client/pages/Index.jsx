import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import About from "./About.jsx";
import Projects from "./Projects.jsx";
import Tasks from "./Tasks.jsx";
import Contact from "./Contact.jsx";
import Services from "../components/Services.jsx";
import Workflow from "../components/Workflow.jsx";
import Horizon from "../components/Horizon.jsx";
import { Section } from "../components/Section.jsx";
import Hero3DCanvas from "../components/Hero3DCanvas.jsx";
import { FiArrowRight, FiGithub, FiMail, FiPhone, FiCpu, FiBookmark, FiAward } from "react-icons/fi";

const titles = ["MERN Stack Developer", "Full Stack Engineer", "UI/UX Creator"];

export default function Index() {
  const [titleIdx, setTitleIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTitleIdx((prev) => (prev + 1) % titles.length);
    }, 3000);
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
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 80, damping: 15 }
    }
  };

  return (
    <div className="relative space-y-24">
      {/* Hero Section */}
      <Section id="home" className="pt-4 md:pt-10 pb-16">
        <div className="grid gap-12 lg:grid-cols-12 items-center">
          {/* Hero text */}
          <motion.div 
            className="lg:col-span-7 space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 font-semibold text-xs tracking-wider uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
              Available for Opportunities
            </motion.div>
            
            <motion.h1 
              variants={itemVariants}
              className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-none bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-emerald-400"
            >
              Rahul K
            </motion.h1>
            
            {/* Dynamic Rotating Title */}
            <motion.div variants={itemVariants} className="h-10 sm:h-12 overflow-hidden relative">
              <AnimatePresence mode="wait">
                <motion.p 
                  key={titleIdx}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-2xl sm:text-3xl font-extrabold text-foreground/90 tracking-tight"
                >
                  {titles[titleIdx]}
                </motion.p>
              </AnimatePresence>
            </motion.div>
            
            <motion.p 
              variants={itemVariants}
              className="text-foreground/75 leading-relaxed text-lg max-w-xl font-light"
            >
              Passionate Full Stack Developer with hands-on experience in building responsive web applications using ReactJS, JavaScript, HTML, CSS, and MongoDB. Skilled in developing user-friendly interfaces.
            </motion.p>

            {/* Quick Contact Badges */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 text-sm text-foreground/60">
              <div className="flex items-center gap-1.5 hover:text-white transition-colors">
                <FiMail className="text-indigo-400" />
                <a href="mailto:rahulkandasamy7@gmail.com">rahulkandasamy7@gmail.com</a>
              </div>
              <div className="flex items-center gap-1.5 hover:text-white transition-colors">
                <FiPhone className="text-fuchsia-400" />
                <a href="tel:+917708398139">7708398139</a>
              </div>
              <div className="flex items-center gap-1.5 hover:text-white transition-colors">
                <FiGithub className="text-emerald-400" />
                <a href="https://github.com/Rahulweb1" target="_blank" rel="noreferrer">github.com/Rahulweb1</a>
              </div>
            </motion.div>

            {/* Quick Stats Grid */}
            <motion.div 
              variants={itemVariants} 
              className="grid grid-cols-3 gap-4 max-w-lg border-t border-white/5 pt-6"
            >
              <div className="p-3 rounded-xl border border-white/5 bg-white/5 hover:border-indigo-500/20 transition duration-300">
                <div className="flex items-center gap-2 mb-1">
                  <FiCpu className="text-indigo-400 w-4 h-4" />
                  <span className="text-[10px] uppercase font-mono tracking-wider text-foreground/50">Stack</span>
                </div>
                <p className="text-sm font-bold text-white">MERN Core</p>
              </div>
              <div className="p-3 rounded-xl border border-white/5 bg-white/5 hover:border-fuchsia-500/20 transition duration-300">
                <div className="flex items-center gap-2 mb-1">
                  <FiBookmark className="text-fuchsia-400 w-4 h-4" />
                  <span className="text-[10px] uppercase font-mono tracking-wider text-foreground/50">Degree</span>
                </div>
                <p className="text-sm font-bold text-white">B.Tech IT</p>
              </div>
              <div className="p-3 rounded-xl border border-white/5 bg-white/5 hover:border-emerald-500/20 transition duration-300">
                <div className="flex items-center gap-2 mb-1">
                  <FiAward className="text-emerald-400 w-4 h-4" />
                  <span className="text-[10px] uppercase font-mono tracking-wider text-foreground/50">Learning</span>
                </div>
                <p className="text-sm font-bold text-white">Active 100%</p>
              </div>
            </motion.div>
            
            {/* Action buttons */}
            <motion.div 
              variants={itemVariants}
              className="pt-2 flex flex-wrap gap-4"
            >
              <a 
                href="https://github.com/Rahulweb1" 
                target="_blank" 
                rel="noreferrer" 
                className="group relative inline-flex items-center gap-2 rounded-2xl px-6 py-4 font-bold text-white transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-emerald-500 opacity-80 blur-sm transition duration-300 group-hover:opacity-100" />
                <span className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-emerald-500" />
                <span className="relative flex items-center gap-2">
                  View GitHub Profile <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
              <a 
                href="#projects" 
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 rounded-2xl px-6 py-4 font-bold bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur transition-all text-foreground/90 hover:text-white hover:-translate-y-0.5 active:translate-y-0"
              >
                Projects
              </a>
            </motion.div>
          </motion.div>

          {/* Hero 3D Canvas */}
          <motion.div 
            className="lg:col-span-5 w-full h-[450px]"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="relative h-full w-full rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl shadow-2xl overflow-hidden">
              <Hero3DCanvas />
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Services Section */}
      <Section id="services" className="py-10 border-t border-white/5">
        <Services />
      </Section>

      {/* About Section */}
      <Section id="about" className="py-10 border-t border-white/5">
        <About />
      </Section>

      {/* Projects Section */}
      <Section id="projects" className="py-10 border-t border-white/5">
        <Projects />
      </Section>

      {/* Workflow Section */}
      <Section id="workflow" className="py-10 border-t border-white/5">
        <Workflow />
      </Section>

      {/* Tasks Section */}
      <Section id="tasks" className="py-10 border-t border-white/5">
        <Tasks />
      </Section>

      {/* Horizon Section */}
      <Section id="horizon" className="py-10 border-t border-white/5">
        <Horizon />
      </Section>

      {/* Contact Section */}
      <Section id="contact" className="py-10 border-t border-white/5">
        <Contact />
      </Section>
    </div>
  );
}