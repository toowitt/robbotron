import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type GamePhase =
  | "menu"
  | "countdown"
  | "playing"
  | "help"
  | "paused"
  | "gameOver";

export interface Position {
  x: number;
  y: number;
}

export interface Bullet {
  id: string;
  position: Position;
  velocity: Position;
  isPlayer: boolean;
}

export interface Enemy {
  id: string;
  position: Position;
  type: "grunt" | "hulk" | "spheroid" | "enforcer" | "controller";
  health: number;
  speed: number;
  lastShot?: number;
  radius?: number;
}

export interface Human {
  id: string;
  position: Position;
  type: "mom" | "dad" | "kid";
  velocity: Position;
}

export type PowerUpType = "damage" | "spread" | "shield";

export interface PowerUp {
  id: string;
  position: Position;
  type: PowerUpType;
}

export interface ActivePowerUp {
  type: PowerUpType;
  expiresAt: number;
}

interface RobotronState {
  phase: GamePhase;
  countdownValue: number;
  score: number;
  highScore: number;
  lastRiskMultiplier: number;
  lives: number;
  wave: number;
  playerPosition: Position;
  playerInvincible: boolean;
  bullets: Bullet[];
  enemies: Enemy[];
  humans: Human[];
  powerUps: PowerUp[];
  activePowerUps: ActivePowerUp[];
  killCount: number;
  shootDirection: Position;
  
  setPhase: (phase: GamePhase) => void;
  startGame: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  gameOver: () => void;
  
  setPlayerPosition: (position: Position) => void;
  setShootDirection: (direction: Position) => void;
  
  addBullet: (bullet: Bullet) => void;
  removeBullet: (id: string) => void;
  updateBullets: (delta: number) => void;
  
  addEnemy: (enemy: Enemy) => void;
  removeEnemy: (id: string) => void;
  damageEnemy: (id: string, damage: number) => void;
  
  addHuman: (human: Human) => void;
  removeHuman: (id: string) => void;
  rescueHuman: (id: string) => void;
  
  addScore: (points: number) => void;
  loseLife: () => void;
  nextWave: () => void;
  spawnWave: () => void;
  
  setPlayerInvincible: (invincible: boolean) => void;
  
  addPowerUp: (powerUp: PowerUp) => void;
  removePowerUp: (id: string) => void;
  collectPowerUp: (id: string) => void;
  updateActivePowerUps: () => void;
  hasPowerUp: (type: PowerUpType) => boolean;
  incrementKillCount: () => void;
}

const computeRiskMultiplier = (state: RobotronState): number => {
  const { enemies, playerPosition, lives, wave } = state;
  const nearby = enemies.filter((e) => {
    const dx = e.position.x - playerPosition.x;
    const dy = e.position.y - playerPosition.y;
    return Math.sqrt(dx * dx + dy * dy) < 4.5;
  }).length;
  const wavePressure = Math.min(0.2 + (wave - 1) * 0.05, 0.6);
  const lifePressure = Math.max(0, 3 - lives) * 0.25;
  const proximity = Math.min(nearby * 0.12, 1);
  const controllerBonus = enemies.some((e) => {
    const dx = e.position.x - playerPosition.x;
    const dy = e.position.y - playerPosition.y;
    return (
      e.type === "controller" &&
      Math.sqrt(dx * dx + dy * dy) < (e.radius || 1.6) + 1
    );
  })
    ? 0.3
    : 0;

  return parseFloat(
    Math.min(1 + wavePressure + lifePressure + proximity + controllerBonus, 3).toFixed(2),
  );
};

const ARENA_WIDTH = 20;
const ARENA_HEIGHT = 14;

const getRandomPosition = (): Position => {
  return {
    x: (Math.random() - 0.5) * (ARENA_WIDTH - 2),
    y: (Math.random() - 0.5) * (ARENA_HEIGHT - 2),
  };
};

const getRandomEdgePosition = (): Position => {
  const side = Math.floor(Math.random() * 4);
  switch (side) {
    case 0: return { x: -ARENA_WIDTH / 2 + 1, y: (Math.random() - 0.5) * ARENA_HEIGHT };
    case 1: return { x: ARENA_WIDTH / 2 - 1, y: (Math.random() - 0.5) * ARENA_HEIGHT };
    case 2: return { x: (Math.random() - 0.5) * ARENA_WIDTH, y: -ARENA_HEIGHT / 2 + 1 };
    default: return { x: (Math.random() - 0.5) * ARENA_WIDTH, y: ARENA_HEIGHT / 2 - 1 };
  }
};

let bulletIdCounter = 0;
let enemyIdCounter = 0;
let humanIdCounter = 0;
let powerUpIdCounter = 0;

const POWER_UP_DURATION = 8000;

export const useRobotron = create<RobotronState>()(
  subscribeWithSelector((set, get) => ({
    phase: "menu",
    countdownValue: 0,
    score: 0,
    highScore: parseInt(localStorage.getItem("robotronHighScore") || "0"),
    lastRiskMultiplier: 1,
    lives: 3,
    wave: 1,
    playerPosition: { x: 0, y: 0 },
    playerInvincible: false,
    bullets: [],
    enemies: [],
    humans: [],
    powerUps: [],
    activePowerUps: [],
    killCount: 0,
    shootDirection: { x: 0, y: 0 },

    setPhase: (phase) => set({ phase }),
    
    startGame: () => {
      bulletIdCounter = 0;
      enemyIdCounter = 0;
      humanIdCounter = 0;
      powerUpIdCounter = 0;
      set({
        phase: "countdown",
        countdownValue: 3,
        score: 0,
        lastRiskMultiplier: 1,
        lives: 3,
        wave: 1,
        playerPosition: { x: 0, y: 0 },
        playerInvincible: true,
        bullets: [],
        enemies: [],
        humans: [],
        powerUps: [],
        activePowerUps: [],
        killCount: 0,
      });
      get().spawnWave();
      
      const countdownInterval = setInterval(() => {
        const current = get().countdownValue;
        if (current <= 1) {
          clearInterval(countdownInterval);
          set({ phase: "playing", countdownValue: 0 });
          setTimeout(() => get().setPlayerInvincible(false), 2000);
        } else {
          set({ countdownValue: current - 1 });
        }
      }, 1000);
    },
    
    pauseGame: () => set({ phase: "paused" }),
    resumeGame: () => set({ phase: "playing" }),
    
    gameOver: () => {
      const { score, highScore } = get();
      if (score > highScore) {
        localStorage.setItem("robotronHighScore", score.toString());
        set({ highScore: score });
      }
      set({ phase: "gameOver" });
    },

    setPlayerPosition: (position) => set({ playerPosition: position }),
    setShootDirection: (direction) => set({ shootDirection: direction }),

    addBullet: (bullet) => set((state) => ({
      bullets: [...state.bullets, { ...bullet, id: `bullet-${bulletIdCounter++}` }]
    })),
    
    removeBullet: (id) => set((state) => ({
      bullets: state.bullets.filter((b) => b.id !== id)
    })),
    
    updateBullets: (delta) => set((state) => ({
      bullets: state.bullets
        .map((b) => ({
          ...b,
          position: {
            x: b.position.x + b.velocity.x * delta,
            y: b.position.y + b.velocity.y * delta,
          },
        }))
        .filter((b) => 
          Math.abs(b.position.x) < ARENA_WIDTH / 2 + 1 &&
          Math.abs(b.position.y) < ARENA_HEIGHT / 2 + 1
        )
    })),

    addEnemy: (enemy) => set((state) => ({
      enemies: [...state.enemies, { ...enemy, id: `enemy-${enemyIdCounter++}` }]
    })),
    
    removeEnemy: (id) => set((state) => ({
      enemies: state.enemies.filter((e) => e.id !== id)
    })),
    
    damageEnemy: (id, damage) => {
      const state = get();
      const enemy = state.enemies.find((e) => e.id === id);
      if (enemy) {
        if (enemy.health <= damage) {
          const basePoints = enemy.type === "grunt" ? 100 : 
                        enemy.type === "hulk" ? 500 :
                        enemy.type === "spheroid" ? 1000 :
                        enemy.type === "controller" ? 800 : 250;
          get().addScore(basePoints);
          get().removeEnemy(id);
          get().incrementKillCount();
        } else {
          set((state) => ({
            enemies: state.enemies.map((e) =>
              e.id === id ? { ...e, health: e.health - damage } : e
            )
          }));
        }
      }
    },

    addHuman: (human) => set((state) => ({
      humans: [...state.humans, { ...human, id: `human-${humanIdCounter++}` }]
    })),
    
    removeHuman: (id) => set((state) => ({
      humans: state.humans.filter((h) => h.id !== id)
    })),
    
    rescueHuman: (id) => {
      const { wave } = get();
      const basePoints = 1000;
      const multiplier = Math.min(wave, 5);
      get().addScore(basePoints * multiplier);
      get().removeHuman(id);
    },

    addScore: (points) => {
      const current = get();
      const risk = computeRiskMultiplier(current);
      const total = Math.round(points * risk);
      set((state) => ({
        score: state.score + total,
        lastRiskMultiplier: risk,
      }));
    },
    
    loseLife: () => {
      const { lives, playerInvincible } = get();
      if (playerInvincible) return;
      
      if (lives <= 1) {
        get().gameOver();
      } else {
        set({ 
          phase: "countdown",
          countdownValue: 3,
          lives: lives - 1, 
          playerPosition: { x: 0, y: 0 },
          playerInvincible: true 
        });
        
        const countdownInterval = setInterval(() => {
          const current = get().countdownValue;
          if (current <= 1) {
            clearInterval(countdownInterval);
            set({ phase: "playing", countdownValue: 0 });
            setTimeout(() => get().setPlayerInvincible(false), 2000);
          } else {
            set({ countdownValue: current - 1 });
          }
        }, 1000);
      }
    },
    
    nextWave: () => {
      const { wave } = get();
      set({
        phase: "countdown",
        countdownValue: 3,
        wave: wave + 1,
        bullets: [],
        playerInvincible: true,
      });
      get().spawnWave();

      const countdownInterval = setInterval(() => {
        const current = get().countdownValue;
        if (current <= 1) {
          clearInterval(countdownInterval);
          set({ phase: "playing", countdownValue: 0 });
          setTimeout(() => get().setPlayerInvincible(false), 2000);
        } else {
          set({ countdownValue: current - 1 });
        }
      }, 1000);
    },
    
    spawnWave: () => {
      const { wave } = get();
      const speedMultiplier = 0.6 + (wave - 1) * 0.15;
      const humanSpeed = Math.min(0.25 + (wave - 1) * 0.06, 0.6);
      const controllerChance = wave >= 5 ? 0.35 : 0.15;
      
      const gruntCount = 3 + wave * 2;
      const hulkCount = wave >= 2 ? Math.floor((wave - 1) / 2) : 0;
      const spheroidCount = wave >= 4 ? Math.floor((wave - 3) / 2) : 0;
      const enforcerCount = wave >= 3 ? Math.floor((wave - 2) / 2) : 0;
      const humanCount = 3 + Math.floor(wave / 2);

      set({ humans: [], enemies: [] });

      for (let i = 0; i < gruntCount; i++) {
        get().addEnemy({
          id: "",
          position: getRandomEdgePosition(),
          type: "grunt",
          health: 1,
          speed: 1.0 * speedMultiplier,
        });
      }

      for (let i = 0; i < hulkCount; i++) {
        get().addEnemy({
          id: "",
          position: getRandomEdgePosition(),
          type: "hulk",
          health: 5,
          speed: 0.5 * speedMultiplier,
        });
      }

      for (let i = 0; i < spheroidCount; i++) {
        get().addEnemy({
          id: "",
          position: getRandomEdgePosition(),
          type: "spheroid",
          health: 2,
          speed: 1.5 * speedMultiplier,
        });
      }

      for (let i = 0; i < enforcerCount; i++) {
        get().addEnemy({
          id: "",
          position: getRandomEdgePosition(),
          type: "enforcer",
          health: 1,
          speed: 0.8 * speedMultiplier,
          lastShot: 0,
        });
      }

      // Space controller: holds territory and pulses slow zones
      if (Math.random() < controllerChance) {
        get().addEnemy({
          id: "",
          position: getRandomPosition(),
          type: "controller",
          health: 3,
          speed: 0.4 * speedMultiplier,
          radius: 1.6,
          lastShot: 0,
        });
      }

      for (let i = 0; i < humanCount; i++) {
        const types: ("mom" | "dad" | "kid")[] = ["mom", "dad", "kid"];
        get().addHuman({
          id: "",
          position: getRandomPosition(),
          type: types[Math.floor(Math.random() * types.length)],
          velocity: {
            x: (Math.random() - 0.5) * humanSpeed,
            y: (Math.random() - 0.5) * humanSpeed,
          },
        });
      }
    },

    setPlayerInvincible: (invincible) => set({ playerInvincible: invincible }),
    
    addPowerUp: (powerUp) => set((state) => ({
      powerUps: [...state.powerUps, { ...powerUp, id: `powerup-${powerUpIdCounter++}` }]
    })),
    
    removePowerUp: (id) => set((state) => ({
      powerUps: state.powerUps.filter((p) => p.id !== id)
    })),
    
    collectPowerUp: (id) => {
      const state = get();
      const powerUp = state.powerUps.find((p) => p.id === id);
      if (powerUp) {
        get().removePowerUp(id);
        const existingIndex = state.activePowerUps.findIndex(ap => ap.type === powerUp.type);
        const newExpiry = Date.now() + POWER_UP_DURATION;
        
        if (existingIndex >= 0) {
          set((state) => ({
            activePowerUps: state.activePowerUps.map((ap, i) => 
              i === existingIndex ? { ...ap, expiresAt: newExpiry } : ap
            )
          }));
        } else {
          set((state) => ({
            activePowerUps: [...state.activePowerUps, { type: powerUp.type, expiresAt: newExpiry }]
          }));
        }
      }
    },
    
    updateActivePowerUps: () => {
      const now = Date.now();
      set((state) => ({
        activePowerUps: state.activePowerUps.filter(ap => ap.expiresAt > now)
      }));
    },
    
    hasPowerUp: (type) => {
      const { activePowerUps } = get();
      return activePowerUps.some(ap => ap.type === type);
    },
    
    incrementKillCount: () => {
      const { killCount } = get();
      const newCount = killCount + 1;
      set({ killCount: newCount });
      
      if (newCount % 10 === 0) {
        const types: PowerUpType[] = ["damage", "spread", "shield"];
        const randomType = types[Math.floor(Math.random() * types.length)];
        get().addPowerUp({
          id: "",
          position: getRandomPosition(),
          type: randomType,
        });
      }
    },
  }))
);

export const ARENA_BOUNDS = { width: ARENA_WIDTH, height: ARENA_HEIGHT };
