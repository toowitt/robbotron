import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRobotron, ARENA_BOUNDS, Enemy } from "@/lib/stores/useRobotron";

const ENEMY_COLORS = {
  grunt: "#ff0000",
  hulk: "#ff00ff",
  spheroid: "#ffff00",
  enforcer: "#00ffff",
};

const BULLET_SPEED = 15;

function EnemyMesh({ enemy }: { enemy: Enemy }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const geometry = useMemo(() => {
    switch (enemy.type) {
      case "hulk":
        return <boxGeometry args={[0.8, 0.8, 0.4]} />;
      case "spheroid":
        return <sphereGeometry args={[0.35, 8, 8]} />;
      case "enforcer":
        return <coneGeometry args={[0.35, 0.7, 4]} />;
      default:
        return <boxGeometry args={[0.5, 0.5, 0.3]} />;
    }
  }, [enemy.type]);

  return (
    <mesh 
      ref={meshRef} 
      position={[enemy.position.x, enemy.position.y, 0]}
      rotation={enemy.type === "enforcer" ? [0, 0, Math.PI] : [0, 0, 0]}
    >
      {geometry}
      <meshStandardMaterial 
        color={ENEMY_COLORS[enemy.type]}
        emissive={ENEMY_COLORS[enemy.type]}
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}

export function Enemies() {
  const lastUpdateRef = useRef(0);
  
  const { 
    enemies, 
    playerPosition, 
    phase,
    addBullet,
    addEnemy,
  } = useRobotron();

  useFrame((state, delta) => {
    if (phase !== "playing") return;

    const currentTime = state.clock.elapsedTime;
    
    useRobotron.setState((prev) => {
      const updatedEnemies = prev.enemies.map((enemy) => {
        const dirToPlayer = {
          x: playerPosition.x - enemy.position.x,
          y: playerPosition.y - enemy.position.y,
        };
        const distToPlayer = Math.sqrt(dirToPlayer.x ** 2 + dirToPlayer.y ** 2);
        
        if (distToPlayer > 0.1) {
          dirToPlayer.x /= distToPlayer;
          dirToPlayer.y /= distToPlayer;
        }

        let newX = enemy.position.x;
        let newY = enemy.position.y;
        let newLastShot = enemy.lastShot;

        switch (enemy.type) {
          case "grunt":
          case "hulk":
            newX += dirToPlayer.x * enemy.speed * delta;
            newY += dirToPlayer.y * enemy.speed * delta;
            break;
            
          case "spheroid":
            const wobble = Math.sin(currentTime * 5 + enemy.id.charCodeAt(6)) * 0.3;
            newX += (dirToPlayer.x + wobble) * enemy.speed * delta;
            newY += (dirToPlayer.y + wobble * 0.5) * enemy.speed * delta;
            
            if (currentTime - (enemy.lastShot || 0) > 4) {
              newLastShot = currentTime;
              const spawnAngle = (enemy.id.charCodeAt(6) || 0) * 0.5 + currentTime;
              const spawnOffset = 1.0;
              let spawnX = enemy.position.x + Math.cos(spawnAngle) * spawnOffset;
              let spawnY = enemy.position.y + Math.sin(spawnAngle) * spawnOffset;
              const halfWidth = ARENA_BOUNDS.width / 2 - 0.5;
              const halfHeight = ARENA_BOUNDS.height / 2 - 0.5;
              spawnX = Math.max(-halfWidth, Math.min(halfWidth, spawnX));
              spawnY = Math.max(-halfHeight, Math.min(halfHeight, spawnY));
              addEnemy({
                id: "",
                position: { x: spawnX, y: spawnY },
                type: "enforcer",
                health: 1,
                speed: 1.2,
                lastShot: currentTime,
              });
            }
            break;
            
          case "enforcer":
            newX += dirToPlayer.x * enemy.speed * delta;
            newY += dirToPlayer.y * enemy.speed * delta;
            
            if (currentTime - (enemy.lastShot || 0) > 2 && distToPlayer >= 1.0) {
              newLastShot = currentTime;
              const velX = distToPlayer > 0.1 ? dirToPlayer.x * BULLET_SPEED : BULLET_SPEED;
              const velY = distToPlayer > 0.1 ? dirToPlayer.y * BULLET_SPEED : 0;
              addBullet({
                id: "",
                position: { x: enemy.position.x, y: enemy.position.y },
                velocity: { x: velX, y: velY },
                isPlayer: false,
              });
            }
            break;
        }

        const halfWidth = ARENA_BOUNDS.width / 2 - 0.3;
        const halfHeight = ARENA_BOUNDS.height / 2 - 0.3;
        newX = Math.max(-halfWidth, Math.min(halfWidth, newX));
        newY = Math.max(-halfHeight, Math.min(halfHeight, newY));

        return {
          ...enemy,
          position: { x: newX, y: newY },
          lastShot: newLastShot,
        };
      });

      return { enemies: updatedEnemies };
    });
  });

  return (
    <group>
      {enemies.map((enemy) => (
        <EnemyMesh key={enemy.id} enemy={enemy} />
      ))}
    </group>
  );
}
