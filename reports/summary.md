# Demo results

Run on 2026-11-27 with Playwright 1.63.0. Retries are off for every run. Duration is the run duration Playwright records in its JSON report. Shards ran one after another on this machine.

| Run | Tests | Passed | Failed | Flaky | Duration (s) | Raw report |
|---|---|---|---|---|---|---|
| Full suite, 1 worker | 61 | 61 | 0 | 0 | 58.7 | [workers-1.json](workers-1.json) |
| Full suite, 2 workers | 61 | 61 | 0 | 0 | 28.7 | [workers-2.json](workers-2.json) |
| Shard 1/4, 1 worker | 18 | 18 | 0 | 0 | 16.8 | [shard-1-of-4.json](shard-1-of-4.json) |
| Shard 2/4, 1 worker | 15 | 15 | 0 | 0 | 14.2 | [shard-2-of-4.json](shard-2-of-4.json) |
| Shard 3/4, 1 worker | 15 | 15 | 0 | 0 | 14.3 | [shard-3-of-4.json](shard-3-of-4.json) |
| Shard 4/4, 1 worker | 13 | 13 | 0 | 0 | 11.8 | [shard-4-of-4.json](shard-4-of-4.json) |
| save-draft test, repeated 50 times | 50 | 32 | 18 | 0 | 21.5 | [repeat-each-50.json](repeat-each-50.json) |
