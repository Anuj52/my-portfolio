# Anuj Chaudhary — Personal Portfolio

**Live Site:** [my-portfolio-blush-psi-24.vercel.app](https://my-portfolio-blush-psi-24.vercel.app)

![Anuj Chaudhary — Portfolio Preview](public/og-image.png)

A minimal, editorial engineering portfolio built with **React**, **TypeScript**, **Tailwind CSS v4**, and **Vite**, designed around progressive disclosure so visitors get a calm overview first and deeper technical details on demand.

## Features

- **Editorial Paper & Ink Themes**: Warm archival paper light mode (`Warm Paper`, default) with a toggleable dark mode (`Warm Ink`), backed by WCAG 2.2 AA/AAA contrast-checked design tokens.
- **Role-Specific Resume Switcher**: One-click PDF access across 4 ATS tracks (ML/AI, GenAI & Full-Stack, Data Science, Data Analyst) directly from the hero bar.
- **Progressive Disclosure**: 2×2 flagship showcase grid with an accessible detail modal (`ProjectModal`), collapsible archive for 10 verified projects with domain filters, expandable coursework/toolkit/leadership drawer, and on-demand EmailJS contact form.
- **Typography**: `Newsreader` for display and section headings, `Geist` for body prose, and `JetBrains Mono` for dates and benchmarks.

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS v4, Vite 7
- **Icons**: Lucide React
- **Contact Form**: `@emailjs/browser` with `mailto:` fallback

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000/`.

Optional EmailJS environment variables (`.env`):

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

## Scripts

- `npm run dev` — Start Vite dev server on port 3000
- `npm run build` — Type-check (`tsc -b`) and build `dist/`
- `npm run preview` — Preview the production `dist/` build locally
- `npm run lint` — Run ESLint across the project
- `npm run tokens` — Parse `src/styles/tokens.css`, check WCAG contrast pairs, and regenerate `design/` exports
- `npm run tokens:check` — Verify contrast pairs and ensure `design/` exports are up to date

## Design System

All palette colours, spacing, radii, and typography tokens live in [`src/styles/tokens.css`](src/styles/tokens.css):

| Palette | `data-theme` | Character |
| --- | --- | --- |
| **Warm Paper** (default) | none | Archival paper `#FAF8F4`, charcoal ink `#181715`, terracotta `#8C3014` |
| **Warm Ink** | `warm-ink` | Espresso canvas `#141311`, parchment text `#F2EDE4`, clay `#E88D6D` |

`npm run tokens:check` verifies all 28 required foreground/background pairs per palette against WCAG 2.2 (`4.5:1` for text, `3:1` for UI controls). The full report is in [`design/contrast-report.md`](design/contrast-report.md).

To re-render `public/og-image.png` from [`design/og-image.html`](design/og-image.html) on Windows using Chrome:

```powershell
"C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --hide-scrollbars --screenshot="C:\path\to\public\og-image.png" --window-size=1200,630 --virtual-time-budget=8000 "file:///C:/path/to/design/og-image.html"
```

## Project Structure

```text
src/
├── components/   # Navbar, Hero, projects, ProjectModal, OpenSource, About, Skills, Experience, Contact, ContactForm, Footer
├── styles/       # tokens.css: Warm Paper & Warm Ink colour tokens, spacing, type scale
├── constants.ts  # Verified project, open-source, education, coursework, and leadership data
├── types.ts      # TypeScript interfaces
├── utils.ts      # Link helpers
├── App.tsx       # Root layout and theme persistence
└── index.css     # Tailwind v4 entry, base rules, and subtle transitions
design/           # Generated tokens.json, contrast-report.md, swatches/*.svg, and og-image.html
scripts/          # design-tokens.mjs: token exporter and WCAG contrast checker
```
