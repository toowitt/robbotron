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

function PowerUpMesh({ powerUp }: { powerUp: PowerUpType }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 2;
      meshRef.current.position.z = Math.sin(state.clock.elapsedTime * 3) * 0.1;
    }
  });

  const color = POWER_UP_COLORS[powerUp.type];

  return (
    <mesh ref={meshRef} position={[powerUp.position.x, powerUp.position.y, 0]}>
      <octahedronGeometry args={[0.35]} />
      <meshStandardMaterial 
        color={color}
        emissive={color}
        emissiveIntensity={0.8}
      />
    </mesh>
  );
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
