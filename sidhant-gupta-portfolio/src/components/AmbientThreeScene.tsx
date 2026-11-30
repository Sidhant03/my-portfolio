import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PointerRef {
  x: number;
  y: number;
}

const ParticleField: React.FC<{ pointer: React.MutableRefObject<PointerRef> }> = ({ pointer }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 850;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const purple = new THREE.Color('#7952A0');
    const silver = new THREE.Color('#C0C0C0');

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3] = (Math.random() - 0.5) * 18;
      pos[i3 + 1] = (Math.random() - 0.5) * 14;
      pos[i3 + 2] = (Math.random() - 0.5) * 10 - 2;

      const mix = Math.random() > 0.65 ? purple : silver;
      col[i3] = mix.r;
      col[i3 + 1] = mix.g;
      col[i3 + 2] = mix.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();
    pointsRef.current.rotation.y = t * 0.025 + pointer.current.x * 0.14;
    pointsRef.current.rotation.x = Math.sin(t * 0.04) * 0.06 - pointer.current.y * 0.1;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.032}
        vertexColors
        transparent
        opacity={0.62}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
};

const LuxurySculpture: React.FC<{ pointer: React.MutableRefObject<PointerRef> }> = ({ pointer }) => {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.12 + pointer.current.x * 0.35;
      groupRef.current.rotation.x = Math.cos(t * 0.15) * 0.15 - pointer.current.y * 0.25;
      groupRef.current.position.y = Math.sin(t * 0.5) * 0.15;
    }
    if (innerRef.current) {
      innerRef.current.rotation.z = -t * 0.18;
    }
  });

  return (
    <group ref={groupRef} position={[2.8, 0.2, -2.5]}>
      <mesh>
        <icosahedronGeometry args={[1.65, 1]} />
        <meshStandardMaterial
          color="#7952A0"
          wireframe
          transparent
          opacity={0.22}
          roughness={0.3}
          metalness={0.8}
        />
      </mesh>
      <mesh ref={innerRef} rotation={[0.5, 0.5, 0]}>
        <torusGeometry args={[2.15, 0.014, 16, 96]} />
        <meshStandardMaterial
          color="#C0C0C0"
          transparent
          opacity={0.25}
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
};

export const AmbientThreeScene: React.FC = () => {
  const pointer = useRef<PointerRef>({ x: 0, y: 0 });

  React.useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-85">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.5], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.45} />
        <pointLight position={[5, 5, 5]} intensity={1.8} color="#7952A0" />
        <pointLight position={[-5, -4, 3]} intensity={1.1} color="#C0C0C0" />
        <ParticleField pointer={pointer} />
        <LuxurySculpture pointer={pointer} />
      </Canvas>
    </div>
  );
};

export default AmbientThreeScene;
