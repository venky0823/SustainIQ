import React from 'react';

interface TooltipProps {
  title: string;
  subtitle?: string;
  titleColor?: string;
  children: React.ReactNode;
  position?: 'top' | 'bottom';
}

export const Tooltip: React.FC<TooltipProps> = ({
  title,
  subtitle,
  titleColor = '#FFFFFF',
  children,
  position = 'top',
}) => {
  const posClass =
    position === 'top'
      ? 'bottom-full left-1/2 -translate-x-1/2 mb-2.5'
      : 'top-full left-1/2 -translate-x-1/2 mt-2.5';

  return (
    <div className="relative inline-flex group">
      {children}
      <div
        role="tooltip"
        className={`pixel-tooltip pointer-events-none absolute ${posClass} z-40 hidden group-hover:block group-focus-within:block w-max max-w-[230px] px-3 py-2 text-left`}
      >
        <p
          className="font-pixel text-[10px] leading-snug"
          style={{ color: titleColor }}
        >
          {title}
        </p>
        {subtitle ? (
          <p className="mt-1 font-vt text-lg leading-tight text-zinc-300">
            {subtitle}
          </p>
        ) : null}
      </div>
    </div>
  );
};
