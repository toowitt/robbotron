import { useEffect, useState } from "react";
import { useRobotron } from "@/lib/stores/useRobotron";

const SvgFrame = ({ children }: { children: React.ReactNode }) => (
  <svg width="36" height="22" viewBox="0 0 44 28" className="shrink-0">
    <rect x="1" y="1" width="42" height="26" rx="4" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.08)" />
    {children}
  </svg>
);

const GruntIcon = () => (
  <SvgFrame>
    <rect x="11" y="8" width="22" height="10" rx="2" fill="#aa0000" stroke="#ff0000" strokeWidth="2" />
    <rect x="14" y="6" width="16" height="6" rx="1" fill="#ff0000" />
    <circle cx="18" cy="10" r="2" fill="#ffff00" />
    <circle cx="26" cy="10" r="2" fill="#ffff00" />
    <rect x="12" y="18" width="6" height="6" fill="#880000" />
    <rect x="26" y="18" width="6" height="6" fill="#880000" />
  </SvgFrame>
);

const HulkIcon = () => (
  <SvgFrame>
    <rect x="8" y="7" width="28" height="12" rx="2" fill="#cc00cc" stroke="#ff00ff" strokeWidth="2" />
    <rect x="10" y="5" width="24" height="6" rx="1" fill="#ff00ff" />
    <circle cx="18" cy="11" r="2.3" fill="#ff0000" />
    <circle cx="26" cy="11" r="2.3" fill="#ff0000" />
    <rect x="6" y="12" width="6" height="10" rx="1" fill="#990099" />
    <rect x="32" y="12" width="6" height="10" rx="1" fill="#990099" />
  </SvgFrame>
);

const SpheroidIcon = () => (
  <SvgFrame>
    <circle cx="22" cy="14" r="9" fill="#ffaa00" stroke="#ffdd55" strokeWidth="2" />
    <circle cx="22" cy="14" r="5" fill="#ff8800" />
    <circle cx="18" cy="11" r="2.2" fill="#ffffff" />
    <circle cx="26" cy="11" r="2.2" fill="#ffffff" />
    <circle cx="15" cy="17" r="3" fill="#ffaa00" opacity="0.7" />
    <circle cx="29" cy="17" r="3" fill="#ffaa00" opacity="0.7" />
  </SvgFrame>
);

const EnforcerIcon = () => (
  <SvgFrame>
    <polygon points="22,5 28,13 16,13" fill="#00ffff" stroke="#00ffff" strokeWidth="1.5" />
    <rect x="12" y="13" width="20" height="8" rx="2" fill="#009999" />
    <rect x="10" y="15" width="6" height="6" rx="1" fill="#00cccc" />
    <rect x="28" y="15" width="6" height="6" rx="1" fill="#00cccc" />
    <circle cx="22" cy="12" r="3" fill="#ff0000" />
  </SvgFrame>
);

const ControllerIcon = () => (
  <SvgFrame>
    <circle cx="22" cy="14" r="8" fill="#ffaaee" stroke="#ff66ff" strokeWidth="2" />
    <circle cx="22" cy="14" r="4" fill="#ffffff" />
    <circle cx="22" cy="14" r="11" stroke="#ff66ff" strokeWidth="2" fill="none" />
  </SvgFrame>
);

const DamageIcon = () => (
  <SvgFrame>
    <rect x="8" y="12" width="28" height="4" rx="1" fill="#ff6600" />
    <rect x="20" y="4" width="4" height="20" rx="1" fill="#ff6600" />
    <circle cx="22" cy="14" r="10" stroke="#ff3300" strokeWidth="2" fill="none" />
  </SvgFrame>
);

const SpreadIcon = () => (
  <SvgFrame>
    <polygon points="10,18 16,8 22,18" fill="#00ffff" />
    <polygon points="16,18 22,8 28,18" fill="#00ffff" opacity="0.8" />
    <polygon points="22,18 28,8 34,18" fill="#00ffff" opacity="0.6" />
    <circle cx="22" cy="20" r="6" fill="#006688" opacity="0.5" />
  </SvgFrame>
);

const ShieldIcon = () => (
  <SvgFrame>
    <polygon points="22,5 32,10 22,23 12,10" fill="#ffff00" stroke="#ffaa00" strokeWidth="2" />
    <polygon points="22,9 28,12 22,20 16,12" fill="#ffaa00" opacity="0.9" />
    <polygon points="22,12 25,13.5 22,17 19,13.5" fill="#ff6600" opacity="0.8" />
  </SvgFrame>
);

export const GameUI = () => {
  const { phase, score, lives, wave, countdownValue, lastRiskMultiplier, activePowerUps } = useRobotron();
  const riskColor =
    lastRiskMultiplier >= 2.5
      ? "#ff4444"
      : lastRiskMultiplier >= 1.8
      ? "#ffaa00"
      : "#66ff99";
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 200);
    return () => clearInterval(timer);
  }, []);

  const enemyLegend = [
    { name: "Grunt", detail: "Chases", Icon: GruntIcon },
    { name: "Hulk", detail: "Tank", Icon: HulkIcon },
    { name: "Spheroid", detail: "Spawns", Icon: SpheroidIcon },
    { name: "Enforcer", detail: "Shoots", Icon: EnforcerIcon },
    { name: "Controller", detail: "Controls space", Icon: ControllerIcon },
  ];
  const powerUpLegend = [
    { name: "Damage", detail: "Double damage", Icon: DamageIcon },
    { name: "Spread", detail: "3-way shot", Icon: SpreadIcon },
    { name: "Shield", detail: "Blocks 1 hit", Icon: ShieldIcon },
  ];

  if (phase !== "playing" && phase !== "countdown" && phase !== "paused") {
    return null;
  }

  return (
    <div className="pointer-events-none absolute inset-0 select-none text-2xl text-white">
      {/* Score */}
      <div className="absolute left-8 top-8">
        <p>SCORE</p>
        <p>{score}</p>
        <div className="mt-1 text-sm text-white/70">
          Risk x
          <span
            className="ml-1 font-semibold"
            style={{ color: riskColor, textShadow: `0 0 10px ${riskColor}` }}
          >
            {lastRiskMultiplier.toFixed(2)}
          </span>
        </div>
        {activePowerUps.length > 0 && (
          <div className="mt-3 space-y-1 text-xs text-white/80">
            <div className="uppercase tracking-wide text-white/60">Power-ups</div>
            {activePowerUps.map((powerUp) => {
              const remaining = Math.max(0, powerUp.expiresAt - now);
              const seconds = Math.ceil(remaining / 1000);
              return (
                <div key={powerUp.type} className="flex items-center gap-2">
                  <span className="uppercase">{powerUp.type}</span>
                  <span className="text-white/60">{seconds}s</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Wave */}
      <div className="absolute left-1/2 top-8 -translate-x-1/2 text-center">
        <p>WAVE</p>
        <p>{wave}</p>
      </div>
      {phase === "countdown" && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <div className="text-7xl font-bold text-yellow-300 drop-shadow-[0_0_12px_rgba(255,255,0,0.6)]">
            {countdownValue}
          </div>
          <div className="mt-2 text-lg uppercase tracking-[0.2em] text-white/70">
            Get Ready
          </div>
        </div>
      )}

      {/* Legends - right side vertical */}
      <div className="pointer-events-none absolute right-4 top-24 flex">
        <div className="w-64 rounded-md border border-white/15 bg-black/70 px-3 py-3 text-[11px] shadow-lg shadow-black/30 backdrop-blur-sm space-y-3">
          <div className="space-y-2">
            <div className="text-white/70 uppercase tracking-wide">Enemies</div>
            <div className="space-y-1.5">
              {enemyLegend.map((enemy) => (
                <div
                  key={enemy.name}
                  className="flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-2 py-1.5"
                >
                  <enemy.Icon />
                  <div className="leading-tight">
                    <div className="uppercase tracking-wide">{enemy.name}</div>
                    <div className="text-white/60 text-[10px]">{enemy.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-white/70 uppercase tracking-wide">Power-ups</div>
            <div className="space-y-1.5">
              {powerUpLegend.map((powerUp) => (
                <div
                  key={powerUp.name}
                  className="flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-2 py-1.5"
                >
                  <powerUp.Icon />
                  <div className="leading-tight">
                    <div className="uppercase tracking-wide">{powerUp.name}</div>
                    <div className="text-white/60 text-[10px]">{powerUp.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Lives */}
      <div className="absolute right-8 top-8 text-right">
        <p>LIVES</p>
        <p>{lives}</p>
      </div>
    </div>
  );
};
