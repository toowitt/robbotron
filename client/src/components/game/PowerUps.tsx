import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRobotron, PowerUp as PowerUpType } from "@/lib/stores/useRobotron";
import { useAudio } from "@/lib/stores/useAudio";

const PLAYER_COLLECT_RADIUS = 0.8;

const POWER_UP_COLORS: Record<string, string> = {
  damage: "#ff6600",
  spread: "#00ffff",
  shield: "#ffff00",
};

function DamagePowerUp({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = state.clock.elapsedTime * 2;
      groupRef.current.position.z = Math.sin(state.clock.elapsedTime * 3) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      <mesh>
        <boxGeometry args={[0.5, 0.15, 0.15]} />
        <meshStandardMaterial color="#ff6600" emissive="#ff6600" emissiveIntensity={1} />
      </mesh>
      <mesh>
        <boxGeometry args={[0.15, 0.5, 0.15]} />
        <meshStandardMaterial color="#ff6600" emissive="#ff6600" emissiveIntensity={1} />
      </mesh>
      <mesh position={[0, 0, -0.1]}>
        <circleGeometry args={[0.35, 16]} />
        <meshStandardMaterial color="#ff3300" emissive="#ff3300" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

function SpreadPowerUp({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.z = state.clock.elapsedTime * 2;
      groupRef.current.position.z = Math.sin(state.clock.elapsedTime * 3) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      <mesh position={[0, 0.15, 0]} rotation={[0, 0, 0]}>
        <coneGeometry args={[0.1, 0.25, 4]} />
        <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={1} />
      </mesh>
      <mesh position={[-0.15, -0.1, 0]} rotation={[0, 0, Math.PI / 4]}>
        <coneGeometry args={[0.1, 0.25, 4]} />
        <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={1} />
      </mesh>
      <mesh position={[0.15, -0.1, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <coneGeometry args={[0.1, 0.25, 4]} />
        <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={1} />
      </mesh>
      <mesh position={[0, 0, -0.1]}>
        <circleGeometry args={[0.35, 16]} />
        <meshStandardMaterial color="#006688" emissive="#006688" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

function ShieldPowerUp({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.z = Math.sin(state.clock.elapsedTime * 3) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      <mesh>
        <circleGeometry args={[0.3, 6]} />
        <meshStandardMaterial color="#ffff00" emissive="#ffff00" emissiveIntensity={1} />
      </mesh>
      <mesh position={[0, 0, 0.05]}>
        <circleGeometry args={[0.2, 6]} />
        <meshStandardMaterial color="#ffaa00" emissive="#ffaa00" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0, 0, 0.1]}>
        <circleGeometry args={[0.1, 6]} />
        <meshStandardMaterial color="#ff6600" emissive="#ff6600" emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[0, 0, -0.1]}>
        <circleGeometry args={[0.4, 16]} />
        <meshStandardMaterial color="#888800" emissive="#888800" emissiveIntensity={0.4} />
      </mesh>
    </group>
  );
}

function PowerUpMesh({ powerUp }: { powerUp: PowerUpType }) {
  const pos: [number, number, number] = [powerUp.position.x, powerUp.position.y, 0];
  
  switch (powerUp.type) {
    case "damage":
      return <DamagePowerUp position={pos} />;
    case "spread":
      return <SpreadPowerUp position={pos} />;
    case "shield":
      return <ShieldPowerUp position={pos} />;
    default:
      return null;
  }
}

export function PowerUps() {
  const { 
    powerUps, 
    playerPosition, 
    phase,
    collectPowerUp,
    updateActivePowerUps,
  } = useRobotron();
  
  const { playSuccess } = useAudio();

  useFrame(() => {
    if (phase !== "playing") return;

    updateActivePowerUps();

    for (const powerUp of powerUps) {
      const dx = powerUp.position.x - playerPosition.x;
      const dy = powerUp.position.y - playerPosition.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist < PLAYER_COLLECT_RADIUS) {
        collectPowerUp(powerUp.id);
        playSuccess();
      }
    }
  });

  return (
    <group>
      {powerUps.map((powerUp) => (
        <PowerUpMesh key={powerUp.id} powerUp={powerUp} />
      ))}
    </group>
  );
}
