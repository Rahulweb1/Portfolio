import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import TiltCard from "../components/TiltCard.jsx";

const projects = [
  {
    title: "Personal Portfolio Website",
    desc: "My personal portfolio website built using React.js, styled with glassmorphism and deployed to Firebase Hosting. Features animations, tilt effects, and responsive design.",
    tech: ["React.js"],
    demo: "https://example.com/portfolio-demo",
    github: "https://github.com/example/portfolio",
  },
  {
    title: "QR Code Generator App",
    desc: "A dynamic QR Code Generator built with React.js. Users can input data, set image size, generate QR codes via external API, and download the resulting image.",
    tech: ["React.js", "API Integration"],
    demo: "https://your-qrcode-app-link.com",
    github: "https://github.com/your-qrcode-repo",
  },
];

export default function Projects() {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <h2 className="text-3xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-[linear-gradient(90deg,#818cf8,#f472b6,#34d399)] mb-8">Projects</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.div key={p.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <TiltCard className="rounded-2xl border border-white/15 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl p-6 shadow-[inset_0_1px_0_RGBA(255,255,255,0.15),0_20px_80px_-20px_RGBA(167,139,250,0.35)]">
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-foreground/80">{p.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="text-xs px-2 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur">{t}</span>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-3">
                <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg px-4 py-2 bg-white/10 hover:bg-white/15 border border-white/10"><FiExternalLink /> Live Demo</a>
                <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg px-4 py-2 bg-white/10 hover:bg-white/15 border border-white/10"><FiGithub /> GitHub</a>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
