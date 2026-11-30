interface SkyBackdropProps {
  isNight: boolean
}

const STAR_POSITIONS = [
  { top: '6%', left: '8%', size: 6, delay: '0s' },
  { top: '12%', left: '19%', size: 4, delay: '0.7s' },
  { top: '8%', left: '31%', size: 6, delay: '1.3s' },
  { top: '17%', left: '42%', size: 4, delay: '0.2s' },
  { top: '5%', left: '54%', size: 8, delay: '1.6s' },
  { top: '15%', left: '66%', size: 4, delay: '0.5s' },
  { top: '9%', left: '77%', size: 6, delay: '1.9s' },
  { top: '21%', left: '89%', size: 4, delay: '0.9s' },
  { top: '26%', left: '14%', size: 4, delay: '1.1s' },
  { top: '29%', left: '36%', size: 6, delay: '2.1s' },
  { top: '24%', left: '61%', size: 4, delay: '0.4s' },
  { top: '31%', left: '82%', size: 6, delay: '1.4s' },
  { top: '18%', left: '94%', size: 4, delay: '2.4s' },
]

export function SkyBackdrop({ isNight }: SkyBackdropProps) {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden transition-colors duration-700"
      style={{
        background: isNight
          ? 'linear-gradient(180deg, #060914 0%, #0f172a 48%, #1e293b 82%, #0f172a 100%)'
          : 'linear-gradient(180deg, #2563eb 0%, #4ea6ff 42%, #87cefa 76%, #cbeafe 100%)',
      }}
    >
      {/* Night Aurora & Multi-Size Pixel Starfield */}
      {isNight && (
        <>
          <div
            className="absolute top-12 left-[10%] w-[55vw] h-24 opacity-20 blur-[1px]"
            style={{
              background:
                'repeating-linear-gradient(90deg, #10b981 0px, #10b981 24px, #22d3ee 24px, #22d3ee 48px, transparent 48px, transparent 64px)',
            }}
          />
          {STAR_POSITIONS.map((star, idx) => (
            <div
              key={idx}
              className="animate-twinkle absolute bg-[#fef08a]"
              style={{
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDelay: star.delay,
                boxShadow: '0 0 8px rgba(254, 240, 138, 0.55)',
              }}
            />
          ))}
        </>
      )}

      {/* Detailed Pixel Sun / Cratered Moon positioned clearly below the header */}
      <div className="absolute top-24 right-5 sm:top-24 sm:right-12">
        {isNight ? (
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-[#e2e8f0] border-4 border-[#94a3b8] shadow-[0_0_28px_rgba(226,232,240,0.38)]">
            <div className="absolute top-2 left-2 w-4 h-4 bg-[#cbd5e1]" />
            <div className="absolute bottom-3 right-3 w-5 h-4 bg-[#94a3b8]" />
            <div className="absolute top-7 right-3 w-3 h-3 bg-[#cbd5e1]" />
            <div className="absolute bottom-2 left-5 w-2 h-2 bg-[#94a3b8]" />
          </div>
        ) : (
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-[#FCDB05] border-4 border-[#f59e0b] shadow-[0_0_0_8px_rgba(252,219,5,0.22),0_0_36px_rgba(253,224,71,0.55)]">
            <div className="absolute inset-2 bg-[#fef08a]" />
            <div className="absolute inset-4 bg-[#fef9c3]" />
          </div>
        )}
      </div>

      {/* Volumetric Stepped Pixel Clouds */}
      <div
        className={`animate-cloud-slow absolute top-28 left-0 ${
          isNight ? 'opacity-20' : 'opacity-95'
        }`}
      >
        <div className="relative w-44 h-12 bg-white border-b-4 border-r-4 border-[#cbd5e1] shadow-[4px_4px_0_rgba(15,23,42,0.14)]">
          <div className="absolute -top-6 left-8 w-20 h-6 bg-white border-t-4 border-white" />
          <div className="absolute -top-3 left-28 w-10 h-3 bg-[#f8fafc]" />
        </div>
      </div>

      <div
        className={`animate-cloud-slower absolute top-44 left-0 ${
          isNight ? 'opacity-15' : 'opacity-85'
        }`}
        style={{ animationDelay: '-30s' }}
      >
        <div className="relative w-56 h-12 bg-[#f8fafc] border-b-4 border-[#cbd5e1] shadow-[4px_4px_0_rgba(15,23,42,0.12)]">
          <div className="absolute -top-7 left-12 w-28 h-7 bg-white" />
        </div>
      </div>

      {/* Layered Voxel Mountain Horizon */}
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        className="absolute bottom-20 sm:bottom-24 left-0 right-0 w-full h-32 sm:h-40 pointer-events-none"
      >
        <polygon
          points="0,200 0,120 110,70 230,130 370,48 510,124 640,86 780,136 930,40 1080,118 1220,66 1350,112 1440,84 1440,200"
          fill={isNight ? '#162033' : '#4f7cac'}
          opacity="0.72"
        />
        <polygon
          points="370,48 338,72 402,72"
          fill={isNight ? '#475569' : '#f1f5f9'}
          opacity="0.8"
        />
        <polygon
          points="930,40 896,66 964,66"
          fill={isNight ? '#475569' : '#f1f5f9'}
          opacity="0.8"
        />
        <polygon
          points="0,200 0,148 180,118 320,154 490,110 680,156 860,118 1060,152 1260,114 1440,146 1440,200"
          fill={isNight ? '#12291c' : '#3a6b24'}
        />
      </svg>

      {/* Rich Grass, Dirt & Ore Horizon Strip */}
      <div className="pixel-ground absolute bottom-0 left-0 right-0 h-24 sm:h-28 border-t-4 border-[#141414]">
        {/* Decorative pixel wildflowers & ore pockets along terrain */}
        <div className="absolute -top-3 left-[8%] w-2 h-3 bg-[#ef4444] border-b-4 border-[#4ade80]" />
        <div className="absolute -top-3 left-[24%] w-2 h-3 bg-[#facc15] border-b-4 border-[#4ade80]" />
        <div className="absolute -top-3 right-[18%] w-2 h-3 bg-[#38bdf8] border-b-4 border-[#4ade80]" />
        <div className="hidden sm:block absolute bottom-3 left-[15%] w-7 h-7 bg-[#64748b] border-2 border-[#334155]">
          <div className="m-1.5 w-2 h-2 bg-[#2dd4d4]" />
        </div>
        <div className="hidden sm:block absolute bottom-4 right-[22%] w-7 h-7 bg-[#64748b] border-2 border-[#334155]">
          <div className="m-1.5 w-2 h-2 bg-[#10b981]" />
        </div>
      </div>
    </div>
  )
}
