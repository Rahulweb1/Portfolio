import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "tasks", label: "Tasks" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const handleClick = (e, id) => {
    if (id === "home") return;
    if (location.pathname === "/") {
      e.preventDefault();
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    setOpen(false);
  };

  const linkBase = "px-4 py-2 rounded-full text-sm font-medium transition-colors text-foreground/80 hover:text-foreground bg-white/5 hover:bg-white/10";

  return (
    <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-background/40 bg-background/70 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-emerald-400 shadow-[0_0_20px_theme(colors.indigo.400/60%)]" />
          <span className="font-extrabold tracking-tight bg-clip-text text-transparent bg-[linear-gradient(90deg,#818cf8,#f472b6,#34d399)]">Rahul K</span>
        </Link>
        <nav className="hidden md:flex items-center gap-2">
          {links.map((l) => (
            l.id === "home" ? (
              <a key={l.id} href="/" className={linkBase}>{l.label}</a>
            ) : (
              <a key={l.id} href={`/#${l.id}`} onClick={(e) => handleClick(e, l.id)} className={linkBase}>{l.label}</a>
            )
          ))}
        </nav>
        <button onClick={() => setOpen((v) => !v)} className="md:hidden p-2 rounded-md bg-white/5 hover:bg-white/10" aria-label="Toggle Menu">
          {open ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/10 bg-background/80 backdrop-blur">
          <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-2">
            {links.map((l) => (
              l.id === "home" ? (
                <a key={l.id} href="/" className="w-full px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10" onClick={() => setOpen(false)}>{l.label}</a>
              ) : (
                <a key={l.id} href={`/#${l.id}`} className="w-full px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10" onClick={(e) => handleClick(e, l.id)}>{l.label}</a>
              )
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
