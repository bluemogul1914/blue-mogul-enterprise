# Blue Mogul Enterprise - Redesign Spec

## Concept
A hybrid design combining **Minimal Brutalist** structure with **Terminal Noir** coloring. The result: a site that looks like premium developer tooling met cybersecurity aesthetics — bold, confident, and unlike any typical MSP.

## Design Language

### Colors
| Role | Color | Hex |
|------|-------|-----|
| Background | Near-black | `#0a0a0a` |
| Surface | Dark gray | `#141414` |
| Border | Subtle gray | `#2a2a2a` |
| Primary Text | Off-white | `#f5f5f5` |
| Secondary Text | Muted gray | `#888888` |
| **Accent** | Electric green | `#00ff88` |
| Accent hover | Bright green | `#00cc6a` |

### Typography
- **Headings:** Ultra-bold, large scale (display font), uppercase or tight letter-spacing for impact
- **Body:** Clean sans-serif, generous line-height
- **Monospace accents:** Terminal-style elements (code snippets, stats) use `JetBrains Mono` or similar

### Layout Principles
- **Asymmetric grids** — content doesn't always center-align; offset layouts create visual tension
- **Large type hierarchy** — massive headlines (80px+) contrast with smaller supporting text
- **Generous whitespace** — let the bold elements breathe
- **Sharp edges** — minimal border-radius (0 or 4px max), no soft rounded corners
- **Grid overlays** — subtle background grid patterns reinforce the tech aesthetic

### Visual Elements
- Glowing green accent lines/borders
- Subtle noise/grain texture on dark backgrounds
- Monospace code snippets for stats or features
- Sharp dividers instead of soft section breaks

## Key Pages to Redesign

### 1. Homepage
- **Hero:** Full-bleed dark, massive headline, single glowing CTA
- **Stats bar:** Terminal-style display of key metrics
- **Services:** Brutalist card grid with bold type
- **Social proof:** Minimal, high-contrast testimonials

### 2. Global Components
- **Navbar:** Minimal, transparent over hero, switches to solid on scroll
- **Footer:** Grid-based, asymmetric columns

## Components to Update
1. `tailwind.config.ts` — color tokens + typography
2. `index.css` — CSS variables for dark theme
3. `Navbar.tsx` — darker aesthetic
4. `Footer.tsx` — updated styling
5. `Home.tsx` — new hero, stats, sections
6. Other page headers where applicable

## Approach
Iterative: Homepage first → Navbar/Footer global polish → other key pages if needed.