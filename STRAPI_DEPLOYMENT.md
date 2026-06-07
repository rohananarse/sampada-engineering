# Deploying Strapi to Railway + connecting to Vercel

This wires the Strapi backend (currently local-only with SQLite) to a real production
host so the Vercel-deployed Next.js frontend can talk to it. Code/config changes are
already done (see "What I changed" below) — what's left requires your accounts, so
follow the steps in order.

## What I changed in the repo

- `backend/config/database.ts` — already supported Postgres via `DATABASE_CLIENT` /
  `DATABASE_URL` env vars, no edit needed. Added the `pg` driver to `package.json`.
- `backend/.env.example` — documented the new production env vars
  (`DATABASE_CLIENT`, `DATABASE_URL`, `DATABASE_SSL*`).
- `backend/railway.json` — tells Railway to run `npm run build` then `npm run start`.

Media uploads stay on Strapi's default **local disk storage** — no third-party media
service needed. Railway persists them via a mounted volume (Step 2).

## Step 1 — Create a Railway project (Strapi host + Postgres database)

1. Sign up at https://railway.app (GitHub login is easiest since your code is on GitHub)
2. **New Project → Deploy from GitHub repo** → pick `sampada-engineering`
   (or whatever your repo is named)
3. Because this is a monorepo (Next.js at the root, Strapi in `backend/`), open the
   new service's **Settings → Source** and set **Root Directory** to `backend`
4. Still in Settings, confirm:
   - **Build Command**: `npm run build` (Railway should pick this up from `railway.json`)
   - **Start Command**: `npm run start`
5. **New → Database → Add PostgreSQL** in the same project. Railway provisions it and
   exposes a `DATABASE_URL` reference variable you can wire into the Strapi service.

## Step 2 — Add a persistent volume for uploads

Without this, every redeploy wipes uploaded images (Railway containers are ephemeral
by default).

1. On the Strapi service → **Settings → Volumes → New Volume**
2. Set the **mount path** to:
   ```
   /app/public/uploads
   ```
   (Railway places your repo's `backend/` contents at `/app` inside the container,
   since you set Root Directory to `backend`)
3. Pick a small size (1 GB is plenty for a light site; you can grow it later)

## Step 3 — Set environment variables on the Railway Strapi service

Open the Strapi service → **Variables** and add:

```
HOST=0.0.0.0
PORT=1337
NODE_ENV=production

# Generate fresh secrets locally — do NOT reuse the ones from backend/.env
APP_KEYS=<comma-separated random strings>
API_TOKEN_SALT=<random string>
ADMIN_JWT_SECRET=<random string>
TRANSFER_TOKEN_SALT=<random string>
JWT_SECRET=<random string>
ENCRYPTION_KEY=<random string>

# Database — reference the Postgres service Railway just created
DATABASE_CLIENT=postgres
DATABASE_URL=${{Postgres.DATABASE_URL}}
DATABASE_SSL=true
DATABASE_SSL_REJECT_UNAUTHORIZED=false
```

> Reference variables: typing `${{Postgres.DATABASE_URL}}` in the Variables editor
> lets Railway auto-fill the live connection string from the Postgres service —
> no copy-pasting required, and it stays correct if Railway ever rotates it.

I already generated fresh random secrets for you in chat — paste those six values
into `APP_KEYS` (two comma-separated values) and the five single-value fields above.

## Step 4 — Deploy and create your admin account

1. Railway will build and deploy automatically once variables are set (or click
   **Deploy** manually).
2. Once it's live, Railway shows a public URL like
   `https://your-service.up.railway.app`. Open `<that-url>/admin` and create your
   first Strapi admin account (this is a fresh empty database — none of your local
   content carries over).
3. Re-create your content types' data, or use Strapi's
   [data transfer tool](https://docs.strapi.io/cms/data-management/transfer) to push
   your local content/media into the new instance:
   ```bash
   # from backend/, pointing at the deployed instance
   npm run strapi transfer -- --to https://your-service.up.railway.app/admin
   ```
   (Requires generating a transfer token in the new instance's
   Settings → Transfer Tokens first.)
4. In the new Strapi admin, go to **Settings → API Tokens → Create new API Token**,
   give it **Read-only** access (the frontend only reads), and copy the token —
   you'll need it in Step 5.

## Step 5 — Point Vercel at the hosted Strapi instance

In your Vercel project (Settings → Environment Variables), set:

```
NEXT_PUBLIC_STRAPI_URL=https://your-service.up.railway.app
NEXT_PUBLIC_STRAPI_TOKEN=<the read-only API token from Step 4>
REVALIDATE_TIME=30
```

Then redeploy the Vercel project (Deployments → ⋯ → Redeploy) so the new env vars
take effect.

## Step 6 — Verify end to end

1. Visit your live Vercel site and confirm products/capabilities/contact pages load
   data from the new Strapi instance (not the old local one).
2. Edit something in the new Strapi admin (e.g. a product title), wait ~30s
   (`REVALIDATE_TIME`), and refresh the live site to confirm the change appears.
3. Upload a new image in the admin, redeploy the Railway service once (to confirm
   the volume persists it), and verify the image still loads.
4. Check the Railway service logs for errors if anything looks off.

## Notes / gotchas

- **Local dev keeps working unchanged** — without `DATABASE_CLIENT=postgres` set,
  `database.ts` defaults to SQLite, and uploads keep using local disk storage either
  way. Your `backend/.env` doesn't need to change.
- **Don't reuse local secrets in production** — generate new `APP_KEYS` /
  `ADMIN_JWT_SECRET` / etc. for the hosted instance (see Step 3).
- **CORS**: Strapi's default CORS middleware allows all origins for the public API
  by default in this setup (`strapi::cors` with no custom config), so the Vercel
  domain doesn't need to be allow-listed. If you tighten CORS later, add your Vercel
  domain to `backend/config/middlewares.ts`.
