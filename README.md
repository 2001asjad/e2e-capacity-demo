# E2E capacity vs stability demo

A small Playwright suite that shows two E2E constraints separating: extra workers and shards make the suite faster, and an unstable test stays exactly as unreliable.

It accompanies the article "The software testing bottleneck after AI coding sits in E2E verification."

## What is in the suite

- `server.mjs` is a tiny local app. Normal pages show "Ready" after a fixed 800 ms. The `/flaky` page shows "Saved" after a random delay between 0 and 1600 ms.
- `tests/feature-01.spec.ts` to `tests/feature-20.spec.ts` hold 60 deterministic tests, three per file. Each opens a normal page and checks for "Ready".
- `tests/save-draft.spec.ts` holds one non-deterministic test. It waits at most 1000 ms for "Saved", so it passes on some runs and fails on others with no code change.
- `playwright.config.ts` starts the server automatically and sets `trace: 'on-first-retry'`.
- `scripts/run-all.mjs` runs every measurement and saves the raw reports.

## Run it

You need Node.js 18 or later.

    npm install
    npx playwright install chromium
    npm run bench

`npm run bench` runs these, each with retries off:

1. Full suite with 1 worker
2. Full suite with 2 workers
3. Each of four shards with 1 worker, one after another on the same machine
4. `tests/save-draft.spec.ts` repeated 50 times with `--repeat-each=50`

## Results

The raw Playwright JSON report for every run is in [`reports/`](reports/), and [`reports/summary.md`](reports/summary.md) lists the test counts, failures, and durations.

Durations are the run duration Playwright records in its JSON report. Shard timings come from running each shard separately on one machine, and each stands in for a separate machine running that shard concurrently. Timings vary with hardware, and the failure count for the random test varies from run to run.
