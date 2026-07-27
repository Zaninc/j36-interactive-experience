# J-36 — Interactive Web Experience

A cinematic interactive web experience inspired by the J-36 next-generation aircraft, combining immersive 3D visuals, refined motion design and a premium user interface.

## Overview

This project is a concept landing page built as a portfolio piece, treating a sixth-generation fighter concept the way a luxury brand would present a flagship product. Every section is designed as a scene: a fully procedural 3D aircraft rendered in real time, atmospheric lighting, scroll-driven storytelling and deliberate, restrained typography.

There are no external image assets — the aircraft, clouds, dust and lighting are all generated in code.

## Features

- Cinematic landing page with a film-grain, dark-stealth art direction
- Interactive 3D aircraft (fully procedural geometry, no model files)
- Automatic museum-style model rotation, driven by time — never by scroll
- Independent technical cards sidebar with its own native scroll area
- Smooth scrolling with Lenis, integrated with GSAP's ticker
- Animated performance indicators with synchronized counters
- Horizontally scrolling responsive gallery of 3D frames
- Program timeline section with scroll-drawn progress line
- Contact section with one-click email copy (Clipboard API + fallback)
- GitHub profile link
- Accessibility considerations: `prefers-reduced-motion` disables smooth scrolling and ambient animation, semantic anchors, `aria-live` feedback on the copy button

## Tech Stack

- [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- [Three.js](https://threejs.org/) via [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [GSAP](https://gsap.com/) + ScrollTrigger
- [Framer Motion](https://motion.dev/)
- [Lenis](https://lenis.darkroom.engineering/) smooth scroll
- Plain CSS (custom properties, no framework)
- [Oxlint](https://oxc.rs/) for linting

## Interaction Design

The experience follows one philosophy: **the user advances the story; the aircraft knows where to look.**

- The page scrolls normally end to end — no scroll hijacking, no pinned traps in the engineering section.
- The 3D aircraft rotates slowly and continuously on its own (`rotationY += deltaTime × speed`), independent of scroll, hover or card state.
- The technical sidebar is an optional exploration: it only consumes the wheel while the cursor is over it, and releases scrolling back to the page at its edges (`overscroll-behavior`, `data-lenis-prevent`).
- Card activation animates only the card itself — text, accent line, active dot — never the model or the camera.

## Getting Started

```bash
git clone https://github.com/Zaninc/j36-interactive-experience.git
cd j36-interactive-experience
npm install
npm run dev
```

The site runs at `http://localhost:5173`.

To create a production build:

```bash
npm run build
```

## Available Scripts

| Script            | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite development server    |
| `npm run build`   | Build for production into `dist/`    |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run Oxlint over the codebase         |

## Project Structure

```
├── public/
│   └── jet.svg                  # Favicon
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Fixed navigation with smooth anchors
│   │   ├── Hero.jsx             # Opening scene, 3D flight + intro motion
│   │   ├── DesignSection.jsx    # 01 — top-view rotation + feature cards
│   │   ├── EngineeringSection.jsx # 02 — museum rotation + cards sidebar
│   │   ├── PerformanceSection.jsx # 03 — animated stat bars
│   │   ├── GallerySection.jsx   # 04 — pinned horizontal 3D gallery
│   │   ├── TimelineSection.jsx  # 05 — program journey
│   │   ├── ContactSection.jsx   # Contact CTA + footer
│   │   ├── Preloader.jsx        # Intro overlay
│   │   └── Grain.jsx            # Film grain + vignette overlays
│   ├── three/
│   │   ├── JetModel.jsx         # Procedural aircraft geometry + materials
│   │   ├── HeroScene.jsx        # Hero canvas: clouds, dust, lighting
│   │   └── BlueprintScene.jsx   # Engineering, gallery and hangar scenes
│   ├── App.jsx                  # Composition + Lenis/ScrollTrigger setup
│   ├── index.css                # Design system + section styles
│   └── main.jsx
└── index.html
```

## Performance

- Procedural geometry only — zero texture or model downloads
- Gallery frames render once on demand (`frameloop="demand"`)
- Device pixel ratio capped per scene (1.5–1.75)
- Passive scroll listeners; animations driven by a single GSAP ticker
- Gzipped bundle ≈ 390 kB (dominated by the Three.js runtime)

## Deployment

The project is a static Vite build, ready for [Vercel](https://vercel.com/):

1. Push the repository to GitHub.
2. Import the repo in Vercel — the Vite preset is detected automatically.
3. Build command `npm run build`, output directory `dist`.

No environment variables are required.

## Author

**Zanin** — [github.com/Zaninc](https://github.com/Zaninc)

## Disclaimer

This is an independent, non-commercial concept project created for educational and portfolio purposes. It is not affiliated with, endorsed by, or connected to any aircraft manufacturer, government organization or military institution. Aircraft specifications and visual representations may be speculative or simplified.
