import { motion } from "framer-motion";
import { FiTarget, FiCode, FiCpu, FiGlobe } from "react-icons/fi";
import MaskedHeading from "./MaskedHeading.jsx";
import GlareHover from "./GlareHover.jsx";

const workflowSteps = [
  {
    id: 1,
    title: "Concept & Strategy",
    description: "Mapping out architecture, database schemas, and UX flows before writing a single line of code.",
    icon: FiTarget,
  },
  {
    id: 2,
    title: "Development & Logic",
    description: "Building scalable APIs, robust logic, and interactive components using modern frameworks.",
    icon: FiCode,
  },
  {
    id: 3,
    title: "Optimization & UI",
    description: "Refining performance, adding micro-animations, and polishing the visual design for a premium feel.",
    icon: FiCpu,
  },
  {
    id: 4,
    title: "Deployment & Scaling",
    description: "Deploying securely to production, monitoring metrics, and ensuring seamless scalability.",
    icon: FiGlobe,
  }
];

export default function Workflow() {
  return (
    <section className="py-20 relative w-full flex justify-center z-10 overflow-hidden">
      <div className="max-w-6xl w-full px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="mb-6 flex justify-center w-full">
            <MaskedHeading 
              text="Development Workflow" 
              tag="h2"
              mediaType="video"
              src="/workflow.mp4"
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
              textScale={0.06}
            />
          </div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto font-light">
            A systematic approach to transforming ideas into robust, deployed web applications.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connector Line */}
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/10 -translate-y-1/2 hidden md:block rounded-full">
            <motion.div 
              className="h-full bg-gradient-to-r from-white/20 via-white to-white/20 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]"
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
            {workflowSteps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className="relative group"
              >
                {/* Mobile Connector */}
                {index !== workflowSteps.length - 1 && (
                  <div className="absolute top-full left-1/2 w-0.5 h-8 bg-white/10 -translate-x-1/2 md:hidden">
                     <motion.div 
                        className="w-full bg-white"
                        initial={{ height: "0%" }}
                        whileInView={{ height: "100%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                      />
                  </div>
                )}
                
                <GlareHover
                  glareColor="#ffffff"
                  glareOpacity={0.25}
                  glareAngle={-45}
                  glareSize={250}
                  transitionDuration={650}
                  borderRadius="1rem"
                  className="h-full w-full"
                >
                  <div className="bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center hover:border-white/25 transition-all duration-300 transform group-hover:-translate-y-2 group-hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] h-full flex flex-col items-center">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center bg-white/10 border border-white/20 mb-6 relative">
                      <step.icon className="w-8 h-8 text-white relative z-10" />
                      <div className="absolute inset-0 rounded-full animate-ping opacity-15 bg-white" />
                    </div>
                    
                    <div className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-gray-300 mb-4 font-mono">
                      STAGE 0{step.id}
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                    <p className="text-gray-300 text-sm leading-relaxed font-light">{step.description}</p>
                  </div>
                </GlareHover>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
