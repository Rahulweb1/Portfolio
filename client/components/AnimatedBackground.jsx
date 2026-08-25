import Beams from "./Beams.jsx";

export default function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#030712]">
      {/* Full Page Black & White Beams Background */}
      <div className="absolute inset-0 w-full h-full opacity-80">
        <Beams
          beamWidth={2.5}
          beamHeight={16}
          beamNumber={14}
          lightColor="#ffffff"
          speed={1.8}
          noiseIntensity={1.8}
          scale={0.22}
          rotation={0}
        />
      </div>

      {/* Subtle Black/Dark Vignette Overlay to maintain maximum text contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/40 via-transparent to-[#030712]/80 pointer-events-none" />
      
      {/* Subtle Minimal Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_at_center,transparent_30%,black)] pointer-events-none" />
    </div>
  );
}
