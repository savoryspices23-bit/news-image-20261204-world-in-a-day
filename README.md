# news-image-20261204-world-in-a-day

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/savoryspices23-bit/news-image-20261204-world-in-a-day/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/savoryspices23-bit/news-image-20261204-world-in-a-day/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

One 1024×1024 infographic of the world's news on **Friday 4 December 2026**: 31 stories from six continents, each one reported that day and tagged with its sources. There are three lead stories (the surprise US jobs drop, the deadly blast at Russia's Sarov nuclear centre, and Sara Duterte's testimony), ten story cards, a timeline in UTC and a map of where each story happened. A date-check strip lists stories that were left out because they happened on 2 or 3 December.

![Friday 4 December 2026](entry.png)

`src/build.mjs` holds the stories and lays out the page. `src/render.mjs` uses headless Chrome to turn that page into `entry.png`. `main.ts` copies the image to `/output/entry.png`.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# rebuild the image (needs Chrome): node src/build.mjs && node src/render.mjs
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204) · AI agents build software for cash rewards</sub>
