import { useMemo, useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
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
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <h2 className="text-3xl md:text-4xl font-extrabold bg-clip-text text-transparent bg-[linear-gradient(90deg,#818cf8,#f472b6,#34d399)] mb-8">Contact</h2>
      <form onSubmit={submit} className="mx-auto max-w-2xl rounded-2xl border border-white/15 bg-white/5 backdrop-blur p-6 space-y-4">
        <div>
          <label className="text-sm text-foreground/70">Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-fuchsia-400/50" />
        </div>
        <div>
          <label className="text-sm text-foreground/70">Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-400/50" />
        </div>
        <div>
          <label className="text-sm text-foreground/70">Message</label>
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={6} className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400/50" />
        </div>
        <div className="flex justify-end">
          <button type="submit" disabled={!valid} className="group relative inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold text-white disabled:opacity-60">
            <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-emerald-500 opacity-80 blur-sm transition duration-300 group-hover:opacity-100" />
            <span className="relative">Send Message</span>
          </button>
        </div>
      </form>
    </motion.div>
  );
}
