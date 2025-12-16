import { Suspense, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { KeyboardControls } from "@react-three/drei";
import { Player } from "./Player";
import { Enemies } from "./Enemies";
import { Bullets } from "./Bullets";
import { Humans } from "./Humans";
import { PowerUps } from "./PowerUps";
import { Particles } from "./Particles";
import { ScreenShake } from "./ScreenShake";
import { Arena } from "./Arena";
import { CollisionManager } from "./CollisionManager";
import { GameUI } from "./GameUI";
import { MenuScreen } from "./MenuScreen";
import { GameOverScreen } from "./GameOverScreen";
import { SoundManager } from "./SoundManager";
import { useRobotron } from "@/lib/stores/useRobotron";

const controls = [
  { name: "forward", keys: ["KeyW"] },
  { name: "backward", keys: ["KeyS"] },
  { name: "leftward", keys: ["KeyA"] },
  { name: "rightward", keys: ["KeyD"] },
  { name: "shootUp", keys: ["ArrowUp"] },
  { name: "shootDown", keys: ["ArrowDown"] },
  { name: "shootLeft", keys: ["ArrowLeft"] },
  { name: "shootRight", keys: ["ArrowRight"] },
  { name: "start", keys: ["Space", "Enter"] },
];

function GameCanvas() {
  const { phase } = useRobotron();

  return (
    <Canvas
      orthographic
      camera={{
        position: [0, 0, 20],
        zoom: 45,
        near: 0.1,
        far: 100,
      }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
      }}
    >
      <color attach="background" args={["#000011"]} />
      
      <ambientLight intensity={0.4} />
      <directionalLight position={[0, 0, 10]} intensity={0.8} />
      <pointLight position={[0, 0, 5]} intensity={0.5} color="#0066ff" />
      
      <Suspense fallback={null}>
        <Arena />
        
        {(phase === "playing" || phase === "countdown") && (
          <>
            <Player />
            <Enemies />
            <Bullets />
            <Humans />
            <PowerUps />
            <Particles />
            <ScreenShake />
            {phase === "playing" && <CollisionManager />}
          </>
        )}
      </Suspense>
    </Canvas>
  );
}

export function Game() {
  const { phase, startGame } = useRobotron();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.code === "Space" || e.code === "Enter") && 
          (phase === "menu" || phase === "gameOver")) {
        startGame();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [phase, startGame]);

  return (
    <KeyboardControls map={controls}>
      <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
        <GameCanvas />
        <GameUI />
        <MenuScreen />
        <GameOverScreen />
        <SoundManager />
      </div>
    </KeyboardControls>
  );
}
