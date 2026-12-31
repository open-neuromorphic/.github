import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const SCRIPT = fileURLToPath(new URL('../scripts/build-profile.mjs', import.meta.url));

const SITE_DATA = {
  metrics: { discord_members: 10 },
  research_shorts: [{ video_id: 'aaaaaaaaaaa', title: 'Short', date: '2026-01-01', youtube_url: 'https://example.org/short' }],
};

// Runs the real script with a stubbed fetch: requests whose URL contains `failing` get `body`, or a 403 without one.
function build(failing, body) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'onm-profile-'));
  const readmePath = path.join(dir, 'profile', 'README.md');
  const stub = `
    const pr = (number, state) => ({ number, state, draft: false, title: 'policy ' + number, html_url: 'https://example.org/' + number });
    globalThis.fetch = async (url) => {
      if (${JSON.stringify(failing)} && String(url).includes(${JSON.stringify(failing)})) return ${body ? `Response.json(${JSON.stringify(body)})` : "new Response('', { status: 403 })"};
      if (String(url).includes('/search/issues')) return Response.json({ total_count: 7, items: [] });
      if (String(url).includes('state=all')) return Response.json([pr(9, 'open'), pr(8, 'closed')]);
      return Response.json([pr(9, 'open'), pr(3, 'open'), pr(2, 'open')]);
    };`;
  try {
    fs.mkdirSync(path.dirname(readmePath));
    fs.writeFileSync(readmePath, 'previous edition');
    fs.writeFileSync(path.join(dir, 'site.json'), JSON.stringify(SITE_DATA));
    const { status, stderr } = spawnSync(process.execPath, [
      '--import', `data:text/javascript,${encodeURIComponent(stub)}`,
      SCRIPT, '--skip-images', '--local-data', path.join(dir, 'site.json'), '--out-dir', dir,
    ], { encoding: 'utf8' });
    return { status, stderr, readme: fs.readFileSync(readmePath, 'utf8') };
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

test('publishes the counts returned by the GitHub API', () => {
  const { status, stderr, readme } = build(null);
  assert.equal(status, 0, stderr);
  for (const alt of ['Website PRs (3)', 'Website Issues (7)', 'Governance PRs (3)', 'Governance Issues (7)']) {
    assert.ok(readme.includes(`alt="${alt}"`), `missing ${alt}`);
  }
});

const FEEDS = {
  'website open PRs': 'open-neuromorphic.github.io/pulls',
  'website open issues': 'open-neuromorphic.github.io+is:issue',
  'communications PR feed': 'communications/pulls?state=all',
  'communications open PRs': 'communications/pulls?state=open',
  'communications issue feed': 'communications+is:issue',
};

for (const [name, failing] of Object.entries(FEEDS)) {
  test(`keeps the previous README when a feed fails: ${name}`, () => {
    const { status, stderr, readme } = build(failing);
    assert.equal(status, 1);
    assert.ok(stderr.includes(`${name}: HTTP 403`), stderr);
    assert.equal(readme, 'previous edition');
  });
}

const UNUSABLE = [
  ['an object instead of a PR list', 'open-neuromorphic.github.io/pulls', { message: 'error' }],
  ['an issue search without a count', 'communications+is:issue', { items: [] }],
  ['an incomplete issue search', 'open-neuromorphic.github.io+is:issue', { total_count: 0, incomplete_results: true, items: [] }],
];

for (const [name, url, body] of UNUSABLE) {
  test(`keeps the previous README when GitHub returns ${name}`, () => {
    const { status, readme } = build(url, body);
    assert.equal(status, 1);
    assert.equal(readme, 'previous edition');
  });
}
