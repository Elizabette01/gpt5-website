# GPT-5 Website

A modern landing page for GPT-5 — rebuilt from a Create React App project to **React 18 + Vite**, preserving the original dark navy/purple gradient design while updating all content to GPT-5.

## Live Demo
🔗 [Deploy link here once live on Vercel]

## Tech Stack
| Tool | Version |
|---|---|
| React | 18 |
| Vite | 5 |
| react-icons | 5 |

No bundler config overhead — Vite provides fast HMR and optimised production builds out of the box.

## Project Structure
```
src/
├── assets/           # Images and SVGs
├── components/       # Reusable components (NavBar, Brand, Feature, CTA, Articles)
├── container/        # Full-width page sections (Header, WhatGPT5, Features, Possibility, Blog, Footer)
├── App.jsx           # Root component — composes all sections
├── App.css           # Global utility classes and gradient helpers
└── index.css         # CSS custom properties (design tokens)
```

## Getting Started

```bash
npm install
npm run dev
```

Runs on `http://localhost:5173`

## Build for Production

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this repo to GitHub
2. Import into [Vercel](https://vercel.com)
3. Framework preset: **Vite**
4. Deploy — `vercel.json` handles client-side routing automatically

## What Changed from GPT-3

- Migrated from CRA (`react-scripts`) to **Vite** — dramatically faster builds
- Updated all GPT-3 references to **GPT-5** across text, class names, IDs, and assets
- Rewrote feature and blog content to reflect GPT-5's actual capabilities
- Updated brand logos with opacity + hover effects
- Fixed SVG logo (now `GPT-5.svg`)
- Updated blog dates to 2025
- Named exports throughout (no default exports except App)
- Added `vercel.json`, `.gitignore`, and this README
