interface SkyBackdropProps {
  isNight: boolean
}

const STAR_POSITIONS = [
  { top: '6%', left: '12%', size: 5, delay: '0s' },
  { top: '14%', left: '28%', size: 4, delay: '0.7s' },
  { top: '9%', left: '44%', size: 5, delay: '1.3s' },
  { top: '16%', left: '62%', size: 4, delay: '0.5s' },
  { top: '8%', left: '78%', size: 6, delay: '1.8s' },
  { top: '20%', left: '89%', size: 4, delay: '0.9s' },
]

export function SkyBackdrop({ isNight }: SkyBackdropProps) {
  const base = import.meta.env.BASE_URL || '/'

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden bg-[#0a0f1e]"
    >
      {/* High-Resolution 3D Shader-Lit Voxel Scenery (Day & Night Crossfade) */}
      <img
        src={`${base}art/sky-day.jpg`}
        alt=""
        className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
          isNight ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <img
        src={`${base}art/sky-night.jpg`}
        alt=""
        className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
          isNight ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Subtle atmospheric vignette for UI readability */}
      <div
        className="absolute inset-0 transition-colors duration-700"
        style={{
          background: isNight
            ? 'linear-gradient(180deg, rgba(6,10,24,0.35) 0%, rgba(10,16,32,0.18) 50%, rgba(6,10,20,0.45) 100%)'
            : 'linear-gradient(180deg, rgba(15,35,80,0.22) 0%, rgba(255,255,255,0.02) 55%, rgba(10,18,24,0.3) 100%)',
        }}
      />

      {/* Twinkling Star Overlay (Night Mode) */}
      {isNight &&
        STAR_POSITIONS.map((star, idx) => (
          <div
            key={idx}
            className="animate-twinkle absolute bg-[#fef08a]"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
              boxShadow: '0 0 8px rgba(254, 240, 138, 0.7)',
            }}
          />
        ))}

      {/* Subtle Animated Drifting Clouds */}
      <div
        className={`animate-cloud-slow absolute top-24 left-0 ${
          isNight ? 'opacity-15' : 'opacity-55'
        }`}
      >
        <div className="relative w-40 h-10 bg-white/90 border-b-4 border-r-4 border-slate-300/80">
          <div className="absolute -top-5 left-8 w-18 h-5 bg-white/95" />
        </div>
      </div>

      <div
        className={`animate-cloud-slower absolute top-40 left-0 ${
          isNight ? 'opacity-10' : 'opacity-45'
        }`}
        style={{ animationDelay: '-26s' }}
      >
        <div className="relative w-48 h-10 bg-white/85 border-b-4 border-slate-300/70">
          <div className="absolute -top-5 left-10 w-24 h-5 bg-white/90" />
        </div>
      </div>
    </div>
  )
}
