# BlockForge — Voxel Crafting & World Seed Studio

An original, pixel-art, voxel-sandbox-inspired web app built with **Vite + React + TypeScript + Tailwind CSS**. Features an interactive 3x3 crafting bench, a day/night sky cycle with stars and drifting pixel clouds, Web Audio 8-bit sound effects (muted by default), an XP & heart/stamina HUD, a deterministic world seed generator with `localStorage` persistence, and a custom *"You fell into the void!"* 404 page.

> All visual assets, icons, and sound effects are 100% original (inline SVG & Web Audio API) with no official Mojang/Microsoft assets or trademarks.

## Project Structure

```text
src/
├── assets/          # Original item definitions & crafting recipes
├── components/      # Reusable pixel UI (PixelButton, SlotCard, Hotbar, Tooltip, etc.)
├── hooks/           # useLocalStorage, useDayNight, useSoundEffects
├── styles/          # pixel-theme.css (bevels, stone buttons, sky, animations)
├── App.tsx          # Main layout, HUD, lazy-loaded Crafting & Seed modules, 404 Void route
└── main.tsx
```

## Run Locally

```bash
npm install
npm run dev
```

## Build & Preview Production Bundle

```bash
npm run lint
npm run build
npm run preview
```

The static production bundle is output to `dist/`.

## Deploy

### Vercel
Includes `vercel.json` (`dist` output + SPA rewrite):
```bash
npx vercel --prod
```

### Netlify
Includes `netlify.toml` (`npm run build`, `dist` publish dir + SPA redirect):
```bash
npx netlify-cli deploy --prod --dir=dist
```

### GitHub Pages
Includes `.github/workflows/deploy.yml` which automatically builds with `VITE_BASE_PATH=/<repo-name>/` and deploys to GitHub Pages on every push to `main`.
If building manually for GitHub Pages, set `VITE_BASE_PATH` (or update `base` in `vite.config.ts`) to match your repository name:
```bash
VITE_BASE_PATH=/your-repo-name/ npm run build
```
