---
name: Lumina Minimal
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#47464b'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f0f1f1'
  outline: '#77767b'
  outline-variant: '#c8c5cb'
  surface-tint: '#5f5e61'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1b1e'
  on-primary-container: '#858387'
  inverse-primary: '#c8c5ca'
  secondary: '#4648d4'
  on-secondary: '#ffffff'
  secondary-container: '#6063ee'
  on-secondary-container: '#fffbff'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#1d1b16'
  on-tertiary-container: '#88837c'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e4e1e6'
  primary-fixed-dim: '#c8c5ca'
  on-primary-fixed: '#1b1b1e'
  on-primary-fixed-variant: '#47464a'
  secondary-fixed: '#e1e0ff'
  secondary-fixed-dim: '#c0c1ff'
  on-secondary-fixed: '#07006c'
  on-secondary-fixed-variant: '#2f2ebe'
  tertiary-fixed: '#e8e2d9'
  tertiary-fixed-dim: '#cbc6bd'
  on-tertiary-fixed: '#1d1b16'
  on-tertiary-fixed-variant: '#494640'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  display-hero:
    fontFamily: Geist
    fontSize: 3.5rem
    fontWeight: '600'
    lineHeight: 4rem
    letterSpacing: -0.035em
  headline-lg:
    fontFamily: Geist
    fontSize: 2.25rem
    fontWeight: '600'
    lineHeight: 2.75rem
    letterSpacing: -0.025em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 1.75rem
    fontWeight: '600'
    lineHeight: 2.25rem
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 1.5rem
    fontWeight: '500'
    lineHeight: 2rem
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Geist
    fontSize: 1.125rem
    fontWeight: '500'
    lineHeight: 1.625rem
    letterSpacing: -0.015em
  body-lg:
    fontFamily: Geist
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: 1.625rem
    letterSpacing: -0.01em
  body-md:
    fontFamily: Geist
    fontSize: 0.875rem
    fontWeight: '400'
    lineHeight: 1.5rem
    letterSpacing: -0.005em
  body-sm:
    fontFamily: Geist
    fontSize: 0.8125rem
    fontWeight: '400'
    lineHeight: 1.25rem
    letterSpacing: 0em
  label-code:
    fontFamily: JetBrains Mono
    fontSize: 0.75rem
    fontWeight: '500'
    lineHeight: 1rem
    letterSpacing: 0.02em
  label-caps:
    fontFamily: Geist
    fontSize: 0.6875rem
    fontWeight: '600'
    lineHeight: 1rem
    letterSpacing: 0.06em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system embodies high-precision minimalism, drawing core inspiration from Stripe's editorial composure and Linear's mechanical fidelity. It delivers an airy, distraction-free environment where information breathes through generous whitespace, razor-thin hairline borders, and strict typographical proportion rather than heavy visual chrome or loud saturated badges.

The emotional tone is calm, authoritative, and frictionless. Every pixel communicates deliberate intent:
- **Visual Style:** Refined Modern Minimalism. Surfaces rely on subtle off-white tones, translucent ambient boundaries, and precise 1px hairline dividers.
- **Hierarchy:** Typography-led. Information density is achieved by layout pacing, letter tracking, and tabular alignment rather than boxed containers or loud status chips.
- **Demeanor:** Pure, restrained, and quiet. System diagnostics, verbose logs, and raw technical noise are relegated to dedicated side sheets or command palettes, leaving the primary workspace uncluttered and pristine.

## Colors

The palette is tuned around a high-end neutral gradient spanning luminous off-whites, neutral zincs, and deep obsidian. Accent color usage is surgical: an understated indigo violet `#6366F1` acts as a crisp beacon for primary confirmations, focused interaction paths, and key status indicators without saturating the interface.

### Palette Roles
- **Canvas Base:** `#FAFAFA` (Zinc-50) creates a soft, luminous off-white backdrop that prevents eye fatigue while feeling warmer and more tactile than cold pure white (`#FFFFFF`).
- **Surface Elevation:** Pure `#FFFFFF` is reserved strictly for interactive cards, data tables, dropdown overlays, and inputs to float effortlessly off the canvas.
- **Primary / Ink:** `#18181B` (Zinc-900) for highest-emphasis headings, primary active buttons, and foreground contrast.
- **Muted Ink / Secondary:** `#71717A` (Zinc-500) for labels, metadata, shortcuts, and structural hints.
- **Hairline Borders:** `#E4E4E7` (Zinc-200) for desktop boundaries; `#F4F4F5` (Zinc-100) for subtle internal divider rules.
- **Accent & Selection:** `#6366F1` (Indigo-500) delivers precise visual feedback during focus states, selection checkboxes, and active navigation indicators.

## Typography

Typography acts as the primary architecture of the interface. Geist supplies the clinical geometry, tightened letter tracking, and neutral tone characteristic of world-class developer productivity tools. JetBrains Mono is used with deliberate economy for tabular metadata, system keys, timestamps, and compact values.

### Rules of Usage
- **Tracking Discipline:** Larger headline tiers must strictly maintain negative letter spacing (`-0.02em` to `-0.035em`) to preserve visual density.
- **Tabular Figures:** When presenting numbers, metrics, or financial values, always apply the OpenType feature `'tnum'` (tabular figures) to ensure columns align with zero jitter.
- **Caps Labels:** Use `label-caps` in uppercase styling solely for table header titles, section sub-headers, and input category overlines.

## Layout & Spacing

The layout model enforces a calm, expansive breathing room. Sections are structured using an adapted 12-column responsive fluid grid with generous outer gutters and structural margins.

### Responsive Breakpoints
- **Mobile (`< 640px`):** Single-column layout. Margin shrinks to `1.25rem`, gap spacing scales to `space-sm` and `space-md`. Complex tables convert to card lists or horizontal scroll rails.
- **Tablet (`640px - 1024px`):** Flexible 6-column grid with `1.5rem` gutters. Secondary toolbars and contextual details collapse into slide-out drawers.
- **Desktop (`> 1024px`):** Fixed maximum container width of `1280px` or full-bleed workstation layout. Side navigation spans a fixed 240px, main work area consumes remaining fluid width with `3rem` section margins.

Whitespace is never treated as wasted space; it provides the structural boundary that eliminates the need for box-in-box nesting.

## Elevation & Depth

This design system avoids heavy drop shadows, colored glows, and blurred neon highlights. Depth is achieved via **low-contrast outlines, tonal surface shifts, and feather-soft ambient occlusion**.

### Layering Hierarchy
1. **Level 0 (Canvas):** Pure Zinc-50 (`#FAFAFA`). Flush background layer.
2. **Level 1 (Card & Row Surfaces):** Pure White (`#FFFFFF`) bound by a crisp hairline border (`1px solid #E4E4E7`).
3. **Level 2 (Dropdowns & Popovers):** Pure White with a 1px hairline border accompanied by a micro ambient shadow:
   `box-shadow: 0 4px 16px -2px rgba(0, 0, 0, 0.04), 0 2px 6px -1px rgba(0, 0, 0, 0.02)`.
4. **Level 3 (Modals & Command Palettes):** Floated centrally with backdrop blur (`backdrop-filter: blur(8px); background: rgba(255, 255, 255, 0.8)`), bordered in `#E4E4E7`, and softened by an extended ambient spread:
   `box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.08)`.

Borders must strictly remain 1px. Never double or thicken borders for emphasis; use color value transitions (`#E4E4E7` to `#A1A1AA`) instead.

## Shapes

The shape vocabulary uses restrained, tight geometry. Corner radii are kept crisp and tactile, matching modern productivity utilities.

- **Base Radius (0.25rem / 4px):** Checkboxes, inline code badges, tag chips, and micro-steppers.
- **Component Radius (0.375rem / 6px):** Standard buttons, text inputs, search fields, and popover menus.
- **Container Radius (0.5rem / 8px):** Structural cards, modal panels, slide-out drawers, and data table enclosures.

Fully rounded or pill-shaped geometries are strictly prohibited except for micro status dots (4px-6px circles).

## Components

### Buttons
- **Primary:** Background `#18181B`, text `#FFFFFF`, border `1px solid transparent`, radius `6px`, padding `0.5rem 0.875rem`. Hover: `#27272A`. Active: `#3F3F46`. Subtle interior top highlight inset (`box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16)`).
- **Secondary / Ghost:** Background `transparent`, text `#18181B`, border `1px solid #E4E4E7`. Hover: `#F4F4F5` background with border `#D4D4D8`.
- **Subtle / Tertiary:** Background `transparent`, text `#71717A`, no border. Hover: text `#18181B`, background `#F4F4F5`.

### Data Tables
- **Grid Treatment:** Borderless outer margins; rows separated by `1px solid #F4F4F5`.
- **Row Rhythm:** Generous vertical padding (`1rem` top and bottom) to avoid visual cramping.
- **Header:** Sticky top, background `#FAFAFA`, text in `label-caps` (`#71717A`), no vertical dividing lines.
- **Hover State:** Row background transitions smoothly to `#F8FAFC` on mouse-over.

### Minimal Badges & Chips
- **Aesthetic:** Unfilled, hairline style. No heavy colored background pills.
- **Structure:** `1px solid #E4E4E7`, background `transparent` or `#FAFAFA`, text `#52525B`, font size `0.75rem`, radius `4px`.
- **Status:** Denoted solely by an unadorned `6px` colored dot (e.g., `#22C55E` for active, `#6366F1` for in-progress, `#71717A` for draft) placed beside neutral text.

### Form Inputs
- **Base Style:** Background `#FFFFFF`, border `1px solid #E4E4E7`, height `36px`, padding `0 0.75rem`, font `body-md`.
- **Focus:** No multi-pixel outer rings. Highlight via `border-color: #6366F1` combined with a soft `box-shadow: 0 0 0 1px #6366F1`.
- **Labels:** Set using `body-sm` (`#71717A`), floating cleanly above the input with `0.375rem` margin.

### Checkboxes & Radios
- Size `16px × 16px`, radius `4px` (checkbox) or `50%` (radio), border `1px solid #D4D4D8`. Checked state: background `#18181B`, border-color `#18181B`, white minimalist checkmark icon.

### Cards
- Clean White `#FFFFFF` canvas, `1px solid #E4E4E7` border, `8px` corner radius, `1.5rem` internal padding. Zero drop shadows in default resting state.