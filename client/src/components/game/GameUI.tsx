import { useRobotron, PowerUpType } from "@/lib/stores/useRobotron";
import { useAudio } from "@/lib/stores/useAudio";

const POWER_UP_LABELS: Record<PowerUpType, { label: string; color: string }> = {
  damage: { label: "DMG", color: "#ff6600" },
  spread: { label: "SPR", color: "#00ffff" },
  shield: { label: "SHD", color: "#ffff00" },
};

export function GameUI() {
  const { score, highScore, lives, wave, phase, activePowerUps, countdownValue } = useRobotron();
  const { isMuted, toggleMute } = useAudio();

  if (phase === "menu" || phase === "gameOver") return null;

  if (phase === "countdown") {
    return (
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center">
          <div className="text-cyan-400 text-4xl font-mono font-bold mb-4">
            WAVE {wave}
          </div>
          <div className="text-white text-8xl font-mono font-bold animate-pulse">
            {countdownValue}
          </div>
          <div className="text-yellow-400 text-2xl font-mono mt-4">
            GET READY!
          </div>
        </div>
      </div>
    );
  }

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
          <div className="text-green-400 text-2xl font-mono font-bold">
            {lives}
          </div>
        </div>
        
        <div className="bg-black/80 border-2 border-yellow-500 rounded px-4 py-2">
          <div className="text-yellow-400 text-sm font-mono">HIGH</div>
          <div className="text-white text-2xl font-mono font-bold">
            {highScore.toLocaleString()}
          </div>
        </div>
      </div>
      
      {activePowerUps.length > 0 && (
        <div className="absolute bottom-16 left-4 flex flex-col gap-2">
          {activePowerUps.map((ap) => {
            const info = POWER_UP_LABELS[ap.type];
            const remainingMs = Math.max(0, ap.expiresAt - Date.now());
            const remainingSec = Math.ceil(remainingMs / 1000);
            return (
              <div 
                key={ap.type}
                className="bg-black/80 border-2 rounded px-3 py-1 font-mono text-sm"
                style={{ borderColor: info.color, color: info.color }}
              >
                {info.label}: {remainingSec}s
              </div>
            );
          })}
        </div>
      )}
      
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
