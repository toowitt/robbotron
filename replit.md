# ROBBOTRON 2025

## Overview

This is a browser-based update of the classic arcade game Robotron, now titled ROBBOTRON 2025, built as a full-stack web application. The game features twin-stick shooter mechanics where players must save human families while defeating waves of robot enemies. The project uses a React frontend with Three.js for 3D rendering and an Express backend with PostgreSQL database support.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **3D Rendering**: Three.js via React Three Fiber (@react-three/fiber) and Drei helpers
- **State Management**: Zustand with subscribeWithSelector middleware for game state (useRobotron, useGame, useAudio stores)
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Styling**: Tailwind CSS with CSS variables for theming
- **Build Tool**: Vite with custom plugins for GLSL shader support and Replit error overlay

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Server**: HTTP server created with Node's http module
- **API Pattern**: RESTful routes prefixed with /api
- **Static Serving**: Built frontend assets served from dist/public in production
- **Development**: Vite middleware integration for hot module replacement

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: shared/schema.ts (shared between client and server)
- **Current Schema**: Users table with id, username, and password fields
- **Storage Interface**: IStorage interface in server/storage.ts with in-memory implementation (MemStorage) as default, designed for easy swap to database implementation

### Build System
- **Client Build**: Vite builds to dist/public
- **Server Build**: esbuild bundles server to dist/index.cjs
- **Dependency Bundling**: Allowlist approach - specific dependencies are bundled into server for faster cold starts, others are externalized

### Game Architecture
- **Game Loop**: React Three Fiber's useFrame hook drives game updates
- **Input Handling**: @react-three/drei KeyboardControls for WASD movement and arrow key shooting
- **Collision Detection**: Separate CollisionManager component handles player-enemy and bullet-enemy collisions
- **Entity Management**: Enemies, Bullets, Humans, and Player are separate components with their own update logic
- **Audio**: Zustand store manages sound effects and background music with mute toggle

## External Dependencies

### Database
- PostgreSQL via DATABASE_URL environment variable
- Drizzle Kit for database migrations (drizzle-kit push command)
- connect-pg-simple for session storage (available but not currently implemented)

### Key NPM Packages
- **three** / **@react-three/fiber** / **@react-three/drei**: 3D graphics rendering
- **@react-three/postprocessing**: Visual effects
- **zustand**: Lightweight state management
- **@tanstack/react-query**: Server state management (configured but minimal usage)
- **drizzle-orm** / **drizzle-zod**: Database ORM and schema validation
- **zod**: Runtime type validation

### Audio Assets
- Sound files expected at /sounds/background.mp3, /sounds/hit.mp3, /sounds/success.mp3
- Font assets at /fonts/inter.json for 3D text rendering
