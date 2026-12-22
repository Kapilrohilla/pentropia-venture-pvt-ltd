---
name: Petropia Ventures
description: Import, export and global trading house in New Delhi; a dependable navy-and-gold catalogue with a quote always one step away.
colors:
  navy: "#0B1A33"
  on-navy: "#FFFFFF"
  navy-elevated: "#23304A"
  navy-soft: "#394762"
  on-navy-muted: "#B9C7E7"
  gold: "#C9A24B"
  gold-light: "#EBC166"
  gold-deep: "#795902"
  off-white: "#F7F7F5"
  surface-low: "#F1F1EF"
  surface-lowest: "#FFFFFF"
  surface-container: "#E2E3E1"
  outline-subtle: "#E2E3E1"
  ink-muted: "#454746"
  error: "#BA1A1A"
  success: "#166534"
typography:
  display-xl:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "56px"
    fontWeight: 700
    lineHeight: "64px"
    letterSpacing: "-0.5px"
  display-lg:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "44px"
    fontWeight: 700
    lineHeight: "52px"
    letterSpacing: "-0.25px"
  headline-lg:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: "44px"
  headline-md:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: "36px"
  headline-sm:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: "30px"
  title-md:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: "24px"
    letterSpacing: "0.1px"
  body-lg:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: "27px"
  body-md:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "24px"
  body-sm:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "20px"
  label-lg:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: "20px"
    letterSpacing: "0.5px"
  label-md:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: "16px"
    letterSpacing: "0.8px"
rounded:
  sm: "4px"
  ctl: "8px"
  md: "12px"
  full: "9999px"
spacing:
  page: "32px"
  section: "64px"
  section-lg: "80px"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.navy}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.ctl}"
    padding: "14px 32px"
  button-primary-hover:
    backgroundColor: "{colors.gold-light}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.gold}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.ctl}"
    padding: "14px 32px"
  button-outline-hover:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.navy}"
  button-dark:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.on-navy}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.ctl}"
    padding: "14px 32px"
  button-dark-hover:
    backgroundColor: "{colors.navy-elevated}"
  input:
    backgroundColor: "{colors.off-white}"
    textColor: "{colors.navy}"
    typography: "{typography.body-md}"
    rounded: "{rounded.ctl}"
    padding: "12px 16px"
  card:
    backgroundColor: "{colors.surface-lowest}"
    textColor: "{colors.navy}"
    rounded: "{rounded.md}"
  tab-pill:
    backgroundColor: "{colors.surface-lowest}"
    textColor: "{colors.ink-muted}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: "10px 24px"
  tab-pill-selected:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.on-navy}"
---

# Design System: Petropia Ventures

## Overview

**Creative North Star: "The Maritime Trade House"**

A trading house that reads as dependable at a glance. Deep navy carries the chrome, heroes and trust strips; off-white and white carry the catalogue; metallic gold is reserved for actions, icons and one italic word. Playfair Display gives headings the weight of an established firm; Inter keeps everything operational legible. The site is a working catalogue, not a brochure: every page ends one step from a quote.

The visual contract is the owner-approved Google Stitch export in `design/stitch-export/`. Tokens live in `web/src/app/globals.css` (`@theme`) and are consumed as Tailwind utilities (`bg-primary`, `text-secondary`, `rounded-ctl`, `py-section`, `text-headline-lg`). In code, `primary` = navy, `secondary` = gold, `surface` = off-white. Content (copy, lists, images, stats, CTAs, icon names) comes from Payload; every image slot has a local Stitch photo fallback in `web/src/lib/media.ts` so no frame renders empty. It rejects the generic SaaS-blue logistics template.

**Key Characteristics:**
- Navy and off-white bands alternate down every page; navy opens (hero) and closes (CTA, footer).
- Gold is an action and icon colour, never a background field.
- Serif headings, sans UI; one italic word on the whole site.
- Gently curved controls (8px) and cards (12px), hairline borders, soft navy-tinted shadows.
- Single-stroke gold line icons from one set (lucide), mapped from CMS names.

## Colors

A three-colour house palette (navy, gold, off-white) with tonal steps for layering; no other hues except form status.

### Primary
- **Harbour Navy** (#0B1A33): Utility bar, sticky header (90-95% opacity with backdrop blur), heroes, stats strip, Why Partner, CTA bars, footer. Also body text colour on light surfaces.
- **Navy Elevated** (#23304A): Hover for dark buttons and dropdown rows; hairline borders between navy bands.
- **Navy Soft** (#394762): Borders and dividers inside navy components (stats cells, dropdown, mobile menu button).
- **Muted Navy Ink** (#B9C7E7): Secondary text on navy (subtitles, stat labels, footer links).

### Secondary
- **Metallic Gold** (#C9A24B): Primary buttons, outline buttons, icons on navy, active nav underline, breadcrumb current item, focus ring, text selection, the hero accent word.
- **Gold Light** (#EBC166): Hover for gold buttons.
- **Deep Gold** (#795902): Gold on light surfaces where #C9A24B would fail contrast: Home eyebrows, industry icons, required-field asterisks.

### Neutral
- **Off-White** (#F7F7F5): Page background and form control fill.
- **Surface Low** (#F1F1EF): Alternate light band (Home commodities, About principles, contact map panel).
- **White** (#FFFFFF): Cards and unselected tab pills.
- **Surface Container / Hairline** (#E2E3E1): Image placeholder fill and the standard 1px border on light surfaces.
- **Muted Ink** (#454746): Secondary body text on light surfaces.
- **Error** (#BA1A1A) / **Success** (#166534): Form validation and submit result only.

### Named Rules
**The Gold Is Earned Rule.** Gold marks something to act on or a symbol to read (button, icon, active state, the one accent word); it never fills a section or a card.

**The Deep Gold On Light Rule.** On off-white or white, gold text and icons use Deep Gold (#795902); Metallic Gold (#C9A24B) is for navy grounds and button fills.

## Typography

**Display Font:** Playfair Display (600, 700; italic loaded only for the hero accent), fallback Georgia, serif. Gives headings the gravity of an established trading firm.
**Body Font:** Inter, fallback system-ui. Nav, buttons, labels, body and form text.

Display sizes step down below 768px via a `:root` override in `globals.css`: display-xl 34/42, display-lg 30/38, headline-lg 26/34, headline-md 24/32. Numbers use the `.tabular` class (tabular, lining figures).

### Hierarchy
- **Display XL** (Playfair 700, 56/64, -0.5px): Home hero only, set uppercase, max width ~2xl.
- **Display LG** (Playfair 700, 44/52, -0.25px): Inner-page hero title in `PageHero`.
- **Headline LG** (Playfair 700, 36/44): Section titles, CTA titles, stat figures.
- **Headline MD** (Playfair 700, 28/36): Sub-section titles inside content pages.
- **Headline SM** (Playfair 600, 22/30): Card titles (commodity, service, principle); uppercase with wide tracking on Services and About cards, as in the comp.
- **Title MD** (Inter 600, 16/24): Feature titles, industry names, footer column heads (gold).
- **Body LG / MD / SM** (Inter 400; 17/27, 15/24, 13/20): Hero subtitles; running copy and inputs; captions, stat labels, footer links.
- **Label LG** (Inter 600, 14/20, 0.5px): Buttons (uppercase, wider tracking), primary nav, tab pills.
- **Label MD** (Inter 600, 12/16, 0.8px): Form labels, certificate captions.

### Named Rules
**The One Italic Rule.** Only the Home hero accent word ("Stronger", from `heroAccent`) is italic, in Playfair 400 gold. Every other heading is upright.

## Layout

- **Container:** `max-w-7xl` (1280px), centred, 20px side padding on mobile and 32px (`page`) from `sm` up. CTA bars narrow to `max-w-5xl`; the overlapping stats strip to `max-w-6xl`.
- **Section rhythm:** 64px (`section`) or 80px (`section-lg`) vertical padding per band; section title block sits 32-48px above its content.
- **Band alternation:** navy hero, off-white content, Surface Low or white content, navy trust/feature strip, navy CTA, navy footer. Light bands separated from each other by hairline borders, not shadows.
- **Grids:** 2 columns on mobile; 4 on desktop for stats, commodities and features (5 when there are five features); 6 for industries; 3 for services. Gaps 24px (`gap-6`) for cards, 24x40px for icon features.
- **Breakpoints:** Tailwind defaults (sm 640, md 768, lg 1024). Desktop nav and the hero's two-thirds photo appear at `lg`.
- **Home hero:** copy left over a navy-to-transparent gradient, photo filling the right two-thirds; the stats strip overlaps the hero bottom by 56px.

## Elevation & Depth

Mostly flat with tonal layering (navy over navy-elevated, white cards on off-white). Shadows are soft, navy-tinted and reserved for things that float or lift on hover. No hard offset shadows.

**Shadow Vocabulary:**
- `0 1px 2px rgba(0,0,0,0.05)` (`shadow-sm`): Resting cards on light bands.
- `0 18px 36px -16px rgba(11,26,51,0.35)`: Card hover lift (commodity cards; certificate frames use -14px).
- `0 24px 48px -12px rgba(11,26,51,0.45)`: Overlapping stats strip.
- `0 20px 40px -12px rgba(0,0,0,0.5)`: Navy dropdown menu.

## Shapes

- **Controls** (buttons, inputs, selects, menu button, form messages): 8px (`rounded-ctl`).
- **Cards, images, stats strip, dropdown:** 12px (`rounded-md`).
- **Certificate frames:** 4px (`rounded-sm`).
- **Tab pills, social icon buttons, ringed feature icons, logo emblem:** fully round.
- Borders are 1px hairlines: #E2E3E1 on light, #394762 or #23304A on navy. Outline buttons use a 1px gold border; ringed icons a 2px gold ring.

## Components

### Buttons
Upright, uppercase, confident. Inter 14px 600 with wide tracking, 14px x 32px padding, 8px radius, 150ms colour transition, 1px press-down on active.
- **Primary (gold):** gold fill, navy text; hover Gold Light. The default for every quote and CTA action.
- **Outline:** 1px gold border and gold text on navy; hover fills gold with navy text. Paired beside Primary in heroes.
- **Dark:** navy fill, white text; hover Navy Elevated. For actions on light bands ("View All Commodities").
- **Header Get a Quote:** Primary at compact size (10px x 24px), always visible from `sm` up.
- Submit buttons are full-width Primary with a spinning loader and "pending" label; disabled shows `cursor: wait`, 80% opacity.

### Inputs (`form-fields.tsx`)
Every field has a visible label above the control (Label MD, navy; required fields add a Deep Gold asterisk plus screen-reader "(required)"). Control: off-white fill, 1px hairline border, 8px radius, 12px x 16px padding, Body MD. Focus: gold border plus a 2px gold ring at 30%. Error: red border, message below in Body SM red, wired via `aria-invalid` / `aria-describedby`. Selects use a custom chevron. Form result shows as a bordered, tinted success or error box with a line icon.

### Cards
White, 1px hairline border, 12px radius, `shadow-sm`, image on top (208px tall, Surface Container placeholder fill) and Playfair title below. Linked cards lift their shadow and slowly scale the image (105%, 700ms expo-out) on hover.

### Tab Pills (`commodity-tabs.tsx`)
Fully round pills, Label LG. Selected: navy fill, white text. Unselected: white fill, hairline border, muted ink; hover gold border. Arrow, Home and End keys move between tabs (WAI-ARIA tabs pattern).

### Navigation
Navy utility bar (email, phone, social circles) above a sticky navy header with backdrop blur. Desktop links: Label LG white, hover gold; active link gold with a 2px gold underline. Dropdowns are navy panels (12px radius, Navy Soft border) opened on hover and keyboard focus-within. Below `lg`, a 44px menu button opens the mobile menu. Footer: four columns on navy, gold column heads, muted links that turn gold on hover.

### Signature: Stats Strip and Feature Row
**Stats Strip:** navy band of figures, each a 44px gold line icon (stroke 1.25) beside a Playfair Headline LG number and Body SM muted label, divided by Navy Soft hairlines. On Home it is a floating 12px-radius panel overlapping the hero. **Feature Row:** centred gold icons over Title MD titles and muted Body SM text on navy; the `ringed` variant puts the icon in a 64px gold-ringed circle with uppercase Label LG titles.

### Page Hero (`PageHero`)
Every inner page opens with a navy band: CMS photo at 35% under an 80% navy wash, centred Display LG title, optional subtitle, and a Home / Page breadcrumb with the current item in gold.

### Icons (`icon.tsx`)
Lucide line icons only, mapped from Payload icon names, gold on navy and Deep Gold on light. Stroke 1.25 at 44-48px, 1.5 default, 1.75 at 16px. Never emoji, glyphs or filled icons.

### Motion
Content reveals on scroll (fade plus 18px rise, 700ms expo-out, 70ms stagger via `--reveal-index`); the Home hero photo settles from 106% scale and the hero copy rises in sequence. All motion is behind `prefers-reduced-motion: no-preference`, and content stays visible without JavaScript.

## Do's and Don'ts

### Do:
- **Do** use the token utilities from `globals.css` (`bg-primary`, `text-secondary`, `rounded-ctl`, `rounded-md`, `py-section`, `text-headline-lg`) rather than raw hex or pixel values.
- **Do** alternate navy (#0B1A33) and off-white (#F7F7F5) bands, and end content pages with a navy `CtaBar` that leads to Request a Quote.
- **Do** put a visible label above every form control and reuse `TextField`, `TextArea`, `SelectField` and `SubmitButton`.
- **Do** read all copy, lists and images from Payload and add a local fallback image in `lib/media.ts` for every new image slot.
- **Do** add new icons by extending the `ICONS` map in `icon.tsx` with a lucide line icon.
- **Do** use Deep Gold (#795902) for gold text or icons on light surfaces.

### Don't:
- **Don't** set any heading in italic except the Home hero accent word.
- **Don't** use gold as a section or card background, or introduce new hues beyond the palette.
- **Don't** add eyebrow labels above section titles on new surfaces; the two on Home come from the approved comp and are not a pattern to extend.
- **Don't** use placeholder-only inputs, emoji or glyph icons, or hard offset shadows.
- **Don't** hard-code company facts (stats, certificates, addresses) or invent testimonials and client names.
