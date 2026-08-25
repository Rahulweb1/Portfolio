import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import GooeyNav from "./GooeyNav.jsx";

const links = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "projects", label: "Work", href: "#projects" },
  { id: "engineering", label: "Engineering", href: "#engineering" },
  { id: "contact", label: "Connect", href: "#contact" },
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

  const handleNavClick = (e, item) => {
    const id = typeof item === "string" ? item : item.id;
    if (id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setOpen(false);
      return;
    }
    if (location.pathname === "/") {
      if (e?.preventDefault) e.preventDefault();
      const el = document.getElementById(id);
      if (el) {
        const offset = 80;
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
          ? "border-b border-white/10 bg-[#030712]/85 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link
          to="/"
          onClick={(e) => handleNavClick(e, "home")}
          className="flex items-center gap-2.5 group"
        >
          <span className="h-3 w-3 rounded-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.9)] group-hover:scale-110 transition-transform" />
          <span className="font-bold tracking-tight text-lg text-white group-hover:text-gray-300 transition-colors">
            Rahul K
          </span>
        </Link>

        {/* Desktop GooeyNav */}
        <div className="hidden md:flex items-center">
          <GooeyNav
            items={links}
            particleCount={14}
            particleDistances={[75, 12]}
            particleR={90}
            initialActiveIndex={0}
            animationTime={500}
            timeVariance={250}
            colors={[1, 2, 3, 1, 2, 3, 1, 4]}
            onItemClick={handleNavClick}
          />
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-white"
          aria-label="Toggle Menu"
        >
          {open ? <FiX className="h-5 w-5" /> : <FiMenu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <div className="md:hidden border-t border-white/10 bg-[#030712]/95 backdrop-blur-2xl animate-in fade-in slide-in-from-top-5 duration-200">
          <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col gap-2">
            {links.map((l) => (
              <a
                key={l.id}
                href={l.id === "home" ? "/" : `/#${l.id}`}
                onClick={(e) => handleNavClick(e, l.id)}
                className="w-full px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-semibold transition-colors text-white"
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
