import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-[#030108]/90 backdrop-blur-2xl relative z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
        <p>© {new Date().getFullYear()} <span className="font-semibold text-white">Rahul K</span>. Built with React, Tailwind CSS & Framer Motion.</p>
        
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/Rahulweb1"
            target="_blank"
            rel="noreferrer"
            className="btn-ghost !px-3 !py-1 text-slate-300 hover:text-white"
            aria-label="GitHub Profile"
          >
            <FiGithub className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/rahul-k-631153319/"
            target="_blank"
            rel="noreferrer"
            className="btn-ghost !px-3 !py-1 text-purple-300 hover:text-white"
            aria-label="LinkedIn Profile"
          >
            <FiLinkedin className="h-3.5 w-3.5 text-purple-400" />
            <span>LinkedIn</span>
          </a>
          <a
            href="mailto:rahulkandasamy7@gmail.com"
            className="btn-ghost !px-3 !py-1 text-slate-300 hover:text-white"
            aria-label="Send Email"
          >
            <FiMail className="h-3.5 w-3.5" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
