# Independent IT Career Support

Web platform and private operations dashboard for **Independent IT Career Support** (USA-only independent IT career support and recruitment assistance).

## Project Structure

```text
freelancing IT/
├── PRD.md                    # Product Requirements Document
├── DEVELOPMENT_PLAN.md       # Phased architecture & implementation plan
├── design preference/        # Approved Google Stitch exports + DESIGN_GUIDELINES.md
├── client/                   # React + Vite + Tailwind CSS + Lucide React frontend
└── server/                   # Node.js + Express + Mongoose backend API
```

## Prerequisites

- **Node.js** >= 20 LTS (verified on Node `v26.13.1`)
- **npm** >= 10
- **MongoDB Atlas** connection string (required before Phase 1+ data endpoints and production start)

## Local Setup & Running

### 1. Backend (`server/`)

```bash
cd server
npm install
cp .env.example .env
# Populate .env with your local/Atlas credentials (never commit .env)
npm run dev
```

Available backend scripts:
- `npm run dev` — Starts the Express API with `node --watch src/server.js` (default port `5000`)
- `npm start` — Starts the Express API in standard mode
- `npm run check` — Runs Node syntax checks across entry/config modules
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

## Security Notes

- Never commit `.env` files or real credentials.
- Use `.env.example` in `client/` and `server/` strictly as variable templates.
