---
version: 1.0
name: ShowXD Design System
description: "A graphite-dark personal engineering site. Near-black canvas (#0b0d10), a three-step surface ladder with hairline borders, light graphite ink, and a single steel-blue accent (#7fa7d1) reserved for links, focus and the primary action. The voice is an engineer's notebook: precise typography, mono metadata, changelog-like structure, and no decorative effects."

colors:
  canvas: "#0b0d10"
  surface-1: "#121519"
  surface-2: "#171b20"
  surface-3: "#1d2228"
  line-subtle: "#22272e"
  line-strong: "#323942"
  ink: "#e6e9ee"
  ink-secondary: "#a3abb7"
  ink-tertiary: "#7c8591"
  accent: "#7fa7d1"
  accent-hover: "#a3c1e2"
  accent-contrast: "#0b0d10"

typography:
  display:
    fontFamily: Inter
    fontSize: clamp(36px, 6vw, 56px)
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: -0.03em
  title-lg:
    fontFamily: Inter
    fontSize: clamp(28px, 4vw, 36px)
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.02em
  title:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.01em
  card-title:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.2
  eyebrow:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0.08em
    textTransform: uppercase
  mono:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5

rounded:
  sm: 6px
  md: 8px
  lg: 12px
  full: 9999px

spacing:
  base: 4px
  scale: [4, 8, 12, 16, 24, 32, 48, 64, 96]
  section: 96px
  section-mobile: 64px
  container: 1120px
  reading-width: 720px

motion:
  duration-fast: 120ms
  duration-base: 200ms
  ease-standard: cubic-bezier(0.2, 0, 0, 1)

z-index:
  navbar: 100
  overlay: 200
  skip-link: 300

components:
  top-nav:
    backgroundColor: "{colors.canvas} at 85% opacity"
    borderBottom: "1px {colors.line-subtle}"
    typography: "{typography.body-sm}"
    height: 56px
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-contrast}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: 10px 16px
  button-secondary:
    backgroundColor: "{colors.surface-1}"
    textColor: "{colors.ink}"
    border: "1px {colors.line-strong}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: 10px 16px
  text-link:
    textColor: "{colors.accent}"
    hoverTextColor: "{colors.accent-hover}"
    underline: on hover and focus
  card:
    backgroundColor: "{colors.surface-1}"
    border: "1px {colors.line-subtle}"
    rounded: "{rounded.lg}"
    padding: 24px
  card-hover:
    backgroundColor: "{colors.surface-2}"
    border: "1px {colors.line-strong}"
  section-header:
    eyebrow: "{typography.eyebrow} in {colors.ink-tertiary}, e.g. 02 / WORK"
    title: "{typography.title-lg} in {colors.ink}"
    lead: "{typography.body-lg} in {colors.ink-secondary}"
  timeline-row:
    border: "1px {colors.line-subtle} top rule"
    padding: 24px 0
    meta: "{typography.mono} in {colors.ink-tertiary}"
  tag:
    backgroundColor: transparent
    textColor: "{colors.ink-secondary}"
    border: "1px {colors.line-subtle}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    padding: 2px 8px
  focus-ring:
    outline: "2px solid {colors.accent}"
    outlineOffset: 2px
  skip-link:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.accent-contrast}"
    visibility: only on keyboard focus
  footer:
    borderTop: "1px {colors.line-subtle}"
    textColor: "{colors.ink-tertiary}"
    typography: "{typography.caption}"
---

# ShowXD Design System

This file is the visual and interaction specification for the site. Engineering rules live in `CLAUDE.md`.
`docs/design/linear-reference.md` is kept only as a reference for Linear's structural language; it is not part of this system.

## Intent

The site presents a software engineer who values correctness, clarity and long-term maintainability.
The design should read like a well-kept engineering notebook: calm, precise and deliberate.

Target qualities: minimal, rational, refined, precise, calm, modern, professional.
Personality comes from content, structure and typography, not from effects. The site is personal, so it must not read as a corporate landing page.

### What is borrowed from Linear, and what is not

| Borrowed (structure) | Not borrowed (identity) |
|---|---|
| Near-black canvas with a surface ladder | Linear's lavender accent and exact color values |
| Hairline borders instead of shadows | Linear's fonts, wordmark and illustrations |
| Restrained single accent | Product-screenshot-led page rhythm |
| Tight display tracking, quiet body type | Pricing, testimonial and customer-logo components |

## Color

All values are defined once in `uno.config.ts` and exposed both as UnoCSS colors and as CSS variables (`--color-*`).

| Token | Value | Use |
|---|---|---|
| `canvas` | `#0b0d10` | Page background |
| `surface-1` | `#121519` | Cards, panels |
| `surface-2` | `#171b20` | Hovered or emphasized cards |
| `surface-3` | `#1d2228` | Menus, overlays |
| `line-subtle` | `#22272e` | Card borders, dividers |
| `line-strong` | `#323942` | Hover borders, secondary buttons |
| `ink` | `#e6e9ee` | Headings, primary text |
| `ink-secondary` | `#a3abb7` | Body copy, descriptions |
| `ink-tertiary` | `#7c8591` | Metadata, captions, footer |
| `accent` | `#7fa7d1` | Links, focus ring, primary action |
| `accent-hover` | `#a3c1e2` | Hovered links and primary action |
| `accent-contrast` | `#0b0d10` | Text on `accent` backgrounds |

### Verified contrast (WCAG 2.x ratio)

| Foreground | on `canvas` | on `surface-1` | on `surface-2` |
|---|---|---|---|
| `ink` | 15.99 | 15.04 | 14.21 |
| `ink-secondary` | 8.40 | 7.90 | 7.47 |
| `ink-tertiary` | 5.21 | 4.90 | 4.63 |
| `accent` | 7.74 | 7.28 | 6.88 |
| `accent-hover` | 10.45 | 9.84 | 9.29 |
| `accent-contrast` on `accent` | 7.74 | | |

Every text token passes AA (4.5:1) on every surface. `line-*` values are decorative and must never be the only way to identify an interactive element.

### Rules

- One chromatic color: `accent`. Use it only for links, focus, the primary action and the active navigation item.
- Never use `accent` as a section background, card fill or large decorative area.
- No gradients, glows, glassmorphism or colored shadows.
- Hierarchy comes from the surface ladder and borders, not from shadows.
- Dark theme only.

## Typography

- **Inter** (variable, weights 400–600) for all Latin text; **JetBrains Mono** 400 for metadata and code.
- Both are self-hosted from `public/fonts` (SIL OFL 1.1, licenses included). No third-party font requests.
- Traditional Chinese uses system fonts (`PingFang TC`, `Microsoft JhengHei`, `Noto Sans TC`). Do not load a CJK web font: the download cost is disproportionate.
- Weights are limited to 400, 500 and 600.

### CJK rules

- Negative letter-spacing applies to Latin only. Under `:lang(zh-TW)`, headings use `letter-spacing: 0`.
- Chinese body text uses `line-height: 1.75` because CJK glyphs fill the full em box.
- Do not set Chinese text in the mono family.

### Scale

See `typography` in the front matter. Display and title sizes use `clamp()` so they scale fluidly instead of jumping at breakpoints.

### Mono usage

Mono marks metadata, not decoration: section indices (`01 / ABOUT`), dates and periods, project categories, technology names inside cards. It is the main source of the notebook character.

## Layout

- 4px base unit; spacing scale 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96.
- Container max width 1120px with 24px side padding (16px below 480px).
- Running text max width 720px.
- Sections are separated by 96px (64px on mobile) and a hairline, not by background color changes.
- Grids: 3-up from 1024px, 2-up from 640px, 1-up below.

## Shape and elevation

| Radius | Value | Use |
|---|---|---|
| `sm` | 6px | Tags |
| `md` | 8px | Buttons, inputs, icon buttons |
| `lg` | 12px | Cards, panels |
| `full` | 9999px | Status dots only |

No pills for tags or buttons. No drop shadows: elevation is a step from `surface-1` to `surface-2` plus a stronger border.

## Components

The front matter lists component tokens. Behavior notes:

- **Top navigation**: sticky, 56px, `canvas` at 85% opacity with a hairline bottom border. Links are anchors (`<a href="#section">`) so sections can be deep-linked. Active item uses `ink` plus an `accent` indicator. Collapses to a menu button below 768px.
- **Section header**: mono eyebrow with index and name, title, optional lead paragraph.
- **Project card**: text-first. Category (mono), title, description, technology tags, then links only when a real public link exists. Images are optional and never placeholders.
- **Experience**: changelog-style rows separated by hairlines. Period (mono) is shown only when confirmed.
- **Skills**: grouped lists. Practiced skills and topics being studied are always visually and semantically separate. No percentages, bars or ratings.
- **Contact**: plain links with visible labels. No form.
- **Buttons**: at most one primary action per view.

## Motion

- Use motion only for state changes (hover, focus, menu open) and brief entrance of content already in the DOM.
- Durations: 120ms for hover and focus, 200ms for larger state changes. Easing: `ease-standard`.
- No continuous animation, parallax, particles, typewriter effects or custom cursors.
- Under `prefers-reduced-motion: reduce`, remove transforms and transitions; content must never depend on animation to become visible.

## Accessibility

Target WCAG 2.2 AA.

- Visible focus ring (`focus-ring`) on every interactive element; never remove outlines without a replacement.
- Skip link to `#main-content` as the first focusable element.
- Interactive targets at least 44×44px on touch layouts.
- One `h1` per page; section titles are `h2`, cards and rows use `h3`.
- Icon-only links need an accessible name from the i18n system.
- `<html lang>` must match the active locale.

## Responsive behavior

| Width | Change |
|---|---|
| ≥ 1024px | 3-up grids, full navigation |
| 768–1023px | 2-up grids, full navigation |
| 640–767px | 2-up grids, menu button |
| < 640px | Single column, 16px side padding below 480px |

Check at 375, 768, 1280 and 1440px in both languages before shipping layout changes.

## Do and don't

**Do**
- Let real content carry the page; leave space empty rather than fill it.
- Keep every value traceable to a token.
- Prefer a hairline or a surface step over any new visual device.

**Don't**
- Add a second accent color or reuse Linear's lavender.
- Use gradients, glows, blur, glassmorphism or decorative backgrounds.
- Use emojis as icons.
- Invent metrics, logos, screenshots or diagrams to fill a layout.

## Implementation status

- `uno.config.ts`: colors, font families, radius (as `rounded-sm|md|lg|full`), motion and z-index tokens, exposed as theme values and CSS variables; typography shortcuts (`type-*`) and component shortcuts (`container-page`, `section-block`, `card`, `tag`, `text-link`, `btn-primary`, `btn-secondary`).
- `src/styles/main.css`: self-hosted fonts, focus ring, CJK rules under `:lang(zh-TW)`, reduced-motion overrides.
- Content entrance animations are not used: every section is visible without motion.
