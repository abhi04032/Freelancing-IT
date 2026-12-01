# Environment Setup Guide — Independent IT Career Support

This guide explains every environment variable used by the **frontend (`client/`)** and **backend (`server/`)**, how to configure your machine for local development, and what values change in production.

> **Security Rule:** Never commit real `.env` files, passwords, API keys, or secrets to Git. Only template files (`client/.env.example` and `server/.env.example`) belong in version control. The root `.gitignore` ignores all `.env` files automatically.

---

## 1. Quick Local Setup (First Time)

1. Copy the template files (keep the `.example` originals intact):
   - Copy `server/.env.example` to `server/.env`
   - Copy `client/.env.example` to `client/.env`
2. Generate a strong random `JWT_SECRET` locally by running:
   ```bash
   node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
   ```
   Copy the output string into `JWT_SECRET=` in `server/.env`. (Production requires at least 32 characters.)
3. Fill in your MongoDB connection string (`MONGODB_URI`), optional Cloudinary keys (for resume uploads), optional SMTP settings (for emails), and one-time admin seed credentials (`ADMIN_SEED_NAME`, `ADMIN_SEED_EMAIL`, `ADMIN_SEED_PASSWORD`).
4. Run the one-time admin seed script from `server/`:
   ```bash
   cd server
   npm run seed:admin
   ```
5. Start development servers in two terminals:
   - Terminal 1 (Backend): `cd server && npm run dev`
   - Terminal 2 (Frontend): `cd client && npm run dev`

---

## 2. Backend Variables (`server/.env`)

Reference template: `server/.env.example`

### Core Runtime & CORS

| Variable | Local Development | Production (Render) | Purpose |
| :--- | :--- | :--- | :--- |
| `NODE_ENV` | `development` | `production` | Enables strict startup checks (`validateProductionEnv`), production CORS/CSRF enforcement, and `503` DB health status checks. |
| `PORT` | `5000` | `10000` | Port Express listens on (`render.yaml` uses `10000`). |
| `CLIENT_ORIGIN` | `http://localhost:5173` | `https://your-domain.com,https://your-app.vercel.app` | Comma-separated exact HTTPS origins allowed by CORS and CSRF `Origin`/`Referer` checks. Trailing slashes are stripped automatically; wildcard `*` is rejected in production. |

### Database & Authentication

| Variable | Required? | Purpose & Notes |
| :--- | :--- | :--- |
| `MONGODB_URI` | Required | MongoDB Atlas SRV connection string (or local `mongodb://127.0.0.1:27017/...` in dev). Ensure Atlas network access allows your server IP / Render outbound IPs. |
| `JWT_SECRET` | Required | Random cryptographic secret (minimum 32 chars in production) used to sign admin session JWTs stored in the `itcs_admin_token` `HttpOnly` cookie. |
| `JWT_EXPIRES_IN` | Optional (`8h`) | Admin JWT session lifetime (default: `8h`). |
| `COOKIE_SAME_SITE` | Local: `lax`<br>Cross-origin prod: `none`<br>Same-origin proxy: `lax` | Controls cross-site cookie behavior. Use `none` when Vercel and Render are on different domains; use `lax` locally or when proxying `/api/*` through your custom Vercel domain. |
| `COOKIE_SECURE` | Local: `false`<br>Production: `true` | Must be `true` on HTTPS in production (browsers reject `SameSite=None` cookies if `Secure` is not `true`). |

### Initial Admin Seed (`npm run seed:admin`)

| Variable | Purpose |
| :--- | :--- |
| `ADMIN_SEED_NAME` | Display name stored on the seeded admin user (e.g., `Operations Lead`). |
| `ADMIN_SEED_EMAIL` | Email address used to sign in at `/admin/login`. |
| `ADMIN_SEED_PASSWORD` | Strong password hashed with `bcryptjs` (salt rounds `12`) into MongoDB. Never stored in plaintext. |

> **Important:** `ADMIN_SEED_*` variables are only needed when creating or updating the initial admin account via `cd server && npm run seed:admin`. Do not leave `ADMIN_SEED_PASSWORD` in Render's runtime environment unless you intend to re-run seeding.

### Private Resume Storage (Cloudinary)

| Variable | Required for Uploads? | Purpose |
| :--- | :--- | :--- |
| `CLOUDINARY_CLOUD_NAME` | Yes | Your Cloudinary cloud name from the Cloudinary Dashboard. |
| `CLOUDINARY_API_KEY` | Yes | Cloudinary API key (server-side only). |
| `CLOUDINARY_API_SECRET` | Yes | Cloudinary API secret (server-side only). |
| `CLOUDINARY_RESUME_FOLDER` | Recommended | Destination folder in Cloudinary (`independent-it-career-support/resumes` by default). Files are uploaded as `resource_type: 'raw'` and `type: 'authenticated'` so no public URL exists. |

> If Cloudinary credentials are omitted locally, the server still boots (logging a startup warning), and resume submissions safely return HTTP `503`.

### Email Notifications (Nodemailer / SMTP)

| Variable | Purpose |
| :--- | :--- |
| `SMTP_HOST` | Outbound SMTP host (e.g., your transactional email provider's SMTP relay). |
| `SMTP_PORT` | Usually `587` (STARTTLS) or `465` (SSL/TLS). |
| `SMTP_SECURE` | `false` for port `587`, `true` for port `465`. |
| `SMTP_USER` | SMTP login username. |
| `SMTP_PASS` | SMTP password or app-specific API password. |
| `EMAIL_FROM` | Verified sender address (e.g., `Independent IT Career Support <no-reply@your-domain.com>`). |
| `ADMIN_NOTIFICATION_EMAIL` | Destination inbox where new candidate and inquiry alert emails are delivered. |

> If SMTP variables are omitted, the server logs a warning and skips email delivery without failing form submissions.

---

## 3. Frontend Public Variables (`client/.env`)

Reference template: `client/.env.example`

> **Warning:** Vite embeds every `VITE_*` variable directly into public browser JavaScript during `npm run build`. Never place secrets, private keys, or database credentials in `client/.env`.

| Variable | Local Value | Production Value | Purpose |
| :--- | :--- | :--- | :--- |
| `VITE_API_BASE_URL` | *(leave blank)* | `https://your-backend.onrender.com` *(or leave blank if using a Vercel `/api/*` rewrite)* | Base URL prepended to `/api/...` requests. Locally, Vite proxies `/api` to `http://localhost:5000`. |
| `VITE_CONTACT_EMAIL` | Your support email | Your official support email | Rendered on the **Contact Us** page and **Privacy Policy** (`mailto:` links). |
| `VITE_WHATSAPP_NUMBER` | Digits only (e.g. `15551234567`) | Digits only in E.164 format without `+` | Powers the optional WhatsApp quick-chat button on the **Contact Us** page (`https://wa.me/...`). |

---

## 4. Verification Before Running

- Confirm `server/.env` has `MONGODB_URI`, `JWT_SECRET`, and `CLIENT_ORIGIN` filled in.
- Confirm `GET http://localhost:5000/api/health` responds with `"status": "ok"` and `"database": "connected"`.
- Confirm `GET /api/admin/stats` returns `401` when unauthenticated.
