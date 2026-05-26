import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiTwitter, FiArrowUpRight } from "react-icons/fi";
import TiltCard from "../components/TiltCard";

export default function Contact() {
  const socials = [
    {
      name: "GitHub",
      description: "Explore my open-source projects and code repositories.",
      icon: FiGithub,
      link: "https://github.com/Rahulweb1",
      color: "from-gray-600 to-gray-900",
      delay: 0.1
    },
    {
      name: "LinkedIn",
      description: "Connect with me professionally and view my experience.",
      icon: FiLinkedin,
      link: "https://linkedin.com/in/rahul-k", // Defaulting to a generic one
      color: "from-blue-500 to-blue-800",
      delay: 0.2
    },
    {
      name: "Email",
      description: "Send me an email directly for inquiries and collaborations.",
      icon: FiMail,
      link: "mailto:rahulkandasamy7@gmail.com",
      color: "from-emerald-400 to-teal-700",
      delay: 0.3
    },
    {
      name: "Twitter / X",
      description: "Follow me for tech updates, thoughts, and latest trends.",
      icon: FiTwitter,
      link: "https://twitter.com",
      color: "from-sky-400 to-blue-600",
      delay: 0.4
    }
  ];

  return (
    <div className="space-y-16 py-10">
      {/* Title */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-fuchsia-400 to-indigo-400"
        >
          Let's Connect
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-foreground/70 text-lg leading-relaxed"
        >
          I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions. Feel free to reach out through any of these platforms!
        </motion.p>
      </div>

      {/* Social Links Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
        {socials.map((social, index) => {
          const Icon = social.icon;
          return (
            <motion.div
              key={social.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: social.delay, duration: 0.5 }}
            >
              <TiltCard className="h-full">
                <a 
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex h-full flex-col p-6 rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-white/20 transition-all"
                >
                  {/* Background Glow */}
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br ${social.color}`} />
                  
                  {/* Content */}
                  <div className="relative flex flex-col h-full z-10">
                    <div className="flex justify-between items-start mb-6">
                      <div className={`p-4 rounded-xl bg-gradient-to-br ${social.color} shadow-lg shadow-black/20`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <FiArrowUpRight className="w-6 h-6 text-white/30 group-hover:text-white/80 group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/70 transition-all">
                      {social.name}
                    </h3>
                    <p className="text-sm text-foreground/60 leading-relaxed group-hover:text-foreground/80 transition-colors">
                      {social.description}
                    </p>
                  </div>
                </a>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
