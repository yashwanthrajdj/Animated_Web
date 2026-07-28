import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function ParticleGlobe({ position = [0, 0, 0] as [number, number, number], radius = 5 }) {
  const pointsRef = useRef<THREE.Points>(null);
  
  const particleCount = 20000;
  
  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(particleCount * 3);
    const cols = new Float32Array(particleCount * 3);
    
    const color1 = new THREE.Color('#7B2FFF'); // purple
    const color2 = new THREE.Color('#00F0FF'); // cyan
    const color3 = new THREE.Color('#FF3366'); // photon
    
    for (let i = 0; i < particleCount; i++) {
      // Golden ratio spiral for even distribution on a sphere
      const phi = Math.acos(-1 + (2 * i) / particleCount);
      const theta = Math.sqrt(particleCount * Math.PI) * phi;

      const x = radius * Math.cos(theta) * Math.sin(phi);
      const y = radius * Math.sin(theta) * Math.sin(phi);
      const z = radius * Math.cos(phi);

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      // Color mapping based on y-position and some randomness
      const mixRatio = (y / radius + 1) / 2; // 0 to 1
      const c = new THREE.Color();
      
      if (Math.random() > 0.95) {
        c.copy(color3);
      } else {
        c.lerpColors(color1, color2, mixRatio + (Math.random() * 0.2 - 0.1));
      }

      cols[i * 3] = c.r;
      cols[i * 3 + 1] = c.g;
      cols[i * 3 + 2] = c.b;
    }
    
    return { positions: pos, colors: cols };
  }, [particleCount, radius]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.05;
      pointsRef.current.rotation.x += delta * 0.01;
    }
  });

  return (
    <points ref={pointsRef} position={position}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        vertexColors
        transparent
        opacity={0.8}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
