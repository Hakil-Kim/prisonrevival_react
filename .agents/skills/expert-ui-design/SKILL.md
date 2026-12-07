---
name: expert-ui-design
description: >-
  Use this skill whenever designing, redesigning, styling, or refactoring UI
  components, landing pages, navigation, or layouts in this project to achieve
  human-crafted, editorial-quality design with Modern Web Guidance best practices.
---

# Expert UI Design Skill (PrisonRevival_react)

This skill ensures all UI and landing page work looks intentionally crafted by a senior product designer—never generic AI output—while remaining maintainable across 6 languages and all screen sizes.

## 1. Mandatory Pre-Step: Modern Web Guidance

Before writing or refactoring HTML/CSS or client-side UI interactions:
1. Activate and follow the `modern-web-guidance` skill (`npx -y modern-web-guidance@latest search "<query>"` → `retrieve "<id>"`) for the specific UI pattern being built (e.g., responsive layout, accordion, tabs, popover, view transition, accessibility).
2. Apply the retrieved modern web platform patterns and progressive fallbacks rather than ad-hoc JS or legacy CSS workarounds.

## 2. Anti-AI-Slop Visual Principles

- **No Baked-In Text Images or Image Maps**: Never embed navigation menus, sitemaps, or informational text inside raster images. Build all interactive maps, diagrams, and menus with semantic HTML, CSS Grid/Flexbox, and crisp vector icons (`lucide-react`) or lightweight inline SVG connectors.
- **Restrained Color & Surface Hierarchy**: Avoid loud rainbow/neon gradients, heavy drop shadows on every box, or decorative floating blobs. Use a calm, trustworthy palette appropriate for a ministry & non-profit organization (clean off-white/stone surfaces, deep navy/slate for *Prison Revival* / inside-wall ministries, warm forest/sage green for *Angel Tree* / outside-wall ministries, and a single clear accent for primary CTAs).
- **Editorial Typography & Whitespace**: Create clear visual hierarchy through font weight, scale, line-height, and generous breathing room rather than cramming borders and badges everywhere.
- **Purposeful Layout**: Group related items logically (e.g., Inside-Wall Ministries ↔ Bridge of Restoration ↔ Outside-Wall Ministries ↔ Support & Resources) so visitors grasp the structure at a glance without visual clutter.

## 3. Multilingual (6-Language) Resilience

The site supports 6 languages (`ko`, `en`, `zh`, `es`, `pt`, `tl`) via `react-i18next`:
- Never hardcode text or rely on language-specific images.
- Avoid fixed pixel widths/heights (`width`, `height`) on text containers and buttons; use `min-height`, flexible grid tracks (`minmax`), and natural text wrapping so longer translations (e.g., Spanish, Portuguese, Tagalog) never clip or overflow.

## 4. Mobile-First Readability & Touch Ergonomics

- Never shrink a desktop diagram or multi-column map down to fit a mobile screen.
- On narrow viewports, progressively adapt complex desktop maps into scannable, touch-friendly patterns (e.g., category tabs, collapsible accordion groups, or single-column card stacks) with at least `44px` tap targets.

## 5. Natural Micro-Interactions & Accessibility

- Give interactive elements subtle, immediate feedback on hover, focus-visible, and click (e.g., gentle elevation, border/tint shift, highlighting connected ministry groups, smooth height/opacity transitions).
- Respect `@media (prefers-reduced-motion: reduce)`.
- Use semantic elements (`<nav>`, `<section>`, `<button>`, `<a href>`) with proper ARIA attributes (`aria-expanded`, `aria-controls`, `aria-current`) and full keyboard navigation.

## 6. Verification Checklist

Before concluding any UI/design change:
1. Verify all text uses `t(...)` keys and renders cleanly without overflow in both short (`ko`/`zh`) and long (`es`/`pt`) locales.
2. Verify desktop (`1280px+`), tablet, and mobile (`375px`) layouts are legible and touch-friendly.
3. Run `npm run build` (and `npm run lint` if applicable) to ensure zero build or lint errors.
