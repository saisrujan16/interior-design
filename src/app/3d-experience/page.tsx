"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, Html, useProgress } from "@react-three/drei";

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center gap-4 text-gold">
        <div className="w-16 h-16 border-2 border-gold border-t-transparent rounded-full animate-spin" />
        <span className="font-mono text-sm tracking-widest uppercase">{Math.round(progress)}% Loading Environment</span>
      </div>
    </Html>
  );
}

export default function ThreeDExperiencePage() {
  return (
    <div className="h-screen w-full bg-black relative flex items-center justify-center">
      
      {/* UI Overlay */}
      <div className="absolute top-32 left-1/2 -translate-x-1/2 text-center z-10 pointer-events-none mix-blend-difference drop-shadow-2xl">
        <h1 className="text-4xl md:text-6xl font-heading font-bold text-white tracking-widest mb-4">
          VIRTUAL <span className="italic font-light">TOUR</span>
        </h1>
        <p className="text-white/90 tracking-[0.3em] uppercase text-xs bg-black/50 px-4 py-2 rounded-full inline-block backdrop-blur-md border border-white/10">
          Drag to explore 360° Space
        </p>
      </div>

      {/* 3D Canvas */}
      <div className="absolute inset-0 z-0 cursor-move">
        <Canvas camera={{ position: [0, 0, 0.1], fov: 70 }}>
          <Suspense fallback={<Loader />}>
            {/* The Environment component with background=true creates a 360 panorama using the HDR preset */}
            <Environment preset="apartment" background />
          </Suspense>
          
          {/* OrbitControls configured for a first-person 360 viewing experience */}
          <OrbitControls 
            makeDefault 
            autoRotate 
            autoRotateSpeed={0.5} 
            enableZoom={true}
            minDistance={0.1}
            maxDistance={0.1}
            enablePan={false}
            rotateSpeed={-0.5} // Invert rotation for a more natural looking-around feel from inside
          />
        </Canvas>
      </div>
      
    </div>
  );
}
