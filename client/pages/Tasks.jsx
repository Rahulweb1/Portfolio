import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiTrash2, FiCheckSquare } from "react-icons/fi";
import MaskedHeading from "../components/MaskedHeading.jsx";
import GlareHover from "../components/GlareHover.jsx";

export default function Tasks() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("rahul_portfolio_scratchpad_tasks");
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      { id: "1", text: "Master advanced React hooks and performance optimization", completed: true },
      { id: "2", text: "Build fullstack MERN projects with real-time socket connections", completed: true },
      { id: "3", text: "Explore Three.js and custom GLSL WebGL shaders", completed: false },
      { id: "4", text: "Contribute to open-source developer tooling", completed: false }
    ];
  });

  const [text, setText] = useState("");

  useEffect(() => {
    try {
      localStorage.setItem("rahul_portfolio_scratchpad_tasks", JSON.stringify(tasks));
    } catch {}
  }, [tasks]);

  const add = () => {
    if (!text.trim()) return;
    const newTask = { id: Date.now().toString(), text: text.trim(), completed: false };
    setTasks([newTask, ...tasks]);
    setText("");
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const del = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;
  const completionPct = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="space-y-4">
        <div className="w-full">
          <MaskedHeading 
            text="Developer Scratchpad" 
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
            align="left"
            weight={800}
            tracking={-0.03}
            lineHeight={1.06}
            textScale={0.065}
          />
        </div>
        <p className="text-gray-300 max-w-2xl text-lg leading-relaxed font-light">
          Need a quick roadmap scratchpad? Add your daily development goals or tasks here. They will persist in your browser's local storage.
        </p>
      </div>

      {/* Cyber-Board Container */}
      <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
        {/* Decorative corner lines */}
        <div className="absolute top-0 left-0 w-8 h-[1px] bg-white/40" />
        <div className="absolute top-0 left-0 w-[1px] h-8 bg-white/40" />
        <div className="absolute bottom-0 right-0 w-8 h-[1px] bg-white/40" />
        <div className="absolute bottom-0 right-0 w-[1px] h-8 bg-white/40" />

        {/* Board Stats Panel */}
        <div className="grid grid-cols-3 gap-4 border-b border-white/10 pb-6">
          <div className="text-center p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <p className="text-[10px] uppercase font-mono tracking-wider text-gray-400 mb-1">Total Goals</p>
            <p className="text-xl font-bold text-white">{totalCount}</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <p className="text-[10px] uppercase font-mono tracking-wider text-gray-400 mb-1">Completed</p>
            <p className="text-xl font-bold text-white">{completedCount}</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <p className="text-[10px] uppercase font-mono tracking-wider text-gray-400 mb-1">Remaining</p>
            <p className="text-xl font-bold text-gray-300">{totalCount - completedCount}</p>
          </div>
        </div>

        {/* Visual Progress Bar */}
        {totalCount > 0 && (
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-gray-400">SCRATCHPAD COMPLETION RATE</span>
              <span className="text-white font-bold">{completionPct}%</span>
            </div>
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden p-[1px] border border-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${completionPct}%` }}
                className="h-full rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]"
              />
            </div>
          </div>
        )}

        {/* Input box styled as prompt console */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 rounded-xl bg-[#030712]/90 border border-white/15 px-4 py-3 flex items-center gap-2.5 focus-within:border-white/40 focus-within:ring-2 focus-within:ring-white/10 transition-all">
            <span className="text-white font-mono text-xs select-none">$</span>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && add()}
              placeholder="Enter new objective..."
              className="flex-1 bg-transparent border-none outline-none text-sm placeholder:text-gray-500 transition-all text-white font-mono"
            />
            <span className="h-3 w-1.5 bg-white animate-[pulse_1s_infinite] select-none" />
          </div>
          
          <button
            onClick={add}
            className="rounded-xl px-6 py-3.5 font-bold text-black bg-white hover:bg-gray-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] flex items-center justify-center gap-1.5 active:scale-95"
          >
            <FiPlus className="h-4 w-4" /> Deploy Goal
          </button>
        </div>

        {/* Tasks List */}
        <div className="pt-2">
          <ul className="space-y-3">
            <AnimatePresence initial={false}>
              {tasks.map((t) => (
                <motion.li
                  key={t.id}
                  initial={{ opacity: 0, y: -10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, scale: 0.95, height: 0 }}
                  transition={{ type: "spring", stiffness: 120, damping: 15 }}
                  className="overflow-hidden"
                >
                  <GlareHover
                    glareColor="#ffffff"
                    glareOpacity={0.2}
                    glareAngle={-35}
                    borderRadius="0.75rem"
                    className="w-full"
                  >
                    <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/20 px-4 py-3.5 transition-all group">
                      <button
                        onClick={() => toggleComplete(t.id)}
                        className="flex items-center gap-3.5 text-left flex-1"
                      >
                        <span
                          className={`h-5 w-5 rounded-md border flex items-center justify-center transition-all ${
                            t.completed
                              ? "bg-white border-white text-black shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                              : "border-white/30 hover:border-white"
                          }`}
                        >
                          {t.completed && <FiCheckSquare className="h-3.5 w-3.5 text-black" />}
                        </span>
                        <span
                          className={`text-sm select-none transition-all font-light ${
                            t.completed ? "line-through text-gray-500 font-extralight" : "text-white"
                          }`}
                        >
                          {t.text}
                        </span>
                      </button>
                      <button
                        onClick={() => del(t.id)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors opacity-60 group-hover:opacity-100"
                        title="Delete goal"
                      >
                        <FiTrash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </GlareHover>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>
    </div>
  );
}
