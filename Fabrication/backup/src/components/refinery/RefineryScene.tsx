"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { PlantModels } from "./PlantModels";
import { useState, useEffect, useRef } from "react";

export default function RefineryScene() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      setMouse({ x, y });
    };

    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setScale(0.65);
      } else if (width < 1024) {
        setScale(0.85);
      } else {
        setScale(1.1);
      }
    };

    handleResize();
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full h-full relative select-none">
      <Canvas gl={{ antialias: true, alpha: true }}>
        <PerspectiveCamera makeDefault position={[0, 1.0, 4.5]} fov={45} />
        
        {/* Lights */}
        <ambientLight intensity={0.2} />
        
        {/* Industrial Key Light */}
        <directionalLight
          position={[5, 10, 5]}
          intensity={1.5}
          color="#F8FAFC"
        />
        
        {/* Fill Blue Light */}
        <directionalLight
          position={[-5, 5, -5]}
          intensity={1.0}
          color="#0B1F35"
        />

        {/* Dynamic Metallic Glows */}
        <pointLight position={[0.7, 0.9, 0.7]} intensity={2.0} color="#C89B3C" distance={3.5} />
        <pointLight position={[-1.2, 1.2, -1.2]} intensity={1.5} color="#A8B2BD" distance={4} />

        {/* Parallax & Scaled Group wrapper */}
        <group 
          scale={scale}
          rotation={[
            mouse.y * 0.25 + 0.1, 
            mouse.x * 0.25,       
            0
          ]}
        >
          <PlantModels />
        </group>

        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          minPolarAngle={Math.PI / 4} 
          maxPolarAngle={Math.PI / 1.8} 
        />
      </Canvas>
    </div>
  );
}
