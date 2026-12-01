# Environment Setup Guide — Independent IT Career Support (Zero-Budget Edition)

This guide explains every environment variable in [`server/.env.example`](./server/.env.example) and [`client/.env.example`](./client/.env.example), clearly separating **required local/free variables**, **optional free external services**, and **free-tier deployment settings**.

> **Zero-Budget Rules:**
> - **\$0 required:** You do **not** need Cloudinary, a paid SMTP service, or a custom domain to run, learn, test, or deploy this app.
> - **Never commit `.env`:** Only `.env.example` templates belong in Git. Root [`.gitignore`](./.gitignore) and [`server/.gitignore`](./server/.gitignore) block `.env` files and `private-uploads/`.
> - **Test data only:** Never upload real candidate resumes or real personal data in development or free-tier learning deployments.

---

## 1. Quick Local Setup (First Time)

1. Copy the template files (keep the `.example` originals unchanged):
   - Copy `server/.env.example` to `server/.env`
   - Copy `client/.env.example` to `client/.env`
2. Generate a random `JWT_SECRET` on your computer (never share it):
   ```bash
   node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
   ```
   Paste the output into `JWT_SECRET=` in `server/.env`. (Production requires at least 32 characters.)
3. Paste your free **MongoDB Atlas M0** connection string into `MONGODB_URI=` in `server/.env`.
4. Leave `CLOUDINARY_*` and `SMTP_*` blank—the backend automatically uses **private local resume storage** (`server/private-uploads/resumes/`) and **PII-free `[dev-notify]` console logging**.
5. Set temporary `ADMIN_SEED_NAME`, `ADMIN_SEED_EMAIL`, and `ADMIN_SEED_PASSWORD` in `server/.env` (or shell) and create your initial local test admin:
   ```bash
   cd server
   npm run seed:admin
   ```
6. Start both servers in separate terminals:
   - Terminal 1 (Backend): `cd server && npm run dev`
   - Terminal 2 (Frontend): `cd client && npm run dev`

---

## 2. Backend Variables (`server/.env`)

Reference template: [`server/.env.example`](./server/.env.example)

### A. Required Core Settings

| Variable | Local Development | Free Cloud Deploy (Render Free + Vercel Hobby) | Purpose |
| :--- | :--- | :--- | :--- |
| `NODE_ENV` | `development` | `production` | Enables strict production env validation, CORS/CSRF rules, and DB-aware `/api/health` checks (`503` if DB disconnected). |
| `PORT` | `5000` | `10000` | Port Express listens on (`render.yaml` sets `10000`). |
| `CLIENT_ORIGIN` | `http://localhost:5173` | `https://your-project.vercel.app` | Exact allowed origin(s), comma-separated, no trailing slash. Wildcard `*` is rejected in production. |
| `MONGODB_URI` | Atlas M0 URI | Atlas M0 URI | Free `512 MB` MongoDB Atlas SRV string targeting `independent_it_career_support`. |
| `JWT_SECRET` | Random 32+ chars | Random 32+ chars | Signs `HttpOnly` JWT cookie (`itcs_admin_token`). |
| `JWT_EXPIRES_IN` | `8h` | `8h` | Admin session expiration (optional; defaults to `8h`). |
| `COOKIE_SAME_SITE` | `lax` | `none` | Use `lax` locally; use `none` across `.vercel.app` and `.onrender.com`. |
| `COOKIE_SECURE` | `false` | `true` | Must be `true` on HTTPS in production (`SameSite=None` requires `Secure=true`). |

### B. Private Local Resume Storage (Zero-Budget Default)

| Variable | Default | Purpose & Limitations |
| :--- | :--- | :--- |
| `RESUME_STORAGE_MODE` | `auto` | `auto` uses Cloudinary if credentials are present, otherwise falls back automatically to **private local disk** (`local`). Can also be forced to `local` or `cloudinary`. |
| `LOCAL_RESUME_DIR` | *(blank -> `server/private-uploads/resumes`)* | Optional path override (used internally by automated tests). Stored outside any public/static folder. **Temporary learning/dev storage only**—ephemeral on Render Free. |

### C. One-Time Initial Admin Seed (`npm run seed:admin`)

| Variable | Required? | Purpose |
| :--- | :--- | :--- |
| `ADMIN_SEED_NAME` | Only during seed | Display name for the initial admin user. |
| `ADMIN_SEED_EMAIL` | Only during seed | Sign-in email used at `/admin/login`. |
| `ADMIN_SEED_PASSWORD` | Only during seed | Strong password hashed via `bcryptjs` (cost `12`) into MongoDB. Never leave test/admin passwords in Render runtime env vars. |

### D. Optional Free External Services (Leave Blank by Default)

| Service & Variables | What Happens If Left Blank | Optional Free Alternative Later |
| :--- | :--- | :--- |
| **Cloudinary:** `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_RESUME_FOLDER` | Backend uses private local disk (`server/private-uploads/resumes/`) automatically with zero errors. | Cloudinary Free tier (`type: authenticated` raw storage) persists uploads across Render Free restarts. |
| **SMTP Email:** `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM`, `ADMIN_NOTIFICATION_EMAIL` | Backend logs a safe `[dev-notify]` console line (`id`, `service`/`storage`, `status` — **no PII**) instead of sending real email. | Free dev/sandbox SMTP (such as Ethereal Email or free-tier transactional SMTP within provider limits). |

---

## 3. Frontend Public Variables (`client/.env`)

Reference template: [`client/.env.example`](./client/.env.example)

> **Important:** Vite bundles every `VITE_*` variable into public browser JavaScript. Never place secrets, passwords, or `MONGODB_URI` here.

| Variable | Local Development | Free Cloud Deploy (Vercel Hobby) | Purpose |
| :--- | :--- | :--- | :--- |
| `VITE_API_BASE_URL` | *(leave blank)* | `https://your-service.onrender.com` | Backend origin (no trailing slash). Locally, `vite.config.js` proxies `/api/*` to `http://localhost:5000`. |
| `VITE_CONTACT_EMAIL` | *(optional placeholder)* | *(optional placeholder)* | Support contact email shown on Contact Us & Privacy Policy. |
| `VITE_WHATSAPP_NUMBER` | *(blank or test digits)* | *(blank or digits)* | Optional WhatsApp link (`wa.me/...`); leave blank if unused. |

---

## 4. Quick Local Verification

- Confirm `GET http://localhost:5000/api/health` returns `200` with `"database": "connected"`.
- Confirm `GET http://localhost:5000/api/admin/stats` returns `401` when logged out.
- Confirm submitting a dummy PDF/DOCX on `/submit-profile` stores the file inside `server/private-uploads/resumes/` (ignored by Git) and logs a `[dev-notify]` line in the server terminal.
