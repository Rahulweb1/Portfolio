import DarkVeil from "./DarkVeil.jsx";

export default function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#030108]">
      {/* DarkVeil Full Page WebGL Canvas */}
      <div className="absolute inset-0 w-full h-full opacity-90">
        <DarkVeil
          hueShift={0}
          noiseIntensity={0.02}
          scanlineIntensity={0.02}
          speed={0.4}
          scanlineFrequency={0.2}
          warpAmount={0.22}
          resolutionScale={1}
        />
      </div>

      {/* Atmospheric Violet Ambient Radiance */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[45rem] h-[30rem] rounded-full bg-purple-600/15 blur-[160px] pointer-events-none" />
      <div className="absolute -bottom-32 left-1/4 w-[35rem] h-[35rem] rounded-full bg-indigo-600/10 blur-[180px] pointer-events-none" />

      {/* Subtle Dark Contrast Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#030108]/50 via-transparent to-[#030108]/90 pointer-events-none" />
    </div>
  );
}
