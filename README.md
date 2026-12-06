# Bhoomi Yadav — AI & Machine Learning Engineer

A soft, light baby-pink portfolio for a final-year B.E. Artificial Intelligence & Machine Learning student. Built with React, TypeScript, Vite, Tailwind CSS and Framer Motion.

## Features

- Single light theme independent of OS preferences, with readable contrast tokens and a reduced-motion mode.
- Face-safe two-zone hero, layered About portrait, and large Contact portrait.
- Six featured case studies and seven gallery projects sourced from `src/data/projects.ts`; empty GitHub/demo links remain hidden.
- Case-study model cards, an interactive ML workflow, grouped skills, experience, education and the certificate empty state.
- Ctrl/Cmd + K command palette, responsive navigation, skip link, visible keyboard focus and route-aware case studies.
- A shared full-page liquid aurora with drifting blobs and glass orbs, a depth-projected neural canvas, global robot guide, tensor-cube motif, cursor glow, scroll progress curve, tactile clay surfaces and distinct subject-specific SVG cover illustrations.

## Development and checks

```sh
npm install
npm run dev
npm run build
node scripts/check-contrast.mjs
node scripts/generate-covers.mjs
```

Vite is configured for `127.0.0.1:5173` with strict port selection.

## Photos

The three photos are eagerly loaded through `import.meta.glob` in `src/App.tsx`. Replace the files in `src/assets/photos/`, keeping the basenames `bhoomi-main`, `bhoomi-2` and `bhoomi-3` with a supported `.jpg`, `.jpeg`, `.png` or `.webp` extension. Keep matching clean-name copies in `public/images/` for the favicon and Open Graph image. The main portrait appears in the hero; photo 2 is in About; photo 3 is in Contact. All use the shared portrait alt text and responsive crop styling.

## Cover illustrations

Run `node scripts/generate-covers.mjs` to reproducibly create the SVG artwork in `public/projects/<slug>/cover.svg`, `public/projects/gallery/<slug>.svg`, `public/experience/`. These are procedural vector illustrations, not generated photographs, real scans or measured results. To replace a cover, replace the corresponding SVG while retaining its path and viewBox (1600 × 1000). Card images include intrinsic dimensions, descriptive alt text, lazy loading and an inline fallback.

## Certificates and data

Add only real certificate files to `public/certificates/` and verified entries to `src/data/certificates.ts`. Do not add credentials without evidence. Contact links live in `src/data/site.ts`; the GitHub profile is `https://github.com/BhoomiYADAV20`. Add project `githubUrl` / `demoUrl` values only when real links are available. Review individual “My contribution” wording for exact attribution. The placeholder, phone, HSC-score and certificate visibility settings remain in `src/data/site.ts`.


## Shared background and guide

The shared aurora layer is `.liquid-layer` in `src/App.tsx`; its gradient and blob colors/positions are styled in `src/index.css`. The poppable background bubbles are drawn by `src/components/ui/BubbleCanvas.tsx`; their counts, respawn delay, pop duration and motion are controlled by the constants at the top of that file. Edit the guide’s fixed section messages in `sectionLines` in `src/components/ui/RobotGuide.tsx`. Its size breakpoints, viewport margin, drag threshold and keyboard nudges are constants in that component; position and visibility are remembered in localStorage with guarded access.
