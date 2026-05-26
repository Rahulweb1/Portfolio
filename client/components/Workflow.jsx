import { motion } from "framer-motion";
import { FiTarget, FiCode, FiCpu, FiGlobe } from "react-icons/fi";

const workflowSteps = [
  {
    id: 1,
    title: "Concept & Strategy",
    description: "Mapping out architecture, database schemas, and UX flows before writing a single line of code.",
    icon: FiTarget,
    color: "text-yellow-400",
    bgGlow: "bg-yellow-400/20"
  },
  {
    id: 2,
    title: "Development & Logic",
    description: "Building scalable APIs, robust logic, and interactive components using modern frameworks.",
    icon: FiCode,
    color: "text-blue-400",
    bgGlow: "bg-blue-400/20"
  },
  {
    id: 3,
    title: "Optimization & UI",
    description: "Refining performance, adding micro-animations, and polishing the visual design for a premium feel.",
    icon: FiCpu,
    color: "text-fuchsia-400",
    bgGlow: "bg-fuchsia-400/20"
  },
  {
    id: 4,
    title: "Deployment & Scaling",
    description: "Deploying securely to production, monitoring metrics, and ensuring seamless scalability.",
    icon: FiGlobe,
    color: "text-emerald-400",
    bgGlow: "bg-emerald-400/20"
  }
];

export default function Workflow() {
  return (
    <section className="py-20 relative w-full flex justify-center z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-fuchsia-900/10 to-transparent pointer-events-none" />
      
      <div className="max-w-6xl w-full px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400 mb-6 font-space">
            Development Workflow
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A systematic approach to transforming ideas into robust, deployed web applications.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connector Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2 hidden md:block rounded-full">
            <motion.div 
              className="h-full bg-gradient-to-r from-yellow-400 via-blue-400 via-fuchsia-400 to-emerald-400 rounded-full"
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
                  <div className="absolute top-full left-1/2 w-1 h-8 bg-white/10 -translate-x-1/2 md:hidden">
                     <motion.div 
                        className="w-full bg-gradient-to-b from-blue-400 to-fuchsia-400"
                        initial={{ height: "0%" }}
                        whileInView={{ height: "100%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                      />
                  </div>
                )}
                
                <div className="bg-black/60 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-center hover:border-white/20 transition-all duration-300 transform group-hover:-translate-y-2 group-hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] h-full flex flex-col items-center">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center ${step.bgGlow} border border-white/5 mb-6 relative`}>
                    <step.icon className={`w-8 h-8 ${step.color} relative z-10`} />
                    <div className="absolute inset-0 rounded-full animate-ping opacity-20 bg-white" />
                  </div>
                  
                  <div className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-gray-300 mb-4 font-mono">
                    STAGE 0{step.id}
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
