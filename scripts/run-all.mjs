// Runs every measurement from the article, saves each raw Playwright JSON report
// to reports/, and writes reports/summary.md with the results.
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const runs = [
  { name: 'workers-1', label: 'Full suite, 1 worker', args: ['--workers=1', '--retries=0'] },
  { name: 'workers-2', label: 'Full suite, 2 workers', args: ['--workers=2', '--retries=0'] },
  { name: 'shard-1-of-4', label: 'Shard 1/4, 1 worker', args: ['--shard=1/4', '--workers=1', '--retries=0'] },
  { name: 'shard-2-of-4', label: 'Shard 2/4, 1 worker', args: ['--shard=2/4', '--workers=1', '--retries=0'] },
  { name: 'shard-3-of-4', label: 'Shard 3/4, 1 worker', args: ['--shard=3/4', '--workers=1', '--retries=0'] },
  { name: 'shard-4-of-4', label: 'Shard 4/4, 1 worker', args: ['--shard=4/4', '--workers=1', '--retries=0'] },
  { name: 'repeat-each-50', label: 'save-draft test, repeated 50 times', args: ['tests/save-draft.spec.ts', '--repeat-each=50', '--retries=0'] },
];

mkdirSync('reports', { recursive: true });
const rows = [];
for (const run of runs) {
  const file = `reports/${run.name}.json`;
  console.log(`\nRunning: ${run.label}`);
  spawnSync('npx', ['playwright', 'test', ...run.args, '--reporter=json'], {
    stdio: ['ignore', 'ignore', 'inherit'],
    shell: true,
    env: { ...process.env, PLAYWRIGHT_JSON_OUTPUT_NAME: file },
  });
  const s = JSON.parse(readFileSync(file, 'utf8')).stats;
  const total = s.expected + s.unexpected + s.flaky + s.skipped;
  const row = { ...run, file, total, passed: s.expected, failed: s.unexpected, flaky: s.flaky, seconds: (s.duration / 1000).toFixed(1) };
  rows.push(row);
  console.log(`  ${row.total} tests, ${row.passed} passed, ${row.failed} failed, ${row.flaky} flaky, ${row.seconds} s`);
}

const pw = JSON.parse(readFileSync('node_modules/@playwright/test/package.json', 'utf8')).version;
const table = [
  '| Run | Tests | Passed | Failed | Flaky | Duration (s) | Raw report |',
  '|---|---|---|---|---|---|---|',
  ...rows.map(r => `| ${r.label} | ${r.total} | ${r.passed} | ${r.failed} | ${r.flaky} | ${r.seconds} | [${r.name}.json](${r.name}.json) |`),
];
writeFileSync('reports/summary.md', `# Demo results\n\nRun on ${new Date().toISOString().slice(0, 10)} with Playwright ${pw}. Retries are off for every run. Duration is the run duration Playwright records in its JSON report. Shards ran one after another on this machine.\n\n${table.join('\n')}\n`);
console.log('\nDone. Results are in reports/summary.md');
