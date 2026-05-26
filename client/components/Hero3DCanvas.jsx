import React, { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, MeshDistortMaterial, Float, Stars } from "@react-three/drei";

function FloatingShape({ position, color, speed, distort, radius, scale }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(time / 4) * 0.2;
      meshRef.current.rotation.y = Math.cos(time / 4) * 0.2;
    }
  });

  return (
    <Float speed={speed} rotationIntensity={1.5} floatIntensity={2}>
      <mesh
        ref={meshRef}
        position={position}
        scale={scale}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[radius, 64, 64]} />
        <MeshDistortMaterial
          color={hovered ? "#ec4899" : color}
          attach="material"
          distort={hovered ? distort * 1.5 : distort}
          speed={3}
          roughness={0.2}
          metalness={0.8}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </Float>
  );
}

function FloatingCube({ position, color, speed }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = time * 0.2;
      meshRef.current.rotation.y = time * 0.3;
    }
  });

  return (
    <Float speed={speed} rotationIntensity={2} floatIntensity={1.5}>
      <mesh
        ref={meshRef}
        position={position}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[0.8, 0.8, 0.8]} />
        <meshPhysicalMaterial
          color={hovered ? "#10b981" : color}
          roughness={0.1}
          metalness={0.9}
          clearcoat={1}
        />
      </mesh>
    </Float>
  );
}

function FloatingTorus({ position, color, speed }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = time * 0.4;
      meshRef.current.rotation.y = time * 0.1;
    }
  });

  return (
    <Float speed={speed} rotationIntensity={1.2} floatIntensity={2}>
      <mesh
        ref={meshRef}
        position={position}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <torusGeometry args={[0.5, 0.2, 16, 100]} />
        <meshPhysicalMaterial
          color={hovered ? "#818cf8" : color}
          roughness={0.2}
          metalness={0.8}
          clearcoat={0.8}
        />
      </mesh>
    </Float>
  );
}

export default function Hero3DCanvas() {
  return (
    <div className="h-[450px] w-full relative">
      <Canvas camera={{ position: [0, 0, 5.5], fov: 60 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} />
        <pointLight position={[0, 0, 5]} intensity={0.8} />
        
        {/* Animated Particles background inside canvas */}
        <Stars radius={100} depth={50} count={2000} factor={4} saturation={0.5} fade speed={1.5} />

        {/* Main Distorted Sphere */}
        <FloatingShape position={[0, 0, 0]} color="#6366f1" speed={2.5} distort={0.4} radius={1.4} scale={1} />
        
        {/* Floating companion objects */}
        <FloatingCube position={[-2.2, 1.2, -0.5]} color="#f472b6" speed={3.5} />
        <FloatingTorus position={[2.2, -1.0, -0.2]} color="#34d399" speed={3} />
        
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
      
      {/* Decorative text inside canvas space for a futuristic feel */}
      <div className="absolute bottom-4 right-4 pointer-events-none select-none border border-white/5 bg-white/5 backdrop-blur px-3 py-1.5 rounded-lg text-[10px] uppercase tracking-wider text-foreground/50 font-mono">
        Drag to Orbit | Hover Shapes
      </div>
    </div>
  );
}
