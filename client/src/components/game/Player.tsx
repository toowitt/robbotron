import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import * as THREE from "three";
import { useRobotron, ARENA_BOUNDS, Position } from "@/lib/stores/useRobotron";
import { useAudio } from "@/lib/stores/useAudio";

const PLAYER_SPEED = 6;
const SHOOT_COOLDOWN = 0.1;
const BULLET_SPEED = 25;
const SPREAD_ANGLE = 0.25;

export function Player() {
  const meshRef = useRef<THREE.Group>(null);
  const lastShootTime = useRef(0);
  const shootDirectionRef = useRef<Position>({ x: 0, y: 0 });
  
  const [, getKeys] = useKeyboardControls();
  
  const { 
    playerPosition, 
    setPlayerPosition, 
    phase,
    playerInvincible,
    addBullet,
    hasPowerUp,
  } = useRobotron();
  
  const { playHit: playShoot } = useAudio();

  useEffect(() => {
    if (meshRef.current) {
      meshRef.current.position.x = playerPosition.x;
      meshRef.current.position.y = playerPosition.y;
    }
  }, [playerPosition, playShoot, meshRef]);

  useFrame((state, delta) => {
    if (phase !== "playing" || !meshRef.current) return;

    const keys = getKeys();
    const movement = { x: 0, y: 0 };
    
    if (keys.forward) movement.y += 1;
    if (keys.backward) movement.y -= 1;
    if (keys.leftward) movement.x -= 1;
    if (keys.rightward) movement.x += 1;

    if (movement.x !== 0 || movement.y !== 0) {
      const length = Math.sqrt(movement.x ** 2 + movement.y ** 2);
      movement.x /= length;
      movement.y /= length;
    }

    const enemies = useRobotron.getState().enemies;
    let slowFactor = 1;
    for (const enemy of enemies) {
      if (enemy.type === "controller") {
        const dx = enemy.position.x - playerPosition.x;
        const dy = enemy.position.y - playerPosition.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const radius = enemy.radius || 1.6;
        if (dist < radius + 0.5) {
          slowFactor = 0.55;
          break;
        }
      }
    }

    let newX = playerPosition.x + movement.x * PLAYER_SPEED * slowFactor * delta;
    let newY = playerPosition.y + movement.y * PLAYER_SPEED * slowFactor * delta;
    
    const halfWidth = ARENA_BOUNDS.width / 2 - 0.5;
    const halfHeight = ARENA_BOUNDS.height / 2 - 0.5;
    
    newX = Math.max(-halfWidth, Math.min(halfWidth, newX));
    newY = Math.max(-halfHeight, Math.min(halfHeight, newY));

    setPlayerPosition({ x: newX, y: newY });
    meshRef.current.position.x = newX;
    meshRef.current.position.y = newY;

    const shootDir = { x: 0, y: 0 };
    if (keys.shootUp) shootDir.y += 1;
    if (keys.shootDown) shootDir.y -= 1;
    if (keys.shootLeft) shootDir.x -= 1;
    if (keys.shootRight) shootDir.x += 1;

    if (shootDir.x !== 0 || shootDir.y !== 0) {
      const length = Math.sqrt(shootDir.x ** 2 + shootDir.y ** 2);
      shootDir.x /= length;
      shootDir.y /= length;
      shootDirectionRef.current = shootDir;

      const currentTime = state.clock.elapsedTime;
      if (currentTime - lastShootTime.current >= SHOOT_COOLDOWN) {
        lastShootTime.current = currentTime;
        
        const hasSpread = hasPowerUp("spread");
        
        if (hasSpread) {
          const angles = [-SPREAD_ANGLE, 0, SPREAD_ANGLE];
          angles.forEach(angle => {
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);
            const rotatedX = shootDir.x * cos - shootDir.y * sin;
            const rotatedY = shootDir.x * sin + shootDir.y * cos;
            addBullet({
              id: "",
              position: { x: newX, y: newY },
              velocity: { 
                x: rotatedX * BULLET_SPEED, 
                y: rotatedY * BULLET_SPEED 
              },
              isPlayer: true,
            });
          });
        } else {
          addBullet({
            id: "",
            position: { x: newX, y: newY },
            velocity: { 
              x: shootDir.x * BULLET_SPEED, 
              y: shootDir.y * BULLET_SPEED 
            },
            isPlayer: true,
          });
        }
        playShoot();
      }
    }
  });

  const blinkOpacity = playerInvincible ? 
    (Math.floor(Date.now() / 100) % 2 === 0 ? 0.3 : 1) : 1;

  return (
    <group ref={meshRef} position={[playerPosition.x, playerPosition.y, 0]}>
      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[0.25, 0.25, 0.2]} />
        <meshStandardMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={0.5} transparent opacity={blinkOpacity} />
      </mesh>
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[0.35, 0.3, 0.15]} />
        <meshStandardMaterial color="#00cc00" emissive="#00cc00" emissiveIntensity={0.4} transparent opacity={blinkOpacity} />
      </mesh>
      <mesh position={[-0.25, 0, 0]}>
        <boxGeometry args={[0.15, 0.08, 0.1]} />
        <meshStandardMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={0.6} transparent opacity={blinkOpacity} />
      </mesh>
      <mesh position={[0.25, 0, 0]}>
        <boxGeometry args={[0.15, 0.08, 0.1]} />
        <meshStandardMaterial color="#00ff00" emissive="#00ff00" emissiveIntensity={0.6} transparent opacity={blinkOpacity} />
      </mesh>
      <mesh position={[-0.1, -0.35, 0]}>
        <boxGeometry args={[0.1, 0.2, 0.1]} />
        <meshStandardMaterial color="#008800" emissive="#008800" emissiveIntensity={0.3} transparent opacity={blinkOpacity} />
      </mesh>
      <mesh position={[0.1, -0.35, 0]}>
        <boxGeometry args={[0.1, 0.2, 0.1]} />
        <meshStandardMaterial color="#008800" emissive="#008800" emissiveIntensity={0.3} transparent opacity={blinkOpacity} />
      </mesh>
      <mesh position={[-0.08, 0.18, 0.1]}>
        <sphereGeometry args={[0.04, 6, 6]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} transparent opacity={blinkOpacity} />
      </mesh>
      <mesh position={[0.08, 0.18, 0.1]}>
        <sphereGeometry args={[0.04, 6, 6]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} transparent opacity={blinkOpacity} />
      </mesh>
    </group>
  );
}
