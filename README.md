# Buran436 — React + TypeScript + Vite

Premium desktop-first portfolio implementation following the supplied Buran436 master specification.

## Stack
- React 18 + TypeScript
- Vite 6
- Three.js — isolated Crimson Core WebGL scene with CSS fallback
- GSAP + ScrollTrigger — entrance, reveal, parallax and scroll-linked 3D transition
- Lucide React — consistent iconography

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run typecheck
npm run build
npm run preview
```

## Structure

```text
src/
  components/   reusable navigation, loader, reveal, cards, 3D object
  content/      approved site content and technology taxonomy
  sections/    Hero, About, Arsenal, Exploring, Evolving, Contact, Footer
  styles/       design tokens, global styles, section styles, responsive fallback
  App.tsx
  main.tsx
```

## Notes
- All visible site content is English. No owner real name, public project gallery, GitHub API, fabricated metrics, or employment claims are included.
- Cybersecurity content is explicitly framed as beginner learning and authorized testing.
- Three.js is isolated in `CrimsonCore.tsx`; it handles surface raycasting, localized normal-based pressure deformation with a soft raised rim, pointer-responsive studio reflections, ambient movement, scroll-linked spatial fade, resize, visibility pausing, context-loss fallback, cleanup, and a layered CSS glass fallback.
- GSAP/ScrollTrigger is used for orchestrated entrance/reveal/parallax motion. Scroll remains native; there is no scroll-jacking.
- `prefers-reduced-motion` is respected. The 3D scene is replaced by the static fallback when reduced motion is requested.
- The current phase is desktop-first. Smaller screens have a graceful layout fallback, not a fully art-directed mobile phase.
- Google Fonts require network access; system fallbacks are provided.

## Optical and QA pass

- Crimson Core uses a higher-IOR, thicker transmission volume with denser red absorption, clearcoat, a restrained Fresnel edge response, and environment reflections that shift naturally as the sculpture rotates.
- Pointer deformation raycasts against the visible surface and eases a local pressure/rim field into the mesh.
- Adaptive rendering lowers transmission resolution, pixel ratio, and geometry-update frequency when frame pacing degrades.
- WebGL context loss and initialization failure retain the CSS glass fallback; reduced-motion users receive the static fallback.
- Contact copy feedback includes idle, copying, success, and error states; the email address itself is also a direct `mailto:` link.
- Navigation exposes the active section with `aria-current`; metadata includes Open Graph and Twitter summary fields.

See `QA-REPORT.md` for the checks completed and the runtime checks still requiring an installed dependency tree and browser session.
