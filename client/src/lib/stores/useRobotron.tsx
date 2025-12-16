import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type GamePhase = "menu" | "playing" | "paused" | "gameOver";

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
  type: "grunt" | "hulk" | "spheroid" | "enforcer";
  health: number;
  speed: number;
  lastShot?: number;
}

export interface Human {
  id: string;
  position: Position;
  type: "mom" | "dad" | "kid";
  velocity: Position;
}

interface RobotronState {
  phase: GamePhase;
  score: number;
  highScore: number;
  lives: number;
  wave: number;
  playerPosition: Position;
  playerInvincible: boolean;
  bullets: Bullet[];
  enemies: Enemy[];
  humans: Human[];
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
}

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

export const useRobotron = create<RobotronState>()(
  subscribeWithSelector((set, get) => ({
    phase: "menu",
    score: 0,
    highScore: parseInt(localStorage.getItem("robotronHighScore") || "0"),
    lives: 3,
    wave: 1,
    playerPosition: { x: 0, y: 0 },
    playerInvincible: false,
    bullets: [],
    enemies: [],
    humans: [],
    shootDirection: { x: 0, y: 0 },

    setPhase: (phase) => set({ phase }),
    
    startGame: () => {
      bulletIdCounter = 0;
      enemyIdCounter = 0;
      humanIdCounter = 0;
      set({
        phase: "playing",
        score: 0,
        lives: 3,
        wave: 1,
        playerPosition: { x: 0, y: 0 },
        playerInvincible: true,
        bullets: [],
        enemies: [],
        humans: [],
      });
      setTimeout(() => get().setPlayerInvincible(false), 2000);
      get().spawnWave();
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
          const points = enemy.type === "grunt" ? 100 : 
                        enemy.type === "hulk" ? 500 :
                        enemy.type === "spheroid" ? 1000 : 250;
          get().addScore(points);
          get().removeEnemy(id);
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

    addScore: (points) => set((state) => ({ score: state.score + points })),
    
    loseLife: () => {
      const { lives, playerInvincible } = get();
      if (playerInvincible) return;
      
      if (lives <= 1) {
        get().gameOver();
      } else {
        set({ 
          lives: lives - 1, 
          playerPosition: { x: 0, y: 0 },
          playerInvincible: true 
        });
        setTimeout(() => get().setPlayerInvincible(false), 2000);
      }
    },
    
    nextWave: () => {
      const { wave } = get();
      set({ 
        wave: wave + 1, 
        bullets: [],
        playerInvincible: true 
      });
      setTimeout(() => get().setPlayerInvincible(false), 2000);
      get().spawnWave();
    },
    
    spawnWave: () => {
      const { wave } = get();
      const gruntCount = 5 + wave * 3;
      const hulkCount = Math.floor(wave / 2);
      const spheroidCount = wave >= 3 ? Math.floor((wave - 2) / 2) : 0;
      const enforcerCount = wave >= 2 ? wave - 1 : 0;
      const humanCount = 3 + Math.floor(wave / 2);

      set({ humans: [], enemies: [] });

      for (let i = 0; i < gruntCount; i++) {
        get().addEnemy({
          id: "",
          position: getRandomEdgePosition(),
          type: "grunt",
          health: 1,
          speed: 1.5 + wave * 0.1,
        });
      }

      for (let i = 0; i < hulkCount; i++) {
        get().addEnemy({
          id: "",
          position: getRandomEdgePosition(),
          type: "hulk",
          health: 5,
          speed: 0.8,
        });
      }

      for (let i = 0; i < spheroidCount; i++) {
        get().addEnemy({
          id: "",
          position: getRandomEdgePosition(),
          type: "spheroid",
          health: 2,
          speed: 2.5,
        });
      }

      for (let i = 0; i < enforcerCount; i++) {
        get().addEnemy({
          id: "",
          position: getRandomEdgePosition(),
          type: "enforcer",
          health: 1,
          speed: 1.2,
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
            x: (Math.random() - 0.5) * 0.5,
            y: (Math.random() - 0.5) * 0.5,
          },
        });
      }
    },

    setPlayerInvincible: (invincible) => set({ playerInvincible: invincible }),
  }))
);

export const ARENA_BOUNDS = { width: ARENA_WIDTH, height: ARENA_HEIGHT };
