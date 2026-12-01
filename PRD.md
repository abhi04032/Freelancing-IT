# Product Requirements Document (PRD): Independent IT Career Support

---

## 1. Document Information

| Field | Details |
| :--- | :--- |
| **Project Name** | Independent IT Career Support |
| **Document Title** | Product Requirements Document (PRD) |
| **Document Version** | 1.0.0 |
| **Status** | Draft — Ready for Stakeholder Review & Engineering Kickoff |
| **Created Date** | November 29, 2026 |
| **Target Market** | United States of America (USA) Only |
| **Business Type** | Independent Freelance IT Career Support & Recruitment Assistance Team |
| **Intended Audience** | Product Managers, UI/UX Designers, Frontend Developers, Backend Developers, QA Engineers, AI Coding Agents |

---

## 2. Project Overview

**Independent IT Career Support** is a US-focused web platform and private operations portal for an independent freelance team providing personalized IT career support, profile marketing, interview readiness, and recruitment assistance.

The platform serves two distinct user groups:
1. **Public Visitors & IT Professionals (Clients/Candidates):** Prospective and active IT professionals across the United States seeking hands-on support to upgrade their resumes, market their profiles, locate relevant opportunities, prepare for interviews, build technical skills, and navigate recruitment cycles.
2. **Internal Support Team (Administrators):** Team members who review candidate submissions, respond to service inquiries, download candidate resumes securely, track workflow statuses, record internal notes, and manage follow-up actions inside a private Admin Dashboard.

### Core Platform Objectives
- Establish a trustworthy, high-craft, modern corporate web presence without making unverified or false claims.
- Convert visitors into structured candidate profile submissions and service inquiries with clear, consent-first data collection.
- Provide the internal team with a secure, searchable, audit-friendly dashboard to manage every candidate and inquiry from intake (`New`) to completion (`Closed`).

---

## 3. Business Background

The US IT job and consulting market is highly competitive, fragmented, and filtered heavily through Applicant Tracking Systems (ATS), multi-round technical screens, and vendor/recruiter networks. Many capable IT engineers, analysts, administrators, and consultants struggle not from lack of technical ability, but because:
- Their resumes fail ATS keyword parsing or understate project impact.
- They lack dedicated time or structured outreach to market their profiles effectively across US hiring channels.
- They face unfamiliar US interview formats, coding/architecture rounds, or vendor screening workflows without structured coaching.

The **Independent IT Career Support** team operates as a specialized, independent freelance collective dedicated to helping US-based IT professionals bridge these gaps through direct, individualized human support.

### Identity Boundaries (Critical Positioning)
To maintain full legal, ethical, and commercial transparency, the business **must** always be represented accurately:
- **What We Are:** An independent freelance IT career support and recruitment assistance team providing advisory, preparation, marketing, and job search support services directly to IT professionals and consultants.
- **What We Are NOT:**
  - Not a software development company.
  - Not an IT managed services or consulting delivery company.
  - Not an employer of record or direct employer.
  - Not a conventional large staffing agency.

---

## 4. Problem Statement

### 4.1 Candidate & Consultant Pain Points
1. **Underperforming Profiles & Resumes:** Skilled IT practitioners frequently submit generic resumes that fail to highlight architecture decisions, measurable outcomes, and domain-relevant keywords for US roles.
2. **Inefficient Job Search & Outreach:** Navigating US job boards, vendor pipelines, and recruiter outreach requires sustained daily effort that working or transitioning consultants struggle to maintain alone.
3. **Interview & Skill Gaps:** Candidates often enter technical and behavioral interviews unprepared for US client expectations, system design discussions, or emerging stack requirements.
4. **Lack of Trustworthy Guidance:** Many websites in the career-support space rely on exaggerated promises ("guaranteed job", fake Fortune 500 logos, fabricated placement counts), eroding trust among serious professionals.

### 4.2 Internal Team Pain Points
1. **Unstructured Intake:** Receiving resumes and inquiries via ad-hoc emails or chat threads leads to lost context, missing work-authorization or experience metadata, and inconsistent follow-ups.
2. **Insecure File Handling:** Storing candidate resumes in public folders or unencrypted email threads creates privacy and compliance risks.
3. **Zero Pipeline Visibility:** Without a centralized dashboard, the team cannot track how many profiles are `New`, `Under Review`, `Contacted`, or `Assistance in Progress`, or verify whether a candidate consented to profile sharing with recruitment contacts.

---

## 5. Project Goals and Objectives

### 5.1 Business Goals
- Build an authoritative digital presence tailored exclusively to the US IT career market.
- Capture qualified candidate profiles and service inquiries with complete metadata and explicit consent records.
- Streamline intake-to-consultation turnaround time via automated email notifications, WhatsApp quick-contact, and an organized Admin Dashboard.
- Maintain 100% marketing truthfulness (zero fabricated metrics, client logos, placements, or employment guarantees).

### 5.2 Measurable Product Objectives (KPIs)
| Objective | Target / Metric | Measurement Mechanism |
| :--- | :--- | :--- |
| **Form Submission Reliability** | >= 99.5% successful submission & persistence rate for valid requests | Backend API logs & MongoDB write confirmation |
| **Intake Notification Speed** | Admin email alert delivered within < 30 seconds of form submission | Email provider delivery telemetry |
| **Page Performance** | Lighthouse Performance >= 90 on desktop, >= 80 on mobile | Lighthouse CI / Core Web Vitals |
| **Accessibility Compliance** | WCAG 2.1 AA contrast & `prefers-reduced-motion` support across all pages | Automated axe checks + manual keyboard/motion audit |
| **Security Posture** | 0 public/unauthenticated resume URLs; 100% server-side RBAC enforcement | Security testing & signed-URL expiration checks |
| **Admin Triage Efficiency** | Every submission lands in `New` status with filterable search & follow-up date | Admin Dashboard workflow metrics |

---

## 6. Target Audience

### 6.1 Primary Users (External — USA Only)
1. **Active IT Professionals Seeking Career Advancement:** Software engineers, cloud/DevOps engineers, data engineers, QA specialists, cybersecurity analysts, and project/product technologists located in the US targeting senior or better-aligned roles.
2. **IT Consultants & Bench Consultants:** Independent contractors or consultants between projects who need rapid profile enhancement, bench marketing support, and vendor/recruitment outreach assistance.
3. **Transitioning or Early-to-Mid Career Technologists:** US-based professionals pivoting into higher-demand stacks or preparing for structured technical interviews.

### 6.2 Secondary Users (Internal)
1. **Career Support Administrators / Coordinators:** Team members reviewing incoming resumes, updating candidate statuses, writing internal consultation notes, and scheduling follow-ups.
2. **Lead / Super Admin (Optional Role Distinction):** Manages admin credentials, oversees data deletion requests, and monitors overall pipeline metrics.

### 6.3 Geographic Scope Restriction
- All services, copy, phone placeholders, location guidance, work-authorization options, and legal disclosures apply exclusively to the **United States of America**.

---

## 7. Business Model

The **Independent IT Career Support** team operates a direct-to-candidate service model:

1. **Direct Advisory & Career Enablement:** Services are delivered directly to individual IT professionals and consultants on a freelance engagement basis (service scope, timelines, and commercial terms are discussed privately after initial inquiry or profile review; no automated checkout or false pricing guarantees are exposed on v1 unless later configured).
2. **Eight Core Service Pillars:**
   - Resume Enhancement & Optimization
   - IT Candidate Profile Marketing
   - Job Search & Opportunity Assistance
   - Interview Preparation & Support
   - Technical Training & Skill Development
   - Career Guidance & Consultation
   - IT Consultant & Bench Marketing Support
   - Recruitment Process Assistance
3. **Consent-Driven Recruitment Connections:**
   - Candidate resumes and profiles are **never** shared with external recruitment contacts unless the candidate explicitly checks the separate, optional sharing consent checkbox during submission (or provides later written consent recorded by an admin).
4. **Honest Expectation Setting:**
   - The business provides professional preparation, marketing, coaching, and process assistance. It does **not** guarantee interviews, job offers, or employment, and does **not** claim official partnerships with Fortune 500 companies.

---

## 8. Website Design Guidelines

### 8.1 Visual Direction & Brand Personality
- **Aesthetic:** Premium, modern, corporate, high-trust, and thoughtfully animated.
- **Design Inspiration:** Award-winning modern technology sites, enterprise career platforms, and Fortune 500-caliber visual polish (clean whitespace, crisp geometric grids, subtle glassmorphism/elevation, refined micro-interactions) while remaining authentic to an independent specialist team.

### 8.2 Color Palette
| Token Name | Hex Code | Usage Guidelines |
| :--- | :--- | :--- |
| **Primary Navy** | `#102A43` | Primary brand headings, primary dark surfaces, header accents, primary text on light backgrounds |
| **Deep Navy** | `#0B1F33` | Hero dark gradients, footer background, high-contrast dark sections, modal backdrops |
| **Secondary Navy** | `#183B56` | Card borders on dark surfaces, secondary dark UI containers, hover states on navy buttons |
| **Accent Blue** | `#2F80ED` | Primary CTA buttons, active links, progress indicators, interactive focus rings, icon highlights |
| **Light Blue** | `#EAF3FC` | Icon badges, subtle highlight pills, soft hover backgrounds, callout banners |
| **White** | `#FFFFFF` | Primary page canvas, light cards, text on dark backgrounds |
| **Secondary Background** | `#F5F8FC` | Alternating section backgrounds, form input surfaces, subtle table headers |

> **Contrast Rule:** All text/background combinations must meet WCAG 2.1 AA contrast ratios (>= 4.5:1 for body text, >= 3:1 for large text and UI components).

### 8.3 Typography
- **Primary Font Family:** `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` (loaded cleanly via Google Fonts or self-hosted `@fontsource/inter`).
- **Type Scale:**
  - Hero `H1`: `clamp(2.25rem, 4.5vw, 3.75rem)`, Weight `700`–`800`, tight tracking (`-0.025em`), line-height `1.12`.
  - Section `H2`: `clamp(1.75rem, 3vw, 2.5rem)`, Weight `700`, line-height `1.2`.
  - Card / Subsection `H3`: `1.25rem`–`1.5rem`, Weight `600`, line-height `1.3`.
  - Body Copy: `1rem` (`16px`)–`1.125rem` (`18px`), Weight `400`, line-height `1.65`.
  - Labels / Badges / Captions: `0.75rem`–`0.875rem`, Weight `500`–`600`.

### 8.4 Layout, Spacing & Components
- **Container Max-Width:** `1280px` (`max-w-7xl`) with responsive horizontal padding (`16px` mobile, `24px` tablet, `32px` desktop).
- **Grid System:** 12-column responsive grid on desktop; 4-column/1-column stack on mobile.
- **Iconography:** `lucide-react` stroke icons (`1.75px` stroke width) paired with `#EAF3FC` circular/rounded containers and `#2F80ED` or `#102A43` strokes.
- **Navigation Bar:** Sticky top header with glassmorphic backdrop blur on scroll, brand wordmark/logo, clean single-row links (`Home`, `Services`, `How It Works`, `About`, `Contact`), and prominent `Submit Your Profile` CTA button. Mobile hamburger drawer below `lg` (`1024px`).
- **Footer:** Deep Navy (`#0B1F33`) multi-column layout containing brand summary + independence disclaimer, Quick Links, Core Services links, US Contact details / WhatsApp trigger, Legal links (`Privacy Policy`, `Terms & Conditions`), and copyright notice.

---

## 9. Animation and Interaction Requirements

Animations must elevate perceived quality and explain the career journey visually without hurting usability, battery life, or accessibility.

### 9.1 Required Animation Catalog
| Animation Feature | Behavior & Visual Specification | Performance & Implementation Notes |
| :--- | :--- | :--- |
| **Smooth Scrolling** | Smooth anchor navigation and fluid scroll progression across sections | CSS `scroll-behavior: smooth` (disabled under reduced motion) or lightweight smooth-scroll handler |
| **Animated Hero Section** | Staggered entrance of headline (`0ms`), supporting copy (`100ms`), CTA buttons (`200ms`), and visual showcase (`250ms`) on initial load | GPU-composited `transform` and `opacity` only |
| **Floating Candidate Profile Cards** | Stylized, **abstract/anonymized sample UI cards** (e.g., "Senior Cloud Engineer • Profile Enhanced" — clearly illustrative, never claiming real clients) gently levitating with subtle Z-depth parallax | Pure CSS keyframes or Framer Motion (`translateY` +/- 6–10px, 4–6s ease-in-out infinite) |
| **Animated Resume Illustrations** | Interactive/animated visual mockup showing a raw resume transforming into a structured, ATS-ready highlight card (progress bars, keyword match indicators, section highlights) | SVG/HTML component animation triggered on hero load or viewport entry |
| **Floating Technology Skill Badges** | Pill badges (`AWS`, `React`, `Python`, `Kubernetes`, `Java`, `Snowflake`, `DevOps`, `Salesforce`) drifting smoothly around the hero/tech showcase | Staggered phase offsets; hidden or simplified on narrow mobile screens to avoid clutter |
| **Scroll-Triggered Animations** | Section headings, stat/value cards, and content blocks fade & slide up cleanly (`y: 24px -> 0`) once as they enter the viewport (`threshold: 0.15`, `once: true`) | `IntersectionObserver` or Framer Motion `whileInView` |
| **Animated Career Journey Timeline** | Interactive 6-stage horizontal (desktop) / vertical (mobile) progression line that illuminates nodes sequentially as the user scrolls or hovers/clicks stages | Highlight active step with `#2F80ED` pulse ring and connector line fill |
| **Interactive Service Cards** | Subtle card lift (`-4px`), border accent transition (`#2F80ED`), icon scale/shift, and smooth arrow reveal on hover/focus | Transition duration `200ms–300ms` `cubic-bezier(0.22, 1, 0.36, 1)` |
| **Hover Effects** | Button sheen/elevation, nav link underline slide, interactive FAQ accordions, and focus-visible outlines | Consistent across keyboard (`:focus-visible`) and pointer hover |
| **Smooth Page Transitions** | Crisp fade/translate route transition when navigating between React Router pages | Lightweight wrapper (`150ms–250ms`) so navigation never feels sluggish |
| **Subtle Parallax Effects** | Background geometric grid/gradient orbs move subtly (`0.1x–0.2x` scroll delta) on desktop | Disabled on touch/mobile if janky; strictly `transform3d` |
| **Professional Background Animations** | Ambient radial gradient mesh or faint node-network SVG glow in `#0B1F33` / `#102A43` sections | Low opacity (`<= 0.15`), zero text legibility interference |
| **Mobile-Friendly Animations** | Reduced amplitude, fewer simultaneous floating elements, touch-friendly tap states (`active:scale-[0.98]`) | Responsive breakpoints disable heavy parallax on `< 768px` |
| **Reduced-Motion Accessibility Support** | When `prefers-reduced-motion: reduce` is enabled in OS/browser, all continuous floating, parallax, and stagger/slide motions are disabled or replaced with instant opacity transitions | Global CSS media query + JS `useReducedMotion()` check |

> **Strict Guardrail:** Decorative profile cards and resume mockups must use generic/illustrative role labels (e.g., *"Cloud Architecture Profile • Sample Format"*) rather than real names, real companies, or implied placement testimonials.

---

## 10. Website Sitemap

### 10.1 Public Website Routes
| # | Page Name | Route Path | Access | Primary Purpose |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Home** | `/` | Public | Value proposition, hero showcase, animated career journey, core services overview, trust & transparency |
| 2 | **Our Services** | `/services` | Public | Detailed breakdown of all 8 core services, deliverables, and consultation CTAs |
| 3 | **About Our Team** | `/about` | Public | Mission, US-market focus, independent freelance model, clear non-agency/non-employer boundaries |
| 4 | **How It Works** | `/how-it-works` | Public | End-to-end 6-stage career journey, candidate workflow, consent & communication process, FAQs |
| 5 | **Submit Your Profile** | `/submit-profile` | Public | Structured candidate intake form with resume upload (PDF/DOCX) and dual consent checkboxes |
| 6 | **Contact Us** | `/contact` | Public | General inquiry form, direct email/WhatsApp quick-connect, US operating hours & response SLA |
| 7 | **Privacy Policy** | `/privacy-policy` | Public | US-focused data collection, private resume storage, consent rules, retention & deletion rights |
| 8 | **Terms & Conditions** | `/terms-and-conditions` | Public | Service scope, no-guarantee disclaimer, user responsibilities, intellectual property, governing law |

### 10.2 Private Operations Routes
| # | Page Name | Route Path | Access | Primary Purpose |
| :---: | :--- | :--- | :--- | :--- |
| 9a | **Admin Login** | `/admin/login` | Public (Unauthenticated Gate) | Secure login screen for authorized administrators (`noindex, nofollow`) |
| 9b | **Private Admin Dashboard** | `/admin` (with sub-views `/admin/candidates`, `/admin/inquiries`) | Authenticated Admin Only | KPI overview, candidate & inquiry tables, secure resume access, status updates, notes, follow-ups |

### 10.3 System / Fallback Route
- `*` (404 Not Found): Branded recovery page with quick links back to Home, Services, and Submit Your Profile.

---

## 11. Homepage Requirements

The Homepage (`/`) serves as the flagship conversion and credibility experience.

### 11.1 Section-by-Section Specification

#### Section 1: Hero Section (`#0B1F33` to `#102A43` gradient canvas)
- **Headline (`H1`):**
  > `"Your Next Big Career Move Starts Here."`
- **Supporting Text:**
  > `"We help IT professionals strengthen their profiles, discover career opportunities, and navigate their journey toward opportunities with leading companies."`
- **Primary CTA Buttons:**
  1. `Submit Your Profile` (Primary Accent Blue `#2F80ED` solid button → navigates to `/submit-profile`)
  2. `Explore Our Services` (Secondary outlined/ghost button → navigates to `/services`)
- **Visual Showcase (Right Column on Desktop / Below Copy on Mobile):**
  - Animated Resume Transformation illustration (showing ATS structure + highlighted skills).
  - Floating illustrative Candidate Profile Cards (e.g., *"Full-Stack Engineer • Profile Optimized"*, *"Cloud & DevOps Specialist • Interview Ready"*).
  - Floating Technology Skill Badges (`AWS`, `React`, `Python`, `Kubernetes`, `Data Engineering`, `Cybersecurity`).
- **Compliance Micro-Note:** Subtle US-focus badge (e.g., *"Dedicated Career Support for IT Professionals Across the United States"*).

#### Section 2: Animated Career Journey Timeline (`#FFFFFF` background)
- **Section Title:** *"A Structured Path From Profile Upgrade to Career Growth"*
- **6-Stage Animated Progression:**
  1. `IT Professional` — Bring your technical background, project experience, and career goals.
  2. `Profile Enhancement` — Transform your resume and positioning for US technical hiring standards.
  3. `Opportunity Matching` — Align your skills with relevant US contract, consulting, and full-time openings.
  4. `Recruitment Connections` — With your explicit consent, connect your strengthened profile with relevant recruitment contacts.
  5. `Interview Preparation` — Practice technical, behavioral, and client-facing scenarios with structured feedback.
  6. `Career Growth` — Navigate offers, next steps, and long-term technical skill progression.
- **Interaction:** Clicking or hovering a stage highlights its detail card; scrolling progressively animates the connecting path from Stage 1 to Stage 6.

#### Section 3: Core Services Overview (`#F5F8FC` background)
- **Grid:** 4x2 responsive card grid (or 2x4 / 3-col) featuring all **8 Core Services** with `lucide-react` icons, concise 2-line summaries, key outcome tags, and links to `/services#<service-slug>`.
- **Section CTA:** `View Detailed Services` → `/services`.

#### Section 4: Aspirational Opportunity Positioning (`#102A43` dark feature band)
- **Purpose:** Frame the level of roles candidates aspire toward—including **Fortune 500 enterprises, mid-market technology leaders, and high-growth digital organizations**—as an *aspirational category of potential opportunities*.
- **Mandatory Guardrail Copy:** Explicitly clarify that **Independent IT Career Support** is an independent career support team and does **not** claim partnerships, vendor status, or confirmed placements with Fortune 500 companies.

#### Section 5: Why Work With an Independent Specialist Team (`#FFFFFF` background)
- Compare/highlight key differentiators honestly:
  - Personalized 1-on-1 attention (not an automated mass-blast resume mill).
  - Consent-first profile sharing (you control whether your profile is shared with recruitment contacts).
  - Transparent expectations (focused on preparation, visibility, and readiness—never hollow guarantees).
  - US market alignment (formatting, communication, and interview coaching tailored for US hiring norms).

#### Section 6: Conversion Band & Quick Contact (`#EAF3FC` / `#183B56` contrast banner)
- Dual action strip:
  - `Submit Your Profile` (`/submit-profile`)
  - `Ask a Question` (`/contact`) + WhatsApp direct chat option.

---

## 12. Detailed Page Requirements

### 12.1 Home (`/`)
Covered in full in Section 11.

### 12.2 Our Services (`/services`)
- **Header:** Hero banner introducing the 8 core service pillars and US-focused freelance approach.
- **Sticky Sub-Navigation / Filter Pills:** Quick-jump anchor pills for all 8 services.
- **Service Detail Sections:** Alternating left/right feature blocks or structured cards detailing Purpose, Key Features, Candidate Benefits, and Expected User Experience for each of the 8 services (see Section 13).
- **Engagement CTA:** Per-service `"Inquire About This Service"` button pre-selecting that service on `/contact?service=<slug>`, plus `"Submit Your Profile"` CTA.

### 12.3 About Our Team (`/about`)
- **Mission & Story:** Why our independent freelance team exists—helping capable US IT professionals present their expertise clearly and navigate complex hiring processes.
- **Who We Are & Who We Are Not (Transparency Matrix):** Explicit visual distinction confirming we are an independent career support and recruitment assistance team—and **not** a software development company, IT services firm, employer, or large staffing agency.
- **Our Principles:** Personalization, Confidentiality, Consent-Based Sharing, Honest Communication (no fabricated metrics, no fake testimonials, no guaranteed job promises).
- **US Market Coverage:** Remote support serving IT professionals across all US time zones.

### 12.4 How It Works (`/how-it-works`)
- **Interactive 6-Stage Journey:** Expanded walkthrough of `IT Professional → Profile Enhancement → Opportunity Matching → Recruitment Connections → Interview Preparation → Career Growth`.
- **Intake-to-Support Workflow:**
  1. Submit your profile (`/submit-profile`) or send an inquiry (`/contact`).
  2. Team reviews your experience, target roles, and resume privately.
  3. Initial outreach via email, phone, or WhatsApp to align on goals and service scope.
  4. Active assistance begins (resume upgrade, training, interview prep, or consent-based profile marketing).
  5. Ongoing status tracking and structured check-ins.
- **FAQ Accordion:** Answers common questions about pricing discussions, timeline expectations, confidentiality, resume storage security, and consent controls.

### 12.5 Submit Your Profile (`/submit-profile`)
- Dedicated, distraction-free two-column layout:
  - **Left Column:** Reassurance & checklist (PDF/DOCX up to 5 MB, private encrypted storage, admin-only access, explicit consent guarantee, what happens after submission).
  - **Right Column:** Full Candidate Profile Submission Form (detailed in Section 14).
- **Post-Submission Experience:** Inline confirmation screen with submission reference ID, summary of consent choices, and optional WhatsApp / Home links.

### 12.6 Contact Us (`/contact`)
- **Left Column:** General Inquiry Form (detailed in Section 15).
- **Right Column:** Direct support channels—official team email, WhatsApp click-to-chat button with pre-filled context, US service hours (e.g., Monday–Friday, US business hours), and expected response timeframe.
- **Query Parameter Support:** Automatically pre-selects `Service Required` when navigated from `/services?service=...` or `/services` CTA links.

### 12.7 Privacy Policy (`/privacy-policy`)
- Clear, plain-English legal policy covering:
  - Types of personal and professional data collected (candidate profiles, resumes, inquiry details).
  - Purpose of processing (reviewing profiles, delivering requested services, contacting the user).
  - Consent-based third-party sharing rule (profiles shared with recruitment contacts **only** with explicit opt-in consent).
  - Private resume storage and role-restricted admin access.
  - Data retention periods and how users can request data export, correction, or permanent deletion.
  - Contact channel for privacy requests.

### 12.8 Terms & Conditions (`/terms-and-conditions`)
- Clear terms governing site usage and service boundaries:
  - Advisory/support nature of services.
  - **Explicit No-Guarantee Clause:** No guarantee of interviews, recruitment callbacks, visa sponsorship, or employment outcomes.
  - User responsibility for accuracy of submitted resumes, skills, and work authorization details.
  - Intellectual property for site content and customized coaching materials.
  - Acceptable use (no automated spam, malicious file uploads, or scraping).
  - Limitation of liability and US governing law placeholder (to be finalized with legal counsel).

### 12.9 Private Admin Dashboard (`/admin/login` & `/admin/*`)
- Completely separated from public marketing layout (clean operational sidebar + top bar, `noindex` meta tags).
- Detailed functional, UI, and security specifications are provided in Section 17.

---

## 13. Service Requirements

Each of the eight core services must be presented clearly on `/services` (and summarized on `/`) with accurate, non-exaggerated descriptions.

### 13.1 Resume Enhancement & Optimization
- **Purpose:** Transform technical resumes into clear, achievement-driven, ATS-compatible documents tailored to US IT hiring expectations.
- **Features:**
  - Structural overhaul for readability by both ATS parsers and technical hiring managers.
  - Keyword alignment with target US IT roles (cloud, software, data, QA, security, ERP, etc.).
  - Action-oriented project impact framing (architecture, stack, scale, measurable outcomes).
  - Formatting cleanup for clean PDF and DOCX rendering.
- **Benefits:** Higher resume clarity, stronger first impressions during recruiter/hiring screens, and fewer ATS formatting rejections.
- **Expected User Experience:** Candidate submits current resume via `/submit-profile`; team reviews strengths/gaps, conducts a brief alignment check, and delivers an upgraded, candidate-approved resume draft.

### 13.2 IT Candidate Profile Marketing
- **Purpose:** Professionally position and present an IT professional's skills and availability to relevant US recruitment contacts—strictly when the candidate opts in.
- **Features:**
  - Creation of a concise executive/technical capability summary alongside the enhanced resume.
  - Targeted outreach to relevant recruitment contacts and hiring pipelines aligned with the candidate's stack and location preferences.
  - Transparent activity updates so the candidate knows how their profile is being positioned.
  - Strict adherence to candidate sharing consent settings.
- **Benefits:** Saves candidates hours of manual outreach and improves visibility among relevant US technical recruiters.
- **Expected User Experience:** Candidate opts into profile sharing during submission (or later), aligns with the team on target roles/rates/locations, and receives status updates as outreach progresses.

### 13.3 Job Search & Opportunity Assistance
- **Purpose:** Help busy or transitioning IT professionals identify, filter, and organize relevant US job and contract opportunities efficiently.
- **Features:**
  - Curated opportunity discovery aligned to primary technology, experience level, and US location/remote preferences.
  - Guidance on evaluating job descriptions, contract vs. full-time fit, and application prioritization.
  - Structured tracking advice to avoid duplicate or misaligned submissions.
- **Benefits:** Eliminates scattershot applying and focuses candidate effort on high-fit opportunities, including aspirational enterprise and Fortune 500-caliber roles where qualified.
- **Expected User Experience:** Through `/contact` or active support, candidates receive tailored opportunity lists/guidance and regular check-ins to refine search criteria.

### 13.4 Interview Preparation & Support
- **Purpose:** Build candidate confidence and technical/communication readiness for US multi-stage IT interviews.
- **Features:**
  - Mock screening, technical deep-dive, and behavioral (STAR-method) interview sessions.
  - Role-specific question banks covering system design, core stack concepts, and project walkthroughs.
  - Actionable post-mock feedback on clarity, pacing, and technical storytelling.
  - Pre-interview briefings to help candidates structure how they present past work.
- **Benefits:** Reduces interview anxiety, sharpens concise technical explanations, and eliminates common screening pitfalls.
- **Expected User Experience:** Candidate requests interview prep for an upcoming or target role category; team schedules focused prep sessions and provides written improvement notes.

### 13.5 Technical Training & Skill Development
- **Purpose:** Help IT professionals close practical skill gaps in modern tools, frameworks, and cloud/engineering workflows.
- **Features:**
  - Targeted skill-gap assessment based on current experience vs. target US job market expectations.
  - Personalized learning roadmaps covering in-demand technologies (e.g., cloud platforms, CI/CD, modern frameworks, data pipelines).
  - Guided hands-on concepts, architecture walkthroughs, and portfolio project recommendations.
- **Benefits:** Accelerates upskilling with focused direction instead of unfocused tutorial hopping.
- **Expected User Experience:** Candidate shares current stack and target direction; team recommends a structured upskilling plan and periodic technical mentorship check-ins.

### 13.6 Career Guidance & Consultation
- **Purpose:** Provide candid, strategic 1-on-1 career advice for IT professionals at crossroads (role transitions, specialization choices, or US market entry/re-entry).
- **Features:**
  - Holistic review of background, strengths, market demand, and long-term career trajectory.
  - Specialization guidance (e.g., IC senior track vs. architect/lead, cloud migration, AI/data tooling).
  - Practical roadmap with short-term (30-day) and medium-term (90-day) milestones.
- **Benefits:** Replaces guesswork with a clear, realistic career action plan grounded in current US market realities.
- **Expected User Experience:** User submits an inquiry or profile; team conducts a structured consultation and summarizes recommended next steps.

### 13.7 IT Consultant & Bench Marketing Support
- **Purpose:** Support independent IT consultants and professionals on the bench in minimizing downtime between client engagements.
- **Features:**
  - Rapid bench-ready profile packaging (skill matrix, availability, location/remote readiness).
  - Targeted positioning for US contract and consulting pipelines (with explicit sharing consent).
  - Vendor-call preparation and rapid response readiness for time-sensitive contract requirements.
- **Benefits:** Shortens preparation lag between contracts and keeps consultant profiles active and well-organized.
- **Expected User Experience:** Consultant submits profile noting current availability/bench status; team prioritizes fast profile readiness and coordinated outreach updates.

### 13.8 Recruitment Process Assistance
- **Purpose:** Guide candidates smoothly through the administrative, communication, and coordination stages of US hiring and vendor workflows.
- **Features:**
  - Guidance on recruiter screening etiquette, rate/compensation expectation framing, and follow-up communication.
  - Support organizing documentation readiness (references, portfolio links, work-authorization clarity as volunteered by the candidate).
  - Post-interview follow-up templates and decision-stage preparation.
- **Benefits:** Prevents avoidable communication breakdowns or missed follow-ups during active recruitment cycles.
- **Expected User Experience:** Active candidates receive responsive guidance via email or WhatsApp as they navigate live recruiter and client steps.

---

## 14. Candidate Profile Submission

Route: `/submit-profile` | Endpoint: `POST /api/candidates`

### 14.1 Form Field Specifications
| Field Label | Field Key | Input Type | Required | Validation & Constraints |
| :--- | :--- | :--- | :---: | :--- |
| **Full Name** | `fullName` | Text | Yes | Trim whitespace; min 2 chars, max 100 chars; letters, spaces, hyphens, apostrophes, periods |
| **Email** | `email` | Email | Yes | Valid RFC-compliant email format; max 150 chars; normalized lowercase |
| **Phone Number** | `phone` | Tel | Yes | Valid US/international phone format (10–15 digits after stripping formatting); max 25 chars |
| **Current Location** | `currentLocation` | Text | Yes | City, State (USA) format encouraged (e.g., `Austin, TX`); min 2, max 120 chars |
| **Primary Technology** | `primaryTechnology` | Text / Combobox | Yes | E.g., `Java / Spring Boot`, `AWS / DevOps`, `React / Node.js`; min 2, max 100 chars |
| **Secondary Skills** | `secondarySkills` | Text / Tag Input | Yes | Comma-separated or tag chips (stored as array or normalized string); max 500 chars total |
| **Total Experience** | `totalExperience` | Select / Number | Yes | Structured range or numeric years (`0-1 years`, `1-3 years`, `3-5 years`, `5-8 years`, `8-12 years`, `12+ years` or decimal years `0–50`) |
| **Employment Status** | `employmentStatus` | Select | Yes | Options: `Currently Employed`, `Actively Looking`, `IT Consultant / On Bench`, `Freelancer / Contractor`, `Career Transition` |
| **Optional Work Authorization** | `workAuthorization` | Select | No | Optional; e.g., `Prefer not to say`, `US Citizen`, `Permanent Resident (Green Card)`, `H-1B`, `OPT / CPT`, `TN / EAD / Other` |
| **LinkedIn Profile** | `linkedinUrl` | URL | No | Optional; if provided, must be valid `https://` URL matching `linkedin.com/...` |
| **Resume Upload** | `resume` | File Dropzone | Yes | **PDF (`.pdf`) and DOCX (`.docx`) only**; max size **5 MB** (`5 * 1024 * 1024` bytes) |
| **Additional Message** | `message` | Textarea | No | Optional context (target roles, notice period, goals); max 2,000 chars |
| **Consent to Review Profile** | `consentToReview` | Checkbox | Yes | Must be `true` to submit. Label: *"I consent to Independent IT Career Support reviewing my profile and resume and contacting me regarding career support services."* |
| **Consent to Share Profile** | `consentToShare` | Checkbox | No | Separate optional opt-in (default `false`). Label: *"Optional: I consent to Independent IT Career Support sharing my profile with relevant recruitment contacts for potential opportunities."* |

### 14.2 Resume Upload & Storage Rules
- **Allowed Formats:** `.pdf` (`application/pdf`) and `.docx` (`application/vnd.openxmlformats-officedocument.wordprocessingml.document`). Reject `.doc`, `.exe`, `.zip`, `.html`, `.svg`, and scripts.
- **Client-Side Validation:** Immediate feedback on wrong file extension, MIME type, or file > 5 MB before upload begins, plus upload progress indicator.
- **Server-Side Validation:** Re-verify file size (<= 5 MB via `multer` limits), file extension, MIME type, and **magic-byte signature** (`%PDF-` for PDF; `PK\x03\x04` ZIP/OOXML structure validation for DOCX) before uploading to private storage.
- **Private Storage:** Resumes must be stored in **private/authenticated storage** (e.g., Cloudinary `type: 'authenticated'` or `'private'` under a dedicated folder like `it-career-support/resumes/`, or S3 private bucket). Never expose a permanent public URL.
- **Access Control:** Only authenticated administrators can request a short-lived signed download/view URL (or authenticated server-proxied stream) from `GET /api/admin/candidates/:id/resume`.

### 14.3 Submission Flow & UX
1. Inline validation on blur and submit; accessible error messages linked via `aria-describedby`.
2. Submit button shows loading spinner and disables duplicate clicks while multipart upload runs.
3. On `201 Created`:
   - Persist record in MongoDB `Candidates` collection with `status: "New"`.
   - Send admin notification email (summary + dashboard link; never attach raw unverified files publicly if avoidable, or link to Admin Dashboard).
   - Send candidate confirmation email acknowledging receipt and reiterating their consent choices.
   - Display confirmation state in UI with option to chat via WhatsApp.

---

## 15. General Inquiry Form

Route: `/contact` | Endpoint: `POST /api/inquiries`

### 15.1 Form Field Specifications
| Field Label | Field Key | Input Type | Required | Validation & Constraints |
| :--- | :--- | :--- | :---: | :--- |
| **Full Name** | `fullName` | Text | Yes | Trim whitespace; min 2, max 100 chars |
| **Email** | `email` | Email | Yes | Valid email format; max 150 chars |
| **Phone** | `phone` | Tel | Yes | Valid phone number (10–15 digits); max 25 chars |
| **Experience** | `experience` | Select / Text | Yes | Experience bracket (e.g., `0-2 Years`, `3-5 Years`, `6-10 Years`, `10+ Years`) or descriptive summary |
| **Service Required** | `serviceRequired` | Select | Yes | One of the 8 Core Services + `"General Consultation / Not Sure Yet"` |
| **Message** | `message` | Textarea | Yes | Min 10 chars, max 2,000 chars |

### 15.2 Submission Flow & UX
1. Optional pre-fill of `serviceRequired` from URL query param `?service=<slug>`.
2. On submit: validate client-side → `POST /api/inquiries` → validate server-side & sanitize → save to MongoDB `Inquiries` with `status: "New"`.
3. Trigger admin notification email and user acknowledgment email.
4. Display confirmation banner with expected response window and optional WhatsApp quick-chat CTA.

---

## 16. WhatsApp and Email Integration

### 16.1 Email Notifications (Nodemailer / Transactional Email Provider)
- **Provider Abstraction:** Wrap email sending in a dedicated `emailService` module supporting Nodemailer (SMTP) or API providers (e.g., Resend / SendGrid / Brevo via SMTP or SDK) configured strictly through environment variables.
- **Non-Blocking Reliability:** Email delivery failures must be logged cleanly with structured error logs and **must not** fail or roll back a successfully saved Candidate or Inquiry database record (submission returns `201 Created` even if SMTP is temporarily degraded, while logging an alert).
- **Email Templates:**
  1. **Admin Alert — New Candidate Profile:** Candidate name, primary technology, experience, location, consent-to-share flag (`YES`/`NO`), timestamp, and direct link to `/admin/candidates`.
  2. **Admin Alert — New General Inquiry:** Sender name, email, phone, experience, requested service, message snippet, and direct link to `/admin/inquiries`.
  3. **Candidate Confirmation Email:** Branded HTML + plain-text fallback confirming profile submission and stating privacy/consent boundaries.
  4. **Inquiry Confirmation Email:** Branded HTML + plain-text fallback confirming inquiry receipt and expected response time.

### 16.2 WhatsApp Click-to-Chat Integration
- **Implementation:** Uses official `https://wa.me/<E164_NUMBER>?text=<ENCODED_MESSAGE>` links configured via `VITE_WHATSAPP_NUMBER` environment variable.
- **Placement:**
  - Floating subtle WhatsApp action button (bottom-right, accessible `aria-label`, never obscuring form submit buttons on mobile).
  - Dedicated `"Chat on WhatsApp"` card on `/contact` and post-submission confirmation views.
- **Pre-filled Message Templates:**
  - General: `"Hello Independent IT Career Support team, I would like to learn more about your IT career support services."`
  - Service-specific: `"Hello, I am interested in [Service Name] and would like to connect with your team."`

---

## 17. Admin Dashboard Requirements

Routes: `/admin/login`, `/admin`, `/admin/candidates`, `/admin/inquiries`

### 17.1 Secure Admin Login (`/admin/login`)
- Email + password login form (`POST /api/auth/login`).
- Password show/hide toggle, loading state, generic error message (`"Invalid email or password"`) to prevent user enumeration.
- Redirects authenticated admins to `/admin`; unauthenticated access to `/admin/*` redirects immediately to `/admin/login`.
- Session verified via `GET /api/auth/me` on app mount/route entry.

### 17.2 Dashboard Overview (`/admin`)
Real-time KPI summary cards pulled from authenticated admin metrics endpoint (`GET /api/admin/stats` or aggregated dashboard endpoints):
1. **Total Candidates** — Count of all non-archived/all candidate submissions.
2. **Total Inquiries** — Count of all general inquiries.
3. **New Inquiries** — Count of inquiries currently in `New` status (also highlight `New` candidates).
4. **Profiles Under Review** — Count of candidates with status `Under Review`.
5. **Assistance in Progress** — Count of candidates (and optionally combined/separate inquiry breakdown) with status `Assistance in Progress`.

Also includes:
- **Recent Activity Feed / Quick Action Lists:** Latest 5 candidate submissions and latest 5 inquiries, plus upcoming/overdue follow-up reminders.

### 17.3 Status Workflow (Shared Pipeline)
Both **Candidates** and **Inquiries** use the exact 5-stage status workflow:

```text
New  →  Under Review  →  Contacted  →  Assistance in Progress  →  Closed
```

- **Status Badge Styling:** Color-coded accessible pills (e.g., `New` in Accent Blue, `Under Review` in Amber/Gold, `Contacted` in Indigo, `Assistance in Progress` in Teal/Emerald, `Closed` in Slate/Neutral).
- **Transitions:** Admins can update status directly from the table or detail drawer via `PATCH /api/admin/candidates/:id/status` and `PATCH /api/admin/inquiries/:id/status`. Every status change records `updatedBy` (admin ID) and `updatedAt` timestamp.

### 17.4 Candidate Management (`/admin/candidates`)
- **Paginated Data Table:** Columns for Name, Primary Tech, Experience, Location, Consent to Share (`Opted In` / `Review Only`), Status, Follow-Up Date, Submitted Date, and Actions.
- **Search & Filters:**
  - Full-text search across name, email, primary technology, secondary skills, and location.
  - Filter by `status` (`All`, `New`, `Under Review`, `Contacted`, `Assistance in Progress`, `Closed`).
  - Filter by `consentToShare` (`All`, `Shared Consent Granted`, `Review Only`).
  - Filter by `employmentStatus` and date range.
  - Sort by newest/oldest or upcoming follow-up date.
- **Candidate Detail Drawer / Modal:**
  - Full profile fields (including LinkedIn link, work authorization if provided, additional message).
  - Consent verification banner clearly displaying `consentToReview` and `consentToShare` timestamps.
  - **Secure Resume Access:** Button to `"View / Download Resume"` (`GET /api/admin/candidates/:id/resume`), displaying original filename, file type, and file size.
  - **Status Selector:** Dropdown to transition status (`New` → `Closed`).
  - **Internal Notes Log:** Add timestamped internal notes (`POST /api/admin/candidates/:id/notes`) attributed to the logged-in admin, visible chronologically.
  - **Follow-Up Tracking:** Set or clear `nextFollowUpAt` date/time and quick follow-up outcome note (`PATCH /api/admin/candidates/:id/follow-up`), with visual highlight for overdue follow-ups.

### 17.5 Inquiry Management (`/admin/inquiries`)
- **Paginated Data Table:** Columns for Full Name, Email, Phone, Experience, Service Required, Status, Follow-Up Date, Submitted Date, Actions.
- **Search & Filters:**
  - Search across name, email, phone, and message content.
  - Filter by `status` and `serviceRequired`.
- **Inquiry Detail Drawer / Modal:**
  - Full inquiry message and contact details (clickable `mailto:`, `tel:`, and quick WhatsApp link).
  - Status workflow selector (`PATCH /api/admin/inquiries/:id/status`).
  - Internal notes log (`POST /api/admin/inquiries/:id/notes`).
  - Follow-up date tracker (`PATCH /api/admin/inquiries/:id/follow-up`).

---

## 18. Functional Requirements

| ID | Category | Requirement Description | Priority |
| :--- | :--- | :--- | :---: |
| **FR-01** | Public Site | System shall render all 8 public pages with responsive layouts across mobile (320px+), tablet (768px+), and desktop (1280px+). | Must |
| **FR-02** | Homepage | Homepage shall display the exact hero headline, supporting text, two primary CTAs, and the 6-stage animated career journey. | Must |
| **FR-03** | Content Compliance | No page, card, or meta tag shall claim Fortune 500 partnerships, fabricated placements, fake testimonials, job openings, or guaranteed employment. | Must |
| **FR-04** | Candidate Form | System shall validate all required fields, enforce PDF/DOCX <= 5 MB, and require `consentToReview = true` before submission. | Must |
| **FR-05** | Consent Isolation | System shall keep `consentToShare` unchecked by default and store both consent booleans + submission timestamp separately. | Must |
| **FR-06** | File Storage | Uploaded resumes shall be stored privately in Cloudinary (or equivalent private object store) with no public URL exposure. | Must |
| **FR-07** | Inquiry Form | System shall validate and persist General Inquiry submissions with selected service and inquiry details. | Must |
| **FR-08** | Notifications | System shall dispatch email alerts to configured admin recipient(s) and confirmation emails to users on successful submissions. | Must |
| **FR-09** | WhatsApp | System shall provide click-to-chat WhatsApp links configured via environment variables without exposing admin personal numbers in source code. | Should |
| **FR-10** | Admin Auth | System shall authenticate admins against hashed credentials in MongoDB `Admins` and enforce session/JWT verification on all `/api/admin/*` routes. | Must |
| **FR-11** | Admin KPIs | Dashboard shall accurately compute and display Total Candidates, Total Inquiries, New Inquiries, Profiles Under Review, and Assistance in Progress. | Must |
| **FR-12** | Workflow Status | Admins shall be able to transition any candidate or inquiry across `New → Under Review → Contacted → Assistance in Progress → Closed`. | Must |
| **FR-13** | Resume Access | Authorized admins shall securely view or download candidate resumes via short-lived signed URLs or authenticated backend streaming. | Must |
| **FR-14** | Notes & Follow-up | Admins shall be able to append internal notes and set/update follow-up dates on both candidates and inquiries. | Must |
| **FR-15** | Search & Filter | Admin list views shall support server-side pagination, keyword search, and status/category filtering. | Must |
| **FR-16** | Data Deletion | System shall provide an admin-triggered deletion/purge action (erasing both DB record and private resume asset) to honor user privacy deletion requests. | Should |

---

## 19. Technical Architecture

### 19.1 Technology Stack
| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | React.js + Vite | Fast SPA bundling, component architecture, client-side routing |
| **Routing** | React Router (`react-router-dom`) | Multi-page public routes + protected `/admin/*` routes |
| **Styling** | Tailwind CSS | Design token consistency, responsive utilities, reduced-motion utilities |
| **Icons** | Lucide React | Crisp, consistent enterprise iconography |
| **Animations** | CSS Keyframes + IntersectionObserver (or Framer Motion) | Scroll reveals, hero stagger, timeline progression, reduced-motion handling |
| **Backend Runtime** | Node.js + Express.js | REST API, validation, file upload handling, auth middleware, email dispatch |
| **Database** | MongoDB Atlas + Mongoose | Managed cloud NoSQL persistence with schema validation & indexing |
| **File Storage** | Cloudinary (Private/Authenticated) or AWS S3 Private Bucket | Encrypted-at-rest private resume storage with signed temporary access |
| **Email Service** | Nodemailer (SMTP) / Transactional Email Provider | Automated admin alerts and user confirmation emails |
| **Source Control** | GitHub | Version control, PR reviews, CI/CD deployment triggers |
| **Frontend Hosting** | Vercel | Global CDN, automatic SSL, SPA rewrite rules (`vercel.json`) |
| **Backend Hosting** | Render | Managed Node/Express web service with HTTPS and environment secrets |

### 19.2 High-Level Architecture Diagram

```text
+-------------------------------------------------------------------+
|                        USER / ADMIN BROWSER                       |
|  React.js + Vite + React Router + Tailwind CSS + Lucide React     |
|                    (Hosted on Vercel - HTTPS)                     |
+---------------------------------+---------------------------------+
                                  |
                         HTTPS REST JSON / Multipart
                                  |
                                  v
+-------------------------------------------------------------------+
|                   NODE.JS + EXPRESS.JS API SERVER                 |
|                      (Hosted on Render - HTTPS)                   |
|  - Helmet, CORS, Rate Limiter, Input Validation, Auth Middleware  |
|  - Multer (Memory/Temp Stream) + Magic-Byte File Validator        |
+-------+-------------------------+-------------------------+-------+
        |                         |                         |
        v                         v                         v
+---------------+       +-------------------+     +-----------------+
| MongoDB Atlas |       | Cloudinary (Priv) |     | Email Provider  |
|  (Mongoose)   |       | Authenticated     |     | (Nodemailer)    |
| - Candidates  |       | Resume Storage    |     | - Admin Alerts  |
| - Inquiries   |       | (Signed Access)   |     | - Confirmations |
| - Admins      |       +-------------------+     +-----------------+
+---------------+
```

### 19.3 Repository & Environment Organization
- **Monorepo Layout (Recommended):**
  - `/client` — React + Vite frontend (`VITE_API_BASE_URL`, `VITE_WHATSAPP_NUMBER`).
  - `/server` — Express + Mongoose backend (`PORT`, `MONGODB_URI`, `JWT_SECRET`, `CLOUDINARY_*`, `SMTP_*`, `ADMIN_NOTIFICATION_EMAIL`, `CLIENT_ORIGIN`).
- **CORS Policy:** Express backend must whitelist only the configured `CLIENT_ORIGIN` (Vercel production domain + local Vite dev origin in development).

---

## 20. Database Design

Database: **MongoDB Atlas** via **Mongoose**.

### 20.1 `Candidates` Collection (`candidates`)
| Field Name | Type | Required | Default / Constraints | Description |
| :--- | :--- | :---: | :--- | :--- |
| `_id` | ObjectId | Auto | Primary Key | Unique candidate identifier |
| `fullName` | String | Yes | Trimmed, max 100 | Candidate full name |
| `email` | String | Yes | Lowercase, trimmed, indexed | Candidate email address |
| `phone` | String | Yes | Trimmed, max 25 | Contact phone number |
| `currentLocation` | String | Yes | Trimmed, max 120 | City/State in the USA |
| `primaryTechnology` | String | Yes | Trimmed, indexed | Primary IT skill/domain |
| `secondarySkills` | [String] | Yes | Array of trimmed strings | Secondary technical skills |
| `totalExperience` | String / Number | Yes | Validated range/bracket | Total years of IT experience |
| `employmentStatus` | String | Yes | Enum | Current employment/bench status |
| `workAuthorization` | String | No | Optional | Candidate-volunteered US work auth |
| `linkedinUrl` | String | No | Valid URL if present | LinkedIn profile link |
| `resume` | Embedded Object | Yes | `{ publicId, originalFilename, mimeType, fileSizeBytes, storageProvider, uploadedAt }` | Private storage reference (never public URL) |
| `message` | String | No | Max 2000 | Additional notes from candidate |
| `consentToReview` | Boolean | Yes | Must be `true` | Required consent to review profile |
| `consentToShare` | Boolean | Yes | `false` | Optional consent to share with recruitment contacts |
| `consentRecordedAt` | Date | Yes | `Date.now` | Timestamp when consent choices were recorded |
| `status` | String | Yes | Enum: `New`, `Under Review`, `Contacted`, `Assistance in Progress`, `Closed`; default `New`; indexed | Current pipeline status |
| `statusHistory` | [Embedded Object] | No | `[{ status, changedBy (ObjectId ref Admins), changedAt }]` | Audit trail of status transitions |
| `internalNotes` | [Embedded Object] | No | `[{ _id, note, createdBy (ObjectId ref Admins), createdByName, createdAt }]` | Admin-only consultation & review notes |
| `nextFollowUpAt` | Date | No | Indexed | Scheduled follow-up date/time |
| `followUpNote` | String | No | Max 500 | Brief reminder for next follow-up |
| `createdAt` | Date | Auto | Mongoose `timestamps: true` | Submission timestamp |
| `updatedAt` | Date | Auto | Mongoose `timestamps: true` | Last modified timestamp |

**Recommended Indexes:**
- `{ status: 1, createdAt: -1 }`
- `{ nextFollowUpAt: 1 }`
- `{ email: 1 }`
- Text index on `{ fullName: "text", email: "text", primaryTechnology: "text", secondarySkills: "text", currentLocation: "text" }`

---

### 20.2 `Inquiries` Collection (`inquiries`)
| Field Name | Type | Required | Default / Constraints | Description |
| :--- | :--- | :---: | :--- | :--- |
| `_id` | ObjectId | Auto | Primary Key | Unique inquiry identifier |
| `fullName` | String | Yes | Trimmed, max 100 | Enquirer full name |
| `email` | String | Yes | Lowercase, trimmed, indexed | Enquirer email |
| `phone` | String | Yes | Trimmed, max 25 | Contact phone number |
| `experience` | String | Yes | Trimmed, max 100 | Experience bracket or summary |
| `serviceRequired` | String | Yes | Enum (8 core services + General Consultation) | Requested service category |
| `message` | String | Yes | Min 10, max 2000 | Inquiry details |
| `status` | String | Yes | Enum: `New`, `Under Review`, `Contacted`, `Assistance in Progress`, `Closed`; default `New`; indexed | Current inquiry status |
| `statusHistory` | [Embedded Object] | No | `[{ status, changedBy (ObjectId ref Admins), changedAt }]` | Audit trail of status transitions |
| `internalNotes` | [Embedded Object] | No | `[{ _id, note, createdBy (ObjectId ref Admins), createdByName, createdAt }]` | Admin-only notes |
| `nextFollowUpAt` | Date | No | Indexed | Scheduled follow-up date/time |
| `followUpNote` | String | No | Max 500 | Brief reminder for next follow-up |
| `createdAt` | Date | Auto | Mongoose `timestamps: true` | Submission timestamp |
| `updatedAt` | Date | Auto | Mongoose `timestamps: true` | Last modified timestamp |

**Recommended Indexes:**
- `{ status: 1, createdAt: -1 }`
- `{ serviceRequired: 1, createdAt: -1 }`
- `{ nextFollowUpAt: 1 }`
- Text index on `{ fullName: "text", email: "text", phone: "text", message: "text" }`

---

### 20.3 `Admins` Collection (`admins`)
| Field Name | Type | Required | Default / Constraints | Description |
| :--- | :--- | :---: | :--- | :--- |
| `_id` | ObjectId | Auto | Primary Key | Unique admin identifier |
| `name` | String | Yes | Trimmed, max 80 | Admin display name (shown on notes) |
| `email` | String | Yes | Unique, lowercase, trimmed | Login email |
| `passwordHash` | String | Yes | `select: false` in Mongoose queries | Bcrypt/Argon2 password hash |
| `role` | String | Yes | Enum: `admin`, `super_admin`; default `admin` | Role-based access control |
| `isActive` | Boolean | Yes | `true` | Allows disabling an admin without deleting audit history |
| `lastLoginAt` | Date | No | Updated on successful login | Security audit timestamp |
| `createdAt` | Date | Auto | Mongoose `timestamps: true` | Account creation timestamp |
| `updatedAt` | Date | Auto | Mongoose `timestamps: true` | Last update timestamp |

### 20.4 Collection Relationships
- **Admins → Candidates (`1 : N` audit reference):** `Candidates.statusHistory[].changedBy` and `Candidates.internalNotes[].createdBy` reference `Admins._id`.
- **Admins → Inquiries (`1 : N` audit reference):** `Inquiries.statusHistory[].changedBy` and `Inquiries.internalNotes[].createdBy` reference `Admins._id`.
- Note: Candidate and Inquiry records are intentionally decoupled (an individual may submit a General Inquiry first and a Candidate Profile later without mandatory login/account creation). Admins can search by email across both views.

---

## 21. API Specifications

Base URL: `/api` | Content-Type: `application/json` (except `POST /api/candidates` which uses `multipart/form-data`).

### 21.1 Standard Error Format
All errors return consistent JSON:
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Please correct the highlighted fields.",
    "details": [
      { "field": "email", "message": "Valid email address is required." }
    ]
  }
}
```

### 21.2 Public Endpoints

#### `GET /api/health`
- **Purpose:** Render uptime & DB health check.
- **Response (`200`):** `{ "success": true, "status": "ok", "timestamp": "..." }`

#### `POST /api/inquiries`
- **Auth:** Public (Rate-limited).
- **Body (`application/json`):** `fullName`, `email`, `phone`, `experience`, `serviceRequired`, `message`.
- **Behavior:** Validates & sanitizes inputs, inserts Inquiry with `status: "New"`, triggers async admin & user emails.
- **Response (`201`):** `{ "success": true, "message": "Inquiry submitted successfully.", "data": { "id": "...", "status": "New", "createdAt": "..." } }`
- **Errors:** `400` validation error, `429` rate limit exceeded.

#### `POST /api/candidates`
- **Auth:** Public (Rate-limited).
- **Body (`multipart/form-data`):** Form fields (`fullName`, `email`, `phone`, `currentLocation`, `primaryTechnology`, `secondarySkills`, `totalExperience`, `employmentStatus`, `workAuthorization`, `linkedinUrl`, `message`, `consentToReview`, `consentToShare`) + file field `resume`.
- **Behavior:**
  1. Validates `consentToReview === true`.
  2. Validates file size <= 5 MB, extension `.pdf`/`.docx`, MIME type, and file magic bytes.
  3. Uploads file to private Cloudinary/object storage (`authenticated`/`private`).
  4. Saves Candidate record in MongoDB with `status: "New"` and private `resume.publicId` metadata.
  5. Triggers async admin & candidate emails.
- **Response (`201`):** `{ "success": true, "message": "Profile submitted successfully.", "data": { "id": "...", "status": "New", "consentToShare": false, "createdAt": "..." } }`
- **Errors:** `400` validation error / missing consent, `413` file too large (> 5 MB), `415` unsupported media type, `429` rate limit exceeded.

### 21.3 Authentication Endpoints

#### `POST /api/auth/login`
- **Auth:** Public (Strict brute-force rate-limited).
- **Body:** `{ "email": "...", "password": "..." }`
- **Behavior:** Verifies `email` against active `Admins`, compares password hash in constant time, updates `lastLoginAt`, issues signed JWT in an `HttpOnly`, `Secure` (in production), `SameSite=None` (or `Strict`/`Lax` if same-site) cookie (or Bearer token if header auth is chosen—`HttpOnly` cookie preferred).
- **Response (`200`):** `{ "success": true, "data": { "admin": { "id": "...", "name": "...", "email": "...", "role": "admin" } } }`
- **Errors:** `401` invalid credentials, `403` account inactive, `429` too many login attempts.

#### `POST /api/auth/logout`
- **Auth:** Admin (or clears auth cookie cleanly).
- **Response (`200`):** `{ "success": true, "message": "Logged out successfully." }`

#### `GET /api/auth/me`
- **Auth:** Admin (`requireAdmin` middleware).
- **Response (`200`):** Current authenticated admin profile `{ id, name, email, role }`.

### 21.4 Admin Endpoints (All Protected by `requireAdmin` Middleware)

#### `GET /api/admin/stats`
- **Purpose:** Powers Dashboard Overview KPI cards.
- **Response (`200`):**
  ```json
  {
    "success": true,
    "data": {
      "totalCandidates": 42,
      "totalInquiries": 28,
      "newInquiries": 5,
      "newCandidates": 4,
      "profilesUnderReview": 9,
      "assistanceInProgress": 11,
      "overdueFollowUps": 2
    }
  }
  ```

#### `GET /api/admin/inquiries`
- **Query Params:** `page` (default `1`), `limit` (default `20`, max `100`), `status`, `serviceRequired`, `search`, `sort` (`newest`, `oldest`, `followUp`).
- **Response (`200`):** Paginated list of inquiries + pagination metadata `{ items, total, page, totalPages }`.

#### `GET /api/admin/inquiries/:id`
- **Response (`200`):** Full inquiry document including `internalNotes` and `statusHistory`.

#### `PATCH /api/admin/inquiries/:id/status`
- **Body:** `{ "status": "Under Review" }` (must be one of the 5 allowed enum values).
- **Behavior:** Updates `status`, appends entry to `statusHistory` with `req.admin.id`.
- **Response (`200`):** Updated inquiry record.

#### `POST /api/admin/inquiries/:id/notes`
- **Body:** `{ "note": "Spoke with candidate about interview prep schedule." }`
- **Behavior:** Appends internal note with admin ID, admin name, and timestamp.
- **Response (`201`):** Updated `internalNotes` array.

#### `PATCH /api/admin/inquiries/:id/follow-up`
- **Body:** `{ "nextFollowUpAt": "2026-12-02T15:00:00.000Z", "followUpNote": "Send resume prep checklist" }` (nullable to clear).
- **Response (`200`):** Updated inquiry record.

#### `GET /api/admin/candidates`
- **Query Params:** `page`, `limit`, `status`, `consentToShare` (`true` | `false`), `employmentStatus`, `search`, `sort`.
- **Response (`200`):** Paginated list of candidates (excluding raw storage secrets, returning safe `resume` display metadata) + pagination metadata.

#### `GET /api/admin/candidates/:id`
- **Response (`200`):** Full candidate record including `internalNotes` and `statusHistory`.

#### `PATCH /api/admin/candidates/:id/status`
- **Body:** `{ "status": "Contacted" }`
- **Behavior:** Validates enum, updates `status`, logs `statusHistory`.
- **Response (`200`):** Updated candidate record.

#### `POST /api/admin/candidates/:id/notes`
- **Body:** `{ "note": "Reviewed resume; strong AWS experience, needs metrics." }`
- **Response (`201`):** Updated `internalNotes` array.

#### `PATCH /api/admin/candidates/:id/follow-up`
- **Body:** `{ "nextFollowUpAt": "...", "followUpNote": "..." }`
- **Response (`200`):** Updated candidate record.

#### `GET /api/admin/candidates/:id/resume`
- **Purpose:** Secure, audited access to a candidate's private resume.
- **Behavior:** Verifies admin JWT, checks candidate exists, generates a **short-lived signed URL** (e.g., 60–120 seconds TTL) or streams the file directly with `Content-Disposition: attachment; filename="..."` and `Cache-Control: no-store`. Logs access event.
- **Response (`200`):** `{ "success": true, "data": { "signedUrl": "...", "expiresInSeconds": 120, "filename": "..." } }` or binary stream with `X-Content-Type-Options: nosniff`.

#### `DELETE /api/admin/candidates/:id` & `DELETE /api/admin/inquiries/:id`
- **Purpose:** Execute verified user privacy/data deletion requests.
- **Behavior:** For candidates, deletes the private resume asset from Cloudinary/object storage first (or flags orphaned cleanup on error) and permanently removes the MongoDB document.
- **Response (`200`):** `{ "success": true, "message": "Record permanently deleted." }`

---

## 22. Security and Privacy Requirements

1. **Admin Authentication:**
   - Passwords hashed with `bcrypt` (cost factor >= 12) or `argon2id`.
   - JWT signed with strong `>= 256-bit` `JWT_SECRET` stored exclusively in environment variables; reasonable expiration (e.g., `8h` or `12h`).
   - Preferred cookie transport: `HttpOnly`, `Secure` (HTTPS), `SameSite` configured cleanly for cross-origin Vercel ↔ Render or reverse-proxied domain.
   - No hardcoded default admin passwords in source code; initial admin provisioned via a dedicated one-time CLI seed script reading environment variables.
2. **Server-Side Authorization:**
   - Every `/api/admin/*` route must execute `requireAdmin` middleware verifying signature, token expiry, and `admin.isActive === true` in MongoDB.
   - Never rely solely on frontend route hiding.
3. **Input Validation & Sanitization:**
   - Strict schema validation (`zod` or `express-validator` / `joi`) on all request bodies, query params, and `:id` MongoDB ObjectIds.
   - Reject unknown/unexpected fields (allowlist approach) and sanitize against NoSQL operator injection (`$gt`, `$ne`, etc.) and XSS in stored notes/messages.
4. **Rate Limiting & Abuse Protection:**
   - `POST /api/auth/login`: max 5–10 failed attempts per 15 minutes per IP.
   - `POST /api/candidates` & `POST /api/inquiries`: max 5–10 submissions per hour per IP + optional honeypot field to block automated bot spam cleanly.
   - General API rate limiter across `/api/*` + `helmet()` security headers.
5. **Secure File Upload Validation:**
   - Enforce `5 MB` limit at multipart parser (`multer`) level.
   - Verify extension (`.pdf`, `.docx`), MIME type, **and binary magic bytes** (`%PDF-` / ZIP header + DOCX content check).
   - Strip unsafe characters from original filenames before storing display metadata; use generated UUID/ObjectId keys in private storage.
6. **Private Resume Storage:**
   - Store assets as `authenticated`/`private` (not public CDN URLs).
   - Short-lived signed URLs (<= 120 seconds) or authenticated proxy streaming with `X-Content-Type-Options: nosniff` and `Cache-Control: no-store`.
7. **Environment Variables & Secrets:**
   - `.env` files strictly excluded in `.gitignore`.
   - Separate credentials for development vs. production (Vercel & Render dashboards).
8. **HTTPS & Transport Security:**
   - All production traffic served over HTTPS (enforced by Vercel and Render); HSTS enabled.
9. **Consent-Based Candidate Profile Sharing:**
   - `consentToReview` required; `consentToShare` strictly separate, optional, and defaulted to `false`.
   - Admin Dashboard visibly flags `Review Only` vs. `Sharing Consented` so staff never share a non-consented profile.
10. **Privacy & Data Deletion Requests:**
    - Privacy Policy provides a clear email process for US users to request data access, correction, or deletion.
    - Admins use the verified `DELETE` endpoint to remove both database records and private cloud resume files.
11. **Backup and Recovery Strategy:**
    - Enable MongoDB Atlas automated continuous/daily snapshots with point-in-time recovery.
    - Store private resume backups/versioning according to storage provider retention policy and test restoration procedures quarterly.

---

## 23. Non-Functional Requirements

| Category | Requirement |
| :--- | :--- |
| **Performance** | Initial public bundle split by route (`React.lazy` for `/admin/*` so public visitors never download dashboard code). Target LCP < 2.5s, CLS < 0.1, API p95 response < 400ms (excluding external file upload transfer). |
| **Scalability** | Stateless Express API compatible with horizontal/instance scaling on Render; server-side pagination on all admin lists (`limit <= 100`). |
| **Availability** | Target >= 99.5% uptime; graceful cold-start handling on Render (loading states + retry feedback if backend wakes from sleep on lower tiers). |
| **Accessibility** | Semantic HTML landmarks (`header`, `main`, `nav`, `footer`), full keyboard navigation, visible focus outlines, proper form `<label>` associations, `aria-live` status announcements, and full `prefers-reduced-motion` support. |
| **Browser & Device Compatibility** | Latest 2 versions of Chrome, Edge, Firefox, Safari (desktop + iOS/Android mobile browsers); tested at 375px, 768px, 1024px, and 1440px viewports. |
| **Maintainability** | Modular component/service separation, ESLint + Prettier formatting, clean `.env.example` templates, and structured API error logging without leaking stack traces in production. |

---

## 24. SEO Requirements

- **Per-Page Metadata:** Dynamic `<title>` and `<meta name="description">` per public route (e.g., via `react-helmet-async` or React 19 metadata), tailored to US IT career support keywords without misleading claims.
- **Open Graph & Social Tags:** `og:title`, `og:description`, `og:type`, `og:url`, and branded social preview image (`og:image`).
- **Semantic Heading Hierarchy:** Exactly one `<h1>` per page, followed sequentially by `<h2>` and `<h3>`.
- **Admin Exclusion:** `/admin` and `/admin/*` routes must include `<meta name="robots" content="noindex, nofollow" />` and be excluded in `robots.txt` and `sitemap.xml`.
- **Technical SEO Files:**
  - `public/robots.txt` allowing public pages and disallowing `/admin`.
  - `public/sitemap.xml` listing all 8 public routes.
  - Canonical URL tags for all public pages.
- **Structured Data (JSON-LD):** `Organization` / `ProfessionalService` schema on Home with `areaServed: "US"` (strictly truthful—no fake aggregate ratings or fabricated review counts).

---

## 25. Development Roadmap

| Phase | Milestone | Key Deliverables |
| :---: | :--- | :--- |
| **Phase 1** | **Foundation & Design System** | Monorepo/client-server setup, Tailwind theme tokens (navy/blue palette + Inter font), shared UI primitives, Express boilerplate, MongoDB Atlas connection, environment templates. |
| **Phase 2** | **Backend Core & Security** | Mongoose schemas (`Candidates`, `Inquiries`, `Admins`), `POST /api/candidates` with magic-byte PDF/DOCX validation + private Cloudinary upload, `POST /api/inquiries`, rate limiting, Nodemailer integration, admin seed script. |
| **Phase 3** | **Public Website & Animations** | All 8 public pages, hero showcase, animated career journey, interactive 8-service showcase, Candidate Profile Form, General Inquiry Form, WhatsApp integration, `prefers-reduced-motion` QA. |
| **Phase 4** | **Private Admin Dashboard** | Admin login/auth middleware, Dashboard KPIs, Candidate & Inquiry tables with search/filters, detail drawers, secure resume signed-URL/stream access, status workflow, notes, follow-up tracking, deletion support. |
| **Phase 5** | **QA, Hardening & Deployment** | Cross-browser/mobile QA, accessibility & Lighthouse audits, security verification (auth bypass, invalid file upload tests), Vercel (frontend) & Render (backend) production deployment + smoke tests. |

---

## 26. MVP Scope

### Included in MVP (v1.0)
- All 8 public marketing/legal pages + responsive navigation & footer.
- Full animation suite with `prefers-reduced-motion` fallback.
- Candidate Profile Submission Form with PDF/DOCX <= 5 MB private upload and dual consent checkboxes.
- General Inquiry Form with service pre-selection.
- Automated email alerts (admin) and confirmations (user) + WhatsApp click-to-chat.
- Protected Admin Dashboard (`/admin/*`) with login, 5 KPI metrics, candidate/inquiry tables, search/filter, 5-stage status workflow, internal notes, follow-up date tracking, secure resume download/view, and record deletion.
- Production deployment on Vercel + Render + MongoDB Atlas + private Cloudinary.

### Explicitly Excluded from MVP (Deferred to Future Phases)
- Candidate self-service login/portal.
- Online payment processing / Stripe checkout.
- Automated job scraping or third-party ATS/job-board API sync.
- Multi-tenant agency features or external recruiter login portals.
- Built-in live chat widget (replaced cleanly by WhatsApp click-to-chat + contact form).

---

## 27. Future Enhancements

1. **Candidate Self-Service Portal:** Optional magic-link login allowing candidates to check their live status (`Under Review`, `Interview Prep Scheduled`) and upload updated resume versions.
2. **Automated Follow-Up Reminders:** Daily scheduled digest emailing admins about overdue or same-day `nextFollowUpAt` tasks.
3. **Calendar Scheduling Integration:** Embedded Calendly/Cal.com booking flow for confirmed consultation and mock-interview slots.
4. **Online Invoicing / Retainer Checkout:** Stripe integration for standardized service packages (e.g., Resume Enhancement package, Mock Interview Pack) if fixed-tier pricing is introduced later.
5. **Resource Library / Career Blog:** US IT interview guides, ATS formatting checklists, and tech market insights for organic SEO growth.
6. **Audit Log Viewer & CSV Export:** Export filtered candidate/inquiry summaries (respecting consent rules) and view full admin action logs.

---

## 28. Acceptance Criteria

### 28.1 Public Website & Brand Compliance
- [ ] Homepage displays the exact headline `"Your Next Big Career Move Starts Here."`, exact supporting copy, both CTA buttons, and all 6 stages of the animated career journey.
- [ ] All 8 Core Services appear on `/services` (and summarized on `/`) with accurate purpose, features, benefits, and UX details.
- [ ] Zero false claims anywhere in UI copy, metadata, or sample cards (no fabricated Fortune 500 partnerships, placements, testimonials, job openings, or job guarantees).
- [ ] Enabling OS `prefers-reduced-motion: reduce` disables continuous floating/parallax/stagger animations cleanly.

### 28.2 Forms, Files & Notifications
- [ ] Submitting `/submit-profile` without `consentToReview` checked is blocked both in UI and by `POST /api/candidates` (`400`).
- [ ] `consentToShare` defaults to unchecked (`false`) and is persisted accurately when checked or unchecked.
- [ ] Uploading `.txt`, `.doc`, `.exe`, spoofed `.pdf` (invalid magic bytes), or files > 5 MB is rejected cleanly by the server.
- [ ] Valid PDF/DOCX uploads are stored privately; pasting any stored metadata into an unauthenticated browser never exposes the resume file.
- [ ] Both `POST /api/candidates` and `POST /api/inquiries` trigger admin alert emails and user confirmation emails without failing the DB save if email delivery has a transient error.

### 28.3 Admin Dashboard & Security
- [ ] Unauthenticated requests to `/admin/*` UI redirect to `/admin/login`; unauthenticated requests to any `/api/admin/*` endpoint return `401`.
- [ ] Dashboard overview displays accurate live counts for Total Candidates, Total Inquiries, New Inquiries, Profiles Under Review, and Assistance in Progress.
- [ ] Admins can search, filter, change status (`New → Under Review → Contacted → Assistance in Progress → Closed`), add internal notes, set follow-up dates, and securely download/view candidate resumes.
- [ ] Deleting a candidate record from the Admin Dashboard removes both the MongoDB document and the private cloud resume file.

---

## 29. Business Rules and Restrictions

1. **Strict Truthfulness Rule:** Never display fabricated statistics (e.g., "500+ placements"), invented client testimonials, company partner logos, fake active job listings, or employment guarantees.
2. **Fortune 500 Reference Rule:** Fortune 500 companies may only be mentioned as an *aspirational category of potential opportunities* IT professionals may aim toward—never as partners, clients, or guaranteed destinations.
3. **Identity Restriction:** All copy must reinforce that the team is an **independent freelance IT career support and recruitment assistance team**—never a software development company, IT services firm, employer, or conventional staffing agency.
4. **USA-Only Market Rule:** All phone formatting examples, location guidance, legal disclosures, and service descriptions must target the United States IT market.
5. **Consent Enforcement Rule:** A candidate's resume or profile data must **never** be shared with any external recruitment contact unless `consentToShare` is explicitly `true` (or subsequent written consent is documented in internal notes).
6. **Privacy-First File Rule:** Resumes are confidential career documents; they must never be placed in public cloud buckets, public `/uploads` Express static folders, or unauthenticated links.
7. **Admin-Only Operational Access:** No public registration endpoint (`/api/auth/register`) may be exposed on the live website; admin accounts must be provisioned securely by authorized operators.
