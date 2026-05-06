"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, PerspectiveCamera, MeshReflectorMaterial, Float } from "@react-three/drei";
import * as THREE from "three";
import { useScroll } from "framer-motion";

function ArchitecturalSpace() {
  const group = useRef<THREE.Group>(null);
  const { scrollYProgress } = useScroll();

  useFrame((state) => {
    if (group.current) {
      // Mouse parallax
      const targetX = (state.pointer.x * Math.PI) / 10;
      const targetY = (state.pointer.y * Math.PI) / 10;
      
      group.current.rotation.y += 0.05 * (targetX - group.current.rotation.y);
      group.current.rotation.x += 0.05 * (targetY - group.current.rotation.x);
      
      // Scroll zoom/movement
      const scroll = scrollYProgress.get();
      group.current.position.z = scroll * 5;
    }
  });

  return (
    <group ref={group}>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
        <planeGeometry args={[50, 50]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={1024}
          mixBlur={1}
          mixStrength={80}
          roughness={0.2}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#050505"
          metalness={0.8}
          mirror={1}
        />
      </mesh>

      {/* Abstract Pillars */}
      {[...Array(8)].map((_, i) => (
        <mesh key={i} position={[Math.cos((i / 8) * Math.PI * 2) * 5, 2, Math.sin((i / 8) * Math.PI * 2) * 5]}>
          <boxGeometry args={[0.5, 8, 0.5]} />
          <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.1} />
        </mesh>
      ))}

      {/* Floating abstract focal point */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh position={[0, 1, 0]} castShadow>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#fffff0" metalness={0.5} roughness={0.2} wireframe />
        </mesh>
      </Float>
    </group>
  );
}

function CameraRig() {
  const { camera } = useThree();
  const { scrollYProgress } = useScroll();

  useFrame(() => {
    // Dynamic camera transition on scroll
    const scroll = scrollYProgress.get();
    // eslint-disable-next-line react-hooks/immutability
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 8 - scroll * 4, 0.1);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function Scene() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
        <color attach="background" args={["#020202"]} />
        <fog attach="fog" args={["#020202", 5, 20]} />
        
        <ambientLight intensity={0.2} />
        <spotLight position={[0, 10, 0]} intensity={2} color="#d4af37" castShadow angle={0.5} penumbra={1} />
        <pointLight position={[-5, 2, -5]} intensity={1} color="#fffff0" />
        
        <ArchitecturalSpace />
        <CameraRig />
        
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
