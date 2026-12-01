# Deployment Guide — Independent IT Career Support

This step-by-step guide walks you through deploying the application for free/low cost using **MongoDB Atlas** (database), **Cloudinary** (private resume storage), **Render** (Node.js/Express API), and **Vercel** (React + Vite frontend).

> Read [ENVIRONMENT_SETUP.md](./ENVIRONMENT_SETUP.md) first to understand every environment variable referenced below.

---

## Architecture Overview

```text
Visitor / Admin Browser (HTTPS)
   │
   ├──► Vercel Static Edge (React + Vite SPA from client/)
   │       └─ Security headers + X-Robots-Tag: noindex on /admin/*
   │
   └──► Render Web Service (Node.js + Express API from server/)
           ├─ HttpOnly JWT cookie auth + CSRF origin/header protection
           ├─ MongoDB Atlas (Candidates, Inquiries, Admins collections)
           ├─ Cloudinary Private Raw Storage (type: authenticated)
           └─ SMTP Transactional Email (alerts + confirmations)
```

---

## Step 1: Push Your Code to GitHub

1. Initialize a Git repository (if not already initialized) and verify no `.env` files are staged:
   ```bash
   git status
   ```
   Confirm `server/.env` and `client/.env` do **not** appear as tracked or staged files. Only `.env.example` files should be committed.
2. Create a private repository on GitHub and push your `main` branch.

---

## Step 2: Set Up MongoDB Atlas (Database + Backups)

1. Create an account/project in **MongoDB Atlas** and provision a cluster (choose a **US region**, e.g., `us-east-1` N. Virginia, close to your Render region).
2. Under **Database Access**, create a dedicated database user with a strong auto-generated password and **Read and write to any database** (or scoped to your production database name).
3. Under **Network Access**, allow connections from your Render service outbound IPs (or `0.0.0.0/0` initially while restricting access via strong credentials and TLS).
4. Click **Connect -> Drivers** and copy the `mongodb+srv://...` connection string. Insert your database name before `?retryWrites=true` (for example: `.../independent_it_career_support?retryWrites=true&w=majority`).
5. **Backups:** Enable MongoDB Atlas automated snapshots (available on dedicated tiers; on M0 free tier, schedule regular encrypted `mongodump` exports stored privately).

---

## Step 3: Set Up Cloudinary (Private Resume Storage)

1. Sign in to **Cloudinary** (a free account works for initial launch).
2. From the **Dashboard**, note your:
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
3. Under **Settings -> Security**, ensure unsigned raw uploads are disabled and authenticated delivery is enabled.
4. No public bucket setup is required: our backend (`server/src/services/storageService.js`) enforces `resource_type: 'raw'` and `type: 'authenticated'` on every upload, and issues 120-second signed/proxied downloads only to logged-in admins.

---

## Step 4: Set Up SMTP / Email Notifications

Choose a reliable transactional SMTP provider (such as **Resend**, **SendGrid**, **Postmark**, **Amazon SES**, or **Zoho Mail**). Do not rely on personal consumer email passwords with low daily limits.

Collect:
- `SMTP_HOST`
- `SMTP_PORT` (`587` recommended)
- `SMTP_SECURE` (`false` for port `587`)
- `SMTP_USER`
- `SMTP_PASS`
- `EMAIL_FROM` (verified sender address matching your domain)
- `ADMIN_NOTIFICATION_EMAIL` (team inbox receiving new candidate/inquiry alerts)

*(Configure SPF, DKIM, and DMARC DNS records on your custom domain so notifications do not land in spam.)*

---

## Step 5: Deploy Backend API on Render

The repository includes a ready-to-use Render Blueprint at [`render.yaml`](./render.yaml).

1. Sign in to **Render -> New + -> Blueprint** and connect your GitHub repository (or create a **Web Service** with **Root Directory** = `server`).
2. Verify build and start settings match `render.yaml`:
   - **Runtime:** Node
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
3. Set all environment variables marked `sync: false` in Render's **Environment** tab:
   - `NODE_ENV=production`
   - `PORT=10000`
   - `CLIENT_ORIGIN=https://your-vercel-app.vercel.app` *(update later when you attach your custom domain, comma-separated if multiple)*
   - `MONGODB_URI=<your Atlas URI>`
   - `JWT_SECRET=<your 48+ byte random hex secret>`
   - `JWT_EXPIRES_IN=8h`
   - `COOKIE_SAME_SITE=none` *(cross-origin Vercel frontend + Render backend)*
   - `COOKIE_SECURE=true`
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_RESUME_FOLDER=independent-it-career-support/resumes`
   - `SMTP_HOST`, `SMTP_PORT=587`, `SMTP_SECURE=false`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM`, `ADMIN_NOTIFICATION_EMAIL`
4. Deploy and wait for `/api/health` to return HTTP `200`:
   ```json
   {
     "success": true,
     "status": "ok",
     "database": "connected"
   }
   ```
5. Copy your live Render URL (e.g., `https://independent-it-career-support-api.onrender.com`).

### Create Your First Admin Account (One-Time Seed)

From Render's **Shell** tab (or from your local terminal pointing `MONGODB_URI` to Atlas with `ADMIN_SEED_NAME`, `ADMIN_SEED_EMAIL`, and `ADMIN_SEED_PASSWORD` temporarily set in your shell session):

```bash
cd server
npm run seed:admin
```

Verify the script prints success without errors, then clear temporary `ADMIN_SEED_*` secrets if run locally or in a shell session.

---

## Step 6: Deploy Frontend on Vercel

The repository includes [`client/vercel.json`](./client/vercel.json) with SPA routing, security headers, and `/admin/*` `noindex` headers.

1. Sign in to **Vercel -> Add New -> Project** and import your GitHub repository.
2. Configure Project Settings:
   - **Framework Preset:** Vite
   - **Root Directory:** `client`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Add **Environment Variables** in Vercel:
   - `VITE_API_BASE_URL=https://independent-it-career-support-api.onrender.com` *(your Render URL, no trailing slash)*
   - `VITE_CONTACT_EMAIL=<your official contact email>`
   - `VITE_WHATSAPP_NUMBER=<digits-only US number, e.g. 15551234567>`
4. Click **Deploy**.
5. Copy your Vercel URL (e.g., `https://independent-it-career-support.vercel.app`) and make sure it matches `CLIENT_ORIGIN` in Render (redeploy/save env on Render if needed).

---

## Step 7: Custom Domain & Safari Cross-Site Cookie Optimization (Recommended)

Because Safari Intelligent Tracking Prevention (ITP) can block third-party cookies between `vercel.app` and `onrender.com`, for maximum browser compatibility in production we recommend **either**:

1. **Subdomain Pairing (Easiest):**
   - Point `www.your-domain.com` (and apex `your-domain.com`) to **Vercel**.
   - Point `api.your-domain.com` to **Render** (under Render -> Settings -> Custom Domains).
   - Both sit on the same parent site (`your-domain.com`), so browsers treat cookies as first-party! You can then set `COOKIE_SAME_SITE=lax` and `COOKIE_SECURE=true`, `VITE_API_BASE_URL=https://api.your-domain.com`, and `CLIENT_ORIGIN=https://your-domain.com,https://www.your-domain.com`.

2. **Vercel `/api/*` Rewrite Proxy (Single Origin):**
   - Add a rewrite rule in `client/vercel.json` **above** the catch-all SPA rewrite so `/api/:path*` proxies directly to `https://independent-it-career-support-api.onrender.com/api/:path*`.
   - Leave `VITE_API_BASE_URL` blank and set `COOKIE_SAME_SITE=lax` + `COOKIE_SECURE=true`.
   - Note: Vercel serverless rewrites enforce request body limits; if candidates upload resumes near `5 MB`, Subdomain Pairing (`api.your-domain.com` direct to Render) is strongly preferred so multipart uploads never hit proxy limits.

---

## Step 8: Post-Deploy Smoke Test

After connecting DNS and HTTPS certificates:
1. Open `https://your-domain.com` and verify every public page loads cleanly on desktop and mobile.
2. Check `https://api.your-domain.com/api/health` returns `200 OK` with `"database": "connected"`.
3. Submit a test inquiry on `/contact-us` and a test resume on `/submit-profile` (using a test PDF), verify confirmation messages and email alerts arrive, and confirm no public URL exists for the uploaded resume.
4. Visit `/admin/login`, sign in with your seeded admin credentials, inspect dashboard stats, view/download the test resume, test status updates/notes, and delete the test candidate record afterwards so only real data remains.
