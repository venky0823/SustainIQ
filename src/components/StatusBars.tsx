import React from 'react';

interface StatusBarsProps {
  xp: number;
  craftedCount: number;
  savedCount: number;
}

const PixelHeart: React.FC<{ filled: boolean }> = ({ filled }) => (
  <svg
    viewBox="0 0 9 9"
    shapeRendering="crispEdges"
    className="w-4 h-4 sm:w-5 sm:h-5 pixelated"
    aria-hidden="true"
  >
    <path
      d="M1 1h2v1h1v1h1V2h1V1h2v1h1v3H8v1H7v1H6v1H5v1H4V8H3V7H2V6H1V5H0V2h1V1z"
      fill="#111111"
    />
    <path
      d="M1 2h2v1h1v1h1V3h1V2h2v3H7v1H6v1H5v1H4V7H3V6H2V5H1V2z"
      fill={filled ? '#DC2626' : '#3C3C3C'}
    />
    {filled ? <rect x="2" y="3" width="1" height="1" fill="#FCA5A5" /> : null}
  </svg>
);

const PixelEnergyCube: React.FC<{ filled: boolean }> = ({ filled }) => (
  <svg
    viewBox="0 0 9 9"
    shapeRendering="crispEdges"
    className="w-4 h-4 sm:w-5 sm:h-5 pixelated"
    aria-hidden="true"
  >
    <rect x="1" y="1" width="7" height="7" fill="#111111" />
    <rect
      x="2"
      y="2"
      width="5"
      height="5"
      fill={filled ? '#D97706' : '#3C3C3C'}
    />
    {filled ? <rect x="3" y="3" width="2" height="2" fill="#FDE047" /> : null}
  </svg>
);

export const StatusBars: React.FC<StatusBarsProps> = ({
  xp,
  craftedCount,
  savedCount,
}) => {
  const level = Math.floor(xp / 100) + 1;
  const xpProgress = xp % 100;
  const filledHearts = Math.min(10, 6 + Math.floor(craftedCount / 2));
  const filledEnergy = Math.min(10, 5 + savedCount + (craftedCount > 0 ? 2 : 0));

  return (
    <div
      className="pixel-panel-dark px-4 py-3 text-white w-full max-w-2xl mx-auto"
      aria-label={`Player status: Level ${level}, ${xpProgress} out of 100 XP`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-1" aria-label={`Health ${filledHearts} of 10`}>
          {Array.from({ length: 10 }).map((_, i) => (
            <PixelHeart key={`heart-${i}`} filled={i < filledHearts} />
          ))}
        </div>

        <div className="flex items-center gap-1" aria-label={`Stamina ${filledEnergy} of 10`}>
          {Array.from({ length: 10 }).map((_, i) => (
            <PixelEnergyCube key={`energy-${i}`} filled={i < filledEnergy} />
          ))}
        </div>
      </div>

      {/* XP Bar */}
      <div className="relative">
        <div className="flex items-center justify-between mb-1">
          <span className="font-pixel text-[10px] text-lime-300">
            LVL {level}
          </span>
          <span className="font-vt text-lg text-zinc-300">
            {xpProgress}/100 XP • {craftedCount} Crafted • {savedCount} Worlds Saved
          </span>
        </div>
        <div
          className="h-4 w-full bg-[#1A1A1A] border-2 border-[#090909] relative overflow-hidden"
          role="progressbar"
          aria-valuenow={xpProgress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Experience progress"
        >
          <div
            className="h-full bg-[#80FF20] transition-all duration-300"
            style={{ width: `${xpProgress}%` }}
          />
          {/* Segmented notch overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, transparent, transparent 9%, rgba(0,0,0,0.45) 9%, rgba(0,0,0,0.45) 10%)',
            }}
          />
        </div>
      </div>
    </div>
  );
};
