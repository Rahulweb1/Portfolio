import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiX, FiArrowUpRight } from "react-icons/fi";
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
      if (window.__lenis) {
        window.__lenis.scrollTo(0, { duration: 1.2 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      setOpen(false);
      return;
    }
    if (location.pathname === "/") {
      if (e?.preventDefault) e.preventDefault();
      if (window.__lenis) {
        window.__lenis.scrollTo(`#${id}`, { offset: -70, duration: 1.4 });
      } else {
        const el = document.getElementById(id);
        if (el) {
          const offset = 70;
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
    }
    setOpen(false);
  };

  return (
    <header className="sticky top-4 z-50 w-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto transition-all duration-300">
      <div className={`mx-auto rounded-full px-5 py-2.5 flex items-center justify-between border transition-all duration-300 ${
        scrolled
          ? "border-white/15 bg-[#05020c]/85 backdrop-blur-2xl shadow-[0_10px_35px_rgba(147,51,234,0.25)]"
          : "border-white/10 bg-[#05020c]/70 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
      }`}>
        <Link
          to="/"
          onClick={(e) => handleNavClick(e, "home")}
          className="flex items-center gap-2.5 group"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-400 shadow-[0_0_12px_#c084fc]"></span>
          </span>
          <span className="font-bold tracking-tight text-base text-white group-hover:text-purple-300 transition-colors">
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

        {/* Right CTA pill button */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={(e) => handleNavClick(e, "contact")}
            className="px-4 py-1.5 rounded-full bg-white text-black text-xs font-bold hover:bg-purple-100 transition-all shadow-[0_0_20px_rgba(255,255,255,0.25)] flex items-center gap-1"
          >
            <span>Let's Talk</span>
            <FiArrowUpRight className="h-3 w-3" />
          </button>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="md:hidden p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-white"
          aria-label="Toggle Menu"
        >
          {open ? <FiX className="h-4 w-4" /> : <FiMenu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <div className="md:hidden mt-2 rounded-2xl border border-white/10 bg-[#05020c]/95 backdrop-blur-2xl p-3 animate-in fade-in slide-in-from-top-3 duration-200 shadow-2xl">
          <div className="flex flex-col gap-1.5">
            {links.map((l) => (
              <a
                key={l.id}
                href={l.id === "home" ? "/" : `/#${l.id}`}
                onClick={(e) => handleNavClick(e, l.id)}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 hover:bg-purple-500/10 border border-white/5 hover:border-purple-500/30 text-sm font-semibold transition-all text-white hover:text-purple-300"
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
