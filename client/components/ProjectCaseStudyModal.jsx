import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiExternalLink, FiGithub, FiCheckCircle, FiLayers, FiServer, FiCpu, FiDatabase } from "react-icons/fi";
import { useEffect } from "react";

export default function ProjectCaseStudyModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", stiffness: 200, damping: 25 }}
          className="relative w-full max-w-3xl rounded-3xl border border-white/20 bg-[#070b14]/95 p-6 sm:p-8 shadow-2xl backdrop-blur-2xl z-10 my-8 max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-6 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full border border-white/20 bg-white/10 text-gray-300">
                  {project.category || "Case Study"}
                </span>
                <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Production Ready
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {project.title}
              </h2>
              <p className="text-gray-300 text-sm sm:text-base mt-1 font-light">
                {project.valueProp || project.desc}
              </p>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/15 text-gray-400 hover:text-white transition-all"
              aria-label="Close modal"
            >
              <FiX className="h-5 w-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="space-y-6">
            {/* The Challenge & Solution */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02]">
                <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-2 flex items-center gap-1.5">
                  <FiLayers className="text-white" /> The Problem
                </h4>
                <p className="text-sm text-gray-300 leading-relaxed font-light">
                  {project.problem || "Bridging responsive UI performance with modular, scalable data flow."}
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02]">
                <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-2 flex items-center gap-1.5">
                  <FiCheckCircle className="text-white" /> Engineering Solution
                </h4>
                <p className="text-sm text-gray-300 leading-relaxed font-light">
                  {project.solution || "Architected modern responsive components with streamlined state and asynchronous API integrations."}
                </p>
              </div>
            </div>

            {/* Architecture Highlights */}
            {project.architecture && (
              <div className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-white font-bold flex items-center gap-2">
                  <FiServer className="text-white" /> Architecture & Key Decisions
                </h4>
                <ul className="space-y-2 text-sm text-gray-300 font-light">
                  {project.architecture.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-white mt-2 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tech Stack Matrix */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-gray-400">
                Technologies & Tools Applied
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 text-gray-200 font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/20 bg-white/5 hover:bg-white/15 text-white text-sm font-semibold transition-all"
                  >
                    <FiGithub className="h-4 w-4" /> Source Code
                  </a>
                )}
                {project.demo && project.demo !== "#" && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-black hover:bg-gray-200 text-sm font-bold transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                  >
                    <FiExternalLink className="h-4 w-4" /> Launch App
                  </a>
                )}
              </div>
              <button
                onClick={onClose}
                className="text-xs font-mono text-gray-400 hover:text-white transition-colors"
              >
                Close (Esc)
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
