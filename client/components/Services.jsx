import { motion } from "framer-motion";
import { FiCode, FiDatabase, FiLayout } from "react-icons/fi";
import TiltCard from "./TiltCard";

const services = [
  {
    title: "Frontend Craftsmanship",
    description: "Building immersive, interactive user interfaces with React, Tailwind CSS, and Framer Motion for pixel-perfect experiences.",
    icon: FiLayout,
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-cyan-400",
    delay: 0.1
  },
  {
    title: "Backend & API Architecture",
    description: "Designing scalable server-side systems, RESTful APIs, and secure databases using Node.js, Express, and MongoDB.",
    icon: FiDatabase,
    color: "from-emerald-500/20 to-green-500/20",
    iconColor: "text-emerald-400",
    delay: 0.2
  },
  {
    title: "UX/Animation Engineering",
    description: "Transforming static layouts into dynamic, living websites through micro-interactions, 3D elements, and smooth transitions.",
    icon: FiCode,
    color: "from-fuchsia-500/20 to-pink-500/20",
    iconColor: "text-fuchsia-400",
    delay: 0.3
  }
];

export default function Services() {
  return (
    <section className="py-20 relative z-10 w-full flex flex-col items-center">
      <div className="max-w-6xl w-full px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-emerald-400 mb-6 font-space">
            What I Do
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Delivering end-to-end web solutions with a focus on performance, scalability, and breathtaking aesthetics.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: service.delay, duration: 0.5 }}
            >
              <TiltCard className="h-full">
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative p-8 flex flex-col h-full bg-black/40 backdrop-blur-sm border border-white/5 rounded-2xl z-10">
                  <div className={`w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-lg ${service.iconColor}`}>
                    <service.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
                  <p className="text-gray-400 leading-relaxed flex-grow">
                    {service.description}
                  </p>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
