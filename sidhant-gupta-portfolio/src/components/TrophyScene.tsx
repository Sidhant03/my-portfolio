import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const TrophyMesh: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.65;
    groupRef.current.position.y = Math.sin(t * 1.4) * 0.08;
  });

  return (
    <group ref={groupRef}>
      {/* Cup bowl */}
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.72, 0.34, 0.95, 24, 1, false]} />
        <meshStandardMaterial color="#C0C0C0" metalness={0.92} roughness={0.18} />
      </mesh>
      {/* Inner dark purple energy core */}
      <mesh position={[0, 0.85, 0]}>
        <octahedronGeometry args={[0.32, 0]} />
        <meshStandardMaterial
          color="#7952A0"
          emissive="#7952A0"
          emissiveIntensity={0.65}
          metalness={0.5}
          roughness={0.2}
        />
      </mesh>
      {/* Left & right ring handles */}
      <mesh position={[-0.65, 0.58, 0]} rotation={[0, 0, 0.25]}>
        <torusGeometry args={[0.24, 0.055, 12, 32]} />
        <meshStandardMaterial color="#C0C0C0" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0.65, 0.58, 0]} rotation={[0, 0, -0.25]}>
        <torusGeometry args={[0.24, 0.055, 12, 32]} />
        <meshStandardMaterial color="#C0C0C0" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Stem */}
      <mesh position={[0, -0.15, 0]}>
        <cylinderGeometry args={[0.14, 0.22, 0.5, 20]} />
        <meshStandardMaterial color="#9CA0A8" metalness={0.9} roughness={0.25} />
      </mesh>
      {/* Base */}
      <mesh position={[0, -0.52, 0]}>
        <cylinderGeometry args={[0.48, 0.58, 0.28, 24]} />
        <meshStandardMaterial color="#1A1A20" metalness={0.75} roughness={0.35} />
      </mesh>
      {/* Accent halo ring */}
      <mesh position={[0, 0.25, 0]} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[1.15, 0.015, 12, 64]} />
        <meshStandardMaterial color="#7952A0" emissive="#7952A0" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
};

export const TrophyScene: React.FC = () => {
  return (
    <div className="h-44 w-44 sm:h-52 sm:w-52">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.4, 3.3], fov: 42 }} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 4, 4]} intensity={2.1} color="#F5F5F5" />
        <pointLight position={[-3, 2, 2]} intensity={1.8} color="#7952A0" />
        <TrophyMesh />
      </Canvas>
    </div>
  );
};

export default TrophyScene;
