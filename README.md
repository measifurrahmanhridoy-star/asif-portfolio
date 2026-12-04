# asifurrahmanhridoy.com

Professional personal website for **Asifur Rahman** (AI with Asif).

Built with **Next.js 14 (App Router)**, **Tailwind CSS**, **Framer Motion**, and **next-themes**.

## Features

- Modern responsive design (mobile → desktop)
- Dark / light mode with system preference
- Scroll-triggered motion and micro-interactions
- Animated hero with gradient graphics
- Experience timeline
- Focus areas with icons
- Skills matrix
- Contact form (mailto fallback — no backend required)
- Content fully driven from `lib/content.js`
- Accessible navigation and semantic structure

## Setup

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm start
```

## Editing content

All copy lives in **`lib/content.js`**.

Before publishing:

1. Set a real email in `site.email`
2. Review experience and focus items against your current CV

## Project structure

```
app/                 # App Router pages & layout
components/          # UI sections + ThemeProvider
components/ui/       # Reusable Section / Motion helpers
lib/content.js       # All website text
lib/utils.js         # cn() helper
public/              # Logos (SVG)
```

## Deploy

Works on Vercel, Netlify, or any Node host. On Vercel: import → deploy with default Next.js settings → connect `asifurrahmanhridoy.com`.
