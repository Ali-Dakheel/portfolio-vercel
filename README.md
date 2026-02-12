# Ali Dakheel — Portfolio

A distinctive dark portfolio with an "Obsidian Editorial" design system. Chartreuse accent on near-black, cinematic typography, layered ambient effects, and interactive easter eggs.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Architecture

```
app/
  layout.tsx          Root layout, fonts, global providers
  page.tsx            Main page composition
  globals.css         Design system (CSS variables, keyframes, ambient layers)
  not-found.tsx       Interactive 404 with particle physics

components/
  layout/             Nav (scroll-spy + mobile), Footer, Section wrapper
  sections/           Hero, Experience, Projects, Skills, Contact, TechMarquee
  ui/                 Badge, Card, SectionHeading, GrainOverlay,
                      CommandPalette (Cmd+K), Terminal (Konami Code)
  effects/            AmbientBackground, ScrollReveal, ScrambleText,
                      AnimatedCounter, BorderBeam, Marquee,
                      LoadSequence, ScrollProgress

data/resume.ts        All CV data centralized with TypeScript types
lib/utils.ts          Tailwind merge utility
```

## Features

- **Ambient Background** — 5-layer system: mesh gradient, aurora flow, dot grid, interactive cursor glow, spotlight
- **Command Palette** — Press `Cmd+K` / `Ctrl+K` to search projects, skills, and navigate
- **Terminal Easter Egg** — Enter the Konami Code (Up Up Down Down Left Right Left Right B A) for a full CLI
- **ScrambleText** — Hero name decodes character-by-character from random glyphs
- **3D Card Tilt** — Project cards respond to cursor with perspective transforms and glare
- **BorderBeam** — Rotating accent beam on the featured project card
- **Tech Marquee** — Infinite scrolling ticker of all technologies
- **Load Sequence** — SVG monogram draw animation on first visit
- **404 Page** — "404" made of character particles that scatter from cursor
- **Scroll Parallax** — Multi-layer depth on hero elements
- **Film Grain** — Animated SVG noise overlay

## Customization

All data lives in `data/resume.ts`. Update your info there — every section reads from it.

## Tech Stack

- Next.js 16 (App Router + Turbopack)
- TypeScript
- TailwindCSS v4
- Framer Motion
- Lucide Icons

## Deploy

```bash
npx vercel
```

Or push to GitHub and connect to [Vercel](https://vercel.com) for automatic deployments.
