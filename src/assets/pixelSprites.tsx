import React from 'react';

export type SpriteId =
  | 'oak_log'
  | 'planks'
  | 'stick'
  | 'cobble'
  | 'coal'
  | 'iron'
  | 'gold'
  | 'diamond'
  | 'redstone'
  | 'torch'
  | 'pickaxe_stone'
  | 'pickaxe_diamond'
  | 'sword_iron'
  | 'compass'
  | 'lamp'
  | 'crown'
  | 'chest'
  | 'clock';

interface PixelSpriteProps {
  id: SpriteId;
  className?: string;
  title?: string;
}

/**
 * Original 16x16 pixel-art inline SVG sprites with crispEdges rendering.
 * No official Mojang/Microsoft textures or assets are used.
 */
export const PixelSprite: React.FC<PixelSpriteProps> = ({
  id,
  className = 'w-8 h-8',
  title,
}) => {
  const renderGrid = () => {
    switch (id) {
      case 'oak_log':
        return (
          <>
            <rect x="2" y="2" width="12" height="12" fill="#5E3B1A" />
            <rect x="3" y="3" width="10" height="2" fill="#C99A63" />
            <rect x="4" y="4" width="8" height="1" fill="#8B5A2B" />
            <rect x="3" y="6" width="2" height="7" fill="#744920" />
            <rect x="7" y="6" width="2" height="7" fill="#462B12" />
            <rect x="11" y="6" width="2" height="7" fill="#744920" />
          </>
        );
      case 'planks':
        return (
          <>
            <rect x="2" y="2" width="12" height="12" fill="#B6824B" />
            <rect x="2" y="5" width="12" height="1" fill="#7A5026" />
            <rect x="2" y="9" width="12" height="1" fill="#7A5026" />
            <rect x="2" y="13" width="12" height="1" fill="#7A5026" />
            <rect x="7" y="2" width="1" height="3" fill="#7A5026" />
            <rect x="10" y="6" width="1" height="3" fill="#7A5026" />
            <rect x="5" y="10" width="1" height="3" fill="#7A5026" />
            <rect x="3" y="3" width="3" height="1" fill="#D5A36A" />
          </>
        );
      case 'stick':
        return (
          <>
            <rect x="11" y="2" width="3" height="3" fill="#A06B38" />
            <rect x="9" y="4" width="3" height="3" fill="#8B5A2B" />
            <rect x="7" y="6" width="3" height="3" fill="#A06B38" />
            <rect x="5" y="8" width="3" height="3" fill="#8B5A2B" />
            <rect x="3" y="10" width="3" height="3" fill="#6B421B" />
            <rect x="2" y="12" width="2" height="2" fill="#5E3B1A" />
          </>
        );
      case 'cobble':
        return (
          <>
            <rect x="2" y="2" width="12" height="12" fill="#7F7F7F" />
            <rect x="2" y="2" width="5" height="5" fill="#9A9A9A" />
            <rect x="8" y="3" width="6" height="4" fill="#636363" />
            <rect x="3" y="8" width="6" height="5" fill="#5A5A5A" />
            <rect x="10" y="8" width="4" height="6" fill="#929292" />
            <rect x="2" y="7" width="12" height="1" fill="#3C3C3C" />
            <rect x="7" y="2" width="1" height="12" fill="#3C3C3C" />
          </>
        );
      case 'coal':
        return (
          <>
            <rect x="4" y="3" width="8" height="10" fill="#232327" />
            <rect x="3" y="5" width="10" height="6" fill="#2B2B30" />
            <rect x="5" y="4" width="3" height="3" fill="#46464F" />
            <rect x="8" y="9" width="3" height="2" fill="#141417" />
          </>
        );
      case 'iron':
        return (
          <>
            <rect x="2" y="6" width="12" height="5" fill="#9CA3AF" />
            <rect x="3" y="4" width="10" height="3" fill="#E5E7EB" />
            <rect x="4" y="5" width="8" height="1" fill="#FFFFFF" />
            <rect x="3" y="10" width="10" height="2" fill="#6B7280" />
          </>
        );
      case 'gold':
        return (
          <>
            <rect x="2" y="6" width="12" height="5" fill="#D99B00" />
            <rect x="3" y="4" width="10" height="3" fill="#FCDB05" />
            <rect x="4" y="5" width="8" height="1" fill="#FFF380" />
            <rect x="3" y="10" width="10" height="2" fill="#9E6E00" />
          </>
        );
      case 'diamond':
        return (
          <>
            <rect x="5" y="2" width="6" height="2" fill="#67E8F9" />
            <rect x="3" y="4" width="10" height="4" fill="#2DD4D4" />
            <rect x="4" y="8" width="8" height="3" fill="#0891B2" />
            <rect x="6" y="11" width="4" height="3" fill="#0E7490" />
            <rect x="5" y="4" width="3" height="2" fill="#CFFAFE" />
          </>
        );
      case 'redstone':
        return (
          <>
            <rect x="5" y="4" width="6" height="8" fill="#B91C1C" />
            <rect x="3" y="6" width="10" height="5" fill="#DC2626" />
            <rect x="6" y="3" width="3" height="2" fill="#EF4444" />
            <rect x="4" y="11" width="8" height="2" fill="#7F1D1D" />
            <rect x="6" y="6" width="2" height="2" fill="#FCA5A5" />
          </>
        );
      case 'torch':
        return (
          <>
            <rect x="7" y="7" width="2" height="7" fill="#8B5A2B" />
            <rect x="6" y="3" width="4" height="4" fill="#F97316" />
            <rect x="7" y="2" width="2" height="4" fill="#FCDB05" />
            <rect x="7" y="2" width="1" height="2" fill="#FFFBEB" />
          </>
        );
      case 'pickaxe_stone':
        return (
          <>
            <rect x="4" y="2" width="7" height="2" fill="#9CA3AF" />
            <rect x="10" y="3" width="3" height="3" fill="#7F7F7F" />
            <rect x="12" y="5" width="2" height="4" fill="#636363" />
            <rect x="9" y="5" width="2" height="2" fill="#8B5A2B" />
            <rect x="7" y="7" width="2" height="2" fill="#8B5A2B" />
            <rect x="5" y="9" width="2" height="2" fill="#8B5A2B" />
            <rect x="3" y="11" width="2" height="3" fill="#5E3B1A" />
          </>
        );
      case 'pickaxe_diamond':
        return (
          <>
            <rect x="4" y="2" width="7" height="2" fill="#67E8F9" />
            <rect x="10" y="3" width="3" height="3" fill="#2DD4D4" />
            <rect x="12" y="5" width="2" height="4" fill="#0891B2" />
            <rect x="9" y="5" width="2" height="2" fill="#8B5A2B" />
            <rect x="7" y="7" width="2" height="2" fill="#8B5A2B" />
            <rect x="5" y="9" width="2" height="2" fill="#8B5A2B" />
            <rect x="3" y="11" width="2" height="3" fill="#5E3B1A" />
          </>
        );
      case 'sword_iron':
        return (
          <>
            <rect x="11" y="2" width="3" height="3" fill="#E5E7EB" />
            <rect x="9" y="4" width="3" height="3" fill="#D1D5DB" />
            <rect x="7" y="6" width="3" height="3" fill="#9CA3AF" />
            <rect x="4" y="7" width="2" height="2" fill="#4B5563" />
            <rect x="7" y="10" width="2" height="2" fill="#4B5563" />
            <rect x="5" y="9" width="3" height="3" fill="#6B7280" />
            <rect x="3" y="11" width="2" height="3" fill="#8B5A2B" />
          </>
        );
      case 'compass':
        return (
          <>
            <rect x="4" y="2" width="8" height="12" fill="#9CA3AF" />
            <rect x="2" y="4" width="12" height="8" fill="#9CA3AF" />
            <rect x="4" y="4" width="8" height="8" fill="#1F2937" />
            <rect x="7" y="5" width="2" height="3" fill="#B91C1C" />
            <rect x="7" y="8" width="2" height="3" fill="#E5E7EB" />
          </>
        );
      case 'lamp':
        return (
          <>
            <rect x="2" y="2" width="12" height="12" fill="#6B421B" />
            <rect x="4" y="4" width="8" height="8" fill="#FDE047" />
            <rect x="5" y="5" width="6" height="6" fill="#FEF08A" />
            <rect x="7" y="7" width="2" height="2" fill="#B91C1C" />
          </>
        );
      case 'crown':
        return (
          <>
            <rect x="2" y="10" width="12" height="3" fill="#D99B00" />
            <rect x="2" y="5" width="2" height="5" fill="#FCDB05" />
            <rect x="7" y="4" width="2" height="6" fill="#FCDB05" />
            <rect x="12" y="5" width="2" height="5" fill="#FCDB05" />
            <rect x="4" y="8" width="8" height="2" fill="#FCDB05" />
            <rect x="7" y="9" width="2" height="2" fill="#2DD4D4" />
          </>
        );
      case 'chest':
        return (
          <>
            <rect x="2" y="3" width="12" height="10" fill="#8B5A2B" />
            <rect x="2" y="3" width="12" height="2" fill="#A87039" />
            <rect x="2" y="7" width="12" height="1" fill="#3C250F" />
            <rect x="7" y="6" width="2" height="3" fill="#E5E7EB" />
          </>
        );
      case 'clock':
        return (
          <>
            <rect x="4" y="2" width="8" height="12" fill="#FCDB05" />
            <rect x="2" y="4" width="12" height="8" fill="#FCDB05" />
            <rect x="4" y="4" width="8" height="8" fill="#1E3A8A" />
            <rect x="7" y="5" width="2" height="3" fill="#FDE047" />
            <rect x="8" y="7" width="3" height="2" fill="#E5E7EB" />
          </>
        );
    }
  };

  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`pixelated shrink-0 ${className}`}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {title ? <title>{title}</title> : null}
      {renderGrid()}
    </svg>
  );
};
