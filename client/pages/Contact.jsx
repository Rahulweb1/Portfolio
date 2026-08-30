import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiGithub, FiLinkedin, FiMapPin, FiSend, FiCheck, FiCopy, FiMessageSquare } from "react-icons/fi";
import GlareHover from "../components/GlareHover.jsx";
import MaskedHeading from "../components/MaskedHeading.jsx";
import MagneticButton from "../components/MagneticButton.jsx";

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    topic: "Frontend Development",
    message: ""
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("rahulkandasamy7@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfolio Inquiry] ${formData.topic} - from ${formData.name}`);
    const body = encodeURIComponent(`Hi Rahul,\n\nName: ${formData.name}\nEmail: ${formData.email}\nTopic: ${formData.topic}\n\nMessage:\n${formData.message}\n\n--\nSent via Rahul K Portfolio`);
    window.open(`mailto:rahulkandasamy7@gmail.com?subject=${subject}&body=${body}`, '_blank');
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 4000);
  };

  return (
    <div className="space-y-16">
      {/* Header */}
      <div className="space-y-4">
        <div className="pill-badge">
          <span className="pill-badge-tag">CONTACT</span>
          <span className="text-xs font-mono font-semibold text-purple-200 tracking-wide">
            Let's Collaborate • Open for Opportunities
          </span>
        </div>

        <div className="w-full">
          <MaskedHeading 
            text="Get In Touch" 
            tag="h2"
            mediaType="video"
            src="/projects.mp4"
            blur={3}
            fillScale={1.35}
            objectPosition="left 20%"
            parallax={20}
            reveal="rise"
            trigger="view"
            drift={14}
            brightness={1.25}
            saturation={1.4}
            duration={1.1}
            stagger={0.09}
            align="left"
            weight={800}
            tracking={-0.03}
            lineHeight={1.06}
            textScale={0.075}
          />
        </div>
        <p className="text-slate-300 max-w-2xl text-lg leading-relaxed font-light">
          Whether you have an upcoming project, are looking to hire a dedicated full stack developer, or want to discuss modern React engineering — my inbox is always open.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left Column: Direct Communication Channels */}
        <div className="lg:col-span-5 space-y-6">
          <GlareHover
            borderRadius="1.5rem"
            glareOpacity={0.35}
            glareColor="#ffffff"
            className="w-full"
          >
            <div className="p-6 sm:p-7 rounded-3xl border border-white/10 bg-[#05020c]/85 hover:border-purple-500/30 backdrop-blur-2xl shadow-2xl space-y-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <FiMessageSquare className="text-purple-400" /> Direct Channels
              </h3>

              <div className="space-y-3">
                {/* Email Card (Consistent Prominent Card) */}
                <div className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-purple-500/40 hover:bg-[#070312]/90 transition-all flex items-center justify-between group">
                  <a 
                    href="mailto:rahulkandasamy7@gmail.com" 
                    className="flex items-center gap-3 flex-grow"
                  >
                    <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 group-hover:scale-105 transition-transform">
                      <FiMail className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-slate-400 block">Primary Email</span>
                      <span className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                        rahulkandasamy7@gmail.com
                      </span>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn-icon !p-2 ml-2"
                    title="Copy Email"
                    aria-label="Copy Email"
                  >
                    {copiedEmail ? <FiCheck className="h-4 w-4 text-emerald-400" /> : <FiCopy className="h-4 w-4" />}
                  </button>
                </div>

                {/* Phone */}
                <a
                  href="tel:+917708598139"
                  className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-purple-500/40 hover:bg-[#070312]/90 transition-all flex items-center gap-3 group"
                >
                  <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 group-hover:scale-105 transition-transform">
                    <FiPhone className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400 block">Direct Contact Number</span>
                    <span className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                      +91 77085 98139
                    </span>
                  </div>
                </a>

                {/* GitHub */}
                <a
                  href="https://github.com/Rahulweb1"
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-purple-500/40 hover:bg-[#070312]/90 transition-all flex items-center gap-3 group"
                >
                  <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 group-hover:scale-105 transition-transform">
                    <FiGithub className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400 block">Source Code & Repositories</span>
                    <span className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                      github.com/Rahulweb1
                    </span>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/rahul-k-631153319/"
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-purple-500/40 hover:bg-[#070312]/90 transition-all flex items-center gap-3 group"
                >
                  <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 group-hover:scale-105 transition-transform">
                    <FiLinkedin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-slate-400 block">Professional Network</span>
                    <span className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
                      linkedin.com/in/rahul-k-631153319
                    </span>
                  </div>
                </a>
              </div>

              {/* Location Badge */}
              <div className="pt-3 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-slate-400">
                <FiMapPin className="text-purple-400 flex-shrink-0" />
                <span>Erode, Tamil Nadu, India • UTC+5:30 (IST)</span>
              </div>
            </div>
          </GlareHover>
        </div>

        {/* Right Column: Direct Note Dispatcher */}
        <div className="lg:col-span-7">
          <GlareHover
            borderRadius="1.5rem"
            glareOpacity={0.35}
            glareColor="#ffffff"
            className="w-full"
          >
            <div className="p-6 sm:p-8 rounded-3xl border border-white/10 bg-[#05020c]/85 hover:border-purple-500/30 backdrop-blur-2xl shadow-2xl space-y-6">
              <div>
                <h3 className="text-xl font-bold text-white">Send a Direct Message</h3>
                <p className="text-xs text-slate-400 font-light mt-1">
                  Fill out your note below to dispatch a message directly to my inbox.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 block">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 text-sm transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-slate-300 block">Your Email</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 text-sm transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label id="topic-label" className="text-xs font-mono text-slate-300 block">Discussion Topic (Select One)</label>
                  <div className="flex flex-wrap gap-2.5 p-2 bg-[#05020c]/90 rounded-2xl border border-white/10" role="radiogroup" aria-labelledby="topic-label">
                    {["Frontend Development", "Full Stack MERN", "Job Opportunity", "General Query"].map((topic) => {
                      const isSelected = formData.topic === topic;
                      return (
                        <button
                          type="button"
                          key={topic}
                          onClick={() => setFormData({ ...formData, topic })}
                          role="radio"
                          aria-checked={isSelected}
                          className={`py-2 px-3.5 rounded-full font-mono text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer select-none ${
                            isSelected
                              ? "bg-white text-black font-bold shadow-[0_0_20px_rgba(255,255,255,0.4)] border border-white scale-105"
                              : "bg-white/5 text-slate-300 border border-white/10 hover:border-purple-500/50 hover:bg-purple-500/10 hover:text-white"
                          }`}
                        >
                          <span className={`h-2.5 w-2.5 rounded-full flex-shrink-0 transition-all ${
                            isSelected ? "bg-purple-600 ring-2 ring-purple-300 scale-110" : "border-2 border-white/40 bg-transparent"
                          }`} />
                          <span>{topic}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-300 block">Message Details</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your project, question, or opportunity..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl border border-white/10 bg-white/5 text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 text-sm transition-all resize-none"
                  />
                </div>

                <MagneticButton
                  type="submit"
                  className="btn-primary w-full !py-3.5 shadow-[0_0_30px_rgba(255,255,255,0.25)]"
                >
                  <FiSend className="h-4 w-4" />
                  <span>{formSubmitted ? "Dispatching..." : "Send Note via Mail Client"}</span>
                </MagneticButton>
              </form>
            </div>
          </GlareHover>
        </div>
      </div>
    </div>
  );
}
