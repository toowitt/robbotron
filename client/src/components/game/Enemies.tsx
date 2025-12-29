import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRobotron, ARENA_BOUNDS, Enemy } from "@/lib/stores/useRobotron";

const ENEMY_COLORS = {
  grunt: "#ff0000",
  hulk: "#ff00ff",
  spheroid: "#ffff00",
  enforcer: "#00ffff",
  controller: "#ffaaee",
};

const BULLET_SPEED = 15;

function GruntFigure({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[0.18, 0.18, 0.15]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0, -0.08, 0]}>
        <boxGeometry args={[0.25, 0.22, 0.12]} />
        <meshStandardMaterial color="#aa0000" emissive="#aa0000" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[-0.18, 0, 0]}>
        <boxGeometry args={[0.1, 0.06, 0.08]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0.18, 0, 0]}>
        <boxGeometry args={[0.1, 0.06, 0.08]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[-0.06, -0.25, 0]}>
        <boxGeometry args={[0.08, 0.14, 0.08]} />
        <meshStandardMaterial color="#880000" emissive="#880000" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[0.06, -0.25, 0]}>
        <boxGeometry args={[0.08, 0.14, 0.08]} />
        <meshStandardMaterial color="#880000" emissive="#880000" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[-0.05, 0.14, 0.08]}>
        <sphereGeometry args={[0.025, 5, 5]} />
        <meshStandardMaterial color="#ffff00" emissive="#ffff00" emissiveIntensity={1} />
      </mesh>
      <mesh position={[0.05, 0.14, 0.08]}>
        <sphereGeometry args={[0.025, 5, 5]} />
        <meshStandardMaterial color="#ffff00" emissive="#ffff00" emissiveIntensity={1} />
      </mesh>
    </group>
  );
}

function HulkFigure({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.2, 0]}>
        <boxGeometry args={[0.3, 0.3, 0.25]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0, -0.15, 0]}>
        <boxGeometry args={[0.5, 0.4, 0.2]} />
        <meshStandardMaterial color="#cc00cc" emissive="#cc00cc" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[-0.35, 0.05, 0]}>
        <boxGeometry args={[0.2, 0.15, 0.15]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0.35, 0.05, 0]}>
        <boxGeometry args={[0.2, 0.15, 0.15]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[-0.12, -0.45, 0]}>
        <boxGeometry args={[0.15, 0.2, 0.12]} />
        <meshStandardMaterial color="#990099" emissive="#990099" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[0.12, -0.45, 0]}>
        <boxGeometry args={[0.15, 0.2, 0.12]} />
        <meshStandardMaterial color="#990099" emissive="#990099" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[-0.08, 0.24, 0.13]}>
        <sphereGeometry args={[0.04, 5, 5]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={1} />
      </mesh>
      <mesh position={[0.08, 0.24, 0.13]}>
        <sphereGeometry args={[0.04, 5, 5]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={1} />
      </mesh>
    </group>
  );
}

function SpheroidFigure({ color }: { color: string }) {
  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.25, 10, 10]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.2]}>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshStandardMaterial color="#ffaa00" emissive="#ffaa00" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[-0.15, 0.15, 0.1]}>
        <sphereGeometry args={[0.06, 6, 6]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
      </mesh>
      <mesh position={[0.15, 0.15, 0.1]}>
        <sphereGeometry args={[0.06, 6, 6]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
      </mesh>
      <mesh position={[-0.22, -0.08, 0]}>
        <sphereGeometry args={[0.08, 6, 6]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0.22, -0.08, 0]}>
        <sphereGeometry args={[0.08, 6, 6]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} />
      </mesh>
    </group>
  );
}

function EnforcerFigure({ color }: { color: string }) {
  return (
    <group>
      <mesh position={[0, 0.1, 0]}>
        <coneGeometry args={[0.15, 0.2, 6]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[0.25, 0.25, 0.12]} />
        <meshStandardMaterial color="#009999" emissive="#009999" emissiveIntensity={0.3} />
      </mesh>
      <mesh position={[-0.18, -0.05, 0]}>
        <boxGeometry args={[0.1, 0.08, 0.08]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[0.18, -0.05, 0]}>
        <boxGeometry args={[0.1, 0.08, 0.08]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[-0.06, -0.28, 0]}>
        <boxGeometry args={[0.06, 0.12, 0.06]} />
        <meshStandardMaterial color="#006666" emissive="#006666" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[0.06, -0.28, 0]}>
        <boxGeometry args={[0.06, 0.12, 0.06]} />
        <meshStandardMaterial color="#006666" emissive="#006666" emissiveIntensity={0.2} />
      </mesh>
      <mesh position={[0, 0.05, 0.1]}>
        <sphereGeometry args={[0.05, 6, 6]} />
        <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={1} />
      </mesh>
    </group>
  );
}

function ControllerFigure({ color }: { color: string }) {
  return (
    <group>
      <mesh>
        <cylinderGeometry args={[0.22, 0.22, 0.12, 24]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0, 0, 0.08]}>
        <torusGeometry args={[0.32, 0.05, 8, 20]} />
        <meshStandardMaterial color="#ff66ff" emissive="#ff66ff" emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[0, 0.05, 0]}>
        <octahedronGeometry args={[0.14, 0]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
      </mesh>
    </group>
  );
}

function EnemyMesh({ enemy }: { enemy: Enemy }) {
  const color = ENEMY_COLORS[enemy.type];

  return (
    <group position={[enemy.position.x, enemy.position.y, 0]}>
      {enemy.type === "grunt" && <GruntFigure color={color} />}
      {enemy.type === "hulk" && <HulkFigure color={color} />}
      {enemy.type === "spheroid" && <SpheroidFigure color={color} />}
      {enemy.type === "enforcer" && <EnforcerFigure color={color} />}
      {enemy.type === "controller" && <ControllerFigure color={color} />}
    </group>
  );
}

export function Enemies() {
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
      const { playerPosition, addBullet } = prev;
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

          case "controller": {
            const wobble =
              Math.sin(currentTime * 0.8 + enemy.id.charCodeAt(6)) * 0.6;
            newX += wobble * delta;
            newY += Math.cos(currentTime * 0.6 + enemy.id.charCodeAt(3)) * 0.5 * delta;

            if (currentTime - (enemy.lastShot || 0) > 3) {
              newLastShot = currentTime;
              const spokes = 10;
              for (let i = 0; i < spokes; i++) {
                const angle = (Math.PI * 2 * i) / spokes + currentTime * 0.2;
                addBullet({
                  id: "",
                  position: { x: enemy.position.x, y: enemy.position.y },
                  velocity: {
                    x: Math.cos(angle) * (BULLET_SPEED * 0.6),
                    y: Math.sin(angle) * (BULLET_SPEED * 0.6),
                  },
                  isPlayer: false,
                });
              }
            }
            break;
          }
            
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
