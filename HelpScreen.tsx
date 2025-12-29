export const HelpScreen = () => {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75">
      <div className="w-full max-w-5xl rounded-lg border-2 border-cyan-400 bg-gray-900 p-8 text-white shadow-lg shadow-cyan-400/50">
        <h1 className="mb-2 text-center text-4xl font-bold text-yellow-400">
          ROBBOTRON 2025 – HELP
        </h1>
        <p className="mb-6 text-center text-white/80">
          Save the last human family, survive the waves, and push your high score.
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Left Column */}
          <div className="space-y-4">
            {/* Controls */}
            <div>
              <h2 className="mb-2 text-2xl font-bold text-cyan-400">Controls</h2>
              <ul className="list-none space-y-1 text-white/90">
                <li>
                  <strong>WASD:</strong> Move
                </li>
                <li>
                  <strong>Arrow Keys:</strong> Shoot
                </li>
                <li>
                  <strong>P:</strong> Pause / resume
                </li>
                <li>
                  <strong>H:</strong> Toggle help (pauses)
                </li>
                <li>
                  <strong>Space/Enter:</strong> Start / restart
                </li>
              </ul>
            </div>

            {/* Objective */}
            <div>
              <h2 className="mb-2 text-2xl font-bold text-cyan-400">Objective</h2>
              <ul className="list-disc list-inside text-white/90">
                <li>Survive each wave of robots.</li>
                <li>Rescue humans for big point multipliers.</li>
                <li>Keep your 3 lives alive to chase the high score.</li>
              </ul>
            </div>

            {/* Tips */}
            <div>
              <h2 className="mb-2 text-2xl font-bold text-cyan-400">Tips & Tricks</h2>
              <ul className="list-disc list-inside space-y-1 text-white/90">
                <li>Circle-strafe Grunts; don’t get cornered.</li>
                <li>Pick off Enforcers from range before closing in.</li>
                <li>Use Spread to clear space; Damage to burst Hulks.</li>
                <li>Shield blocks one hit—grab it if you’re low on lives.</li>
                <li>Rescue humans between waves for safer pickups.</li>
              </ul>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {/* Enemies */}
            <div>
              <h2 className="mb-2 text-2xl font-bold text-cyan-400">Enemies</h2>
              <ul className="list-none space-y-2 text-white/90">
                <li>
                  <strong>Grunt (100 pts):</strong> Fast chaser, 1 hit.
                </li>
                <li>
                  <strong>Hulk (500 pts):</strong> Slow tank, 5 hits.
                </li>
                <li>
                  <strong>Spheroid (200 pts):</strong> Erratic, 2 hits, spawns Enforcers.
                </li>
                <li>
                  <strong>Enforcer (150 pts):</strong> Ranged shooter; keep distance.
                </li>
                <li>
                  <strong>Controller (800 pts):</strong> Holds space, emits radial fire, slows nearby.
                </li>
              </ul>
            </div>

            {/* Power-ups */}
            <div>
              <h2 className="mb-2 text-2xl font-bold text-cyan-400">Power-ups (8s)</h2>
              <ul className="list-none space-y-2 text-white/90">
                <li>
                  <strong>Damage Boost:</strong> Double damage; melts Hulks.
                </li>
                <li>
                  <strong>Spread Shot:</strong> Fires 3 bullets; clears mobs.
                </li>
                <li>
                  <strong>Shield:</strong> Blocks one bullet or collision.
                </li>
                <li>
                  <strong>Risk Multiplier:</strong> Higher danger (near enemies, low lives, controllers) boosts score gains; visible as “Risk x” in HUD.
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-white/80">
          Press H or P to return to action.
        </div>
      </div>
    </div>
  );
};
