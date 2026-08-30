export default function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden max-w-[100vw] bg-[#030108]">
      {/* ── High-Performance Ambient Glows (Smooth 60+ FPS, Zero GPU Lag) ── */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[55rem] max-w-full h-[35rem] rounded-full bg-purple-600/12 blur-[140px] pointer-events-none" />
      <div className="absolute top-[40%] left-0 -translate-x-1/2 w-[35rem] max-w-full h-[35rem] rounded-full bg-indigo-600/10 blur-[160px] pointer-events-none" />
      <div className="absolute top-[70%] right-0 translate-x-1/3 w-[35rem] max-w-full h-[35rem] rounded-full bg-cyan-600/8 blur-[160px] pointer-events-none" />

      {/* ── Subtle Geometric Cyber Grid ── */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

      {/* ── Deep Vignette ── */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#030108]/40 via-transparent to-[#030108]/90 pointer-events-none" />
    </div>
  );
}
