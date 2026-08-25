import { motion } from "framer-motion";
import MaskedHeading from "./MaskedHeading.jsx";
import GlareHover from "./GlareHover.jsx";

const techExploring = [
  { name: "Next.js 14", type: "Fullstack Framework", progress: "85%" },
  { name: "TypeScript", type: "Type Safety", progress: "70%" },
  { name: "Three.js & R3F", type: "3D WebGL", progress: "60%" },
  { name: "GraphQL", type: "API Query Language", progress: "40%" },
  { name: "AI Integration", type: "LLMs & Vision APIs", progress: "50%" },
  { name: "Docker", type: "Containerization", progress: "30%" }
];

export default function Horizon() {
  return (
    <section className="py-20 relative w-full flex justify-center z-10">
      {/* Background Radar Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center opacity-15">
         <div className="w-[800px] h-[800px] rounded-full border border-white/10 absolute" />
         <div className="w-[600px] h-[600px] rounded-full border border-white/10 absolute" />
         <div className="w-[400px] h-[400px] rounded-full border border-white/20 absolute border-dashed" />
         <motion.div 
           className="w-[800px] h-0.5 bg-gradient-to-r from-transparent via-white/50 to-transparent absolute"
           animate={{ rotate: 360 }}
           transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
         />
      </div>

      <div className="max-w-6xl w-full px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="mb-6 flex justify-center w-full">
            <MaskedHeading 
              text="Learning Horizon" 
              tag="h2"
              mediaType="video"
              src="/horizon.mp4"
              fillScale={1.25}
              parallax={26}
              reveal="rise"
              trigger="view"
              drift={18}
              brightness={1.15}
              saturation={1.3}
              duration={1.1}
              stagger={0.09}
              align="center"
              weight={800}
              tracking={-0.03}
              lineHeight={1.06}
              textScale={0.065}
            />
          </div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto font-light">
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
              className="h-full"
            >
              <GlareHover
                glareColor="#ffffff"
                glareOpacity={0.25}
                glareAngle={-45}
                glareSize={250}
                transitionDuration={650}
                borderRadius="1rem"
                className="h-full w-full"
              >
                <div className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-white/25 transition-all group overflow-hidden relative h-full flex flex-col justify-between shadow-xl">
                  <div className="relative z-10 flex flex-col justify-between h-full">
                    <div>
                      <p className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">{tech.type}</p>
                      <h3 className="text-xl font-bold text-white mb-4">{tech.name}</h3>
                    </div>
                    
                    <div className="mt-4">
                      <div className="flex justify-between text-xs text-gray-400 mb-2 font-mono">
                        <span>Proficiency</span>
                        <span className="text-white">{tech.progress}</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-gradient-to-r from-gray-400 to-white"
                          initial={{ width: "0%" }}
                          whileInView={{ width: tech.progress }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.5 }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </GlareHover>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
