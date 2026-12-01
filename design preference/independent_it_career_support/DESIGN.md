---
name: Independent IT Career Support
colors:
  surface: '#f8f9ff'
  surface-dim: '#c5dcfb'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eef4ff'
  surface-container: '#e4efff'
  surface-container-high: '#dae9ff'
  surface-container-highest: '#d0e4ff'
  on-surface: '#021d33'
  on-surface-variant: '#43474d'
  inverse-surface: '#1a324a'
  inverse-on-surface: '#e9f1ff'
  outline: '#74777e'
  outline-variant: '#c3c6ce'
  surface-tint: '#49607c'
  primary: '#00152a'
  on-primary: '#ffffff'
  primary-container: '#102a43'
  on-primary-container: '#7a92b0'
  inverse-primary: '#b0c9e8'
  secondary: '#41617e'
  on-secondary: '#ffffff'
  secondary-container: '#bddeff'
  on-secondary-container: '#42627f'
  tertiary: '#001432'
  on-tertiary: '#ffffff'
  tertiary-container: '#002857'
  on-tertiary-container: '#438ffd'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d1e4ff'
  primary-fixed-dim: '#b0c9e8'
  on-primary-fixed: '#011d35'
  on-primary-fixed-variant: '#314863'
  secondary-fixed: '#cde5ff'
  secondary-fixed-dim: '#a9caeb'
  on-secondary-fixed: '#001d32'
  on-secondary-fixed-variant: '#284a65'
  tertiary-fixed: '#d7e3ff'
  tertiary-fixed-dim: '#abc7ff'
  on-tertiary-fixed: '#001b3f'
  on-tertiary-fixed-variant: '#00458e'
  background: '#f8f9ff'
  on-background: '#021d33'
  surface-variant: '#d0e4ff'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.005em
  title-md:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 26px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.03em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system supports **Independent IT Career Support**, an independent freelance IT staffing and recruitment support team serving US IT candidates.

### Brand Personality & Audience
- **Personality:** Authoritative, trustworthy, transparent, and pragmatic.
- **Target Audience:** US-based IT professionals (software engineers, cloud architects, cybersecurity specialists, data engineers) seeking credible career guidance, contract-to-hire placements, and direct recruitment support.
- **Emotional Response:** Confidence, clarity, and relief from the noise of generic staffing agencies. The interface should feel like a calm, well-organized executive briefing.

### Design Style
- **Corporate / Modern with Minimalist Restraint:** Grounded in clean whitespace, structured grids, crisp 1px borders, and high-legibility typography. Avoids flashy gradients, decorative flourishes, or fake logos. Every visual element serves a functional purpose: guiding candidates through job opportunities, application tracking, and direct recruiter communication.

## Colors

The palette pairs deep, authoritative navy tones with a clear, accessible accent blue and crisp light surfaces.

### Core Palette
- **Primary Navy (`#102A43`):** Used for primary headings, navigation headers, and high-emphasis structural anchors.
- **Secondary Navy (`#183B56`):** Used for secondary structural elements, hover states on dark surfaces, and sub-navigation.
- **Accent Blue (`#2F80ED`):** Reserved strictly for primary calls-to-action, active states, focus rings, and interactive links.
- **Light Blue (`#EAF3FC`):** Used for subtle active-state backgrounds, selected chips, and informational callout banners.

### Surfaces & Text
- **Primary Surface (`#FFFFFF`):** Default background for cards, modals, and form inputs.
- **Secondary Background (`#F5F8FC`):** Page-level canvas background and subtle section dividers to create clear separation without heavy borders.
- **Primary Text (`#243B53`):** High-contrast body copy and form labels.
- **Muted Text (`#627D98`):** Metadata, timestamps, helper text, and secondary descriptions.

## Typography

The system uses **Inter** across all typographic roles to ensure maximum legibility, clean numeric alignment for compensation/rate figures, and a neutral, professional tone.

### Hierarchy & Usage
- **Display & Headlines:** Use tight negative letter-spacing (`-0.01em` to `-0.02em`) with Bold (`700`) or SemiBold (`600`) weights to establish clear section hierarchy.
- **Body Copy:** Default to `body-md` (`16px` / `24px` line height) for job descriptions, candidate profiles, and general reading. Use `body-sm` (`14px`) for dense tables and secondary metadata.
- **Labels & UI Controls:** Use `label-lg` (`14px` SemiBold) for buttons and form labels, and `label-md` (`12px` SemiBold) for status badges and table headers.
- **Responsive Scaling:** Headlines above `32px` automatically step down to their `-mobile` counterparts on viewports below `768px` to preserve comfortable reading widths.

## Layout & Spacing

### Grid System
- **Desktop (`>= 1024px`):** A 12-column fluid grid constrained to a `1200px` maximum container width, centered on the `#F5F8FC` canvas with `24px` (`1.5rem`) gutters.
- **Tablet (`768px - 1023px`):** An 8-column fluid grid with `24px` (`1.5rem`) outer margins and `20px` gutters. Multi-column job boards or dashboards collapse from 3–4 columns to 2 columns.
- **Mobile (`< 768px`):** A 4-column fluid grid with `16px` (`1rem`) outer margins and `16px` gutters. All multi-column layouts stack vertically into single-column cards.

### Spacing Rhythm
- **Component Padding:** Cards and form containers use `space-lg` (`1.5rem` / `24px`) internal padding on desktop and `space-md` (`1rem` / `16px`) on mobile.
- **Element Gaps:** Maintain `space-sm` (`0.5rem`) between tightly coupled elements (e.g., label and input), `space-md` (`1rem`) between form fields, and `space-xl` (`2.5rem`) between major page sections.

## Elevation & Depth

Hierarchy is communicated through a combination of **tonal surface contrast**, **crisp 1px borders**, and **subtle ambient shadows**.

- **Surface Contrast:** Primary `#FFFFFF` cards sit cleanly on top of the `#F5F8FC` secondary background, establishing immediate separation without heavy drop shadows.
- **Crisp 1px Borders:** All cards, input fields, and structural containers use a `1px solid` border tinted with a low-opacity navy/slate (`rgba(16, 42, 67, 0.12)`).
- **Subtle Shadows:** Interactive cards and elevated popovers use a diffused, low-opacity shadow (`0 4px 12px rgba(16, 42, 67, 0.06)`) to indicate lift. Hovering over clickable cards deepens the shadow slightly (`0 8px 20px rgba(16, 42, 67, 0.08)`) and shifts the border toward `#2F80ED`.

## Shapes

The system adopts a **Rounded (`2`)** shape language, balancing corporate structure with approachable, modern ergonomics.

- **Cards & Containers:** Use `8px` (`0.5rem`) to `12px` (`0.75rem`) border radius for job cards, profile summaries, and modal dialogs.
- **Inputs & Buttons:** Use `8px` (`0.5rem`) border radius for all form inputs, select dropdowns, and primary/secondary buttons.
- **Chips & Badges:** Use `6px` (`0.375rem`) for status tags and skill chips, or full pill (`9999px`) strictly for small notification counters.

## Components

All components use **professional line icons** (`1.5px` stroke weight) paired with crisp `1px` borders and accessible contrast ratios.

### Buttons
- **Primary:** Solid `#2F80ED` background, `#FFFFFF` text (`label-lg`), `8px` radius, `10px 20px` padding. Hover darkens slightly; focus shows a `2px` `#2F80ED` ring with `2px` offset.
- **Secondary:** `#FFFFFF` background, `1px solid #183B56` border, `#183B56` text. Hover shifts background to `#F5F8FC`.
- **Ghost / Text:** Transparent background, `#2F80ED` text, used for tertiary actions like "Cancel" or "View Details."

### Cards
- `#FFFFFF` background, `1px solid rgba(16, 42, 67, 0.12)` border, `8px`–`12px` border radius, `24px` internal padding, and subtle ambient shadow.
- **Job Listing Card:** Displays role title (`headline-sm` in `#102A43`), compensation/location metadata (`body-sm` in `#627D98`), skill chips, and a right-aligned primary or secondary action button.

### Chips & Status Badges
- **Skill / Tech Stack Chips:** `#EAF3FC` background, `#183B56` text (`label-md`), `6px` radius, `4px 10px` padding.
- **Status Badges:** Clean `1px` bordered pills or `6px` rounded tags indicating application stages (e.g., *Active*, *Interviewing*, *Placed*).

### Form Inputs, Checkboxes & Radio Buttons
- **Text Inputs & Selects:** `#FFFFFF` background, `1px solid rgba(16, 42, 67, 0.2)` border, `8px` radius, `44px` minimum height for touch accessibility. Focus state applies a `#2F80ED` border and subtle `#EAF3FC` outer glow.
- **Labels & Helper Text:** Always positioned above the input (`label-lg` in `#243B53`), with `#627D98` helper text below.
- **Checkboxes & Radios:** `18px`–`20px` hit targets with `1.5px` borders, filling with `#2F80ED` and a crisp `#FFFFFF` checkmark/dot when selected.

### Lists & Tables
- **Candidate / Role Lists:** Separated by `1px solid rgba(16, 42, 67, 0.08)` horizontal dividers on `#FFFFFF` surfaces, with generous `16px` vertical row padding and `#F5F8FC` hover states.