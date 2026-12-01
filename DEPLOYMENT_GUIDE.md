# Zero-Budget Setup & Free Deployment Guide — Independent IT Career Support

This guide explains how to run this project locally at **\$0 cost** and optionally deploy it using **free tiers only** (**GitHub Free**, **MongoDB Atlas M0 Free**, **Render Free**, and **Vercel Hobby**) without buying a domain or paying for external services.

> Read [ENVIRONMENT_SETUP.md](./ENVIRONMENT_SETUP.md) first to understand required vs. optional variables.

---

## 1. Free Tools vs. Paid Features (Know Before You Deploy)

### Included at \$0 Cost
- **GitHub Free:** Private repository hosting and source control.
- **MongoDB Atlas `M0` Free:** `512 MB` cloud database (already connected via `server/.env` locally).
- **Private Local Resume Storage (Dev/Learning Default):** Stores dummy PDF/DOCX uploads outside public folders in `server/private-uploads/resumes/` with `5 MB` cap, magic-byte validation, path-traversal protection, admin-only streaming downloads, and delete cleanup.
- **Console Notification Logger (`[dev-notify]`):** Logs non-PII submission events safely to the backend terminal when SMTP is disabled.
- **Vercel Hobby (Free, Non-Commercial/Personal Learning):** Static React + Vite hosting on `https://<project>.vercel.app` with free HTTPS.
- **Render Free (Free Web Service):** Node.js + Express hosting on `https://<service>.onrender.com` with free HTTPS. *(Availability and monthly free-hour limits are governed by Render’s current Free plan terms.)*

### Important Free-Tier Limitations
1. **Local Storage Is Temporary on Render Free:** Render Free uses an **ephemeral filesystem**. Local files saved in `server/private-uploads/resumes/` stay intact on your PC during local learning, but on Render Free they are **wiped whenever the service sleeps, restarts, or redeploys**. Do **not** upload real candidate resumes or real personal data.
2. **Cold Starts / Sleeping Services:** Render Free services sleep after ~15 minutes of inactivity and take ~30–60 seconds to wake up on the next request. (The frontend upload client allows a `60s` timeout.)
3. **Provider-Generated Subdomains & Safari Cookies:** Without a custom domain, `.vercel.app` and `.onrender.com` are cross-origin sites (`SameSite=None; Secure=true`). Safari Intelligent Tracking Prevention (ITP) may block third-party admin login cookies between `.vercel.app` and `.onrender.com`—use Chrome, Edge, or Firefox to test `/admin/login` on free subdomains.
4. **No Automated Cloud Backups on Atlas M0:** MongoDB Atlas M0 does not include automated snapshot backups.
5. **No Outbound Inbox Emails Without SMTP:** Form submissions succeed (`201 Created`) and log `[dev-notify]` events to the server console instead of emailing real inboxes.

### Features That Require Paid Plans (Not Needed Here)
- Custom domain registration (`.com` / `.org`) and DNS email (`SPF`/`DKIM`/`DMARC`) setup
- Always-on (zero-sleep) backend instances & persistent Render Disks (`plan: starter` or higher)
- MongoDB Atlas automated continuous backups (`M10+`)
- High-volume commercial transactional email delivery

*(Optional Free Upgrade Path Later: If you ever want uploaded test resumes to persist across Render Free sleeps at \$0 cost, you can optionally connect a **Cloudinary Free** account or **Supabase Storage Free** bucket—Cloudinary support is already built in and activates automatically if you add its env vars.)*

---

## 2. Architecture Overview (Zero-Budget Mode)

```text
Browser (HTTPS on provider URL or http://localhost:5173)
   │
   ├──► Vercel Hobby Static Edge (React + Vite SPA from client/)
   │       └─ Security headers + X-Robots-Tag: noindex on /admin/*
   │
   └──► Render Free Web Service or Local Node Server (Express API in server/)
           ├─ HttpOnly JWT cookie auth + CSRF origin/header checks
           ├─ MongoDB Atlas M0 Free (Candidates, Inquiries, Admins)
           ├─ Private Local Storage (server/private-uploads/resumes/) [Default]
           │   └─ Optional: Cloudinary Free (type: authenticated) if configured
           └─ PII-Free Console Logger ([dev-notify]) [Default]
               └─ Optional: SMTP transporter if configured
```

---

## 3. Recommended Learning Workflow (Local First, Deploy Later)

### Stage 1: GitHub Free (Already Done)
- Source code lives safely in your private GitHub repository with `.gitignore` blocking `.env` files, `node_modules/`, `client/dist/`, and `private-uploads/`.

### Stage 2: MongoDB Atlas M0 Free (Already Connected Locally)
- Cluster `Cluster0` (`us-east-1`) connected using `itcs_app_user` (`readWriteAnyDatabase`) and database `independent_it_career_support`.
- **Important note before free Render deployment:** Render Free outbound IP addresses are dynamic/shared, not your home PC IP. When you deploy to Render Free later, you will need to configure Atlas Network Access for Render’s allowed IPs (or review Render’s published outbound IP list in Atlas Network Access—never leave broad access enabled carelessly with weak passwords).

### Stage 3: Local Full-Stack Practice (100% Free on Your PC)
1. Ensure `server/.env` has `MONGODB_URI`, a strong generated `JWT_SECRET`, and `CLIENT_ORIGIN=http://localhost:5173`.
2. Leave `CLOUDINARY_*` and `SMTP_*` empty.
3. Run `npm run seed:admin` inside `server/` with temporary `ADMIN_SEED_*` variables to create your local admin login.
4. Start `npm run dev` in `server/` and `npm run dev` in `client/`.
5. Practice submitting dummy PDF/DOCX resumes, inspecting `[dev-notify]` console logs, logging into `/admin/login`, downloading private resumes, updating statuses/notes, and deleting dummy records.

---

## 4. Optional Free Cloud Deployment (When Ready)

### A. Backend on Render Free (`render.yaml`)
The included [`render.yaml`](./render.yaml) is preconfigured with **`plan: free`**:
1. Sign in to **[https://render.com](https://render.com)** (using your GitHub account, Free tier—no paid plan selection).
2. Choose **New + -> Blueprint** (or **New + -> Web Service** with **Root Directory** = `server`, **Build Command** = `npm install`, **Start Command** = `npm start`, **Health Check Path** = `/api/health`).
3. Confirm plan is **Free (`$0/month`)**.
4. Enter only the **3 required** secret/origin environment variables:
   - `CLIENT_ORIGIN` *(update after Vercel gives you your `.vercel.app` URL)*
   - `MONGODB_URI` *(your Atlas M0 string)*
   - `JWT_SECRET` *(generate a fresh 48-byte random hex string for production)*
   Keep `NODE_ENV=production`, `COOKIE_SAME_SITE=none`, `COOKIE_SECURE=true`, and `RESUME_STORAGE_MODE=auto`.
5. Wait for `/api/health` to report HTTP `200` (`"database": "connected"`).
6. Seed your admin user once from your local terminal (temporarily pointing `server/.env` or shell `MONGODB_URI` to the Atlas DB if not already seeded—you only need to seed the database once!).

### B. Frontend on Vercel Hobby (`client/vercel.json`)
1. Sign in to **[https://vercel.com](https://vercel.com)** (Hobby Free plan for personal learning projects).
2. Click **Add New -> Project** and import your GitHub repository.
3. Set:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `client`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Set **Environment Variables** in Vercel:
   - `VITE_API_BASE_URL=https://<your-render-service>.onrender.com` *(no trailing slash)*
   - Leave `VITE_CONTACT_EMAIL` / `VITE_WHATSAPP_NUMBER` blank or with harmless demo placeholders.
5. Deploy and copy your generated `https://<your-project>.vercel.app` URL.
6. Paste that exact `https://<your-project>.vercel.app` URL into `CLIENT_ORIGIN` in Render so CORS and CSRF checks allow browser requests.

### C. Alternative Free Host Note (If Render Free Limits Are Reached)
If Render’s free hours or sleep rules do not suit your testing later, the standard Node/Express backend (`server/`) can also run on any Node-compatible free/sandbox tier (e.g., Koyeb Free, Glitch/Fly/local tunnel during demos) with zero code lock-in, as long as `NODE_ENV`, `PORT`, `MONGODB_URI`, `JWT_SECRET`, and `CLIENT_ORIGIN` are set.
