import React from 'react';
import { PixelSprite, SpriteId } from '../assets/pixelSprites';
import { ITEMS } from '../assets/worldData';
import { Tooltip } from './Tooltip';

interface SlotCardProps {
  itemId: SpriteId | null;
  count?: number;
  selected?: boolean;
  size?: 'sm' | 'md' | 'lg';
  ariaLabel?: string;
  hotkeyLabel?: string;
  onClick?: () => void;
  onContextMenu?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  className?: string;
}

const SLOT_SIZE: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'w-12 h-12',
  md: 'w-14 h-14 sm:w-16 sm:h-16',
  lg: 'w-16 h-16 sm:w-20 sm:h-20',
};

const SPRITE_SIZE: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'w-7 h-7',
  md: 'w-9 h-9 sm:w-10 sm:h-10',
  lg: 'w-10 h-10 sm:w-12 sm:h-12',
};

export const SlotCard: React.FC<SlotCardProps> = ({
  itemId,
  count,
  selected = false,
  size = 'md',
  ariaLabel,
  hotkeyLabel,
  onClick,
  onContextMenu,
  disabled = false,
  className = '',
}) => {
  const item = itemId ? ITEMS[itemId] : null;

  const buttonEl = (
    <button
      type="button"
      onClick={onClick}
      onContextMenu={onContextMenu}
      disabled={disabled}
      aria-label={ariaLabel ?? (item ? `${item.name} (${item.rarity})` : 'Empty slot')}
      aria-pressed={selected}
      className={`pixel-focus relative flex items-center justify-center select-none transition-colors ${
        selected ? 'pixel-slot-active' : 'pixel-slot'
      } ${SLOT_SIZE[size]} ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'} ${className}`}
    >
      {hotkeyLabel ? (
        <span className="absolute top-0.5 left-1 font-pixel text-[8px] text-zinc-900/75 pointer-events-none">
          {hotkeyLabel}
        </span>
      ) : null}

      {item ? (
        <PixelSprite id={item.id} className={SPRITE_SIZE[size]} />
      ) : (
        <span className="sr-only">Empty</span>
      )}

      {typeof count === 'number' && count > 1 ? (
        <span
          className="absolute bottom-0.5 right-1 font-pixel text-[10px] text-white drop-shadow-[2px_2px_0px_#111]"
          aria-hidden="true"
        >
          {count}
        </span>
      ) : null}
    </button>
  );

  if (item) {
    return (
      <Tooltip
        title={item.name}
        subtitle={`${item.rarity} — ${item.description}`}
        titleColor={item.rarityColor}
      >
        {buttonEl}
      </Tooltip>
    );
  }

  return buttonEl;
};
