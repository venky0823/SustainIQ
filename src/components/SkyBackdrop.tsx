interface SkyBackdropProps {
  isNight: boolean
}

const STAR_POSITIONS = [
  { top: '8%', left: '12%', delay: '0s' },
  { top: '14%', left: '28%', delay: '0.6s' },
  { top: '6%', left: '46%', delay: '1.2s' },
  { top: '19%', left: '61%', delay: '0.3s' },
  { top: '10%', left: '78%', delay: '1.5s' },
  { top: '24%', left: '88%', delay: '0.9s' },
  { top: '28%', left: '18%', delay: '1.8s' },
  { top: '32%', left: '71%', delay: '0.4s' },
  { top: '16%', left: '93%', delay: '1.1s' },
  { top: '22%', left: '40%', delay: '2.1s' },
]

export function SkyBackdrop({ isNight }: SkyBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden transition-colors duration-700"
      style={{
        background: isNight
          ? 'linear-gradient(180deg, #090d1a 0%, #131c36 55%, #1e293b 100%)'
          : 'linear-gradient(180deg, #4ea6ff 0%, #7ec0ff 55%, #b6e0ff 100%)',
      }}
    >
      {/* Twinkling Pixel Stars (Night only) */}
      {isNight &&
        STAR_POSITIONS.map((star, idx) => (
          <div
            key={idx}
            className="animate-twinkle absolute w-1.5 h-1.5 bg-[#fef08a]"
            style={{
              top: star.top,
              left: star.left,
              animationDelay: star.delay,
              boxShadow: '2px 2px 0 rgba(255,255,255,0.2)',
            }}
          />
        ))}

      {/* Pixel Sun / Moon */}
      <div className="absolute top-24 right-5 sm:top-24 sm:right-12">
        {isNight ? (
          <div
            className="w-16 h-16 sm:w-20 sm:h-20 bg-[#e2e8f0] border-4 border-[#94a3b8] shadow-[0_0_0_4px_rgba(226,232,240,0.2)]"
            style={{
              backgroundImage:
                'linear-gradient(135deg, #f8fafc 45%, #cbd5e1 45%, #cbd5e1 70%, #94a3b8 70%)',
            }}
          />
        ) : (
          <div
            className="w-16 h-16 sm:w-20 sm:h-20 bg-[#FCDB05] border-4 border-[#f59e0b] shadow-[0_0_0_6px_rgba(252,219,5,0.25)]"
            style={{
              backgroundImage: 'linear-gradient(135deg, #fef08a 40%, #FCDB05 40%)',
            }}
          />
        )}
      </div>

      {/* Slow-moving Pixel Clouds */}
      <div
        className={`animate-cloud-slow absolute top-14 left-0 opacity-90 ${
          isNight ? 'opacity-25' : 'opacity-90'
        }`}
      >
        <div className="relative w-36 h-10 bg-white border-4 border-[#181818]/20">
          <div className="absolute -top-5 left-6 w-16 h-6 bg-white" />
        </div>
      </div>

      <div
        className={`animate-cloud-slower absolute top-32 left-0 ${
          isNight ? 'opacity-20' : 'opacity-80'
        }`}
        style={{ animationDelay: '-28s' }}
      >
        <div className="relative w-48 h-12 bg-white border-4 border-[#181818]/20">
          <div className="absolute -top-6 left-10 w-24 h-7 bg-white" />
        </div>
      </div>

      {/* Bottom Grass & Dirt Horizon */}
      <div className="pixel-ground absolute bottom-0 left-0 right-0 h-24 sm:h-28 border-t-4 border-[#141414]" />
    </div>
  )
}
