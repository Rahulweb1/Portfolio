import { useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiCopy, FiCheck, FiArrowUpRight, FiSend, FiMessageSquare } from "react-icons/fi";
import TiltCard from "../components/TiltCard.jsx";
import MaskedHeading from "../components/MaskedHeading.jsx";
import MagneticButton from "../components/MagneticButton.jsx";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState("Opportunity Discussion");
  const [message, setMessage] = useState("");

  const copyEmail = () => {
    navigator.clipboard.writeText("rahulkandasamy7@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendEmail = (e) => {
    e.preventDefault();
    const mailtoUrl = `mailto:rahulkandasamy7@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    window.location.href = mailtoUrl;
  };

  const channels = [
    {
      name: "GitHub",
      description: "Explore open-source repositories & active builds.",
      icon: FiGithub,
      link: "https://github.com/Rahulweb1",
      handle: "@Rahulweb1"
    },
    {
      name: "LinkedIn",
      description: "Connect professionally and review credentials.",
      icon: FiLinkedin,
      link: "https://linkedin.com/in/rahul-k",
      handle: "Rahul K"
    },
    {
      name: "Direct Call / WhatsApp",
      description: "Available for urgent calls & technical discussions.",
      icon: FiPhone,
      link: "tel:+917708598139",
      handle: "+91 7708598139"
    }
  ];

  return (
    <div className="space-y-12 py-6 pb-20">
      {/* Title */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="flex justify-center w-full">
          <MaskedHeading 
            text="Let's Connect" 
            tag="h2"
            mediaType="video"
            src="/hero.mp4"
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
            weight={900}
            tracking={-0.03}
            lineHeight={1.06}
            textScale={0.08}
          />
        </div>
        <p className="text-gray-300 text-base sm:text-lg leading-relaxed font-light">
          Whether you are looking to hire a passionate Full Stack Developer, collaborate on a cutting-edge project, or talk tech — I am just a message away.
        </p>
      </div>

      {/* Top 3 Quick Channels (GitHub, LinkedIn, Direct Call) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
        {channels.map((channel) => {
          const Icon = channel.icon;
          return (
            <TiltCard key={channel.name}>
              <a
                href={channel.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between p-5 rounded-2xl border border-white/15 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.06] transition-all h-full shadow-lg"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-white/10 border border-white/15 text-white group-hover:scale-105 transition-transform">
                    <Icon className="h-5 w-5" />
                  </div>
                  <FiArrowUpRight className="h-4 w-4 text-gray-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white mb-0.5">{channel.name}</h4>
                  <p className="text-xs text-gray-400 mb-2 font-mono">{channel.handle}</p>
                  <p className="text-xs text-gray-300 font-light">{channel.description}</p>
                </div>
              </a>
            </TiltCard>
          );
        })}
      </div>

      {/* Main Bottom Grid: Direct Email Box + Message Dispatcher */}
      <div className="grid gap-6 lg:grid-cols-12 max-w-5xl mx-auto items-stretch">
        {/* Direct Email Box */}
        <div className="lg:col-span-5 flex flex-col">
          <TiltCard className="h-full">
            <div className="p-6 sm:p-7 rounded-3xl border border-white/15 bg-white/[0.03] backdrop-blur-xl shadow-2xl space-y-6 h-full flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider text-gray-400">Direct Email</span>
                  <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Active Inbox
                  </span>
                </div>

                <div>
                  <p className="text-base sm:text-lg font-bold text-white tracking-tight break-all">
                    rahulkandasamy7@gmail.com
                  </p>
                  <p className="text-xs text-gray-400 mt-1 font-light">
                    Direct inbox response time: within 24 hours
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-white/15 bg-white/5 hover:bg-white/15 text-white text-xs font-mono transition-all"
                >
                  {copied ? <FiCheck className="h-4 w-4 text-emerald-400" /> : <FiCopy className="h-4 w-4" />}
                  {copied ? "Copied to Clipboard!" : "Copy Email to Clipboard"}
                </button>

                <a
                  href="mailto:rahulkandasamy7@gmail.com"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white text-black text-xs font-bold hover:bg-gray-200 transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                >
                  <FiMail className="h-4 w-4" />
                  Launch Mail Client
                </a>
              </div>
            </div>
          </TiltCard>
        </div>

        {/* Interactive Quick Note Dispatcher */}
        <div className="lg:col-span-7 flex flex-col">
          <TiltCard className="h-full">
            <form
              onSubmit={handleSendEmail}
              className="p-6 sm:p-8 rounded-3xl border border-white/15 bg-white/[0.03] backdrop-blur-xl shadow-2xl h-full flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                    <FiMessageSquare className="h-5 w-5 text-white" />
                    Send a Direct Note
                  </h3>
                  <span className="text-xs font-mono text-gray-400">Direct Mail Dispatch</span>
                </div>

                {/* Quick Subject Selectors */}
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-gray-400 block">
                    Select Topic
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {["Opportunity Discussion", "Project Collaboration", "Technical Consultation", "General Inquiry"].map((topic) => (
                      <button
                        type="button"
                        key={topic}
                        onClick={() => setSubject(topic)}
                        className={`text-xs px-3 py-1.5 rounded-xl border transition-all font-mono select-none ${
                          subject === topic
                            ? "bg-white text-black font-bold border-white"
                            : "bg-white/5 text-gray-300 border-white/10 hover:border-white/20"
                        }`}
                      >
                        {topic}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message Body */}
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-gray-400 block">
                    Your Message
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hi Rahul, I came across your portfolio and would like to discuss..."
                    className="w-full rounded-2xl bg-[#030712]/90 border border-white/15 p-4 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/20 font-light resize-none transition-all"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <MagneticButton
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-white text-black font-bold text-sm hover:bg-gray-100 transition-all shadow-[0_0_25px_rgba(255,255,255,0.25)] flex items-center justify-center gap-2"
                >
                  <FiSend className="h-4 w-4" />
                  Dispatch Email to Rahul K
                </MagneticButton>
              </div>
            </form>
          </TiltCard>
        </div>
      </div>
    </div>
  );
}
