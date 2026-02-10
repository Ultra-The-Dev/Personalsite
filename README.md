# Joseph Badalov — Personal Site

An editorial single-page personal site built with Next.js, Tailwind CSS, and Framer Motion.

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Deploy

```bash
npm run build
npm start
```

Deploys to Vercel with zero config — just push to your repo.

## Customize Content

Edit **one file**: `src/content/profile.ts`

All copy, links, projects, and data live there. No other files need changes for content updates.

## Features

- **Command Palette** — `⌘/Ctrl + K` to navigate, toggle theme, copy email, open build log, find a secret
- **Two themes** — Paper (warm off-white) and Night Gallery (deep navy + gold)
- **Magnetic hover cards** — project cards drift and rotate on hover, spring back on exit
- **Museum placard modals** — browse project case studies like gallery exhibits
- **Build Log drawer** — changelog-style timeline of current work
- **Passport strip** — stamp-like skill chips in the hero
- **Status ticker** — cycling status messages
- **Accessible** — semantic HTML, visible focus states, keyboard nav, `prefers-reduced-motion` support

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS 3
- Framer Motion 11
- cmdk (command palette)
