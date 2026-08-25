import { useRef } from "react";
import GlareHover from "./GlareHover.jsx";

export default function TiltCard({ 
  children, 
  className = "", 
  maxTilt = 10, 
  scale = 1.02, 
  glareColor = "#ffffff",
  glareOpacity = 0.25,
  glareAngle = -35,
  glareSize = 280,
  transitionDuration = 700,
  borderRadius = "1rem",
  ...rest 
}) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const tiltX = (maxTilt / 2 - px * maxTilt).toFixed(2);
    const tiltY = (py * maxTilt - maxTilt / 2).toFixed(2);
    el.style.transform = `perspective(1000px) rotateX(${tiltY}deg) rotateY(${tiltX}deg) scale(${scale})`;
  };

  const reset = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
  };

  return (
    <div 
      ref={ref} 
      onMouseMove={handleMove} 
      onMouseLeave={reset} 
      className={`transition-transform duration-200 will-change-transform h-full ${className}`} 
      {...rest}
    >
      <GlareHover
        glareColor={glareColor}
        glareOpacity={glareOpacity}
        glareAngle={glareAngle}
        glareSize={glareSize}
        transitionDuration={transitionDuration}
        borderRadius={borderRadius}
        className="h-full w-full"
      >
        {children}
      </GlareHover>
    </div>
  );
}
