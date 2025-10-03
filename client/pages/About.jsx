import { motion } from "framer-motion";
import { SiCss3, SiHtml5, SiJavascript, SiMongodb, SiNodedotjs, SiReact, SiTailwindcss } from "react-icons/si";

export default function About() {
  const skills = [
    { icon: SiReact, label: "React.js" },
    { icon: SiNodedotjs, label: "Node.js" },
    { icon: SiJavascript, label: "JavaScript" },
    { icon: SiHtml5, label: "HTML5" },
    { icon: SiCss3, label: "CSS3" },
    { icon: SiMongodb, label: "MongoDB" },
    { icon: SiTailwindcss, label: "Tailwind CSS" },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <section className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-[linear-gradient(90deg,#818cf8,#f472b6,#34d399)]">About Me</h2>
          <p className="text-foreground/80 leading-relaxed">I'm Rahul K, a dedicated MERN Stack Developer passionate about transforming ideas into scalable and interactive web applications. I focus on clean, efficient code and building engaging digital experiences.</p>
          
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
            <h3 className="text-xl font-semibold mb-3">Education</h3>
            <ul className="space-y-4 text-foreground/80">
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_theme(colors.emerald.400/70%)]" />
                <div>
                  <p className="font-medium">10th (HSLC)</p>
                  <p className="text-sm text-foreground/60">Percentage: 93%</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-indigo-400 shadow-[0_0_12px_theme(colors.indigo.400/70%)]" />
                <div>
                  <p className="font-medium">12th (SSLC)</p>
                  <p className="text-sm text-foreground/60">Percentage: 61%</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_12px_theme(colors.purple.400/70%)]" />
                <div>
                  <p className="font-medium">Full Stack Internship</p>
                  <p className="text-sm text-foreground/60">Tech Volt Software Pvt Ltd</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6">
            <h3 className="text-xl font-semibold mb-4">Skills</h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
              {skills.map(({ icon: Icon, label }) => (
                <div key={label} className="group rounded-xl border border-white/10 bg-white/5 p-4 text-center hover:bg-white/10 transition">
                  <Icon className="mx-auto h-7 w-7 text-foreground/90 group-hover:drop-shadow-[0_0_18px_rgba(99,102,241,0.5)]" />
                  <p className="mt-2 text-sm text-foreground/80">{label}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur p-6">
            <h3 className="text-xl font-semibold mb-3">What I Do</h3>
            <p className="text-foreground/80 mb-4">I specialize in building modern front-end interfaces with React, crafting REST APIs with Node.js and Express, and managing complex databases with MongoDB. I also use Tailwind CSS to design responsive and visually engaging layouts.</p>
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <h4 className="font-medium text-foreground/90 mb-2">Frontend</h4>
                <p className="text-sm text-foreground/70">React, HTML5, CSS3, Tailwind CSS</p>
              </div>
              <div className="p-4 rounded-xl border border-white/10 bg-white/5">
                <h4 className="font-medium text-foreground/90 mb-2">Backend</h4>
                <p className="text-sm text-foreground/70">Node.js, Express, MongoDB</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
