"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

// Noise helper — smooth 3D value noise via layered sin/cos
function smoothNoise(x: number, y: number, z: number, t: number): number {
  return (
    Math.sin(x * 1.7 + t * 0.9) * Math.cos(y * 1.3 + t * 0.6) * Math.sin(z * 1.5 + t * 0.8) +
    Math.sin(x * 3.1 - t * 0.5) * Math.cos(z * 2.4 + t * 0.7) * 0.45 +
    Math.cos(y * 2.8 + t * 1.1) * Math.sin(x * 2.0 - t * 0.4) * 0.3
  );
}

function seededValue(seed: number) {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

function LiquidOrb() {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);

  // Store original positions for morphing
  const geometry = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.5, 6);
    return geo;
  }, []);

  const originalPositions = useMemo(() => {
    return Float32Array.from(geometry.attributes.position.array);
  }, [geometry]);

  useFrame((state) => {
    if (!meshRef.current || !materialRef.current) return;
    const t = state.clock.elapsedTime;

    // Morph vertex positions
    const pos = meshRef.current.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const ox = originalPositions[i * 3];
      const oy = originalPositions[i * 3 + 1];
      const oz = originalPositions[i * 3 + 2];

      const noise = smoothNoise(ox, oy, oz, t * 0.55);
      const scale = 1 + noise * 0.28;

      pos.setXYZ(i, ox * scale, oy * scale, oz * scale);
    }
    pos.needsUpdate = true;
    meshRef.current.geometry.computeVertexNormals();

    // Slow rotation
    meshRef.current.rotation.y += 0.004;
    meshRef.current.rotation.x = Math.sin(t * 0.3) * 0.15;

    // Subtle color shift between cyan and purple-pink
    const hue = 0.5 + Math.sin(t * 0.4) * 0.08; // ~cyan range
    materialRef.current.color.setHSL(hue, 0.9, 0.62);
    materialRef.current.emissiveIntensity = 0.28 + Math.sin(t * 0.7) * 0.1;
  });

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <meshStandardMaterial
        ref={materialRef}
        color="#4FF0F0"
        emissive="#00cfcf"
        emissiveIntensity={0.3}
        metalness={0.15}
        roughness={0.18}
        wireframe={false}
      />
    </mesh>
  );
}

function WireOrb() {
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.72, 2), []);
  const originalPositions = useMemo(
    () => Float32Array.from(geometry.attributes.position.array),
    [geometry]
  );

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;

    const pos = meshRef.current.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const ox = originalPositions[i * 3];
      const oy = originalPositions[i * 3 + 1];
      const oz = originalPositions[i * 3 + 2];
      const noise = smoothNoise(ox, oy, oz, t * 0.45 + 1.2);
      const scale = 1 + noise * 0.22;
      pos.setXYZ(i, ox * scale, oy * scale, oz * scale);
    }
    pos.needsUpdate = true;
    meshRef.current.geometry.computeVertexNormals();
    meshRef.current.rotation.y -= 0.0025;
    meshRef.current.rotation.z = Math.cos(t * 0.25) * 0.1;
  });

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <meshBasicMaterial color="#A8DADC" wireframe opacity={0.22} transparent />
    </mesh>
  );
}

function Particles() {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 180;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = seededValue(i + 1) * Math.PI * 2;
      const phi = Math.acos(2 * seededValue(i + 101) - 1);
      const r = 2.1 + seededValue(i + 1001) * 0.9;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += 0.002;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#FFC1CC"
        size={0.028}
        sizeAttenuation
        transparent
        opacity={0.85}
      />
    </points>
  );
}

export function ProfileScene() {
  return (
    <div className="relative aspect-square w-full overflow-hidden border border-white/10 bg-[#0d0d0d]">
      <Canvas camera={{ position: [0, 0, 5.2], fov: 36 }}>
        <color attach="background" args={["#0d0d0d"]} />

        {/* Ambient base */}
        <ambientLight intensity={0.4} />

        {/* Key light — bright techy cyan */}
        <pointLight position={[3, 2, 4]} intensity={28} color="#4FF0F0" />

        {/* Rim light — pink accent */}
        <pointLight position={[-3, -1, -2]} intensity={16} color="#FFC1CC" />

        {/* Top fill */}
        <directionalLight position={[0, 5, 2]} intensity={1.4} color="#E8FFFE" />

        <LiquidOrb />
        <WireOrb />
        <Particles />
      </Canvas>

      {/* Overlay gradients for depth */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(79,240,240,0.10),transparent_40%),radial-gradient(circle_at_bottom_left,rgba(255,193,204,0.10),transparent_40%)]" />

      {/* Corner label */}
      <div className="pointer-events-none absolute bottom-3 right-3 border border-white/10 bg-black/40 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-accent-cyan backdrop-blur-sm">
        Profile / 3D
      </div>
    </div>
  );
}
