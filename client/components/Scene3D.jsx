import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Scene3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // --- THREE.JS SCENE SETUP ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030108, 0.035);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 18;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // --- 3D OBJECT GROUPS ---
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // 1. FLOATING 3D STARFIELD CONSTELLATION
    const particleCount = 700;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const color1 = new THREE.Color(0xa855f7); // Purple
    const color2 = new THREE.Color(0xc084fc); // Violet
    const color3 = new THREE.Color(0x38bdf8); // Cyan

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 60;
      positions[i3 + 1] = (Math.random() - 0.5) * 60;
      positions[i3 + 2] = (Math.random() - 0.5) * 50 - 5;

      const mixedColor = Math.random() > 0.5 ? color1 : Math.random() > 0.3 ? color2 : color3;
      colors[i3] = mixedColor.r;
      colors[i3 + 1] = mixedColor.g;
      colors[i3 + 2] = mixedColor.b;
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.16,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });
    const starfield = new THREE.Points(particleGeo, particleMat);
    worldGroup.add(starfield);

    // 2. HERO 3D HOLOGRAPHIC GEOMETRY (Icosahedron + Crystal Wireframe)
    const heroGeo = new THREE.IcosahedronGeometry(3.6, 1);
    const heroWireMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const heroMesh = new THREE.Mesh(heroGeo, heroWireMat);
    heroMesh.position.set(7, 1, 2);
    worldGroup.add(heroMesh);

    // Inner Glowing Core
    const coreGeo = new THREE.OctahedronGeometry(1.8, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xc084fc,
      wireframe: true,
      transparent: true,
      opacity: 0.6,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    heroMesh.add(coreMesh);

    // 3. ORBITING RINGS & TECH SATELLITE NODES
    const ringGeo = new THREE.TorusGeometry(5.2, 0.03, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.4,
    });
    const ring1 = new THREE.Mesh(ringGeo, ringMat);
    ring1.rotation.x = Math.PI / 3;
    heroMesh.add(ring1);

    const ring2 = new THREE.Mesh(ringGeo, ringMat);
    ring2.rotation.y = Math.PI / 4;
    ring2.scale.set(1.2, 1.2, 1.2);
    heroMesh.add(ring2);

    // Orbiting Satellite Spheres
    const satellites = [];
    const satGeo = new THREE.SphereGeometry(0.25, 16, 16);
    const satMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.9,
    });

    for (let i = 0; i < 4; i++) {
      const sat = new THREE.Mesh(satGeo, satMat);
      heroMesh.add(sat);
      satellites.push({
        mesh: sat,
        radius: 5.2,
        speed: 0.8 + i * 0.3,
        angle: (i * Math.PI) / 2,
      });
    }

    // 4. 3D SYSTEM NETWORK TOPOLOGY (Data grid for Chapter 4)
    const gridHelper = new THREE.GridHelper(50, 40, 0xa855f7, 0x1e1b4b);
    gridHelper.position.y = -10;
    gridHelper.position.z = -10;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.25;
    worldGroup.add(gridHelper);

    // Dynamic Network Nodes for Architecture section
    const nodeCount = 18;
    const nodeGroup = new THREE.Group();
    nodeGroup.position.set(0, -6, -5);
    worldGroup.add(nodeGroup);

    const nodePositions = [];
    for (let i = 0; i < nodeCount; i++) {
      const nMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.2, 12, 12),
        new THREE.MeshBasicMaterial({
          color: i % 3 === 0 ? 0xa855f7 : i % 3 === 1 ? 0x38bdf8 : 0x34d399,
          transparent: true,
          opacity: 0.8,
        })
      );
      const nx = (Math.random() - 0.5) * 24;
      const ny = (Math.random() - 0.5) * 10;
      const nz = (Math.random() - 0.5) * 14;
      nMesh.position.set(nx, ny, nz);
      nodeGroup.add(nMesh);
      nodePositions.push({ x: nx, y: ny, z: nz, mesh: nMesh });
    }

    // Connect nodes with dynamic laser lines
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.2,
    });
    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        const dist = Math.hypot(
          nodePositions[i].x - nodePositions[j].x,
          nodePositions[i].y - nodePositions[j].y,
          nodePositions[i].z - nodePositions[j].z
        );
        if (dist < 8) {
          const lGeo = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(nodePositions[i].x, nodePositions[i].y, nodePositions[i].z),
            new THREE.Vector3(nodePositions[j].x, nodePositions[j].y, nodePositions[j].z),
          ]);
          const line = new THREE.Line(lGeo, lineMat);
          nodeGroup.add(line);
        }
      }
    }

    // --- SCROLL & MOUSE TRACKING ---
    let scrollY = window.scrollY;
    let scrollProgress = 0;
    let targetScrollProgress = 0;

    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleScroll = () => {
      scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight || 1;
      targetScrollProgress = Math.min(1, Math.max(0, scrollY / maxScroll));
    };

    const handleMouseMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Handle Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener("resize", handleResize);

    // --- ANIMATION LOOP (60FPS HARDWARE ACCELERATED) ---
    let clock = new THREE.Clock();
    let animationFrameId;

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Smooth damp scroll progress
      scrollProgress += (targetScrollProgress - scrollProgress) * 0.08;
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      // 1. ROTATE HERO 3D GEOMETRY
      heroMesh.rotation.x = elapsedTime * 0.25 + scrollProgress * 4;
      heroMesh.rotation.y = elapsedTime * 0.35 + scrollProgress * 5;
      coreMesh.rotation.y = -elapsedTime * 0.6;
      ring1.rotation.z = elapsedTime * 0.4;
      ring2.rotation.z = -elapsedTime * 0.3;

      // Orbit satellites around hero geometry
      satellites.forEach((sat) => {
        const curAngle = sat.angle + elapsedTime * sat.speed;
        sat.mesh.position.x = Math.cos(curAngle) * sat.radius;
        sat.mesh.position.y = Math.sin(curAngle) * (sat.radius * 0.6);
        sat.mesh.position.z = Math.sin(curAngle * 1.5) * (sat.radius * 0.8);
      });

      // 2. 3D CAMERA ORBIT & TRANSITION BASED ON SCROLL
      // Camera transitions through 3D chapters
      camera.position.x = mouseX * 2 + Math.sin(scrollProgress * Math.PI * 2) * 4;
      camera.position.y = mouseY * 2 - scrollProgress * 12;
      camera.position.z = 18 - scrollProgress * 6 + Math.cos(scrollProgress * Math.PI * 3) * 2;
      camera.lookAt(0, -scrollProgress * 10, 0);

      // 3. CHAPTER BASED 3D TRANSFORMATIONS
      // Move hero mesh to side or depth as user scrolls
      heroMesh.position.x = 7 - scrollProgress * 14;
      heroMesh.position.y = 1 - scrollProgress * 8;
      heroMesh.position.z = 2 - scrollProgress * 10;

      // Animate Starfield drift
      starfield.rotation.y = elapsedTime * 0.03 + scrollProgress * 0.8;
      starfield.rotation.x = elapsedTime * 0.02;

      // Animate node group floating & pulsing
      nodeGroup.rotation.y = elapsedTime * 0.15;
      nodeGroup.position.y = -6 + Math.sin(elapsedTime * 0.5) * 0.5;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);

      // Clean up geometries and textures
      particleGeo.dispose();
      particleMat.dispose();
      heroGeo.dispose();
      heroWireMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      satGeo.dispose();
      satMat.dispose();
      gridHelper.dispose();
      lineMat.dispose();
      renderer.dispose();

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-[1] overflow-hidden"
      style={{ opacity: 0.85 }}
    />
  );
}
