import * as THREE from "three";
import { useMemo } from "react";
import { ARENA_BOUNDS } from "@/lib/stores/useRobotron";

export function Arena() {
  const borderGeometry = useMemo(() => {
    const { width, height } = ARENA_BOUNDS;
    const thickness = 0.2;
    
    const points = [
      new THREE.Vector3(-width / 2 - thickness, -height / 2 - thickness, 0),
      new THREE.Vector3(width / 2 + thickness, -height / 2 - thickness, 0),
      new THREE.Vector3(width / 2 + thickness, height / 2 + thickness, 0),
      new THREE.Vector3(-width / 2 - thickness, height / 2 + thickness, 0),
      new THREE.Vector3(-width / 2 - thickness, -height / 2 - thickness, 0),
    ];
    
    return new THREE.BufferGeometry().setFromPoints(points);
  }, []);

  const gridLines = useMemo(() => {
    const lines: JSX.Element[] = [];
    const { width, height } = ARENA_BOUNDS;
    const spacing = 2;
    
    for (let x = -width / 2; x <= width / 2; x += spacing) {
      lines.push(
        <line key={`v-${x}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([x, -height / 2, -0.1, x, height / 2, -0.1])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#222244" />
        </line>
      );
    }
    
    for (let y = -height / 2; y <= height / 2; y += spacing) {
      lines.push(
        <line key={`h-${y}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={2}
              array={new Float32Array([-width / 2, y, -0.1, width / 2, y, -0.1])}
              itemSize={3}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#222244" />
        </line>
      );
    }
    
    return lines;
  }, []);

  return (
    <group>
      <mesh position={[0, 0, -0.2]}>
        <planeGeometry args={[ARENA_BOUNDS.width, ARENA_BOUNDS.height]} />
        <meshStandardMaterial color="#000011" />
      </mesh>
      
      {gridLines}
      
      <line geometry={borderGeometry}>
        <lineBasicMaterial color="#0066ff" linewidth={2} />
      </line>
      
      <mesh position={[0, -ARENA_BOUNDS.height / 2 - 0.1, 0]}>
        <boxGeometry args={[ARENA_BOUNDS.width + 0.4, 0.2, 0.3]} />
        <meshStandardMaterial color="#0066ff" emissive="#0044aa" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0, ARENA_BOUNDS.height / 2 + 0.1, 0]}>
        <boxGeometry args={[ARENA_BOUNDS.width + 0.4, 0.2, 0.3]} />
        <meshStandardMaterial color="#0066ff" emissive="#0044aa" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[-ARENA_BOUNDS.width / 2 - 0.1, 0, 0]}>
        <boxGeometry args={[0.2, ARENA_BOUNDS.height + 0.4, 0.3]} />
        <meshStandardMaterial color="#0066ff" emissive="#0044aa" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[ARENA_BOUNDS.width / 2 + 0.1, 0, 0]}>
        <boxGeometry args={[0.2, ARENA_BOUNDS.height + 0.4, 0.3]} />
        <meshStandardMaterial color="#0066ff" emissive="#0044aa" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}
