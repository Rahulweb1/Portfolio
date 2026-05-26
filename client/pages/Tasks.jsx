import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiTrash2, FiCheckSquare } from "react-icons/fi";

export default function Tasks() {
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem("rk_tasks");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [text, setText] = useState("");

  useEffect(() => {
    localStorage.setItem("rk_tasks", JSON.stringify(tasks));
  }, [tasks]);

  const add = () => {
    const t = text.trim();
    if (!t) return;
    setTasks((prev) => [{ id: crypto.randomUUID(), text: t, completed: false }, ...prev]);
    setText("");
  };

  const del = (id) => setTasks((prev) => prev.filter((t) => t.id !== id));

  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const completedCount = tasks.filter(t => t.completed).length;
  const totalCount = tasks.length;
  const completionPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="space-y-12">
      {/* Title */}
      <div className="space-y-4">
        <h2 className="text-4xl md:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-indigo-400 to-fuchsia-400">
          Developer Scratchpad
        </h2>
        <p className="text-foreground/70 max-w-2xl text-lg leading-relaxed font-light">
          Need a quick roadmap scratchpad? Add your daily development goals or tasks here. They will persist in your browser's local storage.
        </p>
      </div>

      {/* Cyber-Board Container */}
      <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-[#030712]/40 backdrop-blur-xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
        {/* Decorative corner lines */}
        <div className="absolute top-0 left-0 w-8 h-[1px] bg-indigo-500/50" />
        <div className="absolute top-0 left-0 w-[1px] h-8 bg-indigo-500/50" />
        <div className="absolute bottom-0 right-0 w-8 h-[1px] bg-fuchsia-500/50" />
        <div className="absolute bottom-0 right-0 w-[1px] h-8 bg-fuchsia-500/50" />

        {/* Board Stats Panel */}
        <div className="grid grid-cols-3 gap-4 border-b border-white/5 pb-6">
          <div className="text-center p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <p className="text-[10px] uppercase font-mono tracking-wider text-foreground/50 mb-1">Total Goals</p>
            <p className="text-xl font-bold text-white">{totalCount}</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <p className="text-[10px] uppercase font-mono tracking-wider text-foreground/50 mb-1">Completed</p>
            <p className="text-xl font-bold text-emerald-400">{completedCount}</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <p className="text-[10px] uppercase font-mono tracking-wider text-foreground/50 mb-1">Remaining</p>
            <p className="text-xl font-bold text-fuchsia-400">{totalCount - completedCount}</p>
          </div>
        </div>

        {/* Visual Progress Bar */}
        {totalCount > 0 && (
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-foreground/50">SCRATCHPAD COMPLETION RATE</span>
              <span className="text-indigo-400 font-bold">{completionPct}%</span>
            </div>
            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden p-[1px] border border-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${completionPct}%` }}
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-emerald-500 shadow-[0_0_12px_rgba(99,102,241,0.5)]"
              />
            </div>
          </div>
        )}

        {/* Input box styled as prompt console */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 rounded-xl bg-[#030712]/90 border border-white/10 px-4 py-3 flex items-center gap-2.5 focus-within:border-indigo-500/50 focus-within:ring-2 focus-within:ring-indigo-500/20 transition-all">
            <span className="text-emerald-400 font-mono text-xs select-none">$</span>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && add()}
              placeholder="Enter new objective..."
              className="flex-1 bg-transparent border-none outline-none text-sm placeholder:text-foreground/30 transition-all text-white font-mono"
            />
            <span className="h-3 w-1.5 bg-emerald-400 animate-[pulse_1s_infinite] select-none" />
          </div>
          
          <button
            onClick={add}
            className="relative rounded-xl px-6 py-3.5 font-bold text-white group overflow-hidden flex items-center justify-center gap-1.5 transition-transform active:scale-95"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-emerald-500 opacity-90 transition-opacity group-hover:opacity-100" />
            <span className="relative flex items-center gap-1.5">
              <FiPlus className="h-4 w-4" /> Deploy Goal
            </span>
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
                  <div className="flex items-center justify-between gap-4 rounded-xl border border-white/5 bg-white/5 hover:bg-white/[0.08] hover:border-white/10 px-4 py-3.5 transition-all group">
                    <button
                      onClick={() => toggleComplete(t.id)}
                      className="flex items-center gap-3.5 text-left flex-1"
                    >
                      <span
                        className={`h-5 w-5 rounded-md border flex items-center justify-center transition-all ${
                          t.completed
                            ? "bg-indigo-500 border-indigo-500 text-white shadow-[0_0_8px_#6366f1]"
                            : "border-white/20 hover:border-indigo-400"
                        }`}
                      >
                        {t.completed && <FiCheckSquare className="h-3.5 w-3.5" />}
                      </span>
                      <span
                        className={`text-sm select-none transition-all font-light ${
                          t.completed ? "line-through text-foreground/30 font-extralight" : "text-white"
                        }`}
                      >
                        {t.text}
                      </span>
                    </button>
                    <button
                      onClick={() => del(t.id)}
                      className="p-1.5 rounded-lg text-foreground/45 hover:text-rose-400 hover:bg-rose-500/10 transition-colors opacity-60 group-hover:opacity-100"
                      title="Delete goal"
                    >
                      <FiTrash2 className="h-4 w-4" />
                    </button>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>

            {!tasks.length && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-8 text-foreground/50 text-sm font-light font-mono flex items-center justify-center gap-2"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-ping" />
                CONSOLE CLEAR: NO SCRATCHPAD DIRECTIVES
              </motion.div>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
