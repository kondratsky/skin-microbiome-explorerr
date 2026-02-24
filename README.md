# Skin Microbiome Explorer

A Next.js application for exploring skin microbiome data. Displays a list of microorganisms with filtering by type (bacteria/fungi) and sorting by relative abundance.

**Live demo:** https://skin-microbiomee-explorerr.vercel.app

## Getting Started

**Prerequisites:** Node.js 18+

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- Filter microorganisms by type (all, bacteria, fungi)
- Sort by relative abundance (ascending/descending)
- Color-coded role badges (beneficial, neutral, pathogenic)
- Responsive card grid layout

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- SCSS Modules

## Time Spent

Approximately 2 hours.

## What I Would Improve With More Time

- **Real data source** — replace hardcoded mock data with an API route (`/api/microbes`) to simulate a real backend, making it easier to scale or swap in actual data later
- **Search** — add a text input to filter microorganisms by name
- **Detail page** — add a dedicated page per microorganism (`/microbes/[id]`) with extended information (description, associated conditions, habitat on skin)
- **Accessibility** — add a skip-to-content link, improve focus management when the list updates after filtering, and ensure full keyboard navigation between cards
- **Tests** — add unit tests for the filter/sort logic and component rendering using Vitest and React Testing Library
- **URL state** — persist active filter and sort order in query params so the page state survives a refresh or can be shared via link
- **Responsive design** — the card grid already adapts to screen size, but the toolbar, typography and card layout could be further refined for small mobile screens
