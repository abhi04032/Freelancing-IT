# Design Guidelines — Independent IT Career Support

> **Source Alignment:** This document synthesizes the product, brand, and compliance requirements from [PRD.md](../PRD.md) with the **actual Google Stitch UI/UX exports** stored inside `design preference/`. All tokens, component patterns, and screen references below are derived strictly from `PRD.md` and the exported Stitch files—nothing is invented.

---

## 1. Design Inventory & Screen Mapping

The following Google Stitch exports are stored unmodified in `freelancing IT/design preference/`:

| Export Folder | Files | Role / Target Route(s) |
| :--- | :--- | :--- |
| `executive_career_engineering/` | `DESIGN.md` | Stitch design system spec for the **Public Experience** (high-precision enterprise modernism, glassmorphism, luminous borders) |
| `independent_it_career_support/` | `DESIGN.md` | Stitch design system spec for **Core & Operational Pages** (minimalist corporate clarity, crisp 1px borders, admin/forms) |
| `home_premium_motion_experience/` | `code.html`, `screen.png` | **Home (`/`)** — Hero with floating badges/profile card, Career Pathway, Services overview, FAQ accordion, dark CTA band, Footer |
| `our_services/` | `code.html`, `screen.png` | **Our Services (`/services`)** — Hero with quick-jump service pills (`01`–`08`), 2-column 8-service card grid with Key Benefits & What's Included |
| `about_our_team/` | `code.html`, `screen.png` | **About Our Team (`/about`)** — Asymmetric intro, dark "Clear Role & Scope" boundary card, Direct Support diagram, 5-pillar Bento approach |
| `how_it_works/` | `code.html`, `screen.png` | **How It Works (`/how-it-works`)** — Process header + velocity SVG arc card, interactive step pills, vertical step-by-step roadmap |
| `submit_your_profile/` | `code.html`, `screen.png` | **Submit Your Profile (`/submit-profile`)** — Intake header + "What Happens Next" card, sectioned candidate form & resume upload |
| `contact_us/` | `code.html`, `screen.png` | **Contact Us (`/contact`)** — Support hours header, 2-column Inquiry Form + Deep Navy "Reach Our Team Directly" card (Email/WhatsApp) |
| `admin_login/` | `code.html`, `screen.png` | **Admin Login (`/admin/login`)** — Centered `440px` security card, password visibility toggle, inline alert container |
| `admin_dashboard_overview/` | `code.html`, `screen.png` | **Admin Dashboard (`/admin`)** — Fixed left sidebar (`w-64`), sticky search/notification topbar, 5 KPI cards + recent activity tables |
| `admin_candidate_management/` | `code.html`, `screen.png` | **Admin Candidates (`/admin/candidates`)** — Summary strip, multi-filter toolbar (search, tech, status), candidate table & detail drawer |
| `admin_inquiry_management/` | `code.html`, `screen.png` | **Admin Inquiries (`/admin/inquiries`)** — KPI strip, filter bar, inquiry table & triage/notes drawer |

> **Additional PRD Routes Without Dedicated Stitch Mockups:** `Privacy Policy` (`/privacy-policy`) and `Terms & Conditions` (`/terms-and-conditions`) must reuse the unified public Header/Footer shell, `bg-surface-container-low` editorial page header, and clean `#FFFFFF` max-width (`max-w-4xl`) readable legal card pattern from the public Stitch screens.

---

## 2. Stitch-to-PRD Reconciliation Rules (Critical for Developers)

When implementing the React + Vite frontend from these exports, follow the Stitch visuals closely while resolving the few prototype-vs-PRD differences as follows:

1. **Copy & Truthfulness (`PRD.md` Section 29 Always Wins):**
   - Replace any prototype placeholder metrics or marketing phrases in Stitch exports (e.g., `"142 active candidates"`, `"+12.4%"`, `"4 interviews today"`, `"98 / 100 Score"`, `"Marcus V."`, `"Rachel D."`, `"customized pricing"`, `"Bench Sales"`, `"Dice"`) with either **live MongoDB data** (in the Admin Dashboard) or **generic, illustrative, non-claim labels** (e.g., `"Sample Cloud Engineer Profile • Format Preview"` in hero decorative cards).
   - Never imply Fortune 500 partnerships, confirmed placements, testimonials, or job guarantees.
2. **Required Form Fields & Service Names (`PRD.md` Sections 13–15):**
   - **Candidate Profile Form (`/submit-profile`):** Keep the sectioned Stitch card layout (`submit_your_profile/code.html`), but enforce all `PRD.md` required fields (`Full Name`, `Email`, `Phone Number`, `Current Location`, `Primary Technology`, `Secondary Skills`, `Total Experience`, `Employment Status`, `Resume Upload` PDF/DOCX <= 5 MB, and required `Consent to Review`) plus optional `Work Authorization`, `LinkedIn Profile`, `Additional Message`, and separate optional `Consent to Share`.
   - **General Inquiry Form (`/contact`):** Keep the 2-column Stitch layout (`contact_us/code.html`), ensure `Phone` and `Experience` fields are present, and populate `Service Required` with the exact **8 Core Services** from `PRD.md` plus `"General Consultation / Not Sure Yet"`.
3. **Icons & External Image URLs:**
   - Replace Stitch `<span class="material-symbols-outlined">` tags with **`lucide-react`** icons (`1.75px` stroke width) per `PRD.md` Section 8.4 and 19.1.
   - Do **not** hotlink temporary `lh3.googleusercontent.com/...` URLs from the Stitch HTML exports; replace them with local bundled brand SVGs / local optimized assets in `src/assets/`.
4. **Unified Navigation:**
   - Stitch's `home_premium_motion_experience/code.html` used section `#` links, whereas inner pages used full route navigation (`Home`, `Our Services`, `About Our Team`, `How It Works`, `Contact Us`, plus `Submit Your Profile`). Use the **unified inner-page route navigation** with React Router across all public pages.

---

## 3. Design Style & Brand Identity

- **Project:** Independent IT Career Support (USA-only IT career support and recruitment assistance team).
- **Design Style:** Premium, modern, corporate, visually impressive, animation-rich (especially on the public landing experience), and candidate-focused—combining **High-Precision Enterprise Modernism** (`executive_career_engineering/DESIGN.md`) on public pages with **Calm Executive Clarity** (`independent_it_career_support/DESIGN.md`) on forms and the Admin Portal.
- **Core Aesthetic Principles:**
  - Generous whitespace and structured 12-column grids (`max-w-7xl`).
  - Tonal surface layering (`#F5F8FC` / `#f8f9ff` base canvas beneath crisp `#FFFFFF` cards) rather than heavy drop shadows.
  - Translucent glassmorphism (`backdrop-blur-md`/`14px`) on sticky headers and floating hero showcases.
  - Luminous `#2F80ED` accent cues strictly for primary CTAs, focus rings, active milestones, and status indicators.

---

## 4. Color Palette & Token Mapping

### 4.1 Core PRD Brand Palette
| Token | Hex | Functional Role |
| :--- | :--- | :--- |
| **Primary Navy** | `#102A43` | Primary brand headings, dark structural anchors, admin sidebar (`primary-container`), dark CTA bands |
| **Deep Navy** | `#0B1F33` | High-contrast headlines/text on light surfaces, dark gradients, deep footer accents |
| **Secondary Navy** | `#183B56` | Secondary structural headers, hover states on navy buttons, table/card borders |
| **Accent Blue** | `#2F80ED` | Primary CTAs, active links, progress indicators, focus rings, icon accents |
| **Light Blue** | `#EAF3FC` | Icon badges, active nav pills, skill chips, soft callout banners |
| **White** | `#FFFFFF` | Elevated cards, form containers, modals, text on dark navy surfaces |
| **Secondary Background** | `#F5F8FC` | Alternating section backgrounds, form input fills, subtle table hover states |

### 4.2 Harmonized Stitch Material-Style Tokens (Tailwind Reference)
Both Stitch `DESIGN.md` files and `code.html` exports define extended tonal surface tokens that complement the 7 core colors above:
- **Canvas & Surfaces:** `background` / `surface` (`#f8f9ff` or `#F5F8FC`), `surface-container-lowest` (`#FFFFFF`), `surface-container-low` (`#eef4ff`), `surface-container` (`#e5eeff` / `#e4efff`), `surface-container-high` (`#dbe9ff` / `#dae9ff`), `surface-container-highest` (`#d1e4ff` / `#d0e4ff`).
- **Dark / Brand Anchors:** `primary` (`#00152a` / `#0B1F33`), `primary-container` (`#102a43`), `secondary` (`#41617e`), `on-tertiary-container` (`#438ffd` / `#2F80ED`).
- **Text & Borders:** `on-surface` (`#081d30` / `#021d33`), `on-surface-variant` (`#43474d`), `outline` (`#74777e`), `outline-variant` (`#c3c6ce`).
- **Semantic Error:** `error` (`#ba1a1a`), `error-container` (`#ffdad6`), `on-error-container` (`#93000a`).

> **Rule:** Use `#2F80ED` (or `#438ffd` hover/glow) for interactive accents, never as a full-page background. Maintain >= 4.5:1 contrast for all body text (`#081d30` / `#0B1F33` / `#43474d` on `#FFFFFF` or `#F5F8FC`).

---

## 5. Typography Hierarchy

- **Font Family:** `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` (weights `300`–`800`).
- **Numeric Precision:** Enable `tabular-nums` (`font-variant-numeric: tabular-nums`) on all KPI counters, experience years, file sizes, and dates.

| Role | Desktop Size / Weight / Line-Height | Mobile Size | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Display (`H1` Home)** | `54px`–`56px` / `800` / `1.12` | `36px` (`text-4xl`) | `-0.03em` | Homepage hero headline only |
| **Page Display (`H1` Inner)** | `40px` / `700` / `48px` | `32px` / `40px` | `-0.02em` | Top header of Services, About, How It Works, Submit, Contact |
| **Section Headline (`H2`)** | `32px`–`40px` / `700`–`800` / `40px`–`48px` | `26px`–`28px` | `-0.015em` | Major page section titles & Admin page titles (`32px`) |
| **Sub-Headline (`H3` / Card)** | `20px`–`24px` / `600` / `28px`–`32px` | `20px` | `-0.005em` | Service cards, form section headers |
| **Title (`title-md` / `lg`)** | `16px`–`18px` / `600` / `24px`–`26px` | `16px` | `-0.005em` | Nav brand, drawer headers, table primary cells |
| **Body Large** | `18px` / `400` / `28px` (`1.55`) | `16px` | `-0.005em` | Hero & section lead paragraphs |
| **Body Medium (Default)** | `15px`–`16px` / `400` / `24px` | `15px`–`16px` | `0em` | Paragraphs, descriptions, form inputs |
| **Body Small** | `13px`–`14px` / `400` / `20px` | `13px`–`14px` | `0.005em` | Table secondary cells, helper text, FAQ answers |
| **Labels (`label-lg` / `md` / `sm`)** | `14px` / `12px` / `11px` (`600` / `500`) | Same | `+0.01em` to `+0.03em` | Buttons, form labels, uppercase section eyebrow tags, pills |

---

## 6. Layout & Spacing

- **Container Max-Width:** `max-w-7xl` (`1280px` / `80rem`) for public marketing pages; `max-w-5xl` (`1024px`) for focused form pages (`/submit-profile`) and `max-w-4xl` for FAQ/legal reading pages.
- **Horizontal Padding:** `px-6 lg:px-12` on desktop/tablet; `px-4` (`16px`) minimum on narrow mobile (`< 640px`).
- **Responsive Grid System:**
  - **Desktop (`>= 1024px`):** 12-column grid (`grid-cols-12`), `gap-6` (`24px` / `1.5rem`) to `gap-12` (`48px`) for hero/split layouts.
  - **Tablet (`768px–1023px`):** 2-column card grids (`md:grid-cols-2`), `gap-6`.
  - **Mobile (`< 768px`):** Single-column stacked flow (`grid-cols-1`), `gap-4` (`16px`).
- **Base-8 Spacing Tokens (from Stitch Tailwind config):**
  - `space-xs`: `0.25rem` (`4px`) — icon-to-badge gaps
  - `space-sm`: `0.5rem` (`8px`) — label-to-input gaps, button icon gaps
  - `space-md`: `1rem` (`16px`) — form field vertical spacing, mobile card padding
  - `space-lg`: `1.5rem` (`24px`) — standard card padding, grid gutters
  - `space-xl`: `2.5rem` (`40px`) — section vertical padding (`py-16 lg:py-24` on major landing bands)

---

## 7. Navigation Architecture

### 7.1 Public Navigation Bar (Sticky Top Header)
- **Structure (`h-16` / `64px`):** Fixed/sticky full-width header (`bg-white/90 backdrop-blur-md border-b border-[#dbe9ff] z-50`).
- **Left:** Brand logo mark + `"Independent IT Career Support"` wordmark linking to `/`.
- **Center (`hidden lg:flex`):** Single-row links: `Home` (`/`), `Our Services` (`/services`), `About Our Team` (`/about`), `How It Works` (`/how-it-works`), `Contact Us` (`/contact`). Active link highlighted in `#102A43` / `#00152a` semibold with bottom accent bar or active color.
- **Right:** Primary CTA button `Submit Your Profile` (`/submit-profile`) + mobile hamburger toggle (`lg:hidden`) opening a full-width slide-down drawer with large touch targets (`py-2.5`).

### 7.2 Public Footer (`bg-[#102A43]` / `bg-[#0B1F33]`)
- **4-Column Responsive Grid:**
  1. Brand summary + explicit non-employer / non-agency / non-software-company disclaimer.
  2. Core Services quick links (`/services#...` + `/submit-profile`).
  3. Direct Contact (`/contact`, WhatsApp indicator, US operating hours, nationwide US focus).
  4. Legal & Transparency (`Privacy Policy`, `Terms & Conditions`, and no-guarantee disclaimer).

### 7.3 Private Admin Shell (`admin_dashboard_overview/code.html`)
- **Desktop (`>= 1024px`):** Fixed left sidebar (`w-64`, `bg-[#102A43]`, white/light-blue text) with `IT Career Support` + `ADMIN PORTAL` badge, navigation links (`Dashboard Overview`, `Candidate Management`, `Inquiry Management`), and bottom `Sign Out` button.
- **Top Utility Bar (`h-16`, `left-64 right-0`):** Global search input, notification bell (optional/future or unread `New` count indicator), and logged-in Admin avatar/name badge.
- **Mobile/Tablet (`< 1024px`):** Left sidebar collapses into a toggleable slide-over drawer so tables remain full-width.

---

## 8. Buttons & CTAs

| Variant | Default Styling | Hover / Active / Focus |
| :--- | :--- | :--- |
| **Primary Brand (Dark)** | `bg-[#102A43]` (or `#00152a`), `text-white`, `rounded-lg` (`8px`) or `rounded-xl` (`12px` hero), `font-semibold text-sm`, `px-6 py-3` | Hover: `bg-[#183B56]` + `shadow-md`; Active: `scale-[0.98]`; Focus: `ring-2 ring-[#2F80ED] ring-offset-2` |
| **Accent Blue CTA** | `bg-[#2F80ED]`, `text-white`, `rounded-lg`, `font-semibold text-sm`, `px-6 py-3`, `shadow-sm` | Hover: `#2468C5` + subtle blue glow (`0 0 16px rgba(47,128,237,0.35)`); Active: `scale-[0.98]` |
| **Secondary / Outlined** | `bg-white`, `text-[#102A43]`, `border border-[#183B56]/20`, `rounded-lg` | Hover: `bg-[#EAF3FC]`, `border-[#2F80ED]`, `text-[#2F80ED]` |
| **Dark-Surface Ghost** | `bg-white/10`, `text-white`, `border border-white/20`, `rounded-xl` | Hover: `bg-white/20` |
| **Text / Inline Action** | `text-[#2F80ED]`, `font-semibold`, `inline-flex items-center gap-1.5` | Hover: underline + trailing icon `translate-x-1` |

---

## 9. Cards, Tables & Domain Components

- **Standard Content / Service Cards:** `#FFFFFF` surface, `rounded-xl` (`12px`–`16px`), `1px solid rgba(24, 59, 86, 0.08)` border, `p-6` to `p-8`, subtle shadow (`0 4px 12px rgba(16, 42, 67, 0.06)`). Hover shifts card `-2px` to `-4px` with border shifting toward `#2F80ED`.
- **Glassmorphic Cards (Hero Visuals & Sticky Bars):** `rgba(255, 255, 255, 0.88)` with `backdrop-filter: blur(14px)` and `1px solid rgba(209, 228, 255, 0.7)`.
- **Dark Highlight Cards:** `bg-[#102A43]` (`primary-container`), white headings, `#b0c9e8` / `#dbe9ff` secondary text, subtle blurred `#2F80ED/20` corner ambient orb (used on About Scope Card, Contact Direct Card, and Admin Active KPI Card).
- **Status Pills (`rounded-full`, `12px` semibold):**
  - `New`: `#EAF3FC` bg / `#2F80ED` text
  - `Under Review`: `#FEF3C7` bg / `#92400E` text
  - `Contacted`: `#E0E7FF` bg / `#3730A3` text
  - `Assistance in Progress`: `#D1FAE5` bg / `#065F46` text
  - `Closed`: `#F1F5F9` bg / `#475569` text
- **Skill Badges:** `rounded-md` or `rounded-lg`, `bg-[#EAF3FC]` or `bg-[#eef4ff]`, `text-[#102A43]`, `11px`–`12px` medium/semibold.
- **Admin Data Tables & Detail Drawers:** Clean horizontal hairline dividers (`1px solid rgba(24, 59, 86, 0.08)`), `#F5F8FC` row hover, horizontal scroll wrapper (`overflow-x-auto`) on smaller screens, slide-over right detail drawer for inspecting full candidate/inquiry data, downloading resumes, updating status, adding internal notes, and setting follow-up dates.

---

## 10. Forms & Input Fields

Derived from `submit_your_profile/code.html`, `contact_us/code.html`, and `admin_login/code.html`:

- **Input Surface & Sizing:** `min-h-[44px]` (`h-11` or `py-3`), `px-4`, `rounded-lg` (`8px`), background `#eef4ff` / `#F5F8FC` (or `#FFFFFF` with `1px solid rgba(24, 59, 86, 0.18)`), text `#081d30`, placeholder `#74777e`.
- **Focus State:** `border-[#2F80ED]`, `bg-white` (when transitioning from soft fill), `ring-3 ring-[#2F80ED]/15` (`box-shadow: 0 0 0 3px rgba(47, 128, 237, 0.15)`).
- **Labels & Errors:** Labels (`14px` semibold `#081d30`) always positioned above inputs with red asterisk (`*` in `#ba1a1a`) for required fields. Validation errors render inline beneath the field with `aria-describedby` and an alert banner (`bg-[#ffdad6] text-[#93000a]`) for form-level failures.
- **File Upload Dropzone (Resume):** Dashed border container (`border-2 border-dashed`), drag-and-drop + click-to-browse, displays explicit constraints (`PDF or DOCX only • Max 5 MB`), selected file chip (filename + size + remove button), and upload progress feedback.
- **Checkboxes:** Minimum `18px x 18px` clickable box with generous `<label>` tap target, `#2F80ED` fill on check, visually separating the **Required Review Consent** from the **Optional Recruitment Sharing Consent**.

---

## 11. Iconography

- **Library:** `lucide-react` (per `PRD.md` Section 8.4 & 19.1), replacing Stitch's `Material Symbols Outlined` HTML placeholders.
- **Stroke & Sizing Rules:**
  - `strokeWidth={1.75}` consistently across UI icons.
  - Inline button/input icons: `16px`–`20px` (`w-4 h-4` or `w-5 h-5`).
  - Feature/service card badge icons: `22px`–`28px` centered inside `40px`–`48px` `#EAF3FC` (`rounded-lg`) icon containers with `#2F80ED` or `#102A43` stroke.
- **Icon Mapping Examples (Stitch -> Lucide):**
  - `hub` -> `Network` or custom SVG brand mark
  - `verified_user` -> `ShieldCheck`
  - `description` -> `FileText`
  - `campaign` -> `Megaphone`
  - `work` / `search` -> `Briefcase` / `Search`
  - `forum` -> `MessageSquare`
  - `upload_file` -> `UploadCloud` / `FileUp`
  - `dashboard` -> `LayoutDashboard`
  - `group` -> `Users`
  - `mail` -> `Mail`
  - `logout` -> `LogOut`

---

## 12. Animation Behavior & Performance

Grounded in `home_premium_motion_experience/code.html` and `PRD.md` Section 9:

1. **Smooth Scrolling:** `html { scroll-behavior: smooth; }` (disabled automatically when `prefers-reduced-motion: reduce` is active).
2. **Animated Hero Entrance:** Staggered opacity + `translateY(16px -> 0)` entrance for eyebrow pill (`0ms`), H1 (`80ms`), supporting copy (`160ms`), CTAs (`240ms`), and hero visual showcase (`300ms`).
3. **Floating Candidate Profile Card & Skill Badges:** Matches Stitch `.animate-float-1`, `.animate-float-2`, `.animate-float-3` (`translateY(0) -> translateY(-8px/+9px)` over `5.5s–7s ease-in-out infinite`) with staggered delays (`0s`, `0.5s`, `1.2s`). Hidden or anchored statically on narrow mobile viewports (`< 640px`) to prevent horizontal overflow.
4. **Animated Resume Illustration:** Visual transformation card showing structured ATS readiness / skill match progress bars animating cleanly on load/viewport entry.
5. **Scroll-Triggered Reveals:** Sections and card grids fade & slide up once (`threshold: 0.15`, `once: true`) via `IntersectionObserver` or Framer Motion.
6. **Animated Career Journey Timeline:** Progressive connector highlight across all 6 stages (`IT Professional → Profile Enhancement → Opportunity Matching → Recruitment Connections → Interview Preparation → Career Growth`) on scroll and stage click/hover.
7. **Interactive Service Cards & Hover States:** `-4px` lift, `#2F80ED` border illumination, and `200ms–300ms` easing (`cubic-bezier(0.22, 1, 0.36, 1)`).
8. **Smooth Route Transitions:** Subtle `150ms–200ms` opacity fade between React Router pages.
9. **Ambient Background & Subtle Parallax:** Soft radial mesh gradients (`radial-mesh`) and low-opacity glowing orbs (`blur-3xl`, GPU `transform3d` only); heavy parallax disabled on `< 768px`.
10. **Mandatory Reduced-Motion Support:**
    ```css
    @media (prefers-reduced-motion: reduce) {
      html { scroll-behavior: auto; }
      *, *::before, *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
      }
    }
    ```
    Plus JS `window.matchMedia('(prefers-reduced-motion: reduce)')` check for any script-driven parallax/scroll choreography.

---

## 13. Responsive Design Standards

| Breakpoint | Width | Public Layout Behavior | Admin Dashboard Behavior |
| :--- | :--- | :--- | :--- |
| **Mobile** | `< 768px` | 1-col stack, hamburger drawer, simplified hero badges (no horizontal overflow), full-width stacked CTA buttons | Collapsible slide-out sidebar drawer, horizontally scrollable tables (`overflow-x-auto`), full-screen detail modal |
| **Tablet** | `768px–1023px` | 2-col service/feature grids, hamburger drawer below `1024px` (`lg`), 2-col footer | Slide-out or compact sidebar, 2-col KPI grid, side detail drawer |
| **Desktop** | `>= 1024px` | Full single-row top nav, 12-col hero & asymmetric splits, 2–3 col grids, 4-col footer | Persistent `w-64` left sidebar, 5-col KPI row, multi-filter bar, slide-over right detail drawer |

---

## 14. Accessibility & Asset Rules

### 14.1 Accessibility (WCAG 2.1 AA)
- **Keyboard Navigation:** All interactive elements (`button`, `a`, form controls, FAQ accordions, timeline steps, modal close buttons) reachable via `Tab` with clear `:focus-visible` `2px` `#2F80ED` outlines.
- **Semantic Landmarks & ARIA:** Use `<header>`, `<nav>`, `<main>`, `<footer>`, `<aside>`, single `<h1>` per page, `aria-expanded` on drawers/accordions, `aria-current="page"` on active nav items, and `role="alert"` / `aria-live="polite"` on form feedback and toast notifications.
- **Touch Targets:** Minimum `44px` height on form inputs, selects, and mobile menu/action buttons.

### 14.2 Image & Asset Usage
- **No External Prototype Links:** Never reference `lh3.googleusercontent.com` URLs from Stitch HTML exports in production code. Store any brand logos, custom vector diagrams, or editorial photography locally under `client/src/assets/` or `client/public/` with explicit `alt` attributes (and `aria-hidden="true"` on purely decorative SVGs/glow orbs).
- **Performance:** Compress raster images (`WebP`/`PNG` sized appropriately), add `loading="lazy"` below the fold, and prefer crisp inline/component SVGs for diagrams, logos, and resume illustrations.
