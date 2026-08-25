import { useState, useEffect, useRef, useCallback } from "react";
import { 
  FiLayers, 
  FiCpu, 
  FiArrowRight, 
  FiCode, 
  FiDatabase, 
  FiCheckCircle 
} from "react-icons/fi";
import "./HeroShowcaseBox.css";

const slides = [
  {
    id: 0,
    tabLabel: "Overview",
    label: "MERN STACK DEVELOPER",
    headline: "Built With React",
    footerTags: "React • Node.js • MongoDB",
    cards: [
      {
        icon: FiCpu,
        title: "CORE STACK",
        value: "React.js & Node.js",
        detail: "HTML5, CSS3, Modern Web Technologies"
      },
      {
        icon: FiLayers,
        title: "COMPLETED PROJECTS",
        value: "5 Live Projects",
        detail: "E-Commerce, AI Chatbot, QR & Weather"
      }
    ]
  },
  {
    id: 1,
    tabLabel: "Skills",
    label: "WHAT I WORK WITH",
    headline: "Skills That Ship",
    footerTags: "React • Node.js • MongoDB",
    cards: [
      {
        icon: FiCode,
        title: "FRONTEND DEVELOPMENT",
        value: "React.js & JavaScript",
        detail: "JavaScript (ES6+), HTML5, Responsive UI"
      },
      {
        icon: FiDatabase,
        title: "DATABASE & TOOLS",
        value: "MongoDB & REST APIs",
        detail: "Node.js, Express.js, Git"
      }
    ]
  },
  {
    id: 2,
    tabLabel: "Projects",
    label: "FEATURED WORK",
    headline: "5 Web Projects",
    footerTags: "React • Node.js • MongoDB",
    cards: [
      {
        icon: FiLayers,
        title: "Web Applications",
        value: "E-Commerce & AI Chat",
        detail: "React, Node.js, REST APIs, MongoDB"
      },
      {
        icon: FiCheckCircle,
        title: "Interactive Tools",
        value: "QR Code & Weather App",
        detail: "React, Vite, Live OpenWeather API"
      }
    ],
    showCta: true
  }
];

export default function HeroShowcaseBox({ onExploreProjects }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef(null);

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (!isHovered) {
      timerRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 4500);
    }
  }, [isHovered]);

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [resetTimer]);

  const goToSlide = (idx) => {
    setCurrentSlide(idx);
    resetTimer();
  };

  const slide = slides[currentSlide];

  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="hero-showcase-box select-none"
    >
      {/* CRT Scanline Texture */}
      <div className="hero-showcase-scanlines" />

      {/* Subtle Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.04] via-transparent to-black/80 pointer-events-none" />

      {/* ================= FIXED SHELL: TOP BAR ================= */}
      <div className="relative z-30 px-4 py-3 border-b border-white/10 bg-white/[0.02] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
            RAHUL K
          </span>
        </div>

        {/* Clickable Tabs */}
        <div className="flex items-center gap-1.5 bg-black/50 px-1.5 py-1 rounded-lg border border-white/10">
          {slides.map((s) => (
            <button
              key={s.id}
              onClick={() => goToSlide(s.id)}
              className={`text-[10px] font-mono px-2 py-0.5 rounded transition-all ${
                currentSlide === s.id 
                  ? "bg-white text-black font-bold shadow-sm" 
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {s.tabLabel}
            </button>
          ))}
        </div>
      </div>

      {/* ================= AUTO-SLIDING INNER CONTENT ================= */}
      <div className="relative z-10 flex-1 p-5 overflow-hidden flex flex-col justify-center">
        <div 
          key={slide.id}
          className="h-full flex flex-col justify-between animate-slide-fade"
        >
          {/* Header Lines */}
          <div className="space-y-1.5">
            <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-semibold block">
              {slide.label}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {slide.headline}
            </h3>
          </div>

          {/* 2 Stat/Detail Cards */}
          <div className="grid grid-cols-1 gap-2.5 my-auto py-2">
            {slide.cards.map((card) => {
              const CardIcon = card.icon;
              return (
                <div 
                  key={card.title}
                  className="p-3.5 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md space-y-1 hover:border-white/20 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CardIcon className="text-emerald-400 h-4 w-4" />
                      <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400">
                        {card.title}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm font-bold text-white">{card.value}</p>
                  <p className="text-[11px] text-gray-400 font-light">{card.detail}</p>
                </div>
              );
            })}
          </div>

          {/* Bottom Slide Action / Info */}
          <div className="pt-1 flex items-center justify-between">
            {slide.showCta ? (
              <button
                onClick={() => onExploreProjects && onExploreProjects()}
                className="text-xs font-bold text-black bg-white px-4 py-2 rounded-xl hover:bg-gray-200 transition-all inline-flex items-center gap-1.5 shadow-[0_0_20px_rgba(255,255,255,0.25)]"
              >
                <span>View Projects</span>
                <FiArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <span className="text-[10px] font-mono text-gray-400">
                {slide.footerTags}
              </span>
            )}
            
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                Erode, India
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ================= FIXED SHELL: BOTTOM BAR ================= */}
      <div className="relative z-20 px-4 py-2.5 border-t border-white/10 bg-black/60 flex items-center justify-between text-[10px] font-mono text-gray-400">
        <span>0{currentSlide + 1} / 03</span>

        {/* Progress Dots (Clickable) */}
        <div className="flex gap-1.5 items-center">
          {slides.map((s) => (
            <button
              key={s.id}
              onClick={() => goToSlide(s.id)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                currentSlide === s.id 
                  ? "w-6 bg-white" 
                  : "w-1.5 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        {/* Auto-play status indicator */}
        <span className="flex items-center gap-1.5">
          <span className={`h-1.5 w-1.5 rounded-full ${isHovered ? "bg-amber-400" : "bg-emerald-400 animate-pulse"}`} />
          <span>{isHovered ? "Paused" : "Auto-playing"}</span>
        </span>
      </div>
    </div>
  );
}
