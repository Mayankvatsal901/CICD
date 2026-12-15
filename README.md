# Express CI/CD Demo

A minimal Node.js + Express application set up to demonstrate **CI/CD with GitHub Actions and Render**.

## Endpoints

- `GET /` — Returns a welcome JSON payload
- `GET /health` — Health check endpoint (`status`, `uptime`, `timestamp`)
- `GET /api/greet?name=YourName` — Returns a greeting message

## Run Locally

```bash
npm install
npm start
```

Run tests:

```bash
npm test
```

## CI/CD Setup (GitHub Actions + Render)

1. Push this repository to GitHub (`main` branch).
2. On [Render](https://render.com), create a **New Web Service** connected to your GitHub repo:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free`
3. In Render **Settings → Build & Deploy**, set **Auto-Deploy** to **Off** and copy your **Deploy Hook** URL.
4. In GitHub **Settings → Secrets and variables → Actions**, add a repository secret named `RENDER_DEPLOY_HOOK` with your Deploy Hook URL.
5. Push changes to `main` — GitHub Actions runs `npm test` first and triggers Render only if all tests pass.
