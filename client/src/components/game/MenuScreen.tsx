import { useRobotron } from "@/lib/stores/useRobotron";

export function MenuScreen() {
  const { phase, startGame, highScore } = useRobotron();

  if (phase !== "menu") return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/90">
      <div className="text-center">
        <h1 
          className="text-6xl font-bold mb-4 font-mono"
          style={{
            background: "linear-gradient(180deg, #ff0000, #ff00ff, #00ffff, #00ff00)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "0 0 30px rgba(255,0,255,0.5)",
          }}
        >
          ROBOT-RON
        </h1>
        <h2 className="text-2xl text-cyan-400 font-mono mb-8">Arcade Remake</h2>
        
        <div className="mb-8 text-white/80 font-mono text-sm max-w-md mx-auto space-y-2">
          <p className="text-yellow-400">CONTROLS:</p>
          <p>WASD - Move</p>
          <p>Arrow Keys - Shoot</p>
          <p className="text-green-400 mt-4">Save the last human family!</p>
        </div>
        
        {highScore > 0 && (
          <div className="mb-6 text-yellow-400 font-mono">
            HIGH SCORE: {highScore.toLocaleString()}
          </div>
        )}
        
        <button
          onClick={startGame}
          className="px-8 py-4 text-2xl font-mono font-bold text-black bg-green-500 hover:bg-green-400 rounded-lg transition-all hover:scale-105 active:scale-95"
        >
          START GAME
        </button>
        
        <p className="mt-6 text-white/50 font-mono text-xs">
          Press any key to begin
        </p>
      </div>
    </div>
  );
}
