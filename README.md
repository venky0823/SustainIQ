# VoxelForge — Blocky Crafting & World Seed Studio

An original, Minecraft-inspired interactive web app built with **Vite + React + TypeScript + Tailwind CSS**. Designed for zero-setup static deployment to **Vercel**, **Netlify**, or **GitHub Pages**.

## Features

- **Day / Night Pixel Sky**: CSS-generated sky, drifting pixel clouds, sun/moon transition, and twinkling night stars (`localStorage` persisted).
- **Interactive 3×3 Crafting Grid**: Original inline-SVG pixel materials, pattern-normalized recipe matching, 1-click recipe book loader, and XP rewards.
- **Deterministic World Seed Generator**: Generate biome mixes, spawn coordinates, landmarks, and an 8×8 pixel terrain map from any custom or random seed, with `localStorage` bookmarking.
- **Inventory HUD & Hotbar Navigation**: Sticky hotbar nav with keyboard shortcuts (`1`–`4`), beveled stone buttons, dark-purple item tooltips, XP/health/stamina bars, and optional Web Audio API retro SFX (muted by default).
- **Themed 404 Void Page**: *"You fell into the void!"* screen with a Respawn button.
- **Accessibility & Motion**: Semantic landmarks, keyboard focus rings, ARIA labels, and `prefers-reduced-motion` support.

## Project Structure

```text
src/
├── assets/        # Original inline SVG pixel sprites & world/recipe data
├── components/    # Reusable UI (PixelButton, SlotCard, Tooltip, HotbarNav, etc.)
├── hooks/         # useLocalStorage & usePixelAudio (Web Audio API)
├── styles/        # Custom pixel/bevel/sky/terrain CSS effects
├── App.tsx
└── main.tsx
```

## Run Locally

```bash
npm install
npm run dev
```

## Build & Preview

```bash
npm run lint
npm run build
npm run preview
```

Production assets are output to `dist/`.

## Deployment

### GitHub Pages
`vite.config.ts` defaults `base` to `'/'` for Vercel/Netlify and switches to `'/<repo-name>/'` when `GITHUB_PAGES=true`.
- Update `REPO_NAME` in `vite.config.ts` if building locally for GitHub Pages.
- The included `.github/workflows/deploy.yml` automatically sets `VITE_BASE_PATH` from your repository name and deploys `dist/` on pushes to `main`.

### Vercel & Netlify
- `vercel.json` and `netlify.toml` are preconfigured with `npm run build`, output directory `dist`, and SPA rewrites to `index.html`.
