# Portfolio Design System

Design reference for **Darshan Raval — MERN Stack Developer** portfolio.

---

## Design vision

A **refined dark portfolio** with:

- Static base (`#0a0a0f`) and subtle **mesh gradients** (no looping background animation)
- **Inter** typography — pure white headings, soft gray body copy
- **Glass panels**: 20px blur, 1px ultra-thin borders, 8–12px corner radius
- **Restrained motion**: 0.5s entrance animations, light hover micro-interactions (no float / neon pulse)
- **Bento grids** for Skills (home) and About sections
- Subtle particle network (reduced density)

Tone: technical, premium, grounded, and professional.

---

## Design tokens (`src/index.css`)

| Token | Value |
|--------|--------|
| `--font-sans` | Inter, system-ui |
| `--color-heading` | `#ffffff` |
| `--color-body` | `#a3a3b3` |
| `--color-body-muted` | `#6b6b7b` |
| `--color-accent` | `#00d5ff` |
| `--color-accent-text` | `#0a0a12` |
| `--color-surface` | `rgba(255,255,255,0.04)` |
| `--glass-blur` | `20px` |
| `--glass-border` | `1px solid rgba(255,255,255,0.08)` |
| `--radius-sm` | `8px` |
| `--radius-md` | `12px` |
| `--duration-enter` | `0.5s` |
| `--duration-micro` | `0.2s` |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |

### Background (mesh)

Static `#0a0a0f` with layered `radial-gradient` ellipses (cyan + navy hints). No `gradientBG` animation.

---

## Typography

- **Font:** Inter (Google Fonts, loaded in `index.css`)
- **Headings:** `#ffffff`, weight 600–700, slight negative letter-spacing
- **Body:** `#a3a3b3`, 1rem, line-height 1.6
- **Muted / marquee:** `#6b6b7b`
- **Accent labels:** `#00d5ff` (role subtitle, icons, tags)

---

## Components

### Buttons (`.cta-button`, `.submit-button`, `.project-link`)

- Radius: **8px** (`--radius-sm`)
- Primary: cyan fill, dark text
- Secondary: transparent + thin cyan border
- Hover: `translateY(-2px)` + soft shadow (no shimmer / neon loop)

### Glass panels

```css
background: var(--color-surface);
backdrop-filter: blur(20px);
border: 1px solid rgba(255, 255, 255, 0.08);
border-radius: 12px;
```

### Navbar

- Frosted dark bar, 12px radius, compact links
- Mobile: slide-down menu with same glass treatment

### Profile image

- **Rounded rectangle** (12px), not circle
- Thin border, subtle shadow on hover

---

## Motion

| Type | Spec |
|------|------|
| Entrance | `fadeInUp` / `fadeIn`, **0.5s**, staggered ~80ms |
| Hover | `translateY(-2px to -4px)`, border brighten, **0.2s** |
| Removed | `float`, `neonGlow`, 15s `gradientBG`, pill 30px radius |

Marquee: slower, smaller caps text — decorative only.

---

## Bento layouts

### Home — `skills-bento` (3 columns)

| Cell | Span |
|------|------|
| Frontend (featured) | 2 cols |
| Backend | 1 col |
| Database (wide) | 3 cols |

Stacks to single column ≤768px.

### About — `about-bento` (3 columns)

| Cell | Span (desktop) |
|------|----------------|
| Intro | 3 cols |
| Frontend / Backend / Tools | 1 col each |
| Experience | 2 cols |
| Education | 1 col |

`About` accepts `embedded` prop when rendered on Home (no extra top padding).

---

## File map

```
src/index.css          → tokens, mesh BG, Inter, global type
src/Compontas/Home/    → hero, skills bento, featured projects
src/Compontas/About/   → about bento
src/Compontas/Navbar/
src/Compontas/Contact/
src/Compontas/Projects/
src/Compontas/ParticleBackground/  → toned down
```

---

## Projects page

- Route wrapper: `.projects-page` with reinforced mesh (`::before`)
- Cards: `.project-card--engineering` in `src/styles/project-card.css`
- **Geist Sans** for titles and tech tags (`--font-geist`)
- Screenshots inside `.project-media-frame` (8px radius, glass border)
- Overlay actions: Live + Code (outline)

## Hero CTAs

| Button | Style |
|--------|--------|
| Get in Touch | `.primary` |
| View Projects | `.secondary` (cyan outline) |
| Download CV | `.outline` + `fa-file-arrow-down` → `/Darshan-Raval-CV.pdf` |

Add the PDF to `public/Darshan-Raval-CV.pdf`.

---

## Guidelines

1. Use CSS variables from `:root` — do not reintroduce hard-coded `#e0e0e0` or 30px radii.
2. Prefer **8px / 12px** radii and **20px** blur on new panels.
3. Headings white, body `--color-body` — never swap hierarchy.
4. Animations ≤0.5s for entrances; avoid infinite decorative motion on content cards.
5. New dense sections → bento grid with `gap: 1rem` and `minmax` / span utilities.
