import { motion } from "framer-motion";

const techExploring = [
  { name: "Next.js 14", type: "Fullstack Framework", color: "from-white to-gray-500", progress: "85%" },
  { name: "TypeScript", type: "Type Safety", color: "from-blue-400 to-blue-600", progress: "70%" },
  { name: "Three.js & R3F", type: "3D WebGL", color: "from-fuchsia-400 to-purple-600", progress: "60%" },
  { name: "GraphQL", type: "API Query Language", color: "from-pink-500 to-rose-600", progress: "40%" },
  { name: "AI Integration", type: "LLMs & Vision APIs", color: "from-emerald-400 to-teal-600", progress: "50%" },
  { name: "Docker", type: "Containerization", color: "from-cyan-400 to-blue-500", progress: "30%" }
];

export default function Horizon() {
  return (
    <section className="py-20 relative w-full flex justify-center z-10">
      {/* Background Radar Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center opacity-20">
         <div className="w-[800px] h-[800px] rounded-full border border-cyan-500/20 absolute" />
         <div className="w-[600px] h-[600px] rounded-full border border-cyan-500/20 absolute" />
         <div className="w-[400px] h-[400px] rounded-full border border-cyan-500/30 absolute border-dashed" />
         <motion.div 
           className="w-[800px] h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent absolute"
           animate={{ rotate: 360 }}
           transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
         />
      </div>

      <div className="max-w-6xl w-full px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-6 font-space">
            Learning Horizon
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Technologies I am currently exploring to expand my engineering capabilities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {techExploring.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all group overflow-hidden relative"
            >
              {/* Hover Glow */}
              <div className={`absolute -inset-1 bg-gradient-to-r ${tech.color} opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500`} />
              
              <div className="relative z-10 flex flex-col justify-between h-full">
                <div>
                  <p className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-2">{tech.type}</p>
                  <h3 className="text-xl font-bold text-white mb-4">{tech.name}</h3>
                </div>
                
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-gray-400 mb-2 font-mono">
                    <span>Proficiency</span>
                    <span>{tech.progress}</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      className={`h-full bg-gradient-to-r ${tech.color}`}
                      initial={{ width: "0%" }}
                      whileInView={{ width: tech.progress }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
