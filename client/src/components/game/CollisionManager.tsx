import { useFrame } from "@react-three/fiber";
import { useRobotron } from "@/lib/stores/useRobotron";
import { useAudio } from "@/lib/stores/useAudio";
import { useScreenShake } from "./ScreenShake";
import { useParticles } from "./Particles";

const PLAYER_RADIUS = 0.3;

export function CollisionManager() {
  const { 
    enemies, 
    playerPosition,
    playerInvincible,
    phase,
    loseLife,
    nextWave,
    hasPowerUp,
  } = useRobotron();
  
  const { playHit } = useAudio();
  const { triggerShake } = useScreenShake();
  const { addExplosion } = useParticles();

  useFrame(() => {
    if (phase !== "playing") return;

    const hasShield = hasPowerUp("shield");
    const playerPosition = useRobotron.getState().playerPosition;
    
    if (!playerInvincible && !hasShield) {
      for (const enemy of enemies) {
        const dx = enemy.position.x - playerPosition.x;
        const dy = enemy.position.y - playerPosition.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        const enemyRadius = enemy.radius ?? (enemy.type === "hulk" ? 0.5 : enemy.type === "controller" ? 0.6 : 0.35);
        
        if (dist < PLAYER_RADIUS + enemyRadius) {
          loseLife();
          playHit();
          addExplosion(playerPosition.x, playerPosition.y, "#ff5555", 24);
          triggerShake(1, 0.3);
          break;
        }
      }
    }

    const currentEnemies = useRobotron.getState().enemies;
    if (currentEnemies.length === 0) {
      nextWave();
    }
  });

  return null;
}
