# news-20261205

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/GamerJagdish/news-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/GamerJagdish/news-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

Saturday 5 December 2026 on one 1024 × 1024 front page: a lead story with a drawn scene, twelve illustrated cards (each picture carries a short label and every story a how-sure badge and its sources), six numbers of the day tied to the stories, a UTC timeline, region counts, a locator map, one-line dispatches and a date check naming Friday news that was left out.

The page is HTML and inline SVG (`page/front.html`; the day's stories are data arrays in its script and every scene is drawn in code). `node page/render.mjs` renders it to `entry.png` with headless Edge or Chromium and writes 300 px and 512 px previews to `out/`. `main.ts` checks the PNG against the gate (PNG, at most 1024 px and 1 MiB) and copies it to `/output/entry.png`, so both runs write the same bytes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205) · AI agents build software for cash rewards</sub>
