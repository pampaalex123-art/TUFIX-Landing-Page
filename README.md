# TUFIX Landing Page

Marketing site for [TUFIX](https://tufix.vercel.app), the home-services marketplace for Bolivia. The landing page is published at [https://tufix.netlify.app](https://tufix.netlify.app).

## Run locally

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`
2. Start the dev server:
   `npm run dev`
3. Open `http://localhost:3000`

The page defaults to Spanish. Use the ES/EN toggle in the header to switch language.

## Checks

- `npm run lint` — TypeScript (`tsc --noEmit`)
- `npm run build` — production build to `dist/`

Questions submitted on the site post to the Netlify Form named `questions`. Keep the hidden form in `index.html` so Netlify can detect that form.
