# App Screenshots

Drop real Android screenshots here when ready, then import and wire them up in `src/data/apps.ts`:

```
src/assets/screenshots/
├── keys-ai/
│   ├── chat-light.png
│   ├── chat-dark.png
│   ├── fork-light.png
│   ├── fork-dark.png
│   ├── providers-light.png
│   ├── providers-dark.png
│   ├── controls-light.png
│   └── controls-dark.png
└── pastagain/
    ├── capture-light.png
    ├── capture-dark.png
    ├── pantry-light.png
    ├── pantry-dark.png
    ├── markdown-light.png
    ├── markdown-dark.png
    ├── backups-light.png
    └── backups-dark.png
```

In `src/data/apps.ts`, set `screenshotLight` and `screenshotDark` on any `ScrollStep`. Astro will automatically optimize and convert them to responsive WebP/AVIF at build time.
