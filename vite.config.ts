import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

declare const process: { env: Record<string, string | undefined> };

/**
 * Deployment base configuration:
 * - Vercel & Netlify serve from root "/", which is the default.
 * - GitHub Pages serves from "/<repo-name>/". Set GITHUB_PAGES=true (or
 *   VITE_BASE_PATH=/your-repo-name/) when building for GitHub Pages, and
 *   update REPO_NAME below to match your GitHub repository name.
 */
const REPO_NAME = 'voxelforge';
const base =
  process.env.VITE_BASE_PATH ??
  (process.env.GITHUB_PAGES === 'true' ? `/${REPO_NAME}/` : '/');

export default defineConfig({
  plugins: [react()],
  base,
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
