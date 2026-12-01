# Zero-Budget Verification & Learning Launch Checklist

Complete these checks when testing locally or before demoing on free hosting (**Vercel Hobby** + **Render Free** + **MongoDB Atlas M0 Free**).

---

## 1. Zero-Budget & Privacy Guardrails

- [ ] No paid hosting plans (`render.yaml` uses `plan: free`), paid domains, or paid external subscriptions are enabled.
- [ ] No real candidate resumes or real personal information (emails, phones, addresses, SSNs) are uploaded—use synthetic/dummy `.pdf` and `.docx` test files only.
- [ ] Local `.env` files (`server/.env`, `client/.env`) and `server/private-uploads/` are ignored by `.gitignore` and never appear in `git status`.
- [ ] `.env.example` templates contain blank/placeholder examples only (no passwords or secrets).

---

## 2. Security & Authentication Verification

- [ ] `JWT_SECRET` is a strong locally generated random secret (`>= 32` characters in production mode).
- [ ] `NODE_ENV=production` is enabled on Render Free so startup checks (`validateProductionEnv`) reject missing `MONGODB_URI`, weak `JWT_SECRET`, missing `CLIENT_ORIGIN`, or wildcard `*`.
- [ ] `COOKIE_SECURE=true` and `COOKIE_SAME_SITE=none` are set on cross-origin free hosting (or `false` / `lax` locally).
- [ ] `GET /api/admin/stats` returns `401 Unauthorized` without a valid admin cookie.
- [ ] Cookie-authenticated mutations (`POST`/`PATCH`/`DELETE`) without `X-Requested-With: XMLHttpRequest` or from an untrusted `Origin`/`Referer` return `403`.
- [ ] No admin tokens or secrets are stored in `localStorage`, `sessionStorage`, or frontend `dist/` bundles.

---

## 3. Private Resume Storage & Console Notifications

- [ ] Resumes save locally inside `server/private-uploads/resumes/` (completely outside `client/public/` and `client/dist/`).
- [ ] Invalid file extensions (e.g., `.doc`), spoofed magic bytes (e.g., renamed executables), and files over **5 MB** are rejected (`415` / `413`).
- [ ] Path traversal identifiers (`../`, `..\`, `%2f`, `$`, null bytes) are rejected (`400 INVALID_RESUME_KEY`).
- [ ] Only authenticated admins can download resumes via `/api/admin/candidates/:id/resume?download=stream`, with `Cache-Control: no-store` and `X-Content-Type-Options: nosniff`.
- [ ] Deleting a candidate removes both its private file and its MongoDB record (and succeeds safely even if an ephemeral local file was already cleared).
- [ ] When SMTP is unset, `[dev-notify]` console logs contain only non-PII IDs, statuses, and storage provider names.
- [ ] Tested understanding of free-tier limitation: files in `server/private-uploads/resumes/` are **temporary** on Render Free and wipe on sleep/restart/redeploy (persistent cloud storage requires optional free/paid object storage such as Cloudinary).

---

## 4. Automated Checks & Responsive QA

- [ ] `npm --prefix server run check` passes (`exit 0`).
- [ ] `npm --prefix server test` passes all unit & security integration tests (`24/24`).
- [ ] `npm --prefix client test` passes all frontend tests (`5/5`).
- [ ] `npm --prefix client run build` builds `client/dist/` cleanly.
- [ ] Tested on mobile (`375px`) and desktop (`1440px`) in Chrome/Edge/Firefox; verified `/admin/*` pages emit `<meta name="robots" content="noindex, nofollow" />`.
