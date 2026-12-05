# Developer Portfolio — profile-revamp

Personal portfolio site rebuilt from scratch as a modern Next.js 16 app. Migrated from the original Create React App `profile2` project.

## Tech Stack

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4** (via `@tailwindcss/turbopack`)
- **Turbopack** (dev server)

## Features

- Light/dark theme via `data-theme` attribute on `<html>`, toggled from the navbar
- Fully responsive layout
- Work page with lightbox image viewer and hover zoom on project screenshots
- Skills accordion with FE/BE tab switcher
- Experience accordion
- Certifications grid
- Contact page

## Pages

| Route | Description |
|-------|-------------|
| `/` | Hero, tech grid, quote |
| `/about` | Bio, stats, certifications |
| `/work` | Featured project (KnowItAlls) + other projects |
| `/contact` | Contact cards |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with Turbopack |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Project Structure

```
app/
├── components/       # Shared components (Navbar, Footer, TechGrid, etc.)
├── about/            # About page
├── work/             # Work/portfolio page
├── contact/          # Contact page
├── globals.css       # Tailwind v4 theme, CSS vars, base styles
└── layout.tsx        # Root layout with ThemeProvider

public/
└── images/           # Project screenshots and assets
```

## Deployment

Deploy via [Vercel](https://vercel.com) — push to `main` to trigger a production build.
