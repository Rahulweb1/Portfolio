import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function SectionScrollMask({
  children,
  className = ""
}) {
  const targetRef = useRef(null);

  // Measure scroll progress relative to this full section
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start 90%", "start 25%"]
  });

  // Smooth physics spring for organic fluid aperture expansion
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 20,
    restDelta: 0.001
  });

  // Dynamic expanding circular / rounded mask: 15% -> 150%
  const maskRadius = useTransform(smoothProgress, [0, 1], ["25%", "150%"]);
  const opacity = useTransform(smoothProgress, [0, 0.4], [0.35, 1]);
  const scale = useTransform(smoothProgress, [0, 1], [0.96, 1.0]);

  // Combined clip-path string
  const clipPath = useTransform(maskRadius, (r) => `circle(${r} at 50% 30%)`);

  return (
    <div ref={targetRef} className={`relative ${className}`}>
      <motion.div
        style={{
          clipPath,
          opacity,
          scale
        }}
        className="w-full will-change-[clip-path,transform,opacity]"
      >
        {children}
      </motion.div>
    </div>
  );
}
