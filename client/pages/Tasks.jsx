import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";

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
    setTasks((prev) => [{ id: crypto.randomUUID(), text: t }, ...prev]);
    setText("");
  };
  const del = (id) => setTasks((prev) => prev.filter((t) => t.id !== id));

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const valid = useMemo(() => name.trim() && email.trim() && message.trim(), [name, email, message]);

  const submit = (e) => {
    e.preventDefault();
    if (!valid) return;
    setName("");
    setEmail("");
    setMessage("");
    alert("Thank you!");
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="space-y-12">
      <section>
        <h2 className="text-3xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-[linear-gradient(90deg,#818cf8,#f472b6,#34d399)] mb-6">Tasks</h2>
        <div className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur p-6">
          <div className="flex gap-3">
            <input value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add()} placeholder="Add a task" className="flex-1 rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400/50" />
            <button onClick={add} className="relative rounded-xl px-5 py-3 font-semibold text-white">
              <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-emerald-500 opacity-80 blur-sm" />
              <span className="relative">Add</span>
            </button>
          </div>
          <ul className="mt-6 space-y-3">
            {tasks.map((t) => (
              <li key={t.id} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <span>{t.text}</span>
                <button onClick={() => del(t.id)} className="text-foreground/60 hover:text-foreground/90">Delete</button>
              </li>
            ))}
            {!tasks.length && <p className="text-foreground/60">No tasks yet.</p>}
          </ul>
        </div>
      </section>
      <section>
        <h3 className="text-2xl font-semibold mb-4">Contact</h3>
        <form onSubmit={submit} className="rounded-2xl border border-white/15 bg-white/5 backdrop-blur p-6 grid gap-4 md:grid-cols-2">
          <div className="md:col-span-1">
            <label className="text-sm text-foreground/70">Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-fuchsia-400/50" />
          </div>
          <div className="md:col-span-1">
            <label className="text-sm text-foreground/70">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-400/50" />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm text-foreground/70">Message</label>
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={5} className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400/50" />
          </div>
          <div className="md:col-span-2 flex justify-end">
            <button type="submit" disabled={!valid} className="group relative inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white disabled:opacity-60">
              <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500 via-fuchsia-500 to-indigo-500 opacity-80 blur-sm transition duration-300 group-hover:opacity-100" />
              <span className="relative">Send</span>
            </button>
          </div>
        </form>
      </section>
    </motion.div>
  );
}
