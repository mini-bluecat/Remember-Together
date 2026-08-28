# Remember Together — Design System (Visual Design Language)

- **Date:** 2026-08-17
- **Status:** Approved design
- **Applies to:** all seven pages (`index`, `learn`, `care`, `quiz`, `memory`, `activities`, `emergency`) and the shared header/footer

## Purpose

Define a single, reusable visual design system for the site so every page looks coherent, and so Phases 2–4 have a consistent foundation to build on. This replaces the ad-hoc base styles in `css/styles.css` with named tokens (colors, typography, spacing, radius, shadow) and component styles.

This is the **visual** companion to the feature/architecture spec in `2026-08-17-remember-together-design.md`. The tech constraints there still hold: vanilla HTML/CSS/JS, no build step, deployable to GitHub Pages.

## Decisions made (with the user)

| Question | Decision |
|----------|----------|
| Overall mood | **Soft & cheerful** — warm and friendly, low-stress |
| Color palette | **Navy, Coral, Teal & Slate** |
| Scope | Full design system **applied across all pages** (no separate style-guide page) |
| Header layout | **Single compact bar** — brand + text nav + controls on one line; screen-size selector moves to the footer |
| Large-text control | Full **"Larger text: On/Off"** button (not a compact "A+" icon) |
| Fonts | Rounded **Nunito** for Latin (Google Fonts), system rounded CJK (PingFang TC / Microsoft JhengHei) |

> **Supersedes one detail in the Phase 1 spec** (`2026-08-17-remember-together-design.md`): the device/screen-size selector now lives in the **footer**, not the header. Everything else about the global controls is unchanged.

## Design principles

1. **Calm & gentle** — soft shapes, rounded corners, no jarring elements.
2. **Cheerful & warm** — navy + coral + teal palette, friendly rounded type.
3. **Legible first** — dementia-friendly: large default text (18px), high contrast, big touch targets, obvious focus states.
4. **Trustworthy where it matters** — danger is unambiguous red, info is clear teal-blue, and the "not medical advice" disclaimer stays visible on every page.

## Color tokens

All colors live as CSS custom properties in `:root`.

| Token | Value | Role |
|-------|-------|------|
| `--bg` | `#F5F7FA` | Page background (soft slate off-white) |
| `--surface` | `#FFFFFF` | Cards, header, panels |
| `--surface-alt` | `#EDF1F6` | Alternate surface (hover fills, subtle sections, table stripes) |
| `--text` | `#1F2933` | Primary text (deep slate) |
| `--text-soft` | `#5C6773` | Secondary / muted text |
| `--primary` | `#1F3A6E` | Navy — buttons, links, active nav |
| `--primary-dark` | `#162A50` | Hover/active states, headings, brand |
| `--primary-soft` | `#E6ECF6` | Selected / focus tint backgrounds |
| `--accent` | `#FF6B6B` | Coral — highlights, highlight cards, decorative |
| `--accent-deep` | `#E5484D` | Accent borders / emphasis text on coral |
| `--secondary` | `#5BC0BE` | Teal — secondary decorative elements |
| `--border` | `#DEE4EC` | Default borders |
| `--success` | `#0E9488` | Teal — safe / positive / completed |
| `--warning` | `#E0A13C` | Amber — caution |
| `--danger` | `#C0392B` | Red — emergency / errors |
| `--info` | `#0E7490` | Teal-blue — informational |
| `--focus` | `#0E7490` | Focus ring color |

**Contrast rules**

- `--text` on `--bg` passes WCAG AA (≈ 15:1) and AAA.
- `--primary` (navy) with white text passes AA comfortably (≈ 10:1).
- **Never** put white text on `--accent` (coral) — contrast is too low. Coral backgrounds always use `--text` or `--accent-deep` text.

## Typography

**Font family** (`--font-sans`):

```
'Nunito', -apple-system, 'Segoe UI', 'PingFang TC', 'Microsoft JhengHei', 'Noto Sans TC', sans-serif
```

- Latin: **Nunito** (rounded, friendly), loaded once via a Google Fonts `<link>` in each page `<head>`.
- CJK: system rounded fonts — `PingFang TC` on macOS, `Microsoft JhengHei` on Windows, `Noto Sans TC` fallback.
- If Nunito can't load (offline), the system sans fallback still renders cleanly.

**Type scale** (root `html { font-size: 18px }`; all sizes in `rem` so large-text mode scales them together):

| Token | Size | Use |
|-------|------|-----|
| `--text-sm` | `0.875rem` (14px) | Captions, helper text |
| `--text-md` | `1rem` (18px) | Body text |
| `--text-lg` | `1.2rem` (21.6px) | Lead paragraphs, emphasis |
| `--text-h3` | `1.25rem` (22.5px) | Card titles, section headings |
| `--text-h2` | `1.5rem` (27px) | Page section headings |
| `--text-h1` | `2rem` (36px) | Page titles |

- Line height: `--leading-body: 1.6` (body), `--leading-heading: 1.3` (headings).
- Weights: body 400, buttons/nav/labels 700, H2/H3 700, H1 800.
- **Large-text mode**: `html.large-text { font-size: 24px }` (unchanged from Phase 1). Because sizes are `rem`-based, everything scales proportionally.

## Spacing, radius, shadow, border

**Spacing** (4px base scale):

| Token | Value |
|-------|-------|
| `--space-1` | `0.25rem` (4px) |
| `--space-2` | `0.5rem` (8px) |
| `--space-3` | `0.75rem` (12px) |
| `--space-4` | `1rem` (16px) |
| `--space-5` | `1.5rem` (24px) |
| `--space-6` | `2rem` (32px) |
| `--space-7` | `3rem` (48px) |
| `--space-8` | `4rem` (64px) |

**Radius**: `--radius-sm: 8px` (inputs), `--radius: 12px` (cards/panels, default), `--radius-lg: 16px` (large cards), `--radius-pill: 999px` (buttons/badges).

**Shadow**: `--shadow-sm: 0 1px 3px rgba(31,41,51,.06)`, `--shadow: 0 2px 8px rgba(31,41,51,.08)` (default cards), `--shadow-lg: 0 6px 20px rgba(31,41,51,.12)` (raised/hover).

**Border**: default `2px solid var(--border)` (2px kept for visibility/clarity). Focus ring: `3px solid var(--focus)` with 2px offset.

## Components

Naming keeps existing classes where possible and adds new ones. All are documented here as the canonical set.

### Buttons — `.btn`

- Base: pill radius, `font-weight: 700`, padding `0.6rem 1.25rem`, `2px` border, `cursor: pointer`, min tap target **44px**.
- Variants:
  - `.btn-primary` — `--primary` fill, white text; hover `--primary-dark`.
  - `.btn-ghost` — `--surface` bg, `--border` border, `--text`; hover border `--primary`.
  - `.btn-soft` — `--primary-soft` bg, `--primary-dark` text.
  - `.btn-danger` — `--surface` bg, `--danger` border and text.
- `.btn-lg` — `1.2rem`, padding `0.8rem 1.6rem` (used for large "start here" actions).
- Disabled: `opacity: 0.5; cursor: not-allowed`.

### Cards — `.card`

- `--surface` bg, `2px` `--border`, radius `12px`, `--shadow`, padding `1.25rem`.
- Whole-card links (`<a class="card">`) keep their block layout; hover/focus switches border to `--primary`.
- `.card--accent` — `--accent` bg, `--accent-deep` border, `--text` (used for the Activities highlight on home).

### Badges — `.badge`

- Pill, `0.8rem`, weight 700, padding `0.3rem 0.75rem`.
- Variants: `.badge--accent`, `.badge--success`, `.badge--warning`, `.badge--danger`, `.badge--info` (colored bg, appropriate text color — white on success/warning/danger/info, dark on accent).

### Alerts — `.alert`

- Radius `12px`, `2px` border, tinted background, bold title + body.
- Variants: `.alert--info` (blue tint), `.alert--warning` (amber tint), `.alert--danger` (red tint).

### Forms — `.field`, `.label`, `.input`, `.checkbox`

- `.label` — weight 700.
- `.input` — `2px` `--border`, radius `10px`, padding `0.7rem 1rem`; focus → `--primary` border + `3px` `--primary-soft` ring.
- `.checkbox` — `1.4rem`, `accent-color: var(--primary)`.

### Navigation

- **Header nav**: text links, weight 700; active page = `--primary-dark` + underline (offset 4px).
- **Pill nav** (available for sub-page section nav, e.g. Learn's sub-topics): `.nav-pill` — pill radius, `--surface` bg, `2px` `--border`; active = `--primary` fill + white text.

## Layout

### Header (compact bar — final)

One row, wrapping on small screens:

```
[ 記憶與我 · Remember Together ]  Home Learn Care Memory Activities Emergency      [ Larger text: Off ] [ 中文 ]
```

- Brand: `--primary-dark`, weight 800.
- Nav: text links (see Navigation).
- Controls (right, in order): **"Larger text: Off/On"** button (`.btn-ghost`, `data-large-toggle`), **language** button (`.btn-ghost`, `data-lang-toggle`).
- The **screen-size selector is removed from the header**.

### Footer

Two parts, top to bottom:

1. **Disclaimer** (unchanged content): title "Please note" + "not medical advice" text.
2. **Screen-size selector** (moved from header): "Screen:" label + Computer / Tablet / Phone pill buttons (`data-device`).

Both keep their existing `data-i18n` keys; `app.js` logic is unchanged, only the markup location moves.

### Container widths (unchanged)

- `.container` max-width `1200px`; `body.mode-tablet` → `760px`; `body.mode-phone` → `460px`; padding `0 1.25rem`.

### Home page

- Hero: "Welcome" eyebrow label (`--primary`), H1, intro, "Choose where you would like to start".
- Card grid: `repeat(auto-fit, minmax(240px, 1fr))`, gap `1rem`. Six cards — Learn, Care, Quiz & Tests, Memory, Activities, Emergency. **Activities** uses `.card--accent`. Emergency stays a standard card (semantic danger styling applies on the emergency page).

## Implementation notes

- **One file**: `css/styles.css`, reorganized into commented sections: *Tokens → Base/reset → Layout → Components → Utilities*.
- **Font loading**: add Nunito `<link>` (with `preconnect`) to each page `<head>`.
- **JS changes are markup-only**: in `js/app.js`, `headerHTML()` renders the compact bar (brand + nav + controls); `footerHTML()` renders the disclaimer + screen-size selector. `applyMode`, `applyLanguage`, `applyLarge` and their `data-*` bindings are unchanged — they just find their targets in the new locations.
- **No translation changes**: all `data-i18n` keys remain valid.
- **Backward-compatible tokens**: existing names (`--bg`, `--surface`, `--text`, `--text-soft`, `--primary`, `--primary-dark`, `--accent`, `--border`, `--radius`, `--shadow`) are kept and re-pointed; new tokens are added.

## Accessibility

- Text/background contrast meets WCAG AA (see Color tokens).
- Min tap target 44px on buttons and nav.
- `:focus-visible` ring (`3px var(--focus)`) on every interactive element.
- Large-text mode scales all `rem`-based sizing.
- `lang` attribute toggles between `en` and `zh-Hant` (existing).
- No heavy animation — only subtle hover transitions (safe for `prefers-reduced-motion`).

## Testing

Open all six pages and check:

1. Compact header renders on every page; nav active state is correct.
2. Language toggle swaps all text (EN ↔ 中文).
3. Large-text button toggles size and its own label.
4. Screen-size selector (now in footer) switches Computer/Tablet/Phone and persists.
5. Colors/typography are consistent; coral is never used with white text.
6. Layout is correct at phone / tablet / computer widths.
7. No console errors.

## Out of scope

- Dark mode (dementia-friendly sites prefer a stable, high-contrast light theme).
- A separate style-guide page (decided against).
- Any build step or CSS preprocessor.
