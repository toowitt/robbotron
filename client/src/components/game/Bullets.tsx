import { useFrame } from "@react-three/fiber";
import { useRobotron, ARENA_BOUNDS } from "@/lib/stores/useRobotron";
import { useParticles } from "./Particles";
import { useScreenShake } from "./ScreenShake";

const PLAYER_HIT_RADIUS = 0.4;
const ENEMY_HIT_RADIUS = 0.4;
const BULLET_RADIUS = 0.15;
const DAMAGE_BOOST_MULTIPLIER = 3;

export function Bullets() {
  const { 
    bullets, 
    enemies, 
    playerPosition,
    playerInvincible,
    phase,
    removeBullet,
    damageEnemy,
    loseLife,
    updateBullets,
    hasPowerUp,
  } = useRobotron();
  
  const { addExplosion, addImpact } = useParticles();
  const { triggerShake } = useScreenShake();

  useFrame((_, delta) => {
    if (phase !== "playing") return;

    updateBullets(delta);

    const { bullets: currentBullets, enemies: currentEnemies } =
      useRobotron.getState();
    // Destructuring from useRobotron() can lead to stale state in useFrame.
    // It's safer to get the latest state directly from the store.

    for (const bullet of currentBullets) {
      if (bullet.isPlayer) {
        for (const enemy of currentEnemies) {
          const dx = bullet.position.x - enemy.position.x;
          const dy = bullet.position.y - enemy.position.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          const hitRadius = enemy.radius ?? (enemy.type === "hulk" ? 0.5 : ENEMY_HIT_RADIUS);
          
          if (dist < BULLET_RADIUS + hitRadius) {
            removeBullet(bullet.id);
            const damage = hasPowerUp("damage") ? DAMAGE_BOOST_MULTIPLIER : 1;
            
            const enemyColor = enemy.type === "grunt" ? "#ff0000" : 
                              enemy.type === "hulk" ? "#9900ff" :
                              enemy.type === "spheroid" ? "#ffff00" :
                              enemy.type === "controller" ? "#ff66ff" : "#00ffff";
            
            if (enemy.health <= damage) {
              const blastSize = enemy.type === "controller" ? 22 : 15;
              addExplosion(enemy.position.x, enemy.position.y, enemyColor, blastSize);
              triggerShake(enemy.type === "controller" ? 0.6 : 0.3, enemy.type === "controller" ? 0.18 : 0.12);
            } else {
              addImpact(bullet.position.x, bullet.position.y, "#ffffff");
            }
            
            damageEnemy(enemy.id, damage);
            break;
          }
        }
      } else {
        const hasShield = hasPowerUp("shield");
        if (!playerInvincible && !hasShield) {
          const dx = bullet.position.x - playerPosition.x;
          const dy = bullet.position.y - playerPosition.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < BULLET_RADIUS + PLAYER_HIT_RADIUS) {
            removeBullet(bullet.id);
            loseLife();
            triggerShake(0.8, 0.25);
          }
        }
      }
    }
  });

  return (
    <group>
      {bullets.map((bullet) => (
        <mesh 
          key={bullet.id} 
          position={[bullet.position.x, bullet.position.y, 0]}
        >
          <sphereGeometry args={[BULLET_RADIUS, 8, 8]} />
          <meshStandardMaterial 
            color={bullet.isPlayer ? "#ffffff" : "#ff4444"}
            emissive={bullet.isPlayer ? "#ffffff" : "#ff4444"}
            emissiveIntensity={1}
          />
        </mesh>
      ))}
    </group>
  );
}
