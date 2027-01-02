# RARA Moments

React, Vite and TypeScript source for the RARA Moments gifting catalogue.

## Local development

```bash
npm install
npm run dev
```

## Checks

```bash
npm run typecheck
npm run build
```

## GitHub Pages

The workflow at `.github/workflows/static.yml` builds the site and deploys the `dist` folder to GitHub Pages when changes are pushed to `main`. The app uses `HashRouter` for GitHub Pages project URLs.

The website is a static catalogue. Quote requests are prepared for WhatsApp; it does not include a database, customer login or online payments.
