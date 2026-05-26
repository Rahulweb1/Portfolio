import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

const links = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "workflow", label: "Workflow" },
  { id: "tasks", label: "Tasks" },
  { id: "horizon", label: "Horizon" },
  { id: "contact", label: "Connect" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e, id) => {
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setOpen(false);
      return;
    }
    if (location.pathname === "/") {
      e.preventDefault();
      const el = document.getElementById(id);
      if (el) {
        const offset = 80; // height of header + buffer
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = el.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    }
    setOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-background/80 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.1)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link
          to="/"
          onClick={(e) => handleClick(e, "home")}
          className="flex items-center gap-2 group"
        >
          <span className="h-3.5 w-3.5 rounded-full bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-emerald-500 shadow-[0_0_20px_theme(colors.indigo.400/80%)] group-hover:scale-110 transition-transform" />
          <span className="font-bold tracking-tight text-lg bg-clip-text text-transparent bg-[linear-gradient(90deg,#818cf8,#f472b6,#34d399)] group-hover:opacity-90 transition-opacity">
            Rahul K
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.id}
              href={l.id === "home" ? "/" : `/#${l.id}`}
              onClick={(e) => handleClick(e, l.id)}
              className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 text-foreground/80 hover:text-white hover:bg-white/5"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
          aria-label="Toggle Menu"
        >
          {open ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-background/95 backdrop-blur-xl animate-in fade-in slide-in-from-top-5 duration-200">
          <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-2">
            {links.map((l) => (
              <a
                key={l.id}
                href={l.id === "home" ? "/" : `/#${l.id}`}
                onClick={(e) => handleClick(e, l.id)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-sm font-medium transition-colors text-foreground/90 hover:text-white"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
