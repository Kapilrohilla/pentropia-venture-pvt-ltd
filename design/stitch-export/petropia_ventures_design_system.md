---
name: "Petropia Ventures Corporate Design System"
description: "An authoritative, maritime-luxury corporate design system pairing deep navy (#0B1A33) and metallic gold (#C9A24B) with off-white (#F7F7F5) editorial surfaces, Playfair Display serif headlines, and Inter body typography."
---

## Overview

Petropia Ventures Pvt. Ltd. is an Indian import/export and global trade company built on trust, precision, and global reach ("Import - Export - Global Connections"). The visual language balances sovereign institutional authority with refined editorial warmth: deep maritime navy (`#0B1A33`) anchors hero banners, global utility bars, and high-trust partner sections, while crisp off-white (`#F7F7F5`) content bands and pure white rounded cards provide effortless scannability for complex commodity catalogs, service matrices, and trade inquiry forms. Metallic gold (`#C9A24B`) is used with disciplined restraint for italic serif accent words, thin line icons, active tab indicators, and primary quote calls to action.

## Colors

The palette preserves the brand's exact hexes—deep navy (`#0B1A33`), metallic gold (`#C9A24B`), and warm off-white (`#F7F7F5`)—alongside contrast-verified neutral and navy tonal steps for cards, borders, and dark-surface typography.

- **Primary (Deep Navy `#0B1A33`):** Anchors headers, footers, inner-page hero banners, and global network sections.
- **Secondary (Metallic Gold `#C9A24B`):** Reserved for primary "GET A QUOTE" actions, italic serif accent words, thin icon strokes, and key borders.
- **Surface (Off-White `#F7F7F5`):** Primary reading canvas for content sections, alternating cleanly with pure white (`#FFFFFF`) elevated cards.

```yaml
colors:
  primary: "#0B1A33"
  on-primary: "#FFFFFF"
  primary-elevated: "#23304A"
  primary-soft: "#394762"
  on-primary-muted: "#B9C7E7"
  secondary: "#C9A24B"
  on-secondary: "#0B1A33"
  secondary-light: "#EBC166"
  secondary-soft: "#FFEFD4"
  secondary-dark: "#795902"
  surface: "#F7F7F5"
  on-surface: "#0B1A33"
  on-surface-variant: "#454746"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F1F1EF"
  surface-container: "#E2E3E1"
  outline: "#C6C7C5"
  outline-subtle: "#E2E3E1"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  success: "#166534"
  on-success: "#FFFFFF"
```

## Typography

A classic editorial-corporate pairing: **Playfair Display** brings gravitas and heritage to section titles and hero statements—featuring an italic metallic gold accent word on key headings—while **Inter** delivers crisp, high-legibility UI navigation, commodity specifications, stats, and form controls.

```yaml
typography:
  display-xl:
    fontFamily: "Playfair Display"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 64px
    letterSpacing: -0.5px
  display-xl-mobile:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.25px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: 0px
  headline-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Playfair Display"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Inter"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Inter"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 27px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.5px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.8px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 1px
```

## Layout & Spacing

The desktop layout uses a **Fixed-Max-Width Grid** (`1280px` max container with `32px` horizontal padding) over full-bleed navy and off-white section bands. An 8px spatial rhythm governs vertical section cadence (`64px`–`80px` section padding), card grids (`24px`–`32px` gutters), and internal card padding (`24px`–`32px`). On the Home page, the 4-column stats strip overlaps the bottom edge of the full-bleed hero banner to bridge maritime imagery with the off-white body.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  section-lg: 80px
  page-margin: 32px
```

## Elevation & Depth

Hierarchy is established primarily through **tonal surface contrast** (deep navy `#0B1A33` vs. off-white `#F7F7F5` vs. crisp white `#FFFFFF` cards) and **subtle hairline borders** (`1px solid #E2E3E1` on light surfaces, `1px solid rgba(201, 162, 75, 0.25)` on navy surfaces). Overlapping cards (such as the hero stats strip) and floating certificate frames use soft, diffused ambient shadows (`0 12px 32px rgba(11, 26, 51, 0.08)`).

## Shapes

Cards, media frames, and form containers use clean, approachable rounded corners (`12px` for cards and images, `8px` for inputs and buttons, `9999px` for pills and the circular emblem logo).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp, measured, and understated—matching the reliability of global logistics. Hover states on cards, links, and gold buttons settle in `150ms`–`200ms` using `ease-out`, animating only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Authoritative, assured, and globally fluent—never hyperbolic or buzzword-heavy. Copy emphasizes verifiable reach (`100+ Countries Served`, `5000+ Shipments Delivered`), compliance, and dependable execution.
- **Capitalisation:** Title Case for navigation items, section headings, and service/commodity titles; ALL CAPS with generous tracking for utility labels and primary gold CTA buttons (`GET A QUOTE`, `EXPLORE SERVICES`).
- **Accent Word Convention:** Key Playfair Display headings feature one or two words in italic metallic gold (`<em class="italic text-secondary font-normal">...</em>`) to create an unmistakable editorial signature.
- **Numbers:** Metrics and trade figures use `tabular-nums` (`100+`, `5,000+`, `50+`, `1,000+`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
