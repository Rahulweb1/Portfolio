import { motion } from "framer-motion";
import About from "./About.jsx";
import Projects from "./Projects.jsx";
import Tasks from "./Tasks.jsx";
import { Section } from "../components/Section.jsx";

export default function Index() {
  return (
    <div className="relative">
      <Section id="home" className="pb-10">
        <div className="grid gap-10 md:grid-cols-2 items-center">
          <div>
            <motion.h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight bg-clip-text text-transparent bg-[conic-gradient(at_top_left,_#60a5fa,_#a78bfa,_#f472b6,_#34d399)] drop-shadow-[0_0_25px_RGBA(167,139,250,0.35)]" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>Rahul K</motion.h1>
            <motion.p className="mt-2 text-lg md:text-xl font-semibold text-foreground/90" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>MERN Stack Developer</motion.p>
            <motion.p className="mt-6 text-foreground/80 leading-relaxed max-w-prose" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>MERN Stack Developer who successfully completed an internship at Tech Volt Software Pvt Ltd, with hands-on experience in creating responsive applications using React.js, Node.js, Express.js, and MongoDB.</motion.p>
            <motion.div className="mt-8 flex flex-wrap gap-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
              <a href="/resume.pdf" target="_blank" rel="noreferrer" className="group relative inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold text-white transition [text-shadow:0_0_16px_RGBA(59,130,246,0.5)]">
                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-emerald-500 opacity-80 blur-sm transition duration-300 group-hover:opacity-100" />
                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-emerald-500" />
                <span className="relative">Download Resume</span>
              </a>
              <a href="/#projects" className="inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold bg-white/10 hover:bg-white/15 border border-white/10 backdrop-blur text-foreground/90">View Projects</a>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.35 }} className="relative">
            <div className="relative aspect-square max-w-md mx-auto rounded-3xl border border-white/15 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl shadow-[inset_0_1px_0_RGBA(255,255,255,0.15),0_20px_80px_-20px_RGBA(99,102,241,0.35)]">
              <div className="absolute inset-0 rounded-3xl [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
              <div className="absolute inset-8 rounded-2xl grid place-items-center text-center">
                <div className="space-y-2">
                  <p className="text-sm uppercase tracking-widest text-foreground/60">Available for work</p>
                  <p className="text-2xl font-bold">Let's build something great.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>
      <Section id="about" className="py-12"><About /></Section>
      <Section id="projects" className="py-12"><Projects /></Section>
      <Section id="tasks" className="py-12"><Tasks /></Section>
    </div>
  );
}