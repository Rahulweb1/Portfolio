import React, { useRef, useState, useCallback } from "react";

/**
 * High-performance 3D perspective tilt component with specular glare reflection
 * and layered z-axis elevation for interactive depth.
 */
export default function Card3D({
  children,
  className = "",
  style = {},
  maxTilt = 12,
  glare = true,
  glareOpacity = 0.25,
  scale = 1.02,
  perspective = 1000,
  borderRadius = "1.5rem",
  ...props
}) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState("perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)");
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);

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

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTransform(`perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale(1)`);
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative transition-transform duration-200 ease-out will-change-transform ${className}`}
      style={{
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
            background: `radial-gradient(circle 320px at ${glarePos.x}% ${glarePos.y}%, rgba(192, 132, 252, 0.4), rgba(168, 85, 247, 0.15), transparent 70%)`,
            mixBlendMode: "screen",
          }}
        />
      )}
    </div>
  );
}
