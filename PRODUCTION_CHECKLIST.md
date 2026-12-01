# Production Verification & Launch Checklist

Complete every section below **before** opening the website to real U.S. candidates and visitors.

---

## 1. Security & Secrets Verification

- [ ] No real `.env` files, passwords, API keys, or private test artifacts exist in Git history or working tree (`git status` clean of secrets).
- [ ] `JWT_SECRET` in production is at least 32+ random characters (generated via `crypto.randomBytes(48).toString('hex')`).
- [ ] `NODE_ENV=production` is set on Render so strict startup checks (`validateProductionEnv`) run automatically.
- [ ] `CLIENT_ORIGIN` on Render lists exact HTTPS domain(s) only (no trailing slashes, no `*` wildcard, no `http://localhost:5173` in prod).
- [ ] `COOKIE_SECURE=true` and appropriate `COOKIE_SAME_SITE` (`none` cross-site or `lax` same-site custom domain) are active on Render.
- [ ] `GET /api/admin/stats` returns `401 Unauthorized` when called without a valid admin cookie.
- [ ] Mutating `/api/admin/*` requests without `X-Requested-With: XMLHttpRequest` or from an untrusted `Origin` return `403`.
- [ ] No admin tokens or secrets appear in `localStorage`, `sessionStorage`, or frontend bundle output (`dist/`).
- [ ] Initial admin account was created via `npm run seed:admin` with a strong unique password, and `ADMIN_SEED_PASSWORD` is removed from Render runtime env vars.

---

## 2. Private Resume Storage & Data Privacy

- [ ] Cloudinary uploads enforce `resource_type: 'raw'` and `type: 'authenticated'` (verify in Cloudinary Media Library that resumes show a lock / authenticated delivery type, never `upload` / public).
- [ ] Magic-byte validation rejects spoofed files (e.g., `.exe` renamed to `.pdf`) and enforces the 5 MB file size limit (`PDF`, `DOC`, `DOCX` only).
- [ ] Public API responses (`POST /api/candidates`, public pages) and admin list APIs never leak `resume.publicId` or raw Cloudinary URLs.
- [ ] Only authenticated admins can download/view a resume via `GET /api/admin/candidates/:id/resume`, and responses carry `Cache-Control: no-store` and `X-Content-Type-Options: nosniff`.
- [ ] Deleting a candidate in `/admin/candidates` deletes **both** the private Cloudinary file and the MongoDB record (and aborts DB deletion if Cloudinary removal fails).
- [ ] Candidate deletion request workflow documented in [Privacy Policy](/privacy-policy) matches your operational inbox (`VITE_CONTACT_EMAIL`).

---

## 3. Compliance, Brand & Content Accuracy

- [ ] Website explicitly states **Independent IT Career Support** is an independent career support team operating in the United States—not a licensed staffing agency or employer.
- [ ] No misleading "100% job guarantee" or placement guarantee claims appear anywhere on the site.
- [ ] No placeholder data, fake testimonials, or invented metrics exist in production.
- [ ] Custom domain email (`EMAIL_FROM`, `VITE_CONTACT_EMAIL`) and `VITE_WHATSAPP_NUMBER` reflect verified business channels.
- [ ] **Contact Us** and **Submit Your Profile** both require explicit consent checkboxes before submission.

---

## 4. Infrastructure, Database & Reliability

- [ ] MongoDB Atlas cluster is running in a US region with automated backups/snapshots enabled.
- [ ] `GET /api/health` returns `200 OK` (`"database": "connected"`) and `503 Service Unavailable` if the DB is disconnected.
- [ ] Render Auto-Deploy and health check (`/api/health`) are active.
- [ ] SMTP provider DNS records (`SPF`, `DKIM`, `DMARC`) pass verification so candidate/inquiry notifications do not land in spam.
- [ ] Vercel security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) and `/admin/*` `X-Robots-Tag: noindex, nofollow` are verified in browser DevTools Network tab.

---

## 5. SEO, Accessibility & Responsive QA

- [ ] `npm run build` in `client/` completes with zero errors and small bundle assets.
- [ ] Every public page renders clean `<title>`, meta description, Open Graph (`og:title`, `og:description`), `<link rel="canonical">`, and favicon (`/favicon.svg`).
- [ ] Admin routes (`/admin`, `/admin/login`, `/admin/*`) emit `<meta name="robots" content="noindex, nofollow" />`.
- [ ] Mobile (`375px`), tablet (`768px`), and desktop (`1440px`) layouts show zero horizontal overflow, legible contrast, and functional mobile navigation drawer.
- [ ] Keyboard navigation (`Tab`, `Enter`, `Escape`) works on navigation links, service tabs, forms, modals, and admin drawers, and `prefers-reduced-motion` is respected.
- [ ] Test records created during smoke testing are deleted from MongoDB & Cloudinary prior to launch.
