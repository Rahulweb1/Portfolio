import React, { useRef, useState, useCallback } from "react";
import "./GlareHover.css";

/**
 * High-performance 3D perspective tilt component with specular glare reflection
 * and layered z-axis elevation for interactive depth.
 */
export default function Card3D({
  children,
  className = "",
  style = {},
  maxTilt = 10,
  glare = true,
  glareOpacity = 0.35,
  glareColor = "#ffffff",
  glareAngle = -30,
  glareSize = 300,
  transitionDuration = 800,
  scale = 1.02,
  perspective = 1000,
  borderRadius = "1.5rem",
  ...props
}) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState("perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)");
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const hex = glareColor.replace('#', '');
  let rgba = glareColor;
  if (/^[0-9A-Fa-f]{6}$/.test(hex)) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    rgba = `rgba(${r}, ${g}, ${b}, ${glareOpacity})`;
  } else if (/^[0-9A-Fa-f]{3}$/.test(hex)) {
    const r = parseInt(hex[0] + hex[0], 16);
    const g = parseInt(hex[1] + hex[1], 16);
    const b = parseInt(hex[2] + hex[2], 16);
    rgba = `rgba(${r}, ${g}, ${b}, ${glareOpacity})`;
  }

  const handleMouseMove = useCallback(
    (e) => {
      const card = cardRef.current;
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;

      const normalizedX = (clientX / rect.width) * 2 - 1; // -1 to 1
      const normalizedY = (clientY / rect.height) * 2 - 1; // -1 to 1

      const rotateX = -normalizedY * maxTilt;
      const rotateY = normalizedX * maxTilt;

      setTransform(
        `perspective(${perspective}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(${scale})`
      );

      if (glare) {
        setGlarePos({
          x: (clientX / rect.width) * 100,
          y: (clientY / rect.height) * 100,
          opacity: glareOpacity,
        });
      }
    },
    [maxTilt, perspective, scale, glare, glareOpacity]
  );

  const handleMouseLeave = () => {
    setTransform(`perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale(1)`);
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  const ghVars = {
    '--gh-width': '100%',
    '--gh-height': 'auto',
    '--gh-bg': 'transparent',
    '--gh-br': borderRadius,
    '--gh-angle': `${glareAngle}deg`,
    '--gh-duration': `${transitionDuration}ms`,
    '--gh-size': `${glareSize}%`,
    '--gh-rgba': rgba,
    '--gh-border': 'transparent'
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glare-hover relative transition-transform duration-200 ease-out will-change-transform ${className}`}
      style={{
        ...ghVars,
        transformStyle: "preserve-3d",
        transform,
        borderRadius,
        ...style,
      }}
      {...props}
    >
      {/* Card Content with 3D Depth capability */}
      <div className="relative w-full h-full" style={{ transformStyle: "preserve-3d" }}>
        {children}
      </div>

      {/* Dynamic Specular Glare Sheen Overlay */}
      {glare && (
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300 overflow-hidden"
          style={{
            borderRadius,
            opacity: glarePos.opacity,
            background: `radial-gradient(circle 320px at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.25), rgba(192, 132, 252, 0.2), transparent 70%)`,
            mixBlendMode: "screen",
          }}
        />
      )}
    </div>
  );
}
