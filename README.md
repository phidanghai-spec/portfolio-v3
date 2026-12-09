# Đặng Hải Phi — Developer Portfolio (v3)

Apple-inspired bilingual (**VI / EN**) personal portfolio built with **Vite + React 19 + TypeScript + Tailwind CSS v4 + GSAP 3.13 + Lenis**, crafted following the `TDVien05/portfolio-skill` architecture and enhanced with 3D spatial animations.

## Highlights
- **Apple Sapphire–Obsidian & Silver–Alabaster Palette:** Adaptive frosted-glass Header that automatically switches between dark and light vibrancy across sections, plus a `2px` Apple Blue → Teal scroll progress bar.
- **3D Spatial Interactions:**
  - Zero-dependency Fibonacci **3D SphereCarousel** with curved surface-normal rotation (`rotateX`/`rotateY`) and 12 VisionOS-style dark sapphire vector tech cards.
  - Pointer-tracked **3D TiltCard3D** (`gsap.quickTo`) with subtle specular glare on Project Bento cards and Engineering Stat cards.
  - Hero 3D pointer parallax stage with 2-ring orbiting keywords and color-graded studio portrait.
- **Smooth Motion & Accessibility:** Unified `gsap.ticker` driving Lenis smooth scrolling, `SplitText` character reveals, `WorkWave` SVG Bézier path drawing, liquid VI ↔ EN cross-fade, and full `prefers-reduced-motion` support.
- **Verified GitHub Projects (`phidanghai-spec`):** Showcases `TechStore.vn`, `Local Agentic RAG`, `CineVerse Platform`, `Dolibarr ERP QA`, `Nhắc Nhở v2.1`, `Chibi Farmer`, and `DatVeXe & QA Suite` with real screenshots and links.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
