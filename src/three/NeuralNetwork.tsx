import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function NeuralNetwork() {
  const groupRef = useRef<THREE.Group>(null);
  
  const nodeCount = 80;
  const connectionDistance = 2.5;

  const { positions, linePositions } = useMemo(() => {
    const pos = new Float32Array(nodeCount * 3);
    const points: THREE.Vector3[] = [];
    
    for (let i = 0; i < nodeCount; i++) {
      const x = (Math.random() - 0.5) * 15;
      const y = (Math.random() - 0.5) * 15;
      const z = (Math.random() - 0.5) * 15;
      
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
      
      points.push(new THREE.Vector3(x, y, z));
    }
    
    const linePos = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        if (points[i].distanceTo(points[j]) < connectionDistance) {
          linePos.push(points[i].x, points[i].y, points[i].z);
          linePos.push(points[j].x, points[j].y, points[j].z);
        }
      }
    }
    
    return {
      positions: pos,
      linePositions: new Float32Array(linePos)
    };
  }, []);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y -= delta * 0.03;
      groupRef.current.rotation.z += delta * 0.01;
    }
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.15}
          color="#00F0FF"
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
        />
      </points>
      {linePositions.length > 0 && (
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[linePositions, 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            color="#7B2FFF"
            transparent
            opacity={0.3}
            blending={THREE.AdditiveBlending}
          />
        </lineSegments>
      )}
    </group>
  );
}
