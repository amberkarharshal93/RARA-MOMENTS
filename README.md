# RARA Moments V2 — Visual Prototype

This repository contains the React + Vite source for the RARA Moments visual prototype.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## GitHub Pages

A GitHub Actions workflow is included at `.github/workflows/deploy.yml`.

After creating the repository and uploading these files to the `main` branch:
1. Open repository Settings → Pages.
2. Under Build and deployment, choose **GitHub Actions** as the source.
3. Push/commit a change, or run the workflow from the Actions tab.
4. GitHub will publish the built `dist` folder and show the Pages URL.

The app uses HashRouter, which is compatible with GitHub Pages project URLs.

This is a frontend prototype. It does not include production backend, database, authentication, payments, or live quotation submission.
