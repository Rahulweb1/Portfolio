import { motion } from "framer-motion";
import { FaCss3 } from "react-icons/fa";
import { 
  SiReact, 
  SiNodedotjs, 
  SiJavascript, 
  SiHtml5, 
  SiMongodb, 
  SiTailwindcss, 
  SiVite, 
  SiGithub, 
  SiExpress 
} from "react-icons/si";
import { VscCode } from "react-icons/vsc";
import TiltCard from "../components/TiltCard.jsx";

export default function About() {
  const frontendSkills = [
    { icon: SiReact, label: "React.js", color: "text-[#61dafb]", shadow: "hover:shadow-[#61dafb]/20 hover:border-[#61dafb]/40" },
    { icon: SiJavascript, label: "JavaScript", color: "text-[#f7df1e]", shadow: "hover:shadow-[#f7df1e]/20 hover:border-[#f7df1e]/40" },
    { icon: SiHtml5, label: "HTML5", color: "text-[#e34f26]", shadow: "hover:shadow-[#e34f26]/20 hover:border-[#e34f26]/40" },
    { icon: FaCss3, label: "CSS3", color: "text-[#1572b6]", shadow: "hover:shadow-[#1572b6]/20 hover:border-[#1572b6]/40" },
    { icon: SiTailwindcss, label: "Tailwind CSS", color: "text-[#38bdf8]", shadow: "hover:shadow-[#38bdf8]/20 hover:border-[#38bdf8]/40" },
    { icon: SiVite, label: "Vite", color: "text-[#646cff]", shadow: "hover:shadow-[#646cff]/20 hover:border-[#646cff]/40" },
  ];

  const backendSkills = [
    { icon: SiNodedotjs, label: "Node.js", color: "text-[#339933]", shadow: "hover:shadow-[#339933]/20 hover:border-[#339933]/40" },
    { icon: SiExpress, label: "Express.js", color: "text-[#ffffff]", shadow: "hover:shadow-white/20 hover:border-white/40" },
    { icon: SiMongodb, label: "MongoDB", color: "text-[#47a248]", shadow: "hover:shadow-[#47a248]/20 hover:border-[#47a248]/40" },
  ];

  const toolSkills = [
    { icon: SiGithub, label: "GitHub", color: "text-[#ffffff]", shadow: "hover:shadow-white/20 hover:border-white/40" },
    { icon: VscCode, label: "VS Code", color: "text-[#007acc]", shadow: "hover:shadow-[#007acc]/20 hover:border-[#007acc]/40" },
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
      transition: { type: "spring", stiffness: 100 }
    }
  };

  return (
    <div className="space-y-16">
      {/* Title */}
      <div className="space-y-4">
        <h2 className="text-4xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-emerald-400">
          About Me
        </h2>
        <p className="text-foreground/70 max-w-2xl text-lg leading-relaxed font-light">
          I'm Rahul K, a dedicated Full Stack Developer with hands-on experience in building responsive web applications. I focus on clean, efficient code and developing user-friendly interfaces.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Education & Experience Timeline (Left column, 7 spans) */}
        <motion.div 
          className="lg:col-span-7 space-y-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Timeline Wrapper */}
          <div className="space-y-10">
            {/* Internship Section */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-bold flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-fuchsia-500 shadow-[0_0_12px_#d946ef]" />
                Professional Internship
              </h3>
              
              <div className="relative border-l-2 border-fuchsia-500/30 pl-6 ml-1 space-y-6">
                <div className="relative">
                  <span className="absolute -left-[32px] top-1.5 h-4 w-4 rounded-full bg-fuchsia-500 border-4 border-[#030712] shadow-[0_0_12px_#d946ef]" />
                  <TiltCard>
                    <div className="p-6 rounded-2xl border border-fuchsia-500/20 bg-fuchsia-500/[0.02] hover:bg-fuchsia-500/[0.04] transition duration-300 backdrop-blur-md shadow-lg shadow-fuchsia-500/5">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <div>
                          <h4 className="text-lg font-bold text-white group-hover:text-fuchsia-400 transition-colors">Full Stack Developer Intern</h4>
                          <p className="text-sm text-foreground/60">Tech Volt Software Pvt Ltd | Coimbatore, India</p>
                        </div>
                        <span className="text-xs px-3 py-1 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 text-fuchsia-300 font-semibold uppercase font-mono tracking-wider">
                          Completed
                        </span>
                      </div>
                      <ul className="list-disc list-inside text-sm text-foreground/80 space-y-2 mt-4 font-light">
                        <li>Built responsive web applications from scratch using HTML5, CSS3, JavaScript, and ReactJS.</li>
                        <li>Designed and implemented interactive UI components to improve overall user experience.</li>
                        <li>Collaborated with senior developers to review and refactor code for performance improvements.</li>
                        <li>Deployed and tested new features across multiple modules of a live web platform.</li>
                      </ul>
                    </div>
                  </TiltCard>
                </div>
              </div>
            </motion.div>

            {/* Education Section */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-bold flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-indigo-500 shadow-[0_0_12px_#6366f1]" />
                Education Journey
              </h3>

              <div className="relative border-l-2 border-indigo-500/30 pl-6 ml-1 space-y-6">
                {/* College */}
                <div className="relative">
                  <span className="absolute -left-[32px] top-1.5 h-4 w-4 rounded-full bg-indigo-500 border-4 border-[#030712] shadow-[0_0_12px_#6366f1]" />
                  <TiltCard>
                    <div className="p-6 rounded-2xl border border-indigo-500/20 bg-indigo-500/[0.02] hover:bg-indigo-500/[0.04] transition duration-300 backdrop-blur-md shadow-lg shadow-indigo-500/5">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                        <h4 className="text-lg font-bold text-white">B.Tech Information Technology</h4>
                        <span className="text-xs px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/30 font-semibold text-indigo-400 font-mono">2022 - Present</span>
                      </div>
                      <p className="text-sm text-foreground/60">Erode Sengunthar College | Erode, India</p>
                      <p className="text-sm font-semibold text-emerald-400 mt-3 flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        GPA: 7.00
                      </p>
                    </div>
                  </TiltCard>
                </div>

                {/* 12th */}
                <div className="relative">
                  <span className="absolute -left-[32px] top-1.5 h-4 w-4 rounded-full bg-indigo-500/60 border-4 border-[#030712]" />
                  <TiltCard>
                    <div className="p-6 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/[0.08] transition duration-300 backdrop-blur-md">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                        <h4 className="text-base font-bold text-white">HSC (12th Grade)</h4>
                        <span className="text-xs text-foreground/50 font-mono">Completed</span>
                      </div>
                      <p className="text-sm text-foreground/60">Ashram Matric Hr. Sec. School | Erode, Tamil Nadu</p>
                      <p className="text-sm font-semibold text-indigo-400 mt-2">Percentage: 61%</p>
                    </div>
                  </TiltCard>
                </div>

                {/* 10th */}
                <div className="relative">
                  <span className="absolute -left-[32px] top-1.5 h-4 w-4 rounded-full bg-indigo-500/30 border-4 border-[#030712]" />
                  <TiltCard>
                    <div className="p-6 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/[0.08] transition duration-300 backdrop-blur-md">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                        <h4 className="text-base font-bold text-white">SSLC (10th Grade)</h4>
                        <span className="text-xs text-foreground/50 font-mono">Completed</span>
                      </div>
                      <p className="text-sm text-foreground/60">Ashram Matric Hr. Sec. School | Erode, Tamil Nadu</p>
                      <p className="text-sm font-semibold text-indigo-400 mt-2">Percentage: 93%</p>
                    </div>
                  </TiltCard>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Skills & Services (Right column, 5 spans) */}
        <motion.div 
          className="lg:col-span-5 space-y-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Skill Groups */}
          <motion.div variants={itemVariants} className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md space-y-6 shadow-2xl">
            <h3 className="text-xl font-bold text-white">Technical Skills</h3>
            
            {/* Frontend */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-wider text-foreground/50 font-mono font-bold">Frontend Stack</h4>
              <div className="flex flex-wrap gap-2">
                {frontendSkills.map(({ icon: Icon, label, color, shadow }) => (
                  <div key={label} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-all duration-300 group cursor-default shadow-sm ${shadow}`}>
                    <Icon className={`h-4 w-4 ${color} group-hover:scale-110 transition-transform`} />
                    <span className="text-xs font-semibold text-foreground/90">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Backend */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-wider text-foreground/50 font-mono font-bold">Backend & DB</h4>
              <div className="flex flex-wrap gap-2">
                {backendSkills.map(({ icon: Icon, label, color, shadow }) => (
                  <div key={label} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-all duration-300 group cursor-default shadow-sm ${shadow}`}>
                    <Icon className={`h-4 w-4 ${color} group-hover:scale-110 transition-transform`} />
                    <span className="text-xs font-semibold text-foreground/90">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-wider text-foreground/50 font-mono font-bold">Tools & Editors</h4>
              <div className="flex flex-wrap gap-2">
                {toolSkills.map(({ icon: Icon, label, color, shadow }) => (
                  <div key={label} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-all duration-300 group cursor-default shadow-sm ${shadow}`}>
                    <Icon className={`h-4 w-4 ${color} group-hover:scale-110 transition-transform`} />
                    <span className="text-xs font-semibold text-foreground/90">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Workshop Section */}
          <motion.div variants={itemVariants} className="p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.02] hover:bg-emerald-500/[0.04] transition duration-300 backdrop-blur-md space-y-4 shadow-lg shadow-emerald-500/5">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_12px_#10b981]" />
              Workshop Training
            </h3>
            <div>
              <h4 className="font-bold text-white text-base">Deep Learning for NLP</h4>
              <p className="text-sm text-foreground/60 mt-0.5">NIT Trichy | Oct 2023</p>
              <p className="text-xs text-foreground/40 mt-1 font-mono">Trichy, India</p>
              <p className="text-xs text-foreground/80 mt-2 leading-relaxed font-light">
                Explored deep learning structures for parsing textual data, embedding semantic tokenization algorithms, and applying parsing networks.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
