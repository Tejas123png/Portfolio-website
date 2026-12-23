# Tejas — Engineering Portfolio

A React + TypeScript + Tailwind CSS v4 + Three.js (React Three Fiber) portfolio,
built section-by-section per the original spec. Dark, technical, "system"
visual language throughout — the hero's rotating wireframe core and the
system-diagram signature motif tie the whole page together.

## Run it

```bash
npm install
npm run dev        # dev server, usually http://localhost:5173
npm run build       # production build → dist/
npm run preview     # preview the production build
```

Requires Node 18+.

## Put your own content in

Everything content-related lives in `src/data/*.ts` — edit these, not the
components:

- `projects.ts` — your 3 project case studies (problem/solution/architecture/
  challenges/lessons + GitHub/live links)
- `experience.ts` — internship details + the product-evolution diagram
- `skills.ts` — grouped tech stack
- `contributions.ts` — real open-source contributions only; don't fabricate
  counts or links
- `research.ts` — current research interests / status

Also update:
- `src/components/Contact/Contact.tsx` and `Footer.tsx` — GitHub/LinkedIn/
  email links
- `src/components/Navbar/Navbar.tsx` and `Hero.tsx` — resume link points to
  `/resume.pdf`; drop your actual resume into `public/resume.pdf`
- `src/components/Research/Education.tsx` — your institution/degree
- `index.html` — title/meta description if you want to change the copy

## What's implemented

- Hero: lazy-loaded R3F scene (`components/3d/`) — rotating wireframe
  "system core" + 6 orbiting labeled nodes, mouse parallax, scroll-linked
  camera drift, static SVG fallback for reduced-motion / low-power devices
- Sticky navbar with scroll blur, smooth-scroll links, animated mobile menu
- About, Skills (hover-tilt cards), Experience (with evolution diagram),
  Projects (card grid + full case-study modal), "How I Think About Systems"
  (8-stage pipeline + a clickable interactive request-path diagram),
  Open Source, Research, Education, Contact, Footer
- Scroll-reveal via IntersectionObserver (`components/ui/Reveal.tsx`),
  GSAP timeline for the hero's load-in sequence
- `prefers-reduced-motion` respected in both CSS and the reveal/3D hooks
- Data-driven content, split by section, no 2000-line components

## Still worth doing before shipping

The spec's own steps 8–10 weren't fully executed — treat these as the
remaining checklist:

- **Performance**: run a Lighthouse pass; the Three.js chunk is code-split
  and lazy-loaded already, but consider trimming `drei`'s `Html` usage on
  the node labels if you profile jank on low-end phones
- **Real assets**: replace `public/favicon.svg` and add `public/resume.pdf`
- **Project visuals**: `ProjectCard.tsx` currently renders a placeholder
  schematic instead of a screenshot — swap in real project images/GIFs
- **Accessibility pass**: keyboard-test the project modal and mobile nav;
  contrast looks fine against the dark theme but verify with real content
- **SEO**: add `public/robots.txt`, a sitemap, and an OG image if deploying
  publicly
- **Deploy**: `npm run build` output in `dist/` is ready for Vercel,
  Netlify, or GitHub Pages
