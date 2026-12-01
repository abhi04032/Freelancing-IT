# Independent IT Career Support

Full-stack web application and private admin dashboard for **Independent IT Career Support**, configured as a **zero-budget (`$0`) learning project** to practice React, Vite, Node.js, Express, MongoDB Atlas, private file uploads, cookie-based JWT authentication, CSRF defense, and free-tier deployment.

> **Important Learning & Privacy Notice:** Do **not** upload real candidate resumes or real personal data when running in zero-budget learning mode. Use synthetic/dummy PDF and DOCX test files only.

## Project Structure

```text
freelancing IT/
├── PRD.md                    # Product Requirements Document
├── DEVELOPMENT_PLAN.md       # Architecture & zero-budget implementation overview
├── ENVIRONMENT_SETUP.md      # Local & free-tier environment variables guide
├── DEPLOYMENT_GUIDE.md       # Zero-budget GitHub / MongoDB Atlas / Render / Vercel guide
├── PRODUCTION_CHECKLIST.md   # Security, testing & free-tier launch checklist
├── render.yaml               # Render Free Web Service blueprint (optional free hosting)
├── design preference/        # Approved Google Stitch exports + DESIGN_GUIDELINES.md
├── client/                   # React + Vite + Tailwind CSS + Lucide React frontend
└── server/                   # Node.js + Express + Mongoose backend API
```

## Zero-Budget Learning Stack (`$0`)

- **Frontend:** React + Vite + Tailwind CSS + Lucide React (`client/`) — deploys optionally on **Vercel Hobby Free**.
- **Backend API:** Node.js + Express + Zod (`server/`) — runs locally or optionally on **Render Free**.
- **Database:** **MongoDB Atlas `M0` Free** (`512 MB` storage).
- **Resume Storage (Default Local):** Stored privately on local disk outside public/static directories (`server/private-uploads/resumes/`), retaining PDF/DOCX magic-byte verification, `5 MB` size limit, path-traversal protection, and admin-only authenticated downloads. *(Cloudinary remains optional and disabled by default.)*
- **Notifications (Default Console):** Logs safe, non-PII `[dev-notify]` events to the server console without passwords or personal details. *(SMTP email remains optional and disabled by default.)*
- **Source Control:** **GitHub Free** private repository.

> **Free-Tier Limitations:** Local resume storage is for local learning/testing only (Render Free uses an ephemeral filesystem that wipes uploaded files on sleep/redeploy and sleeps after ~15 minutes of inactivity).

## Prerequisites

- **Node.js** >= 20 LTS (verified on Node `v26.13.1`)
- **npm** >= 10
- **MongoDB Atlas `M0` Free** connection string (`MONGODB_URI`)

## Local Setup & Running

### 1. Backend (`server/`)

```bash
cd server
npm install
cp .env.example .env
# Add your MongoDB Atlas M0 URI and a generated random JWT_SECRET to server/.env
# Cloudinary and SMTP fields stay blank for zero-budget local development
npm run seed:admin
npm run dev
```

Available backend scripts:
- `npm run dev` — Starts the Express API with `node --watch src/server.js` (default port `5000`)
- `npm start` — Starts the Express API in standard mode
- `npm run seed:admin` — Creates/updates your initial local test Admin account using `ADMIN_SEED_*`
- `npm run check` — Runs Node syntax checks across core server modules
- `npm test` — Runs backend tests (`node --test tests/*.test.js`)

Health check endpoint: `GET http://localhost:5000/api/health`

### 2. Frontend (`client/`)

```bash
cd client
npm install
cp .env.example .env
npm run dev
```

Available frontend scripts:
- `npm run dev` — Starts Vite dev server on `http://localhost:5173` (proxies `/api/*` to `http://localhost:5000`)
- `npm run build` — Builds production bundle into `client/dist/`
- `npm run preview` — Previews the production Vite build locally
- `npm test` — Runs frontend validation & security unit tests

## Documentation Guides

- [ENVIRONMENT_SETUP.md](./ENVIRONMENT_SETUP.md) — Required vs. optional variables for zero-budget dev and free hosting.
- [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) — Step-by-step free deployment walkthrough and free-tier limitations.
- [PRODUCTION_CHECKLIST.md](./PRODUCTION_CHECKLIST.md) — Security, privacy, and testing verification checklist.

## Security Notes

- Never commit `.env` files, uploaded resumes (`server/private-uploads/`), or real credentials.
- Use `.env.example` in `client/` and `server/` strictly as variable templates.
