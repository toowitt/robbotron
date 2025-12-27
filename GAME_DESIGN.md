# ROBBOTRON 2025 - Game Design Document

## Overview

This is a browser-based update of the classic arcade game Robotron, now titled ROBBOTRON 2025, featuring twin-stick shooter mechanics where players must survive waves of robot enemies while rescuing human family members.

## Gameplay

### Objective
- Survive waves of increasingly difficult robot enemies
- Rescue human family members (Mom, Dad, Kid) for bonus points
- Achieve the highest score possible

### Controls
- **WASD**: Move the player in 8 directions
- **Arrow Keys**: Shoot in 8 directions (can shoot while moving)
- **Space/Enter**: Start game from menu or after game over
- **H**: Toggle Help Screen (pauses game)

### Scoring System
- **Grunt**: 100 points
- **Hulk**: 500 points (requires 5 hits)
- **Spheroid**: 200 points (requires 2 hits)
- **Enforcer**: 150 points
- **Human Rescue**: 1,000 points x wave multiplier (up to 5x)

### Lives System
- Player starts with 3 lives
- Losing a life triggers a 3-second countdown before resuming
- Player is invincible for 2 seconds after respawning
- Game ends when all lives are lost

## Enemy Types

### Grunt (Red)
- Basic enemy that chases the player
- Health: 1 hit
- Speed: Slow (scales with wave)
- Behavior: Direct pursuit of player

### Hulk (Purple)
- Large, tank-like enemy
- Health: 5 hits
- Speed: Very slow
- Behavior: Slowly moves toward player, takes multiple hits
- First appears: Wave 2

### Spheroid (Orange)
- Fast-moving sphere enemy
- Health: 2 hits
- Speed: Fast
- Behavior: Erratic movement patterns
- First appears: Wave 4

### Enforcer (Cyan)
- Ranged enemy that shoots at the player
- Health: 1 hit
- Speed: Medium
- Behavior: Maintains distance and fires projectiles
- First appears: Wave 3

## Power-Up System

Power-ups spawn every 10 enemy kills and last for 8 seconds.

### Damage Boost (Orange Plus Sign)
- Doubles bullet damage
- Allows faster enemy kills

### Spread Shot (Cyan Triple Arrow)
- Fires 3 bullets in a spread pattern
- Covers wider area

### Shield (Yellow Hexagon)
- Protects from one enemy collision or bullet hit
- Visual indicator around player when active

## Wave Progression

### Speed Scaling
- Wave 1: 60% base speed
- Each subsequent wave: +15% speed
- Formula: `speedMultiplier = 0.6 + (wave - 1) * 0.15`

### Enemy Count Scaling
- Grunts: 3 + (wave x 2)
- Hulks: Appear wave 2+, count increases gradually
- Spheroids: Appear wave 4+
- Enforcers: Appear wave 3+

### Humans
- 3 + floor(wave / 2) humans spawn per wave
- Randomly placed in arena

## Technical Architecture

### Frontend Stack
- **React 18** with TypeScript
- **React Three Fiber** for 3D rendering
- **Drei** for 3D helpers and keyboard controls
- **Zustand** for state management
- **Tailwind CSS** for UI styling

### Key Components

#### Game State (useRobotron.tsx)
Central Zustand store managing:
- Game phase (menu, countdown, playing, paused, help, gameOver)
- Player position and invincibility
- All entities (enemies, bullets, humans, power-ups)
- Score, lives, wave tracking
- Active power-up timers

#### Player (Player.tsx)
- Handles WASD movement with arena bounds
- Fires bullets on arrow key input
- Supports 8-directional shooting
- Spread shot power-up integration

#### Enemies (Enemies.tsx)
- Updates enemy positions each frame
- Different movement behaviors per type
- Enforcer shooting logic
- Speed scaling based on wave

#### Collision Manager (CollisionManager.tsx)
- Player-enemy collision detection
- Bullet-enemy hit detection
- Player-human rescue detection
- Power-up collection

#### Particles (Particles.tsx)
- Explosion effects on enemy death
- Bullet impact particles
- Configurable colors per entity type

#### Screen Shake (ScreenShake.tsx)
- Camera shake on damage
- Intensity based on event type

### Game Loop
1. `useFrame` hook drives updates at 60fps
2. Player input processed via Drei `KeyboardControls`
3. Enemy positions updated based on player location
4. Collision detection runs each frame
5. UI updates reactively via Zustand subscriptions

### Arena
- Width: 20 units
- Height: 14 units
- Bounded play area with visible borders
- Top-down orthographic camera view

## Visual Design

### Aesthetic
- Retro arcade style with neon colors
- Dark background with glowing entities
- Robot-like character models with multiple body parts

### Character Models
All characters are composed of multiple geometric shapes:
- Head, body, arms, legs
- Glowing eyes for visibility
- Color-coded by type

### UI Elements
- Score display (top left)
- Wave indicator (top center)
- Lives counter (top right)
- High score (top right)
- Active power-up timers (bottom left)
- Mute toggle (bottom right)
- **Help Screen**: An overlay that appears when the 'H' key is pressed. It pauses the game and displays:
  - Game objective
  - Controls (WASD, Arrows)
  - Enemy types and points
  - Power-up descriptions

### Audio

### Sound Effects

## Audio

### Sound Effects
- Background music loop
- Hit sound on enemy damage
- Success sound on human rescue and power-up collection

### Audio Controls
- Mute toggle button in UI
- Sounds managed via Zustand audio store

## File Structure

```
client/src/
├── components/game/
│   ├── Game.tsx          # Main game container
│   ├── Player.tsx        # Player movement and shooting
│   ├── Enemies.tsx       # Enemy behavior and rendering
│   ├── Bullets.tsx       # Bullet movement
│   ├── Humans.tsx        # Human NPC behavior
│   ├── PowerUps.tsx      # Power-up visuals and collection
│   ├── Particles.tsx     # Visual effects
│   ├── ScreenShake.tsx   # Camera shake effects
│   ├── Arena.tsx         # Play area boundaries
│   ├── CollisionManager.tsx  # Hit detection
│   ├── GameUI.tsx        # HUD overlay
│   ├── MenuScreen.tsx    # Start menu
│   ├── GameOverScreen.tsx    # End screen
│   ├── HelpScreen.tsx      # Help overlay
│   └── SoundManager.tsx  # Audio handling
├── lib/stores/
│   ├── useRobotron.tsx   # Main game state
│   └── useAudio.tsx      # Audio state
└── pages/
    └── Home.tsx          # Entry point
```

## Future Enhancement Ideas

- Additional enemy types
- Boss battles every 5 waves
- Local multiplayer support
- Online leaderboards
- More power-up varieties
- Difficulty settings
