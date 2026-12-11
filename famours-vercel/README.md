# FAMOURS — Official K-Pop Lightstick

React + Vite storefront prepared for Vercel deployment.

## Run locally

1. Install Node.js (current LTS).
2. Run `npm install`.
3. Run `npm run dev`.

## Build

Run `npm run build`. Vite outputs the production site to `dist/`.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Vercel should detect **Vite** automatically. Confirm these settings:
   - Framework preset: `Vite`
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
4. Click **Deploy**.

`vercel.json` includes an SPA rewrite so direct navigation and refreshes resolve to the app.

## Environment variables

The exported storefront source does not currently reference `GEMINI_API_KEY` or `APP_URL`; no environment variables are required for the included frontend. If you later add server-side Gemini features, keep the API key in Vercel Project Settings → Environment Variables and call Gemini from a server-side function—never expose the secret as a `VITE_` variable.
