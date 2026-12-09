# itsdeckersite

Portfolio and app website for **It's Decker LLC**, built with [Astro](https://astro.build/) and deployed to GitHub Pages at `https://itsdecker.com/`.

## Pages

- `https://itsdecker.com/`: It's Decker portfolio, apps, and creator links
- `https://itsdecker.com/keys-ai/`: Keys AI feature showcase
- `https://itsdecker.com/keys-ai/privacy/`: Keys AI Privacy Policy
- `https://itsdecker.com/keys-ai/terms/`: Keys AI Terms of Service
- `https://itsdecker.com/pastagain/`: Pastagain feature showcase
- `https://itsdecker.com/pastagain/privacy/`: Pastagain Privacy Policy
- `https://itsdecker.com/pastagain/terms/`: Pastagain Terms of Service

## Local development

```sh
npm install
npm run dev
```

Build and preview the production output locally:

```sh
npm run build
npm run preview
```

Run type and Astro template checks:

```sh
npm run check
```

## Updating apps & screenshots

All app copy, status badges, Play Store links, FAQs, and scroll showcase beats live in [`src/data/apps.ts`](src/data/apps.ts).

- **Add a Play Store link or flip status:** Update `storeUrl`, `status`, and `statusLabel` in `src/data/apps.ts`.
- **Swap in real screenshots:** Drop PNGs into `src/assets/screenshots/keys-ai/` or `src/assets/screenshots/pastagain/`, import them in `src/data/apps.ts`, and set `screenshotLight` (and optionally `screenshotDark`) on the corresponding `ScrollStep`. Astro automatically optimizes them and swaps light/dark screenshots with the theme toggle.

## GitHub Pages deployment

Deploys automatically via `.github/workflows/deploy.yml` on pushes to `main`. In the GitHub repository **Settings → Pages**, set **Source** to **GitHub Actions** and confirm `itsdecker.com` with **Enforce HTTPS** enabled.
