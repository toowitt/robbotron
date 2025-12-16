import { useRobotron } from "@/lib/stores/useRobotron";

export function GameOverScreen() {
  const { phase, score, highScore, wave, startGame } = useRobotron();

  if (phase !== "gameOver") return null;

  const isNewHighScore = score >= highScore && score > 0;

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/90">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-red-500 font-mono mb-4">
          GAME OVER
        </h1>
        
        {isNewHighScore && (
          <div className="text-2xl text-yellow-400 font-mono mb-4 animate-pulse">
            ★ NEW HIGH SCORE! ★
          </div>
        )}
        
        <div className="space-y-2 mb-8 font-mono">
          <div className="text-white text-xl">
            FINAL SCORE: <span className="text-cyan-400">{score.toLocaleString()}</span>
          </div>
          <div className="text-white text-lg">
            WAVE REACHED: <span className="text-purple-400">{wave}</span>
          </div>
          <div className="text-white/60 text-sm">
            HIGH SCORE: {highScore.toLocaleString()}
          </div>
        </div>
        
        <button
          onClick={startGame}
          className="px-8 py-4 text-2xl font-mono font-bold text-black bg-green-500 hover:bg-green-400 rounded-lg transition-all hover:scale-105 active:scale-95"
        >
          PLAY AGAIN
        </button>
        
        <p className="mt-6 text-white/50 font-mono text-xs">
          Press SPACE to restart
        </p>
      </div>
    </div>
  );
}
