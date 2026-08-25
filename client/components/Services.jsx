import { motion } from "framer-motion";
import { FiCode, FiDatabase, FiLayout } from "react-icons/fi";
import TiltCard from "./TiltCard.jsx";
import MaskedHeading from "./MaskedHeading.jsx";

const services = [
  {
    title: "Frontend Craftsmanship",
    description: "Building immersive, interactive user interfaces with React, Tailwind CSS, and Framer Motion for pixel-perfect experiences.",
    icon: FiLayout,
    delay: 0.1
  },
  {
    title: "Backend & API Architecture",
    description: "Designing scalable server-side systems, RESTful APIs, and secure databases using Node.js, Express, and MongoDB.",
    icon: FiDatabase,
    delay: 0.2
  },
  {
    title: "UX/Animation Engineering",
    description: "Transforming static layouts into dynamic, living websites through micro-interactions, 3D elements, and smooth transitions.",
    icon: FiCode,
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
          <div className="mb-6 flex justify-center w-full">
            <MaskedHeading
              text="What I Do"
              tag="h2"
              mediaType="video"
              src="/reel.mp4"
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
              textScale={0.075}
            />
          </div>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto font-light">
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
                <div className="relative p-8 flex flex-col h-full bg-white/[0.03] backdrop-blur-md border border-white/10 hover:border-white/20 rounded-2xl z-10 shadow-xl transition-all">
                  <div className="w-14 h-14 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center mb-6 shadow-lg text-white">
                    <service.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-gray-300 leading-relaxed font-light flex-grow">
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
