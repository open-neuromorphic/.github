import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { renderHeroCard, renderCtaCard, renderKpiCard, renderShortsCard } from './templates.mjs';

const SITE_DATA_URL = process.env.SITE_DATA_URL || 'https://open-neuromorphic.org/github-profile.json';
const DISCORD_INVITE_CODE = 'hUygPUdD8E';
const DISCORD_API_URL = `https://discord.com/api/v10/invites/${DISCORD_INVITE_CODE}?with_counts=true`;
const COMMS_PRS_URL = 'https://api.github.com/repos/open-neuromorphic/communications/pulls?state=all&per_page=15';
const RAW_ASSETS_BASE = 'https://raw.githubusercontent.com/open-neuromorphic/.github/assets';

function parseArgs(argv) {
  const opts = { localData: null, skipImages: false, outDir: process.cwd() };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--skip-images') opts.skipImages = true;
    else if (a === '--local-data' && argv[i + 1]) opts.localData = argv[++i];
    else if (a === '--out-dir' && argv[i + 1]) opts.outDir = argv[++i];
  }
  return opts;
}

async function fetchJson(url, headers = {}) {
  const res = await fetch(url, { headers: { 'User-Agent': 'onm-org-profile-bot', ...headers } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

function sha8(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex').slice(0, 8);
}

function pictureTag({ name, alt, width, href, hashes }) {
  const darkUrl = `${RAW_ASSETS_BASE}/${name}-dark.png${hashes[`${name}-dark`] ? `?v=${hashes[`${name}-dark`]}` : ''}`;
  const lightUrl = `${RAW_ASSETS_BASE}/${name}-light.png${hashes[`${name}-light`] ? `?v=${hashes[`${name}-light`]}` : ''}`;
  const pic = [
    `<picture>`,
    `<source media="(prefers-color-scheme: dark)" srcset="${darkUrl}">`,
    `<source media="(prefers-color-scheme: light)" srcset="${lightUrl}">`,
    `<img alt="${alt}" src="${lightUrl}" width="${width}">`,
    `</picture>`,
  ].join('');
  return href ? `<a href="${href}">${pic}</a>` : pic;
}

function isGovernancePr(pr) {
  const t = String(pr.title || '').trim();
  if (/^(chore|ci|build|style|refactor)(\([^)]*\))?:/i.test(t)) return false;
  if (/^docs\(context\):/i.test(t)) return false;
  return true;
}

function formatPrStatus(pr) {
  if (pr.state === 'open' && pr.draft) return '`[Open Draft]`';
  if (pr.state === 'open') return '`[Open Proposal]`';
  if (pr.merged_at) return '`[Merged]`';
  return '`[Closed]`';
}

function escapeMd(text) {
  return String(text ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ').trim();
}

function generateReadme(data, govPrs, hashes) {
  const links = data.site?.links || {};
  const m = data.metrics || {};
  const gov = data.governance || {};
  const cn = data.collaboration_network || {};
  const discordUrl = links.discord_invite || `https://discord.gg/${DISCORD_INVITE_CODE}`;
  const supportersUrl = cn.supporters_url || links.supporters || 'https://open-neuromorphic.org/supporters/';
  const collabCount = Number(cn.count || m.collaborators_count || 0);
  const shorts = Array.isArray(data.research_shorts) ? data.research_shorts.slice(0, 3) : [];
  const articles = Array.isArray(data.recent_articles) ? data.recent_articles.slice(0, 4) : [];
  const events = Array.isArray(data.recent_events) ? data.recent_events.slice(0, 2) : [];
  const issues = Array.isArray(data.mission_board?.featured_issues)
    ? data.mission_board.featured_issues.slice(0, 5)
    : [];

  const lines = [];
  lines.push(`<p align="center">`);
  lines.push(`  ${pictureTag({ name: 'hero', alt: 'Open Neuromorphic — Advancing Brain-Inspired Computing', width: 840, href: data.site?.url || 'https://open-neuromorphic.org/', hashes })}`);
  lines.push(`</p>`);
  lines.push('');

  lines.push(`<p align="center">`);
  lines.push(`  ${pictureTag({ name: 'cta-discord', alt: `Join the Open Neuromorphic Discord (${m.discord_members || 0}+ members)`, width: 412, href: discordUrl, hashes })}`);
  lines.push(`  ${pictureTag({ name: 'cta-contribute', alt: `Start Contributing (${m.mission_board_issues_count || 0} Mission Board issues)`, width: 412, href: links.getting_involved || 'https://open-neuromorphic.org/getting-involved/', hashes })}`);
  lines.push(`</p>`);
  lines.push('');

  lines.push(`<p align="center">`);
  lines.push([
    `  <a href="${data.site?.url || 'https://open-neuromorphic.org/'}">Website</a>`,
    `<a href="${discordUrl}">Discord</a>`,
    `<a href="${links.software || 'https://open-neuromorphic.org/neuromorphic-computing/software/'}">Software (${m.software_count || 0})</a>`,
    `<a href="${links.hardware || 'https://open-neuromorphic.org/neuromorphic-computing/hardware/'}">Hardware (${m.hardware_count || 0})</a>`,
    `<a href="${links.workshops || 'https://open-neuromorphic.org/workshops/'}">Workshops (${m.events_total || 0})</a>`,
    `<a href="${gov.communications_repo || 'https://github.com/open-neuromorphic/communications'}">Governance</a>`,
    `<a href="${links.youtube_channel || 'https://www.youtube.com/@openneuromorphic'}">YouTube</a>`,
  ].join(' · '));
  lines.push(`</p>`);
  lines.push('');

  lines.push(`### Ecosystem Momentum & Collaboration Network`);
  lines.push('');
  lines.push(`<p align="center">`);
  lines.push(`  ${pictureTag({ name: 'kpi-community', alt: `Community Scale: ${m.discord_members || 0}+ Discord members`, width: 202, href: discordUrl, hashes })}`);
  lines.push(`  ${pictureTag({ name: 'kpi-ecosystem', alt: `Open Ecosystem: ${m.software_count || 0} frameworks and ${m.hardware_count || 0} hardware platforms`, width: 202, href: links.software || 'https://open-neuromorphic.org/neuromorphic-computing/software/', hashes })}`);
  lines.push(`  ${pictureTag({ name: 'kpi-collaboration', alt: `Collaboration Network: ${collabCount} foundational collaborators and ${m.contributors_count || 0} contributors`, width: 202, href: supportersUrl, hashes })}`);
  lines.push(`  ${pictureTag({ name: 'kpi-stewardship', alt: `Open Stewardship: ${m.initiatives_active || 0} active initiatives and ${m.mission_board_issues_count || 0} Mission Board issues`, width: 202, href: links.mission_board || 'https://open-neuromorphic.org/getting-involved/', hashes })}`);
  lines.push(`</p>`);
  lines.push('');

  if (shorts.length > 0) {
    lines.push(`### Weekly Research Feed Highlights`);
    lines.push('');
    lines.push(`<p align="center">`);
    shorts.forEach((s, idx) => {
      lines.push(`  ${pictureTag({ name: `short-${idx + 1}`, alt: escapeMd(s.title || `Research Short ${idx + 1}`), width: 268, href: s.youtube_url || links.youtube_channel, hashes })}`);
    });
    lines.push(`</p>`);
    lines.push('');
  }

  lines.push(`### Latest Articles & Workshops`);
  lines.push('');
  for (const a of articles) {
    lines.push(`- [${escapeMd(a.title)}](${a.url}) — *Blog · ${a.date}*`);
  }
  for (const e of events) {
    const kind = e.event_type === 'student-talks' ? 'Student Talk' : e.event_type === 'hacking-hours' ? 'Hacking Hours' : 'Workshop';
    lines.push(`- [${escapeMd(e.title)}](${e.url}) — *${kind} · ${e.date}*`);
  }
  lines.push('');

  lines.push(`### Open Governance (\`open-neuromorphic/communications\`)`);
  lines.push('');
  if (govPrs.length > 0) {
    for (const pr of govPrs) {
      lines.push(`- ${formatPrStatus(pr)} [#${pr.number} ${escapeMd(pr.title)}](${pr.html_url})`);
    }
    lines.push('');
  }
  lines.push(`**Governance Docs:** [Organisational Charter](${gov.charter_url || 'https://github.com/open-neuromorphic/communications/blob/main/docs/ONM-Organisational-Charter.md'}) · [Open Definition Policy](https://github.com/open-neuromorphic/communications/blob/main/docs/policies/open-definition.md) · [Core Leadership Team (${gov.core_leadership_count || 0}) & Voting Members (${gov.voting_members_count || 0})](${gov.governance_url || 'https://open-neuromorphic.org/about/governance/'})`);
  lines.push('');

  if (issues.length > 0) {
    lines.push(`<details open>`);
    lines.push(`<summary><strong>Featured Good First / Help Wanted Issues (Mission Board)</strong> — ${m.mission_board_issues_count || issues.length} open across ${m.mission_board_projects_count || 0} repos</summary>`);
    lines.push('');
    for (const iss of issues) {
      const tagBadge = iss.tags && iss.tags.length > 0 ? ` \`${iss.tags[0]}\`` : '';
      lines.push(`- \`${iss.repo}\` — [${escapeMd(iss.title)}](${iss.url})${tagBadge}`);
    }
    lines.push('');
    lines.push(`[Browse all curated issues on the Mission Board →](${data.mission_board?.url || 'https://open-neuromorphic.org/getting-involved/solving-neuromorphic-computings-key-challenges/'})`);
    lines.push('');
    lines.push(`</details>`);
    lines.push('');
  }

  lines.push(`---`);
  lines.push('');
  lines.push(`<p align="center">`);
  lines.push(`  Building neuromorphic hardware, software, or research? <a href="${links.getting_involved || 'https://open-neuromorphic.org/getting-involved/'}"><strong>Host a workshop, list your platform, or partner with ONM’s dissemination channels.</strong></a>`);
  lines.push(`</p>`);
  lines.push(`<p align="center"><sub>Auto-compiled daily from <a href="https://open-neuromorphic.org/">open-neuromorphic.org</a> · <a href="https://github.com/open-neuromorphic/communications">open-neuromorphic/communications</a> · Public Discord &amp; GitHub APIs</sub></p>`);
  lines.push('');

  return lines.join('\n');
}

async function loadPuppeteer() {
  if (process.env.PUPPETEER_MODULE_PATH) {
    return (await import(pathToFileURL(process.env.PUPPETEER_MODULE_PATH).href)).default;
  }
  return (await import('puppeteer')).default;
}

async function renderAllAssets(data, assetsDir) {
  const puppeteer = await loadPuppeteer();
  await fs.mkdir(assetsDir, { recursive: true });
  const launchOpts = { args: ['--no-sandbox', '--disable-setuid-sandbox'] };
  if (process.env.PUPPETEER_EXECUTABLE_PATH) {
    launchOpts.executablePath = process.env.PUPPETEER_EXECUTABLE_PATH;
  }
  const browser = await puppeteer.launch(launchOpts);
  const hashes = {};
  const shorts = Array.isArray(data.research_shorts) ? data.research_shorts.slice(0, 3) : [];

  const jobs = [
    { name: 'hero', render: (t) => renderHeroCard(data, t) },
    { name: 'cta-discord', render: (t) => renderCtaCard('discord', data, t) },
    { name: 'cta-contribute', render: (t) => renderCtaCard('contribute', data, t) },
    { name: 'kpi-community', render: (t) => renderKpiCard('community', data, t) },
    { name: 'kpi-ecosystem', render: (t) => renderKpiCard('ecosystem', data, t) },
    { name: 'kpi-collaboration', render: (t) => renderKpiCard('collaboration', data, t) },
    { name: 'kpi-stewardship', render: (t) => renderKpiCard('stewardship', data, t) },
    ...shorts.map((item, idx) => ({ name: `short-${idx + 1}`, render: (t) => renderShortsCard(item, idx, t) })),
  ];

  try {
    const page = await browser.newPage();
    for (const job of jobs) {
      for (const theme of ['dark', 'light']) {
        const spec = job.render(theme);
        await page.setViewport({ width: spec.width, height: spec.height, deviceScaleFactor: 2 });
        await page.setContent(spec.html, { waitUntil: 'load' });
        await page.evaluate(async () => {
          await document.fonts?.ready;
          const imgs = Array.from(document.images);
          await Promise.all(imgs.map((img) => img.complete ? null : new Promise((res) => { img.addEventListener('load', res, { once: true }); img.addEventListener('error', res, { once: true }); })));
        });
        const buf = await page.screenshot({ type: 'png', omitBackground: true });
        const key = `${job.name}-${theme}`;
        hashes[key] = sha8(buf);
        await fs.writeFile(path.join(assetsDir, `${key}.png`), buf);
      }
    }
  } finally {
    await browser.close();
  }
  return hashes;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const data = opts.localData
    ? JSON.parse(await fs.readFile(opts.localData, 'utf8'))
    : await fetchJson(SITE_DATA_URL);

  try {
    const discord = await fetchJson(DISCORD_API_URL);
    if (Number.isFinite(discord.approximate_member_count) && discord.approximate_member_count > 0) {
      data.metrics.discord_members = discord.approximate_member_count;
    }
  } catch (err) {
    console.warn('Warning: Discord API unavailable, using site snapshot:', err.message);
  }

  let govPrs = [];
  try {
    const headers = process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};
    const prs = await fetchJson(COMMS_PRS_URL, headers);
    govPrs = (Array.isArray(prs) ? prs : []).filter(isGovernancePr).slice(0, 3);
  } catch (err) {
    console.warn('Warning: communications PR feed unavailable:', err.message);
  }

  const assetsDir = path.join(opts.outDir, 'dist-assets');
  const hashes = opts.skipImages ? {} : await renderAllAssets(data, assetsDir);

  if (!opts.skipImages) {
    await fs.writeFile(path.join(assetsDir, 'manifest.json'), `${JSON.stringify(hashes, null, 2)}\n`);
  }

  const readme = generateReadme(data, govPrs, hashes);
  const profileDir = path.join(opts.outDir, 'profile');
  await fs.mkdir(profileDir, { recursive: true });
  await fs.writeFile(path.join(profileDir, 'README.md'), readme);

  console.log(`Generated profile/README.md (${readme.length} bytes) and ${Object.keys(hashes).length} image assets.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
