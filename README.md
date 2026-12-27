# Nikhil Chandurkar — Interactive Gel Portfolio

A living, gel-inspired personal portfolio for Python Backend Engineer **Nikhil Chandurkar**, built with Next.js (App Router, static export), TypeScript, and a progressive-enhancement WebGL2 + SVG/CSS liquid-glass hero.

## Architecture & Content Editing

All portfolio copy and links live in structured TypeScript files under `src/content/`—you do not need to touch UI components to update your resume details:

- `src/content/profile.ts` — display name, headline, summary, verified metrics, availability flags (`openToWork`, `openToFreelance`), profile URLs, and optional `contactFormEndpoint`.
- `src/content/skills.ts` — categorized skills clearly separating production experience from secondary/prior familiarity.
- `src/content/experience.ts` — employment workstreams and education history.
- `src/content/projects.ts` — personal/freelance public repositories and sanitized employer case studies (each gets its own static route at `/projects/<id>`).
- `src/content/services.ts` — capability cards backed by project evidence.

### Updating the Resume PDF

Replace `public/Nikhil_Chandurkar_Resume.pdf` (or update `profile.links.resume` in `src/content/profile.ts`).

### Atmosphere, Weather & Quality Tiers

- **Time-of-day palettes** (`morning`, `day`, `evening`, `night`) are defined as semantic CSS custom properties in `src/app/globals.css` and selected from local browser time in `src/lib/atmosphere.ts` (without requesting geolocation).
- **Manual override & opt-in weather**: visitors can switch themes, preview or fetch opt-in city weather via Open-Meteo (`src/lib/weather.ts`), or switch performance tiers (`Auto`, `High`, `Balanced`, `Low / Reduce FX`) from the header popover.
- **Reduced motion & fallback**: `GelBlob` (`src/components/GelBlob.tsx`) renders an instant SVG/CSS gel on `balanced`/`low` tiers, when `prefers-reduced-motion` is enabled, or if WebGL2 (`src/components/GelBlobWebGL.tsx`) fails.

## Development & Verification

```bash
npm install
npm run dev         # Start local dev server
npm run typecheck   # TypeScript check
npm run lint        # ESLint check
npm test            # Vitest unit & component tests
npm run build       # Static export build -> out/
```
