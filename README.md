# ROBBOTRON 2025

Arcade-inspired ROBBOTRON 2025 built with Vite + React for the client and a lightweight Express wrapper for serving the built assets. Uses TypeScript end-to-end and ships a single `dist` folder when built.

## Local development
- Requirements: Node 20+ and npm.
- Install: `npm install`
- Run dev server (Express + Vite middleware): `npm run dev` then open `http://localhost:5000`
- Type-check: `npm run check`
- Production build: `npm run build` (outputs `dist/index.cjs` and static assets in `dist/public`)
- Run production bundle locally: `npm start`

## Deploying to GitHub
- Initialize and push as usual: `git init` (if needed), commit, then create a GitHub repo and `git push`.
- The working tree already ignores build artifacts (`dist/`) and `node_modules/`.

## Deploying to Vercel
The repo includes `vercel.json` configured for a static Vite output.

1) Push to GitHub.
2) In Vercel, import the repo.
3) Framework preset: Vite (or “Other” with the provided config).
4) Build command: `npm run build`
5) Output directory: `dist/public`
6) Deploy. Client-side routing is covered by the rewrite to `index.html`.

Environment variables are not required for the current build; add them in the Vercel dashboard if new features need them.
