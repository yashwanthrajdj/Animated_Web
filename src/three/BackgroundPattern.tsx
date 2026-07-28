import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Grid } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

export function BackgroundPattern() {
  const gridRef = useRef<any>(null);
  
  // Animate grid moving forward infinitely
  useFrame((state) => {
    if (gridRef.current) {
      // Create a pattern movement effect by shifting the position
      gridRef.current.position.z = (state.clock.getElapsedTime() * 2) % 3;
      
      // Mouse interaction
      const targetX = (state.pointer.x * Math.PI) / 10;
      const targetY = (state.pointer.y * Math.PI) / 10;
      
      // Smoothly interpolate rotation towards mouse
      gridRef.current.rotation.y = THREE.MathUtils.lerp(gridRef.current.rotation.y, targetX, 0.05);
      gridRef.current.rotation.x = THREE.MathUtils.lerp(gridRef.current.rotation.x, (Math.PI / 2.5) + targetY, 0.05);
    }
  });

  useEffect(() => {
    // Click effect to blast the grid forward
    const handleClick = () => {
      if (gridRef.current) {
        gsap.to(gridRef.current.position, {
          y: -1,
          duration: 0.2,
          yoyo: true,
          repeat: 1,
          ease: "power2.inOut"
        });
      }
    };
    
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  return (
    <group position={[0, -3, -5]} rotation={[Math.PI / 2.5, 0, 0]}>
      <Grid
        ref={gridRef}
        infiniteGrid
        fadeDistance={40}
        sectionColor="#7B2FFF"
        sectionThickness={1.5}
        cellColor="#00F0FF"
        cellThickness={0.5}
        sectionSize={3}
        cellSize={0.5}
      />
    </group>
  );
}
