# Development Plan — Independent IT Career Support

> **Status:** Updated for **Zero-Budget Learning Strategy (`$0`)** — Original phased architecture preserved, with Cloudinary and SMTP made **optional** and private local resume storage + console notifications configured as free defaults.  
> **Primary Inputs Reviewed:**
> - [PRD.md](./PRD.md)
> - [design preference/DESIGN_GUIDELINES.md](./design%20preference/DESIGN_GUIDELINES.md)
> - Google Stitch Design Exports inside [design preference/](./design%20preference/) (`executive_career_engineering/DESIGN.md`, `independent_it_career_support/DESIGN.md`, and 10 screen exports with `code.html` + `screen.png`)

---

## Executive Summary

This document defines the end-to-end engineering plan for **Independent IT Career Support**, operated as a **zero-budget (`$0`) full-stack learning project** with a public website and private Admin Operations Portal.

- **Public Website (`/`, `/services`, `/about`, `/how-it-works`, `/submit-profile`, `/contact`, `/privacy-policy`, `/terms-and-conditions`):** Built in React + Vite + Tailwind CSS + Lucide React, following the visual craft, navy/blue palette, glassmorphic cards, and motion patterns from the Google Stitch exports while strictly enforcing `PRD.md` truthfulness rules and required form/service specifications.
- **Private Admin Portal (`/admin/login`, `/admin`, `/admin/candidates`, `/admin/inquiries`):** Protected SPA section backed by Express.js, JWT `HttpOnly` cookie auth, CSRF defense, **MongoDB Atlas M0 Free**, **private local resume storage (`server/private-uploads/resumes/`, with optional Cloudinary)**, and **PII-free console notification logging (with optional SMTP/Nodemailer)**.

> **Important Zero-Budget Notice:** Local private storage is intended for local learning/testing with dummy PDF/DOCX files only (Render Free uses an ephemeral filesystem). Never upload real candidate documents or personal data in learning mode.

---

## 1. Frontend Architecture

### 1.1 Tech Stack & Build Setup
- **Framework:** React 18/19 + Vite (`client/`)
- **Routing:** `react-router-dom` v6/v7 with route-based code splitting (`React.lazy` + `Suspense`) so public visitors never download Admin Dashboard bundles.
- **Styling:** Tailwind CSS configured with both the 7 canonical PRD brand hex tokens (`#102A43`, `#0B1F33`, `#183B56`, `#2F80ED`, `#EAF3FC`, `#FFFFFF`, `#F5F8FC`) and harmonized Stitch surface tokens (`surface`, `surface-container-low/high/highest`, `on-surface`, `primary-container`, `on-tertiary-container`) plus `'Inter'` typography (`@fontsource/inter` or Google Fonts).
- **Icons:** `lucide-react` (`strokeWidth={1.75}`) replacing Stitch HTML `<span class="material-symbols-outlined">` icons.
- **State & Data Layer:**
  - **Auth State:** `AuthContext` backed by `GET /api/auth/me` on protected routes (no sensitive tokens in `localStorage`).
  - **Server State / API Client:** Typed `fetch` wrapper (`src/lib/apiClient.js`) with `credentials: 'include'`, centralized error parsing (`VALIDATION_ERROR`, `401`, `413`, `415`, `429`), and abort-controller support for admin searches.
  - **Form Management:** Controlled React state (or `react-hook-form` + `zod` schema validation matching backend schemas) with accessible inline errors and upload progress state.

### 1.2 Proposed `client/` Directory Structure
```text
client/
├── index.html                    # Inter font, base title, viewport, favicon
├── package.json
├── tailwind.config.js            # PRD + Stitch design tokens & keyframes
├── vercel.json                   # SPA rewrite fallback -> /index.html
├── public/
│   ├── robots.txt                # Disallow /admin
│   └── sitemap.xml               # Public 8 routes
└── src/
    ├── main.jsx
    ├── App.jsx                   # Router, ScrollToTop, RouteTransition, AuthProvider
    ├── index.css                 # Tailwind directives, base-8 vars, prefers-reduced-motion
    ├── assets/                   # Local SVG brand mark, custom illustrations (zero external hotlinks)
    ├── config/
    │   └── constants.js          # 8 Core Services, status enum, tech options, US options
    ├── context/
    │   └── AuthContext.jsx       # Admin session check, login(), logout()
    ├── hooks/
    │   ├── useReducedMotion.js   # Listens to prefers-reduced-motion media query
    │   ├── useInView.js          # Reusable IntersectionObserver hook for scroll reveals
    │   └── useDocumentMeta.js    # Per-route title, meta description, OG, noindex for /admin
    ├── lib/
    │   ├── apiClient.js          # Base fetch + XHR/upload progress helper for multipart resume
    │   └── whatsapp.js           # Builds safe https://wa.me/<number>?text=... links
    ├── components/
    │   ├── layout/               # PublicLayout, Navbar, MobileDrawer, Footer, AdminLayout, AdminSidebar
    │   ├── motion/               # RevealOnScroll, StaggerGroup, PageTransition, CareerJourneyTimeline
    │   ├── ui/                   # Button, Badge, StatusPill, Card, Modal, Drawer, Toast, Spinner, EmptyState
    │   ├── forms/                # FormField, SelectField, ResumeDropzone, ConsentCheckboxes
    │   └── home/                 # HeroShowcase, FloatingProfileCard, AnimatedResumeMockup, TechStackUniverse, FaqAccordion
    └── pages/
        ├── public/               # HomePage, ServicesPage, AboutPage, HowItWorksPage, SubmitProfilePage, ContactPage, PrivacyPolicyPage, TermsPage, NotFoundPage
        └── admin/                # AdminLoginPage, AdminOverviewPage, AdminCandidatesPage, AdminInquiriesPage
```

---

## 2. Backend Architecture

### 2.1 Layered Express Structure (`server/`)
A modular MVC/Service-oriented Express.js REST API so validation, storage, database persistence, and email delivery stay cleanly decoupled and testable.

```text
server/
├── package.json
├── .env.example
├── src/
│   ├── server.js                 # Entry point: connect DB, start HTTP server, graceful shutdown
│   ├── app.js                    # Express app: helmet, cors, cookieParser, rateLimit, routes, errorHandler
│   ├── config/
│   │   ├── env.js                # Startup env validation (fail-fast if required secrets missing)
│   │   ├── db.js                 # MongoDB Atlas Mongoose connection + retry/event logging
│   │   └── cloudinary.js         # Cloudinary v2 SDK config (private/authenticated upload)
│   ├── middleware/
│   │   ├── authMiddleware.js     # requireAdmin: verifies HttpOnly JWT cookie + admin.isActive
│   │   ├── rateLimiters.js       # loginLimiter, submissionLimiter, globalApiLimiter
│   │   ├── uploadMiddleware.js   # Multer memoryStorage (5 MB limit) + MIME/ext pre-filter
│   │   ├── validateRequest.js    # Zod request body/query/ObjectId validator middleware
│   │   └── errorHandler.js       # Normalized JSON error responses (no stack leaks in prod)
│   ├── models/
│   │   ├── Candidate.js
│   │   ├── Inquiry.js
│   │   └── Admin.js
│   ├── validators/
│   │   ├── candidateValidator.js # Zod schemas for POST /candidates + status/note/followUp
│   │   ├── inquiryValidator.js   # Zod schemas for POST /inquiries + status/note/followUp
│   │   └── authValidator.js      # Zod schema for POST /auth/login
│   ├── services/
│   │   ├── storageService.js     # Magic-byte PDF/DOCX inspection + Cloudinary private upload/signed URL/delete
│   │   ├── emailService.js       # Nodemailer transport + HTML/text templates (non-blocking dispatch)
│   │   └── statsService.js       # MongoDB aggregation for Admin Dashboard KPIs
│   ├── controllers/
│   │   ├── authController.js     # login, logout, me
│   │   ├── candidateController.js# createCandidate + admin list/detail/status/notes/followUp/resume/delete
│   │   ├── inquiryController.js  # createInquiry + admin list/detail/status/notes/followUp/delete
│   │   └── adminController.js    # getDashboardStats, recent activity
│   ├── routes/
│   │   ├── healthRoutes.js
│   │   ├── authRoutes.js
│   │   ├── publicRoutes.js       # POST /candidates, POST /inquiries
│   │   └── adminRoutes.js        # Protected /api/admin/* endpoints
│   ├── scripts/
│   │   └── seedAdmin.js          # Idempotent CLI script to seed initial admin from env vars
│   └── utils/
│       ├── constants.js          # Shared enums (STATUSES, SERVICES, EMPLOYMENT_STATUSES)
│       ├── fileMagicBytes.js     # Binary signature checker for %PDF- and DOCX ZIP/word/document.xml
│       └── sanitize.js           # Safe filename + regex-escape for Mongo search queries
└── tests/                        # Supertest + Vitest/Jest integration & unit tests
```

---

## 3. Database Structure (MongoDB Atlas + Mongoose)

### 3.1 `Candidates` Collection (`candidates`)
- **Identity & Contact:** `fullName` (String, req), `email` (String, req, lowercase, indexed), `phone` (String, req), `currentLocation` (String, req).
- **Technical Profile:** `primaryTechnology` (String, req, indexed), `secondarySkills` (`[String]`, req), `totalExperience` (String/Number, req), `employmentStatus` (String enum, req), `workAuthorization` (String, optional), `linkedinUrl` (String, optional), `message` (String, optional).
- **Private Resume Metadata (Embedded Object):** `resume: { publicId, resourceType, deliveryType, originalFilename, mimeType, fileSizeBytes, storageProvider, uploadedAt }`. **No permanent public URL is ever stored or returned.**
- **Explicit Consent Audit:** `consentToReview` (Boolean, required `true`), `consentToShare` (Boolean, default `false`), `consentRecordedAt` (Date).
- **Pipeline & Operations:** `status` (Enum: `New`, `Under Review`, `Contacted`, `Assistance in Progress`, `Closed`; default `New`), `statusHistory: [{ status, changedBy: ObjectId->Admins, changedAt }]`, `internalNotes: [{ note, createdBy: ObjectId->Admins, createdByName, createdAt }]`, `nextFollowUpAt` (Date, indexed), `followUpNote` (String), `timestamps: true`.
- **Indexes:** `{ status: 1, createdAt: -1 }`, `{ nextFollowUpAt: 1 }`, `{ email: 1 }`, and text index on `{ fullName, email, primaryTechnology, secondarySkills, currentLocation }`.

### 3.2 `Inquiries` Collection (`inquiries`)
- **Contact & Request:** `fullName` (String, req), `email` (String, req, lowercase, indexed), `phone` (String, req), `experience` (String, req), `serviceRequired` (String enum of the 8 Core Services + `"General Consultation / Not Sure Yet"`, req), `message` (String, req).
- **Pipeline & Operations:** `status` (same 5-stage enum, default `New`), `statusHistory`, `internalNotes`, `nextFollowUpAt`, `followUpNote`, `timestamps: true`.
- **Indexes:** `{ status: 1, createdAt: -1 }`, `{ serviceRequired: 1, createdAt: -1 }`, `{ nextFollowUpAt: 1 }`, text index on `{ fullName, email, phone, message }`.

### 3.3 `Admins` Collection (`admins`)
- **Fields:** `name` (String, req), `email` (String, req, unique, lowercase), `passwordHash` (String, req, `select: false`), `role` (Enum `admin` | `super_admin`, default `admin`), `isActive` (Boolean, default `true`), `lastLoginAt` (Date), `timestamps: true`.
- **Relationships:** `Candidates` and `Inquiries` audit arrays (`statusHistory.changedBy`, `internalNotes.createdBy`) reference `Admins._id`.

---

## 4. Required Dependencies

> **Note:** Exact versions should be locked cleanly in `client/package.json` and `server/package.json` during setup (not blindly relying on pre-existing `node_modules`).

### 4.1 Frontend (`client/package.json`)
| Package | Purpose |
| :--- | :--- |
| `react`, `react-dom` | Core UI library |
| `react-router-dom` | Client-side routing + protected admin routes |
| `lucide-react` | Stroke iconography (`1.75px`) replacing Material Symbols |
| `tailwindcss`, `postcss`, `autoprefixer` (or `@tailwindcss/vite`) | Utility styling & design tokens |
| `@fontsource/inter` (or Google Fonts link) | Reliable self-hosted `Inter` typography |
| `zod` | Client-side schema validation mirroring backend rules |
| `framer-motion` *(optional—see Section 7)* | Complex shared layout/timeline animations (or pure CSS + `IntersectionObserver` to keep bundle minimal) |
| `vite`, `@vitejs/plugin-react`, `eslint` | Dev server, bundler, linting |

### 4.2 Backend (`server/package.json`)
| Package | Purpose |
| :--- | :--- |
| `express` | REST API server |
| `mongoose` | MongoDB Atlas ODM & schema/index management |
| `dotenv` | Local `.env` loading |
| `cors`, `helmet`, `cookie-parser` | Origin control, security headers, `HttpOnly` cookie parsing |
| `express-rate-limit` | Brute-force login & public form spam throttling |
| `zod` | Strict schema validation & unknown-field stripping |
| `bcryptjs` | Password hashing (cost factor >= 12) |
| `jsonwebtoken` | Admin session token signing/verification |
| `multer` | Multipart form-data parsing (`memoryStorage`, 5 MB limit) |
| `cloudinary` *(optional)* | Optional private/authenticated cloud resume upload/signed URL/delete when credentials are provided (defaults to private local disk when unset) |
| `nodemailer` *(optional)* | Optional SMTP transactional emails (defaults to PII-free `[dev-notify]` console logging when unset) |
| `adm-zip` (or native `zlib`/buffer signature check) | Inspect `.docx` ZIP contents (`[Content_Types].xml`, `word/document.xml`) to verify genuine DOCX files |
| `morgan` | HTTP request logging (privacy-safe—no request bodies/PII) |
| `vitest` / `jest` + `supertest` (dev) | Automated API & security integration tests |

---

## 5. Website Page Structure

All 9 pages from `PRD.md` mapped cleanly to the Google Stitch designs:

| Route | Page | Stitch Reference | Key Sections & Functionality |
| :--- | :--- | :--- | :--- |
| `/` | **Home** | `home_premium_motion_experience` | Hero (`"Your Next Big Career Move Starts Here."`, 2 CTAs, animated resume mockup, floating sample profile card & tech badges), 6-stage Animated Career Journey, 8 Core Services grid, Interactive Tech Stack filter grid, Aspirational Fortune 500 framing (with non-partnership disclaimer), Why Choose Us (6 pillars), How It Works summary, FAQ accordion, Dark CTA band |
| `/services` | **Our Services** | `our_services` | Editorial hero with quick-jump service pills (`01`–`08`), 2-col detailed cards for all **8 Core Services** (Purpose, Key Benefits, What's Included, UX summary, `"Inquire About This Service"` CTA pre-filling `/contact?service=...`), US support pillars, Consultation CTA |
| `/about` | **About Our Team** | `about_our_team` | Editorial intro, dark `"Clear Role & Scope"` card (explicitly stating NOT a software company, IT services company, employer, or staffing agency), Direct Support workflow SVG, 5-pillar approach Bento grid, Core Values & Honest Expectations (no guaranteed placements) |
| `/how-it-works` | **How It Works** | `how_it_works` | Process overview hero + Support Velocity SVG card, interactive milestone pills, vertical timeline reconciling Stitch's 5 intake steps with `PRD.md`'s 6-stage career journey (`IT Professional → Profile Enhancement → Opportunity Matching → Recruitment Connections → Interview Preparation → Career Growth`), FAQs, CTA banner |
| `/submit-profile` | **Submit Your Profile** | `submit_your_profile` | Intake header + `"What Happens Next"` card, 3-section Candidate Profile Form (Contact & Location, Technical Profile & Experience, Resume Upload PDF/DOCX <= 5 MB & Career Goals), Required Review Consent + Separate Optional Share Consent, inline confirmation screen |
| `/contact` | **Contact Us** | `contact_us` | Support hours header, General Inquiry Form (`Full Name`, `Email`, `Phone`, `Experience`, `Service Required`, `Message`), dark `"Reach Our Team Directly"` panel (Email + WhatsApp click-to-chat), US support expectations |
| `/privacy-policy` | **Privacy Policy** | Reuses `independent_it_career_support` legal layout | Data collected, consent-only sharing rule, private resume storage, retention & US deletion request instructions |
| `/terms-and-conditions` | **Terms & Conditions** | Reuses `independent_it_career_support` legal layout | Advisory scope, explicit no-job-guarantee disclaimer, user accuracy obligation, IP & acceptable use |
| `/admin/login` | **Admin Login** | `admin_login` | Centered `440px` card, email/password, password visibility toggle, inline alert banner, `noindex, nofollow` |
| `/admin` | **Admin Overview** | `admin_dashboard_overview` | Fixed sidebar (`w-64`), topbar search, 5 live KPI cards (`Total Candidates`, `Total Inquiries`, `New Inquiries`, `Profiles Under Review`, `Assistance in Progress`), recent submissions & overdue follow-ups |
| `/admin/candidates` | **Candidate Management** | `admin_candidate_management` | Summary strip, search + status + sharing consent + employment filters, split table + right detail drawer (resume access, status workflow, notes, follow-up date, delete action) |
| `/admin/inquiries` | **Inquiry Management** | `admin_inquiry_management` | Summary strip, search + service + status filters, table + slide-over detail drawer (full message, status workflow, notes, follow-up date, mailto/WhatsApp quick reply, delete action) |

---

## 6. Reusable React Components

1. **Layout Shell Components:**
   - `PublicLayout`, `Navbar` (unified routes + active state + CTA), `MobileDrawer`, `Footer` (4-col Deep Navy with legal & independence disclaimers), `WhatsAppFloatingButton`.
   - `AdminLayout`, `AdminSidebar` (desktop fixed `w-64` + mobile slide-over), `AdminTopbar`, `ProtectedRoute`.
2. **Design System Primitives (`components/ui/`):**
   - `Button` (`primary`, `accent`, `secondary`, `ghost-dark`, `danger` variants, loading spinner state).
   - `Card` (`default`, `glass`, `dark`, `interactive` variants).
   - `StatusBadge` (maps the 5 exact statuses `New`, `Under Review`, `Contacted`, `Assistance in Progress`, `Closed`).
   - `ConsentBadge` (`Review Only` vs. `Sharing Consented`).
   - `SkillChip`, `SectionEyebrow`, `Pagination`, `ConfirmDialog`, `ToastBanner`, `EmptyState`.
3. **Form Components (`components/forms/`):**
   - `TextInput`, `SelectInput`, `TextAreaInput` (with live char counter), `ResumeDropzone` (drag/drop, client MIME/extension/5 MB check, file chip, upload progress bar), `ConsentCheckboxGroup`.
4. **Motion & Visual Showcase Components (`components/motion/` & `components/home/`):**
   - `RevealOnScroll`, `PageTransition`, `HeroShowcase`, `FloatingProfileCard` (strictly generic/illustrative labels), `AnimatedResumeIllustration`, `FloatingSkillBadges`, `CareerJourneyTimeline` (interactive 6-stage connector), `FaqAccordion`.
5. **Admin Operational Components (`components/admin/`):**
   - `KpiStatCard`, `FilterToolbar`, `CandidateTable`, `CandidateDetailDrawer`, `InquiryTable`, `InquiryDetailDrawer`, `StatusWorkflowSelect`, `InternalNotesPanel`, `FollowUpScheduler`.

---

## 7. Animation Implementation

Grounded in `home_premium_motion_experience/code.html` and `PRD.md` Section 9:
- **Strategy:** Prefer GPU-composited CSS animations/transitions + a lightweight custom `useInView` (`IntersectionObserver`) hook for scroll reveals and timeline progression (keeping JS bundle lean), optionally augmented by `framer-motion` only if complex shared-element route/drawer transitions require it.
- **Exact Motion Implementations:**
  - **Smooth Scrolling:** CSS `scroll-behavior: smooth` on `html`, automatically set to `auto` under `@media (prefers-reduced-motion: reduce)`.
  - **Hero Stagger & Ambient Mesh:** Keyframe fade-up stagger (`0ms`, `80ms`, `160ms`, `240ms`, `300ms`) over the Stitch `.radial-mesh` and soft `blur-3xl` glow orbs.
  - **Floating Profile Card & Skill Badges:** CSS keyframes `.animate-float-1` (`6s`), `.animate-float-2` (`7s`, `0.5s` delay), `.animate-float-3` (`5.5s`, `1.2s` delay) using `translateY` only; simplified/static on `< 640px`.
  - **Animated Resume Illustration:** Progress bars (`width: 0 -> target%`) and checklist ticks animate smoothly on viewport intersection.
  - **Scroll-Triggered Reveals & Career Journey Timeline:** `RevealOnScroll` (`threshold: 0.15`, `once: true`) fades + translates (`20px -> 0`); the 6-stage Career Journey highlights active nodes and fills connector lines sequentially on scroll or user click.
  - **Interactive Cards, Hover & Parallax:** Cards lift `-4px` with `#2F80ED` border glow (`200ms–300ms cubic-bezier(0.22, 1, 0.36, 1)`); subtle desktop-only `transform3d` parallax on background orbs (`0.12x` scroll delta, disabled on touch/mobile and reduced-motion).
  - **Reduced-Motion Accessibility:** Global CSS `@media (prefers-reduced-motion: reduce)` rule collapsing animations/transitions to instant, paired with `useReducedMotion()` hook skipping JS scroll/parallax listeners.

---

## 8. API Integration

### 8.1 Endpoint Contract Summary
| Method & Path | Auth | Purpose |
| :--- | :---: | :--- |
| `GET /api/health` | Public | Health check for Render & uptime monitoring |
| `POST /api/inquiries` | Public (Rate-limited) | Validate & store General Inquiry (`status: "New"`), send emails |
| `POST /api/candidates` | Public (Rate-limited) | `multipart/form-data`: validate fields + PDF/DOCX <= 5 MB, private upload, store Candidate (`status: "New"`), send emails |
| `POST /api/auth/login` | Public (Strict rate-limit) | Verify `Admins` credentials, issue `HttpOnly` JWT cookie |
| `POST /api/auth/logout` | Admin | Clear auth cookie |
| `GET /api/auth/me` | Admin | Verify active session & return `{ id, name, email, role }` |
| `GET /api/admin/stats` | Admin | Aggregate KPIs (`totalCandidates`, `totalInquiries`, `newInquiries`, `profilesUnderReview`, `assistanceInProgress`, `overdueFollowUps`) |
| `GET /api/admin/candidates` | Admin | Paginated list with `search`, `status`, `consentToShare`, `employmentStatus`, `sort` |
| `GET /api/admin/candidates/:id` | Admin | Full candidate detail, `internalNotes`, `statusHistory` |
| `PATCH /api/admin/candidates/:id/status` | Admin | Transition across 5-stage workflow + append `statusHistory` |
| `POST /api/admin/candidates/:id/notes` | Admin | Append timestamped internal note attributed to logged-in admin |
| `PATCH /api/admin/candidates/:id/follow-up` | Admin | Set/clear `nextFollowUpAt` & `followUpNote` |
| `GET /api/admin/candidates/:id/resume` | Admin | Generate short-lived signed URL (<= 120s) or stream private file with `Content-Disposition` + `nosniff` |
| `DELETE /api/admin/candidates/:id` | Admin | Delete private local or Cloudinary resume + remove MongoDB record (for privacy deletion requests) |
| `GET /api/admin/inquiries` | Admin | Paginated list with `search`, `status`, `serviceRequired`, `sort` |
| `GET /api/admin/inquiries/:id` | Admin | Full inquiry detail, `internalNotes`, `statusHistory` |
| `PATCH /api/admin/inquiries/:id/status` | Admin | Transition across 5-stage workflow + append `statusHistory` |
| `POST /api/admin/inquiries/:id/notes` | Admin | Append internal note |
| `PATCH /api/admin/inquiries/:id/follow-up` | Admin | Set/clear `nextFollowUpAt` & `followUpNote` |
| `DELETE /api/admin/inquiries/:id` | Admin | Permanently delete inquiry record |

### 8.2 Integration Reliability Rules
- **Non-blocking Email Dispatch:** `emailService` runs inside a guarded `try/catch` after DB persistence so transient SMTP issues log an error without failing `201 Created` form submissions.
- **Upload Progress:** `SubmitProfilePage` uses `XMLHttpRequest` (or Axios `onUploadProgress`) for `POST /api/candidates` so users see live upload percentage on larger DOCX/PDF files.

---

## 9. Resume Upload & Private Storage (Zero-Budget Local Default + Optional Cloudinary)

1. **Client Validation (`ResumeDropzone`):** Accept `.pdf,.docx` only, enforce `file.size <= 5 * 1024 * 1024` (5 MB) before upload, display clear file card + error messaging.
2. **Server Multer Validation (`uploadMiddleware.js`):** Use `multer.memoryStorage()` with `limits: { fileSize: 5 * 1024 * 1024, files: 1 }` so unvalidated files never touch disk.
3. **Deep Binary / Magic-Byte Validation (`fileMagicBytes.js`):**
   - **PDF:** Buffer starts with `%PDF-` (`0x25 0x50 0x44 0x46 0x2D`).
   - **DOCX:** Buffer starts with ZIP header (`PK\x03\x04`) **and** ZIP central directory contains `[Content_Types].xml` and `word/document.xml` (preventing arbitrary `.zip` or `.exe` renamed to `.docx`).
4. **Private Storage (`storageService.js`):**
   - **Zero-Budget Default (`local` mode):** Writes validated dummy files outside public folders into `server/private-uploads/resumes/` (`deliveryType: 'private_local'`, `storageProvider: 'local'`), guarded by `resolveSafeLocalResumePath()` against `../`, `..\`, `%`, and null-byte traversal. Intended for local learning/testing only (ephemeral on Render Free).
   - **Optional Cloud (`cloudinary` mode):** If Cloudinary credentials are provided, uploads stream with `resource_type: 'raw'`, `type: 'authenticated'`.
   - If MongoDB `Candidate.create()` fails after upload, immediately roll back and delete the stored file.
5. **Authorized Admin Access (`GET /api/admin/candidates/:id/resume`):**
   - Protected by `requireAdmin` + CSRF checks + audit log. Local files stream securely through `?download=stream` with `Content-Type`, `Content-Disposition: attachment; filename="..."`, `X-Content-Type-Options: nosniff`, and `Cache-Control: no-store`; Cloudinary assets issue short-lived signed URLs (`<= 120s`).

---

## 10. Admin Dashboard Plan

- **Authentication Gate (`/admin/login`):** Clean Stitch `440px` card; logs in via `POST /api/auth/login` (`HttpOnly` cookie), redirects to `/admin`. Any `401` response in `/admin/*` clears auth state and redirects to `/admin/login`.
- **Overview (`/admin`):**
  - 5 KPI cards matching `PRD.md` Section 17.2 (`Total Candidates`, `Total Inquiries`, `New Inquiries`, `Profiles Under Review`, `Assistance in Progress`) fetched live from `GET /api/admin/stats` (no fake percentages or fabricated trends).
  - Recent 5 Candidates & Recent 5 Inquiries tables with quick status pills, upcoming/overdue follow-up banner, and click-through to detail drawers.
- **Candidate Management (`/admin/candidates`):**
  - Search input (debounced `300ms`), Technology filter, Status filter, **Consent-to-Share filter** (`All` / `Opted In` / `Review Only`), Employment Status filter, and pagination.
  - Split/slide-over Detail Drawer matching `admin_candidate_management/code.html`: displays full profile, Consent verification banner (`Review: Yes` + `Share: Yes/No`), Secure Resume `"Download / View"` button, 5-stage Status Workflow selector, timestamped Internal Notes composer + history, Follow-Up date/time picker + reminder note, and verified Delete Record button.
- **Inquiry Management (`/admin/inquiries`):**
  - Search input, `Service Required` filter (all 8 core services + General Consultation), `Status` filter, pagination.
  - Slide-over Detail Drawer matching `admin_inquiry_management/code.html`: displays contact info (`mailto:`, `tel:`, WhatsApp quick-link), Experience, Service Required, full message, 5-stage Status selector, Internal Notes log, Follow-Up scheduler, and Delete Record button.

---

## 11. Security and Deployment

### 11.1 Security Controls
- **Passwords & Tokens:** `bcryptjs` (cost 12) for `Admins.passwordHash`; JWT signed with `>= 256-bit` `JWT_SECRET`, `8h` expiry, transported in `HttpOnly`, `Secure` (prod), `SameSite` cookie.
- **Server-Side RBAC:** `requireAdmin` middleware on every `/api/admin/*` and `/api/auth/me` route checks JWT signature + queries `Admins` to verify `isActive: true`.
- **Headers, CORS & Injection Protection:** `helmet()`, strict `cors({ origin: CLIENT_ORIGIN, credentials: true })`, Zod strict allowlists stripping unknown keys, regex-escaping on search strings, `ObjectId` validation on `:id` params.
- **Rate Limiting:** `loginLimiter` (5–10 attempts / 15 min / IP), `submissionLimiter` (10 submissions / hour / IP) + hidden honeypot field on public forms, `globalApiLimiter`.
- **Privacy & Backups:** `Consent to Share` strictly opt-in (`false` default), Admin UI highlights `Review Only` candidates, `DELETE` endpoint removes both DB record and Cloudinary file, MongoDB Atlas automated daily backups/snapshots enabled.

### 11.2 Zero-Budget Free Deployment Topology (Optional)
- **Source Control:** **GitHub Free** private repository (`client/` + `server/`).
- **Frontend (Vercel Hobby Free):** Root directory `client`, build command `npm run build`, output `dist`, `vercel.json` SPA rewrites & security headers, provider subdomain (`https://<project>.vercel.app`, no paid custom domain required).
- **Backend (Render Free — `render.yaml` `plan: free`):** Root directory `server`, build `npm install`, start `npm start`, health check `/api/health`, required env vars `NODE_ENV=production`, `PORT`, `MONGODB_URI`, `JWT_SECRET`, `CLIENT_ORIGIN`, `COOKIE_SAME_SITE=none`, `COOKIE_SECURE=true`, `RESUME_STORAGE_MODE=auto` (Cloudinary & SMTP optional).
- **Database:** **MongoDB Atlas M0 Free** (`512 MB`, manual backups only).
- **Free-Tier Limitations:** Render Free sleeps after ~15 minutes of inactivity and wipes local disk files (`server/private-uploads/resumes/`) on sleep/restart/redeploy; cross-origin `.vercel.app` + `.onrender.com` cookies require Chrome/Edge/Firefox unless hosted under one domain. Real inbox emails, persistent server disks, automated M10+ snapshots, and custom domains require external/paid plans and are not required for learning.

---

## 12. Missing Information, Technical Risks, and Design Inconsistencies

### 12.1 Missing Information Needed From You Before Coding
1. **Business Contact & Legal Metadata:** Official support email address, admin alert recipient email(s), E.164 WhatsApp number, legal entity name, US state for Terms & Conditions governing law, and whether phone/address should appear in Contact/Footer.
2. **Initial Admin Account Details:** Name and email address for seeding the first Admin account (password set securely at seed time via env/prompt).
3. **Cloud & Email Provider Accounts:** Confirmation of MongoDB Atlas URI, Cloudinary account, and SMTP/email provider (e.g., Resend, Brevo, SendGrid, or Gmail/Workspace SMTP).
4. **Pricing / Engagement Messaging:** Stitch's `our_services/code.html` includes a *"Customized Support & Pricing"* banner, while `PRD.md` keeps pricing private post-consultation. Confirm whether you want that section to stay as *"Tailored Support Scope"* (no prices shown) or include any consultation details.
5. **Custom Domain vs. Default Vercel/Render URLs:** Needed to finalize CORS and first-party cookie strategy.

### 12.2 Technical Risks & Mitigations
| Risk | Impact | Mitigation |
| :--- | :--- | :--- |
| **Cross-Origin Cookie Blocking (Safari/Brave ITP)** between `.vercel.app` and `.onrender.com` | Admin login works in Chrome locally/free hosting but can be blocked in Safari without a custom domain | Use Chrome/Edge/Firefox on free provider URLs (with `SameSite=None; Secure=true`), or optionally add a Vercel `/api/*` rewrite (noting Vercel body size limits on uploads). |
| **Render Free-Tier Cold Starts & Ephemeral Disk** | First request after ~15m sleep takes 30–60s; local resumes in `server/private-uploads/resumes/` wipe on sleep/restart | Show clear `"Submitting securely..."` / `"Connecting to server..."` states with `60s` upload timeout; treat local storage strictly as temporary learning/dev storage (persistent cloud storage requires an external service such as Cloudinary Free or paid disk). |
| **Spoofed Resume Uploads (`.exe` renamed to `.docx`/`.pdf`)** | Security risk to admins downloading files | Enforce 5 MB limit + magic-byte `%PDF-` check + `.docx` ZIP inner-file check (`word/document.xml`), and serve downloads with `X-Content-Type-Options: nosniff` + `Content-Disposition: attachment`. |
| **Orphaned Storage Files or Failed Emails** | Storage leaks or lost form submissions | Roll back local/cloud upload if DB write fails; log PII-free `[dev-notify]` console events by default when SMTP is unset, or wrap optional Nodemailer calls in `try/catch`. |
| **Pre-Existing Empty / Duplicate Folders in Workspace** | During inspection we observed empty `client/` (0 files), empty `server/src/` & `server/tests/` (0 files), pre-populated `server/node_modules/` (177 dirs) & root `node_modules/` without `package.json`, and an empty `design-preferences/` folder alongside `design preference/` | Before Phase 1 scaffolding, confirm cleanup of empty `design-preferences/` and stale `node_modules/` so `npm install` generates clean lockfiles and `package.json` manifests. |

### 12.3 Design Inconsistencies Found Across Stitch Exports vs. `PRD.md`
1. **Material Symbols vs. Lucide React:** All 10 Stitch `code.html` files load Google `Material Symbols Outlined`, whereas `PRD.md` specifies `lucide-react`. **Plan:** Map every Stitch icon to an equivalent `lucide-react` icon (`strokeWidth={1.75}`) at matching sizes.
2. **External `lh3.googleusercontent.com` Image URLs:** `our_services`, `about_our_team`, `how_it_works`, `contact_us`, and `admin_*` `code.html` files reference temporary Google-hosted preview URLs (which can expire or break). **Plan:** Replace with locally bundled assets/SVGs inside `client/src/assets/`.
3. **Header & Route Links Mismatch:** `home_premium_motion_experience/code.html` uses `#services` / `#journey` / `#faq` anchor links and a different navbar icon/wordmark than the 5 inner public Stitch pages (`Home`, `Our Services`, `About Our Team`, `How It Works`, `Contact Us`). **Plan:** Use one consistent sticky React Router header across all 8 public pages.
4. **Contact Form Field Gap:** `contact_us/code.html` omits the required `Experience` field from `PRD.md` Section 15 and lists non-matching service dropdown names (`Contract-to-Hire Placements`, `Vendor & Client Outreach`). **Plan:** Add the `Experience` field to the Stitch 2-column form layout and use the exact 8 Core Services + `"General Consultation / Not Sure Yet"` from `PRD.md`.
5. **Candidate Form Validation & File Accept Gap:** `submit_your_profile/code.html` marks `Location`, `Primary Technology`, `Secondary Skills`, `Total Experience`, `Employment Status`, and `Resume Upload` as optional in HTML attributes and allows `.doc` (`accept=".pdf,.doc,.docx"`). **Plan:** Enforce all `PRD.md` Section 14 required fields and restrict uploads strictly to `.pdf` and `.docx` (`<= 5 MB`).
6. **Career Journey Step Count (5 vs. 6 Stages):** `home_premium_motion_experience/code.html` has the correct 6-stage Career Journey (`IT Professional → Profile Enhancement → Opportunity Matching → Recruitment Connections → Interview Preparation → Career Growth`), whereas `how_it_works/code.html` shows a 5-step intake timeline (`Submit → Review → Discuss → Receive Support → Ongoing Guidance`). **Plan:** Keep the 6-stage Career Journey as the primary career model on Home and reconcile `How It Works` clearly so both the 6 career stages and the 5 operational onboarding steps align without contradicting each other.
7. **Prototype Mock Claims & Hardcoded Admin Numbers:** Stitch hero cards show `"Marcus V."`, `"98 / 100 Score"`, `"Dedicated Advisor: Rachel D."`, and `admin_dashboard_overview` / `admin_inquiry_management` show hardcoded counts (`142`, `+12.4%`, `2.4h`, `4 interviews today`) plus notes mentioning `"Successfully placed"`. **Plan:** Replace hero mock names/scores with generic, clearly illustrative sample labels (e.g., `"Sample Cloud Engineer Profile • Format Preview"`), replace `"placed"` / `"Bench Sales"` / `"Dice"` copy to stay 100% compliant with `PRD.md` Section 29, and power every Admin Dashboard metric strictly from live MongoDB queries.
8. **Missing Legal Screens in Stitch:** No Stitch exports exist for `/privacy-policy` or `/terms-and-conditions`. **Plan:** Implement both using the existing public Stitch header, `bg-surface-container-low` editorial banner, and `max-w-4xl` `#FFFFFF` document card layout.
9. **Admin Sidebar Responsiveness & Forgot Password Link:** Stitch admin HTML uses fixed `pl-64` without a mobile drawer toggle, and `admin_login/code.html` includes a `#` `"Forgot password?"` link (while `PRD.md` excludes self-service password reset in MVP). **Plan:** Add a responsive mobile sidebar drawer for `< 1024px` in `AdminLayout`, and either replace `"Forgot password?"` with a tooltip/note (`"Contact your Super Admin to reset credentials"`) or confirm if you want email password reset added to MVP.

---

## 13. Phased Execution Roadmap (Pending Your Approval)

| Phase | Scope | Verification Gate |
| :---: | :--- | :--- |
| **Phase 0** | Clean workspace leftovers (`design-preferences/`, stale `node_modules/`), confirm Section 12.1 inputs, initialize `client/` and `server/` `package.json` | Clean `npm install` in both `client/` and `server/` |
| **Phase 1** | Backend core: Express app, env config, MongoDB Atlas schemas, Zod validators, auth (`login`/`logout`/`me`), admin seed script, `POST /api/inquiries`, `POST /api/candidates` + magic-byte validation + private Cloudinary + Nodemailer | `vitest`/`supertest` tests passing for validation, auth, rate limits, and file rejection |
| **Phase 2** | Backend Admin APIs: stats aggregation, paginated search/filters, status workflow, notes, follow-up tracking, secure resume access, deletion | Integration tests for all `/api/admin/*` routes + `401` unauthenticated checks |
| **Phase 3** | Frontend Design System & Public Website: Tailwind tokens, Inter font, Lucide icons, unified Navbar/Footer, all 8 public pages, animations + `prefers-reduced-motion`, connected Candidate & Inquiry forms, WhatsApp links | Production Vite build (`npm run build`), responsive QA (`375px`–`1440px`), reduced-motion & Lighthouse audit |
| **Phase 4** | Frontend Private Admin Dashboard: `/admin/login`, `/admin` KPIs, `/admin/candidates` & `/admin/inquiries` tables + drawers + secure resume download + notes + follow-up + delete | End-to-end verification against live MongoDB + Cloudinary |
| **Phase 5** | Deployment & Hardening: GitHub push, Render backend + health check, Vercel frontend + `/api` proxy/CORS, production smoke tests | Verified production HTTPS forms, email alerts, private resume download, and admin login |

---

**Next Step:** Please review `DEVELOPMENT_PLAN.md` and confirm:
1. Approval to proceed with this plan (and permission to clean up the empty `design-preferences/` and stale `node_modules/` folders).
2. Your answers to the missing business/configuration details in **Section 12.1** and the `"Forgot password?"` / `"Pricing banner"` choices in **Section 12.3**.
