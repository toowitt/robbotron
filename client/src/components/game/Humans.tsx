import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRobotron, ARENA_BOUNDS, Human } from "@/lib/stores/useRobotron";
import { useAudio } from "@/lib/stores/useAudio";

const HUMAN_COLORS = {
  mom: "#ff69b4",
  dad: "#4169e1",
  kid: "#ffa500",
};

const RESCUE_RADIUS = 0.8;

function HumanMesh({ human }: { human: Human }) {
  return (
    <mesh position={[human.position.x, human.position.y, 0]}>
      <capsuleGeometry args={[0.15, 0.3, 4, 8]} />
      <meshStandardMaterial 
        color={HUMAN_COLORS[human.type]}
        emissive={HUMAN_COLORS[human.type]}
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

export function Humans() {
  const { 
    humans, 
    enemies,
    playerPosition, 
    phase,
    rescueHuman,
    removeHuman,
  } = useRobotron();
  
  const { playSuccess } = useAudio();

  useFrame((_, delta) => {
    if (phase !== "playing") return;

    useRobotron.setState((prev) => {
      const updatedHumans = prev.humans.map((human) => {
        let newVelX = human.velocity.x;
        let newVelY = human.velocity.y;

        for (const enemy of enemies) {
          const dx = enemy.position.x - human.position.x;
          const dy = enemy.position.y - human.position.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 3) {
            newVelX -= (dx / dist) * 0.02;
            newVelY -= (dy / dist) * 0.02;
          }
        }

        newVelX *= 0.98;
        newVelY *= 0.98;

        if (Math.random() < 0.01) {
          newVelX += (Math.random() - 0.5) * 0.2;
          newVelY += (Math.random() - 0.5) * 0.2;
        }

        const maxSpeed = 1.5;
        const speed = Math.sqrt(newVelX * newVelX + newVelY * newVelY);
        if (speed > maxSpeed) {
          newVelX = (newVelX / speed) * maxSpeed;
          newVelY = (newVelY / speed) * maxSpeed;
        }

        let newX = human.position.x + newVelX * delta;
        let newY = human.position.y + newVelY * delta;

        const halfWidth = ARENA_BOUNDS.width / 2 - 0.3;
        const halfHeight = ARENA_BOUNDS.height / 2 - 0.3;
        
        if (Math.abs(newX) >= halfWidth) {
          newX = Math.sign(newX) * halfWidth;
          newVelX *= -1;
        }
        if (Math.abs(newY) >= halfHeight) {
          newY = Math.sign(newY) * halfHeight;
          newVelY *= -1;
        }

        return {
          ...human,
          position: { x: newX, y: newY },
          velocity: { x: newVelX, y: newVelY },
        };
      });

      return { humans: updatedHumans };
    });

    const currentHumans = useRobotron.getState().humans;
    const currentEnemies = useRobotron.getState().enemies;

    for (const human of currentHumans) {
      const dx = playerPosition.x - human.position.x;
      const dy = playerPosition.y - human.position.y;
      const distToPlayer = Math.sqrt(dx * dx + dy * dy);
      
      if (distToPlayer < RESCUE_RADIUS) {
        rescueHuman(human.id);
        playSuccess();
        continue;
      }

      for (const enemy of currentEnemies) {
        if (enemy.type === "hulk") {
          const ex = enemy.position.x - human.position.x;
          const ey = enemy.position.y - human.position.y;
          const distToEnemy = Math.sqrt(ex * ex + ey * ey);
          
          if (distToEnemy < 0.6) {
            removeHuman(human.id);
            break;
          }
        }
      }
    }
  });

  return (
    <group>
      {humans.map((human) => (
        <HumanMesh key={human.id} human={human} />
      ))}
    </group>
  );
}
