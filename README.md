# Studies002 — Holiness Without Self-Perfection

A Scripture-centered, modular, PWA-ready Bible study examining sinless perfectionism, sanctification, sin, and the believer's dependence on Christ.

## Project structure

- `index.html` — application shell and semantic layout
- `css/styles.css` — responsive visual system based on the Studies001 forest-green / warm-gold design language
- `js/content.js` — full study content and discussion questions
- `js/app.js` — navigation, reading progress, worksheet persistence, install prompt, and service-worker registration
- `manifest.webmanifest` — PWA metadata
- `service-worker.js` — offline app-shell caching
- `assets/icon.svg` — app icon

## Run locally

Open `index.html` in a browser for basic reading. For PWA installation and service-worker/offline behavior, serve the folder over HTTPS or localhost.

## Edit the study

Edit the `window.studySections` array in `js/content.js` to revise or add sections. Keep each section's `id` unique. Edit `window.studyQuestions` to change the reflection worksheet.

## PWA notes

The service worker caches the app shell for offline use. Increment `CACHE_VERSION` in `service-worker.js` whenever you publish changed assets so returning users receive the updated cache.

## Study principle

ChatGPT is a study aid, not the authority over Scripture. Read passages in context, pray for wisdom, and test conclusions against the whole counsel of God.
