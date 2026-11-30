interface StatusBarsProps {
  hearts?: number // 0 to 10
  hunger?: number // 0 to 10
}

function PixelHeart({ filled }: { filled: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 9 9"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="inline-block"
    >
      {/* Black pixel outline */}
      <rect x="1" y="1" width="2" height="1" fill="#141414" />
      <rect x="6" y="1" width="2" height="1" fill="#141414" />
      <rect x="0" y="2" width="1" height="3" fill="#141414" />
      <rect x="3" y="2" width="1" height="1" fill="#141414" />
      <rect x="5" y="2" width="1" height="1" fill="#141414" />
      <rect x="8" y="2" width="1" height="3" fill="#141414" />
      <rect x="4" y="3" width="1" height="1" fill="#141414" />
      <rect x="1" y="5" width="1" height="1" fill="#141414" />
      <rect x="7" y="5" width="1" height="1" fill="#141414" />
      <rect x="2" y="6" width="1" height="1" fill="#141414" />
      <rect x="6" y="6" width="1" height="1" fill="#141414" />
      <rect x="3" y="7" width="1" height="1" fill="#141414" />
      <rect x="5" y="7" width="1" height="1" fill="#141414" />
      <rect x="4" y="8" width="1" height="1" fill="#141414" />

      {/* Fill */}
      <rect x="1" y="2" width="2" height="3" fill={filled ? '#B91C1C' : '#3C3C3C'} />
      <rect x="6" y="2" width="2" height="3" fill={filled ? '#B91C1C' : '#3C3C3C'} />
      <rect x="3" y="3" width="1" height="4" fill={filled ? '#B91C1C' : '#3C3C3C'} />
      <rect x="5" y="3" width="1" height="4" fill={filled ? '#B91C1C' : '#3C3C3C'} />
      <rect x="4" y="4" width="1" height="4" fill={filled ? '#B91C1C' : '#3C3C3C'} />
      <rect x="2" y="5" width="1" height="1" fill={filled ? '#B91C1C' : '#3C3C3C'} />
      <rect x="6" y="5" width="1" height="1" fill={filled ? '#B91C1C' : '#3C3C3C'} />
      {filled && <rect x="2" y="2" width="1" height="1" fill="#fca5a5" />}
    </svg>
  )
}

function PixelDrumstick({ filled }: { filled: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 9 9"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="inline-block"
    >
      <rect x="3" y="1" width="4" height="1" fill="#141414" />
      <rect x="2" y="2" width="1" height="3" fill="#141414" />
      <rect x="7" y="2" width="1" height="3" fill="#141414" />
      <rect x="3" y="5" width="4" height="1" fill="#141414" />
      <rect x="3" y="2" width="4" height="3" fill={filled ? '#8B5A2B' : '#3C3C3C'} />
      {filled && <rect x="4" y="2" width="2" height="1" fill="#d97706" />}
      {/* Bone */}
      <rect x="1" y="6" width="2" height="2" fill={filled ? '#f4f4f5' : '#555555'} />
      <rect x="2" y="5" width="1" height="1" fill={filled ? '#e4e4e7' : '#555555'} />
    </svg>
  )
}

export function StatusBars({ hearts = 10, hunger = 9 }: StatusBarsProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 w-full">
      <div className="flex items-center gap-0.5" aria-label={`Health: ${hearts} out of 10 hearts`}>
        {Array.from({ length: 10 }).map((_, i) => (
          <PixelHeart key={i} filled={i < hearts} />
        ))}
      </div>
      <div className="flex items-center gap-0.5" aria-label={`Stamina: ${hunger} out of 10`}>
        {Array.from({ length: 10 }).map((_, i) => (
          <PixelDrumstick key={i} filled={i < hunger} />
        ))}
      </div>
    </div>
  )
}
