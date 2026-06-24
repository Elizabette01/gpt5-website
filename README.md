# GPT-5 Website

A modern landing page for GPT-5 built with **React 18 + Vite**

## Live Demo
🔗 [Deploy link here once live on Vercel]

## Tech Stack
| Tool | Version |
|---|---|
| React | 18 |
| Vite | 5 |
| react-icons | 5 |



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

