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
import { FiCpu, FiCheckCircle, FiAward, FiBookOpen, FiBriefcase, FiMapPin } from "react-icons/fi";
import TiltCard from "../components/TiltCard.jsx";
import MaskedHeading from "../components/MaskedHeading.jsx";

export default function About() {
  const coreSkills = [
    { icon: SiReact, label: "React.js", desc: "Hooks, SPA architecture, state optimization" },
    { icon: SiJavascript, label: "JavaScript", desc: "ES6+, Async/Await, DOM manipulation" },
    { icon: SiMongodb, label: "MongoDB", desc: "Document modeling, collections, indexing" },
    { icon: SiHtml5, label: "HTML5", desc: "Semantic structure & accessibility" },
    { icon: FaCss3, label: "CSS3", desc: "Flexbox, Grid, CSS animations & Tailwind" },
  ];

  const toolsList = [
    { icon: SiGithub, label: "GitHub", role: "Version Control & CI/CD" },
    { icon: VscCode, label: "VS Code", role: "Primary IDE & Extensions" },
    { icon: SiPostman, label: "Postman", role: "API Testing & Validation" },
    { icon: FiCpu, label: "AI Tools", role: "Productivity & Streamlining" },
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
        <div className="w-full">
          <MaskedHeading 
            text="About Me" 
            tag="h2"
            mediaType="video"
            src="/about.mp4"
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
            weight={800}
            tracking={-0.03}
            lineHeight={1.06}
            textScale={0.075}
          />
        </div>
        <p className="text-gray-300 max-w-2xl text-lg leading-relaxed font-light">
          Passionate Full Stack Developer with hands-on experience building responsive web applications using ReactJS, JavaScript, HTML, CSS, and MongoDB. I focus on writing clean, modular code and crafting high-performance user interfaces.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left Column: Internship & Education Timeline */}
        <motion.div 
          className="lg:col-span-7 space-y-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Internship Card */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2.5 text-white">
              <FiBriefcase className="h-5 w-5 text-white" />
              Professional Internship
            </h3>

            <TiltCard>
              <div className="p-6 sm:p-7 rounded-3xl border border-white/15 bg-white/[0.03] hover:border-white/30 transition duration-300 backdrop-blur-xl shadow-2xl space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <h4 className="text-lg font-bold text-white">Full Stack Developer Intern</h4>
                    <p className="text-sm text-gray-400">Tech Volt Software Pvt Ltd</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-3 py-1 rounded-full border border-white/20 bg-white/10 text-white font-mono font-semibold">
                      Coimbatore, India
                    </span>
                  </div>
                </div>

                <ul className="space-y-2.5 text-sm text-gray-300 font-light leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-white mt-2 flex-shrink-0" />
                    <span>Built responsive web applications from scratch using HTML5, CSS3, JavaScript, and ReactJS.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-white mt-2 flex-shrink-0" />
                    <span>Designed and implemented interactive UI components to improve overall user experience.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-white mt-2 flex-shrink-0" />
                    <span>Collaborated with senior developers to review and refactor code for performance improvements.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-white mt-2 flex-shrink-0" />
                    <span>Deployed and tested new features across multiple modules of a live web platform.</span>
                  </li>
                </ul>
              </div>
            </TiltCard>
          </motion.div>

          {/* Education Journey */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2.5 text-white">
              <FiBookOpen className="h-5 w-5 text-white" />
              Academic Background
            </h3>

            <div className="space-y-4">
              {/* College */}
              <TiltCard>
                <div className="p-6 rounded-2xl border border-white/15 bg-white/[0.03] hover:border-white/25 transition duration-300 backdrop-blur-xl shadow-xl space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-base font-bold text-white">B.Tech Information Technology</h4>
                    <span className="text-xs px-2.5 py-1 rounded-md bg-white/10 border border-white/20 font-mono text-white font-semibold">
                      2026 Passout
                    </span>
                  </div>
                  <p className="text-sm text-gray-400">Erode Sengunthar Engineering College | Erode, India</p>
                  <p className="text-sm font-semibold text-emerald-400 flex items-center gap-1.5 pt-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    GPA: 7.00
                  </p>
                </div>
              </TiltCard>

              {/* Schooling Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] space-y-1">
                  <div className="flex justify-between items-center">
                    <h5 className="text-sm font-bold text-white">HSC (12th)</h5>
                    <span className="text-xs font-mono text-white font-bold">61%</span>
                  </div>
                  <p className="text-xs text-gray-400">Ashram Matric Hr. Sec. School</p>
                  <p className="text-[11px] text-gray-500 font-mono">Erode, Tamil Nadu</p>
                </div>

                <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] space-y-1">
                  <div className="flex justify-between items-center">
                    <h5 className="text-sm font-bold text-white">SSLC (10th)</h5>
                    <span className="text-xs font-mono text-white font-bold">93%</span>
                  </div>
                  <p className="text-xs text-gray-400">Ashram Matric Hr. Sec. School</p>
                  <p className="text-[11px] text-gray-500 font-mono">Erode, Tamil Nadu</p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Skills, Workshop, and Declaration */}
        <motion.div 
          className="lg:col-span-5 space-y-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Core Technical Stack */}
          <motion.div variants={itemVariants}>
            <TiltCard>
              <div className="p-6 rounded-3xl border border-white/15 bg-white/[0.03] backdrop-blur-xl space-y-5 shadow-2xl">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <FiCpu className="h-4 w-4 text-white" />
                  Technical Stack & Proficiencies
                </h3>

                <div className="space-y-3">
                  {coreSkills.map(({ icon: Icon, label, desc }) => (
                    <div
                      key={label}
                      className="p-3 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.06] hover:border-white/20 transition-all flex items-center gap-3.5 group cursor-default"
                    >
                      <div className="p-2 rounded-lg bg-white/5 border border-white/10 text-white group-hover:scale-110 transition-transform">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-white">{label}</p>
                        <p className="text-xs text-gray-400 font-light">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Developer Tools */}
                <div className="pt-2 border-t border-white/10 space-y-2.5">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400 font-bold">
                    Tools & Environments
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    {toolsList.map(({ icon: Icon, label, role }) => (
                      <div
                        key={label}
                        className="p-2.5 rounded-xl border border-white/10 bg-white/5 flex items-center gap-2 text-white"
                      >
                        <Icon className="h-4 w-4 flex-shrink-0" />
                        <div className="truncate">
                          <span className="text-xs font-semibold block">{label}</span>
                          <span className="text-[10px] text-gray-400 block truncate">{role}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>

          {/* Workshop Highlight */}
          <motion.div variants={itemVariants}>
            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-white/20 transition-all space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <FiAward className="h-4 w-4 text-white" />
                  Deep Learning for NLP
                </h4>
                <span className="text-xs font-mono text-gray-400">10/2023</span>
              </div>
              <p className="text-xs text-gray-300 font-light">
                NIT Trichy • Explored deep learning structures, tokenization algorithms, and neural parsing models.
              </p>
            </div>
          </motion.div>

          {/* Formal Signed Declaration */}
          <motion.div variants={itemVariants}>
            <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.02] space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                <FiCheckCircle className="text-white" /> Official Verification
              </h4>
              <p className="text-xs text-gray-300 leading-relaxed font-light italic">
                "I hereby declare that the information provided in this portfolio and resume is true, accurate, and complete to the best of my knowledge."
              </p>
              <div className="flex justify-between items-center pt-2 border-t border-white/10 text-[11px] font-mono text-gray-400">
                <span className="flex items-center gap-1">
                  <FiMapPin className="h-3 w-3" /> Erode, Tamil Nadu, India
                </span>
                <span className="text-white font-bold">RAHUL K</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
