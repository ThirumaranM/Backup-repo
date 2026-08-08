"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Static precalculated random array to keep rendering functions pure
const PRECALCULATED_RANDOM = Array.from({ length: 1000 }, () => Math.random());
let randomPtr = 0;
function getNextRandom() {
  const val = PRECALCULATED_RANDOM[randomPtr];
  randomPtr = (randomPtr + 1) % PRECALCULATED_RANDOM.length;
  return val;
}

interface PositionProps {
  position: [number, number, number];
}

interface SmokeParticle {
  x: number;
  y: number;
  z: number;
  scale: number;
  speedY: number;
  speedX: number;
  speedZ: number;
  life: number;
}

// Module-level physics states
const smokeCount = 25;
const smokeParticles: SmokeParticle[] = [];
for (let i = 0; i < smokeCount; i++) {
  smokeParticles.push({
    x: 1.4, 
    y: 2.5 + getNextRandom() * 2, 
    z: -0.8, 
    scale: 0.05 + getNextRandom() * 0.1,
    speedY: 0.015 + getNextRandom() * 0.015,
    speedX: (getNextRandom() - 0.5) * 0.004,
    speedZ: (getNextRandom() - 0.5) * 0.004,
    life: getNextRandom() * 100,
  });
}

const sparksCount = 40;
const sparksPositions = new Float32Array(sparksCount * 3);
const sparksVelocities = new Float32Array(sparksCount * 3);
const sparksLifetimes = new Float32Array(sparksCount);

// Initialize sparks physics data
for (let i = 0; i < sparksCount; i++) {
  sparksPositions[i * 3] = 0.7; 
  sparksPositions[i * 3 + 1] = 0.9; 
  sparksPositions[i * 3 + 2] = 0.7; 
  
  const angle = getNextRandom() * Math.PI * 2;
  const speed = 0.03 + getNextRandom() * 0.06;
  sparksVelocities[i * 3] = Math.cos(angle) * speed * 0.4;
  sparksVelocities[i * 3 + 1] = getNextRandom() * speed + 0.01;
  sparksVelocities[i * 3 + 2] = Math.sin(angle) * speed * 0.4;
  
  sparksLifetimes[i] = getNextRandom() * 40;
}

function ChimneySmoke({ position }: PositionProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const tempObject = useMemo(() => new THREE.Object3D(), []);

  useFrame(() => {
    if (!meshRef.current) return;
    
    smokeParticles.forEach((p, i) => {
      p.y += p.speedY;
      p.x += p.speedX;
      p.z += p.speedZ;
      p.scale += 0.0015;
      p.life -= 1;
      
      if (p.life <= 0 || p.y > position[1] + 3.5) {
        p.x = position[0];
        p.y = position[1];
        p.z = position[2];
        p.scale = 0.04 + getNextRandom() * 0.04;
        p.life = 80 + getNextRandom() * 40;
      }
      
      tempObject.position.set(p.x, p.y, p.z);
      tempObject.scale.setScalar(p.scale);
      tempObject.updateMatrix();
      meshRef.current?.setMatrixAt(i, tempObject.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh 
      ref={meshRef} 
      args={[undefined as unknown as THREE.BufferGeometry, undefined as unknown as THREE.Material, smokeCount]}
    >
      <sphereGeometry args={[1, 8, 8]} />
      <meshStandardMaterial 
        color="#8E9AA6" 
        transparent 
        opacity={0.12} 
        roughness={0.95} 
        metalness={0.05} 
      />
    </instancedMesh>
  );
}

function WeldingSparks({ position }: PositionProps) {
  const pointsRef = useRef<THREE.Points>(null);

  useFrame(() => {
    if (!pointsRef.current) return;
    const geo = pointsRef.current.geometry;
    const posAttr = geo.attributes.position;
    
    for (let i = 0; i < sparksCount; i++) {
      sparksLifetimes[i] -= 1;
      
      posAttr.setX(i, posAttr.getX(i) + sparksVelocities[i * 3]);
      posAttr.setY(i, posAttr.getY(i) + sparksVelocities[i * 3 + 1]);
      posAttr.setZ(i, posAttr.getZ(i) + sparksVelocities[i * 3 + 2]);
      
      sparksVelocities[i * 3 + 1] -= 0.0015; 
      
      if (sparksLifetimes[i] <= 0) {
        posAttr.setX(i, position[0]);
        posAttr.setY(i, position[1]);
        posAttr.setZ(i, position[2]);
        
        const angle = getNextRandom() * Math.PI * 2;
        const speed = 0.03 + getNextRandom() * 0.06;
        sparksVelocities[i * 3] = Math.cos(angle) * speed * 0.4;
        sparksVelocities[i * 3 + 1] = getNextRandom() * speed + 0.01;
        sparksVelocities[i * 3 + 2] = Math.sin(angle) * speed * 0.4;
        
        sparksLifetimes[i] = 20 + getNextRandom() * 20;
      }
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[sparksPositions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#E5C158"
        size={0.05}
        transparent
        opacity={0.9}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export function PlantModels() {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Group>(null);

  // Generate procedural brushed metal bump texture dynamically
  const scratchTexture = useMemo(() => {
    if (typeof window === "undefined") return null;
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#888888";
      ctx.fillRect(0, 0, 128, 128);
      for (let i = 0; i < 300; i++) {
        const x = getNextRandom() * 128;
        const y = getNextRandom() * 128;
        const w = 0.8 + getNextRandom() * 1.2;
        const h = 3 + getNextRandom() * 8;
        const brightness = Math.floor(getNextRandom() * 30) - 15;
        ctx.fillStyle = `rgb(${130 + brightness}, ${130 + brightness}, ${130 + brightness})`;
        ctx.fillRect(x, y, w, h);
      }
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(4, 4);
    return texture;
  }, []);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      groupRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.8) * 0.08;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -state.clock.getElapsedTime() * 0.08;
    }
  });

  return (
    <group>
      {/* High-tech Base Circular Grid Helper */}
      <gridHelper args={[4.2, 16, "#C89B3C", "#A8B2BD"]} position={[0, -1.16, 0]} />

      {/* golden Outer Rotating Compass Ring */}
      <group ref={ringRef} position={[0, -1.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <mesh>
          <ringGeometry args={[2.0, 2.05, 32]} />
          <meshBasicMaterial color="#C89B3C" side={THREE.DoubleSide} transparent opacity={0.3} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 4]}>
          <ringGeometry args={[1.5, 1.53, 32]} />
          <meshBasicMaterial color="#6C757D" side={THREE.DoubleSide} transparent opacity={0.25} />
        </mesh>
      </group>

      <group ref={groupRef}>
        {/* Tall Distillation Column */}
        <mesh position={[-1.2, 0.3, -1.2]}>
          <cylinderGeometry args={[0.25, 0.25, 3.5, 16]} />
          <meshStandardMaterial 
            color="#6C757D" 
            metalness={0.9} 
            roughness={0.22} 
            bumpMap={scratchTexture || undefined} 
            bumpScale={0.015} 
          />
        </mesh>
        <mesh position={[-1.2, 1.2, -1.2]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.3, 0.03, 8, 20]} />
          <meshStandardMaterial color="#C89B3C" metalness={0.9} roughness={0.15} />
        </mesh>
        <mesh position={[-1.2, -0.4, -1.2]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.3, 0.03, 8, 20]} />
          <meshStandardMaterial color="#C89B3C" metalness={0.9} roughness={0.15} />
        </mesh>

        {/* Chimney Stack & Smoke */}
        <mesh position={[1.4, 0.5, -0.8]}>
          <cylinderGeometry args={[0.12, 0.16, 4.0, 16]} />
          <meshStandardMaterial 
            color="#495057" 
            metalness={0.95} 
            roughness={0.25} 
            bumpMap={scratchTexture || undefined} 
            bumpScale={0.02} 
          />
        </mesh>
        <ChimneySmoke position={[1.4, 2.5, -0.8]} />

        {/* Heavy Cylindrical Silos */}
        <mesh position={[-0.3, -0.3, 1.4]}>
          <cylinderGeometry args={[0.5, 0.5, 2.2, 16]} />
          <meshStandardMaterial 
            color="#8E9AA6" 
            metalness={0.88} 
            roughness={0.2} 
            bumpMap={scratchTexture || undefined} 
            bumpScale={0.018} 
          />
        </mesh>
        <mesh position={[-0.3, 0.9, 1.4]}>
          <coneGeometry args={[0.52, 0.35, 16]} />
          <meshStandardMaterial color="#C89B3C" metalness={0.95} roughness={0.15} />
        </mesh>

        {/* Grid of Pipelines */}
        {/* Main Horizontal pipeline */}
        <mesh position={[0, 0.9, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.07, 0.07, 4.2, 12]} />
          <meshStandardMaterial 
            color="#6C757D" 
            metalness={0.9} 
            roughness={0.18} 
            bumpMap={scratchTexture || undefined} 
            bumpScale={0.015} 
          />
        </mesh>
        
        {/* Downward branch pipeline */}
        <mesh position={[-0.8, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 2.2, 12]} />
          <meshStandardMaterial 
            color="#8E9AA6" 
            metalness={0.92} 
            roughness={0.15} 
            bumpMap={scratchTexture || undefined} 
            bumpScale={0.015} 
          />
        </mesh>
        
        {/* Forward branch pipeline */}
        <mesh position={[0.7, -0.1, 0.7]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 2.2, 12]} />
          <meshStandardMaterial 
            color="#6C757D" 
            metalness={0.9} 
            roughness={0.18} 
            bumpMap={scratchTexture || undefined} 
            bumpScale={0.015} 
          />
        </mesh>

        {/* High-Fidelity Valve Handle Details */}
        <mesh position={[0.7, 0.9, 0.3]} rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[0.12, 0.02, 6, 16]} />
          <meshStandardMaterial color="#C89B3C" metalness={0.95} roughness={0.12} />
        </mesh>
        <mesh position={[-0.8, 0.6, 0]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.1, 0.018, 6, 16]} />
          <meshStandardMaterial color="#C89B3C" metalness={0.95} roughness={0.12} />
        </mesh>

        <WeldingSparks position={[0.7, 0.9, 0.7]} />

        {/* Steel structural support base plate */}
        <mesh position={[0, -1.1, 0]}>
          <boxGeometry args={[3.6, 0.08, 3.6]} />
          <meshStandardMaterial color="#203A54" metalness={0.8} roughness={0.35} />
        </mesh>
        
        {/* Lattice Columns */}
        <mesh position={[-1.7, -0.5, -1.7]}>
          <boxGeometry args={[0.08, 1.2, 0.08]} />
          <meshStandardMaterial color="#0B1F35" metalness={0.85} roughness={0.3} />
        </mesh>
        <mesh position={[1.7, -0.5, -1.7]}>
          <boxGeometry args={[0.08, 1.2, 0.08]} />
          <meshStandardMaterial color="#0B1F35" metalness={0.85} roughness={0.3} />
        </mesh>
        <mesh position={[-1.7, -0.5, 1.7]}>
          <boxGeometry args={[0.08, 1.2, 0.08]} />
          <meshStandardMaterial color="#0B1F35" metalness={0.85} roughness={0.3} />
        </mesh>
        <mesh position={[1.7, -0.5, 1.7]}>
          <boxGeometry args={[0.08, 1.2, 0.08]} />
          <meshStandardMaterial color="#0B1F35" metalness={0.85} roughness={0.3} />
        </mesh>

        {/* Industrial Crane */}
        <group position={[1.1, -0.5, 1.1]}>
          <mesh position={[0, 0.7, 0]}>
            <cylinderGeometry args={[0.05, 0.07, 1.4, 12]} />
            <meshStandardMaterial color="#495057" metalness={0.9} roughness={0.35} />
          </mesh>
          <group position={[0, 1.4, 0]}>
            <mesh rotation={[0, 0, Math.PI / 3.5]} position={[-0.35, 0.15, 0]}>
              <boxGeometry args={[1.0, 0.05, 0.05]} />
              <meshStandardMaterial color="#C89B3C" metalness={0.9} roughness={0.2} />
            </mesh>
          </group>
        </group>

        {/* Connection Nodes */}
        {Array.from({ length: 6 }).map((_, idx) => {
          const theta = (idx / 6) * Math.PI * 2;
          const radius = 1.5;
          return (
            <mesh 
              key={idx} 
              position={[Math.cos(theta) * radius, -0.3 + (idx % 3) * 0.4, Math.sin(theta) * radius]}
            >
              <sphereGeometry args={[0.04, 8, 8]} />
              <meshBasicMaterial color={idx % 2 === 0 ? "#C89B3C" : "#6C757D"} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}
