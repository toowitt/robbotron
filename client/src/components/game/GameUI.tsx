import { useRobotron } from "@/lib/stores/useRobotron";
import { useAudio } from "@/lib/stores/useAudio";

export function GameUI() {
  const { score, highScore, lives, wave, phase } = useRobotron();
  const { isMuted, toggleMute } = useAudio();

  if (phase === "menu" || phase === "gameOver") return null;

  return (
    <div className="absolute top-0 left-0 right-0 p-4 pointer-events-none">
      <div className="flex justify-between items-start max-w-4xl mx-auto">
        <div className="bg-black/80 border-2 border-cyan-500 rounded px-4 py-2">
          <div className="text-cyan-400 text-sm font-mono">SCORE</div>
          <div className="text-white text-2xl font-mono font-bold">
            {score.toLocaleString()}
          </div>
        </div>
        
        <div className="bg-black/80 border-2 border-purple-500 rounded px-4 py-2">
          <div className="text-purple-400 text-sm font-mono">WAVE</div>
          <div className="text-white text-2xl font-mono font-bold">
            {wave}
          </div>
        </div>
        
        <div className="bg-black/80 border-2 border-green-500 rounded px-4 py-2">
          <div className="text-green-400 text-sm font-mono">LIVES</div>
          <div className="text-green-400 text-2xl font-mono font-bold flex gap-1">
            {Array.from({ length: lives }).map((_, i) => (
              <span key={i}>■</span>
            ))}
          </div>
        </div>
        
        <div className="bg-black/80 border-2 border-yellow-500 rounded px-4 py-2">
          <div className="text-yellow-400 text-sm font-mono">HIGH</div>
          <div className="text-white text-2xl font-mono font-bold">
            {highScore.toLocaleString()}
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-4 right-4 pointer-events-auto">
        <button
          onClick={toggleMute}
          className="bg-black/80 border-2 border-white/50 rounded px-3 py-1 text-white font-mono text-sm hover:bg-white/10"
        >
          {isMuted ? "🔇 MUTED" : "🔊 SOUND"}
        </button>
      </div>
    </div>
  );
}
