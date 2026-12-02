import React from 'react';
import { PixelButton } from './PixelButton';

interface NotFoundVoidProps {
  onRespawn: () => void;
  onPlayClick: () => void;
}

export const NotFoundVoid: React.FC<NotFoundVoidProps> = ({
  onRespawn,
  onPlayClick,
}) => {
  return (
    <main
      className="min-h-[calc(100vh-80px)] bg-gradient-to-b from-[#1A0B2E] via-[#0B0414] to-black flex items-center justify-center px-4 py-16 relative overflow-hidden"
      aria-labelledby="void-title"
    >
      {/* Floating Void Particles */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <span className="absolute top-16 left-[12%] w-3 h-3 bg-purple-500 animate-pixel-float" />
        <span className="absolute top-40 right-[18%] w-4 h-4 bg-fuchsia-500 animate-pixel-float-delayed" />
        <span className="absolute bottom-28 left-[28%] w-3 h-3 bg-diamond animate-twinkle" />
        <span className="absolute bottom-20 right-[30%] w-2 h-2 bg-purple-400 animate-twinkle" />
      </div>

      <div className="relative z-10 max-w-xl w-full pixel-panel-dark p-6 sm:p-10 text-center">
        <p className="font-pixel text-xs text-redstone mb-4">ERROR 404 • Y = -64</p>
        <h1
          id="void-title"
          className="font-pixel text-xl sm:text-3xl text-white leading-relaxed drop-shadow-[4px_4px_0px_#000] mb-4"
        >
          You fell into the void!
        </h1>
        <p className="font-vt text-2xl text-zinc-300 mb-8">
          That chunk does not exist in this world. Grab your gear and respawn back at surface level.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <PixelButton
            variant="grass"
            size="lg"
            onClick={() => {
              onPlayClick();
              onRespawn();
            }}
          >
            Respawn at Spawn
          </PixelButton>
        </div>
      </div>
    </main>
  );
};
