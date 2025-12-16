import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { create } from "zustand";

interface Particle {
  id: string;
  position: { x: number; y: number };
  velocity: { x: number; y: number };
  color: string;
  size: number;
  life: number;
  maxLife: number;
}

interface ParticleState {
  particles: Particle[];
  addExplosion: (x: number, y: number, color: string, count?: number) => void;
  addImpact: (x: number, y: number, color: string) => void;
  update: (delta: number) => void;
}

let particleId = 0;

export const useParticles = create<ParticleState>((set, get) => ({
  particles: [],
  
  addExplosion: (x, y, color, count = 12) => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
      const speed = 3 + Math.random() * 4;
      newParticles.push({
        id: `p-${particleId++}`,
        position: { x, y },
        velocity: { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed },
        color,
        size: 0.15 + Math.random() * 0.1,
        life: 0.5 + Math.random() * 0.3,
        maxLife: 0.5 + Math.random() * 0.3,
      });
    }
    set((state) => ({ particles: [...state.particles, ...newParticles] }));
  },
  
  addImpact: (x, y, color) => {
    const newParticles: Particle[] = [];
    const count = 5;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1 + Math.random() * 2;
      newParticles.push({
        id: `p-${particleId++}`,
        position: { x, y },
        velocity: { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed },
        color,
        size: 0.08 + Math.random() * 0.05,
        life: 0.2 + Math.random() * 0.15,
        maxLife: 0.2 + Math.random() * 0.15,
      });
    }
    set((state) => ({ particles: [...state.particles, ...newParticles] }));
  },
  
  update: (delta) => {
    set((state) => ({
      particles: state.particles
        .map((p) => ({
          ...p,
          position: {
            x: p.position.x + p.velocity.x * delta,
            y: p.position.y + p.velocity.y * delta,
          },
          velocity: {
            x: p.velocity.x * 0.95,
            y: p.velocity.y * 0.95,
          },
          life: p.life - delta,
        }))
        .filter((p) => p.life > 0),
    }));
  },
}));

function ParticleMesh({ particle }: { particle: Particle }) {
  const opacity = particle.life / particle.maxLife;
  const scale = 0.5 + opacity * 0.5;
  
  return (
    <mesh position={[particle.position.x, particle.position.y, 0.1]}>
      <sphereGeometry args={[particle.size * scale, 6, 6]} />
      <meshBasicMaterial 
        color={particle.color}
        transparent
        opacity={opacity}
      />
    </mesh>
  );
}

export function Particles() {
  const { particles, update } = useParticles();

  useFrame((_, delta) => {
    update(delta);
  });

  return (
    <group>
      {particles.map((particle) => (
        <ParticleMesh key={particle.id} particle={particle} />
      ))}
    </group>
  );
}
