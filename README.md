# Sarthak Arkhade — Portfolio

Personal developer portfolio built with **React 19**, **TypeScript**, **Vite 8**, **Tailwind CSS v4**, **Framer Motion**, and **Three.js**.

Live site: [portfolio-sarthak-arkhade.vercel.app](https://portfolio-sarthak-arkhade.vercel.app/)

---

## Features

- **Hero & 3D Orb**: Typewriter role titles, quick CTAs, social links, and a lazy-loaded interactive 3D orb (`Three.js` / React Three Fiber / Drei) with a CSS fallback.
- **About**: Story, career objective, core highlights, portrait, and viewport-triggered animated counters.
- **Skills & Tech Stack**: Tabbed skill categories with GPU-accelerated progress bars, dual-direction CSS marquee rows, and category filters.
- **Experience & Education**: Structured timeline and academic background cards.
- **Projects & Case Studies**: Filterable project showcase with a lazy-loaded modal featuring overview, architecture, and challenges tabs.
- **Open Source**: GitHub profile stats, dark-themed contribution graph (`api.github.com` & `ghchart.rshah.org`), and pinned repositories loaded on scroll.
- **Interactive Terminal**: CLI explorer supporting tab autocomplete, command history, and commands such as `help`, `about`, `info`, `skills`, `projects`, `project <id>`, `experience`, `education`, `contact`, `social`, `resume`, `open <section>`, `ls`, `whoami`, `date`, `echo`, and `clear`.
- **Contact Form**: Client-side validation with `react-hook-form` + `zod`, connected to Formspree.
- **Interactive Visuals**: Ambient radial-gradient aurora backdrop, Canvas2D particle network, custom desktop cursor, scroll progress bar, and desktop smooth scrolling via Lenis.

---

## Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Core** | React 19, TypeScript, Vite 8 |
| **Styling** | Tailwind CSS v4, `clsx`, `tailwind-merge` |
| **3D & Motion** | Three.js, `@react-three/fiber`, `@react-three/drei`, Framer Motion, Lenis |
| **Forms & Validation** | `react-hook-form`, `zod`, `@hookform/resolvers`, Formspree |
| **Icons & Tooling** | `lucide-react`, inline social SVGs, `oxlint` |
| **Hosting** | Vercel |

---

## Performance & Accessibility

- **Code Splitting**: `HeroOrb` (Three.js), below-the-fold sections, and `ProjectModal` are lazy-loaded with `React.lazy` and `Suspense`, keeping heavy dependencies off the initial critical path.
- **Vendor Chunking**: `vite.config.ts` splits React and Framer Motion into cacheable vendor chunks with an `es2022` build target.
- **Zero-Churn Interactions**: Aurora parallax, particle canvas, custom cursor, scroll progress (`scaleX`), tilt cards, and magnetic buttons update DOM transforms via refs and `requestAnimationFrame` instead of triggering React re-renders.
- **Adaptive Rendering**: WebGL, Canvas2D particles, and Lenis pause when the tab is hidden or scrolled out of view; touch devices use native scrolling; `prefers-reduced-motion` is respected across Framer Motion, CSS animations, WebGL, and Canvas.
- **Media & Network**: Cloudinary images use `f_auto,q_auto,c_limit,w_*` with responsive `srcSet`/`sizes`, explicit dimensions, `decoding="async"`, and lazy loading. GitHub API/chart fetches are deferred via `IntersectionObserver` with `AbortController` cleanup.
- **Caching & Assets**: Sized favicon (`64×64`) and `apple-touch-icon.png` (`180×180`), `preconnect` for `res.cloudinary.com`, and immutable `/assets/*` caching headers in `vercel.json`.

---

## Project Structure

```text
├── public/                 # Favicon, OG image, sitemap.xml, resume PDFs
├── src/
│   ├── components/
│   │   ├── 3d/             # HeroOrb (lazy-loaded Three.js scene)
│   │   ├── background/     # AuroraBackground, ParticleCanvas, InteractiveBackground
│   │   ├── layout/         # Navbar, Footer
│   │   ├── terminal/       # Interactive terminal UI components
│   │   └── ui/             # GlassCard, MagneticButton, Marquee, ProjectModal, etc.
│   ├── config/             # Editable portfolio, socials, skills, projects, experience, education data
│   ├── constants/          # Aggregated portfolio data exports (portfolioData.ts)
│   ├── hooks/              # Custom hooks (Lenis, reduced motion, scroll, mouse)
│   ├── sections/           # Page sections (Hero, About, Skills, Projects, Contact, etc.)
│   ├── terminal/           # Command registry, parser, and history manager
│   ├── types/              # TypeScript interfaces
│   ├── utils/              # className, animation, particle, and Cloudinary image helpers
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── vercel.json             # SPA rewrites and HTTP cache/security headers
└── vite.config.ts
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Lint with oxlint
npm run lint

# Typecheck and build for production
npm run build

# Preview production build locally
npm run preview
```

---

## Customization

- **Profile & links**: Edit `src/config/portfolio.ts` and `src/config/socials.ts`.
- **Content**: Update `src/config/skills.ts`, `src/config/projects.ts`, `src/config/experience.ts`, `src/config/education.ts`, and `src/constants/portfolioData.ts`.
- **Contact form endpoint**: Update `FORMSPREE_ENDPOINT` in `src/sections/Contact.tsx`.
- **Resume**: Replace `public/Sarthak's Resume.pdf` (referenced by `portfolioConfig.resumeUrl` in `src/config/portfolio.ts`).
- **SEO & icons**: Update meta tags in `index.html`, `public/sitemap.xml`, `public/og-image.png`, and `public/favicon.png`.

---

## Deployment

Configured for **Vercel** via `vercel.json`:

- Long-lived immutable caching for Vite-fingerprinted `/assets/*` bundles.
- `must-revalidate` caching for `/index.html`.
- Stale-while-revalidate caching for static images, PDFs, and XML files.
- SPA fallback rewrite (`/(.*)` → `/index.html`).

---

## Contact

- **GitHub**: [@ArkhadeSarthak](https://github.com/ArkhadeSarthak)
- **LinkedIn**: [sarthak-arkhade-970411378](https://www.linkedin.com/in/sarthak-arkhade-970411378)
- **Email**: [arkhadesarthak2477@gmail.com](mailto:arkhadesarthak2477@gmail.com)
