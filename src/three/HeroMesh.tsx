import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { useAppStore } from '../store/useAppStore';

export function HeroMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const isLoaded = useAppStore(state => state.isLoaded);

  useEffect(() => {
    if (isLoaded && meshRef.current) {
      gsap.fromTo(meshRef.current.scale, 
        { x: 0, y: 0, z: 0 },
        { x: 2.5, y: 2.5, z: 2.5, duration: 2.5, ease: 'elastic.out(1, 0.4)' }
      );
    } else if (meshRef.current) {
      meshRef.current.scale.set(0, 0, 0);
    }
  }, [isLoaded]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.1;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.15;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1} position={[3, 0, -2]}>
      <mesh ref={meshRef} scale={0}>
        <icosahedronGeometry args={[1, 64]} />
        <MeshDistortMaterial
          color="#050505"
          emissive="#7B2FFF"
          emissiveIntensity={0.6}
          roughness={0.1}
          metalness={0.9}
          distort={0.5}
          speed={3}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </Float>
  );
}
