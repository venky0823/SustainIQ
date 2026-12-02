import React from 'react';

type ButtonVariant = 'stone' | 'grass' | 'diamond' | 'gold' | 'redstone';
type ButtonSize = 'sm' | 'md' | 'lg';

interface PixelButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  stone: 'stone-texture text-white',
  grass: 'bg-grass text-white',
  diamond: 'bg-diamond text-deepslate-dark',
  gold: 'bg-gold text-deepslate-dark',
  redstone: 'bg-redstone text-white',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-[10px] sm:text-xs',
  md: 'px-4 py-2.5 text-xs sm:text-sm',
  lg: 'px-6 py-3.5 text-xs sm:text-sm',
};

export const PixelButton: React.FC<PixelButtonProps> = ({
  variant = 'stone',
  size = 'md',
  className = '',
  type = 'button',
  children,
  ...rest
}) => {
  return (
    <button
      type={type}
      className={`pixel-btn pixel-focus inline-flex items-center justify-center gap-2 font-pixel uppercase tracking-wide select-none disabled:opacity-50 disabled:cursor-not-allowed ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};
