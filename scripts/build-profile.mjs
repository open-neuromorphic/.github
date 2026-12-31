import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  PALETTES,
  renderActionButton,
  renderCtaCard,
  renderFooterCard,
  renderHeroSvg,
  renderKpiCardSvg,
  renderNavPill,
  renderRepoPulseInfographic,
  renderRepoPulseLegendSvg,
  renderSectionHeader,
  renderShortsCard,
  renderStatusChip,
  renderSubHeader,
} from './templates.mjs';

const SITE_DATA_URL = process.env.SITE_DATA_URL || 'https://open-neuromorphic.org/github-profile.json';
const DISCORD_INVITE_CODE = 'C9bzWgNmqk';
const DISCORD_API_URL = `https://discord.com/api/v10/invites/${DISCORD_INVITE_CODE}?with_counts=true`;
const YOUTUBE_CHANNEL_ID = 'UCMngddCerS2ZOGO5pmaaIUA';
const YOUTUBE_SHORTS_RSS = `https://www.youtube.com/feeds/videos.xml?playlist_id=UUSH${YOUTUBE_CHANNEL_ID.slice(2)}`;
const BLUESKY_URL = 'https://bsky.app/profile/openneuromorphic.bsky.social';
const LINKEDIN_URL = 'https://www.linkedin.com/company/open-neuromorphic';
const INITIATIVES_URL = 'https://open-neuromorphic.org/neuromorphic-computing/initiatives/';
const WEBSITE_OPEN_PRS_URL = 'https://api.github.com/repos/open-neuromorphic/open-neuromorphic.github.io/pulls?state=open&per_page=100';
const WEBSITE_OPEN_ISSUES_URL = 'https://api.github.com/search/issues?q=repo:open-neuromorphic/open-neuromorphic.github.io+is:issue+is:open&per_page=1';
const COMMS_PRS_URL = 'https://api.github.com/repos/open-neuromorphic/communications/pulls?state=all&per_page=15';
const COMMS_OPEN_PRS_URL = 'https://api.github.com/repos/open-neuromorphic/communications/pulls?state=open&per_page=100';
const COMMS_OPEN_ISSUES_URL = 'https://api.github.com/search/issues?q=repo:open-neuromorphic/communications+is:issue+is:open&sort=updated&order=desc&per_page=10';
const RAW_ASSETS_BASE = process.env.ASSETS_BASE_URL || 'https://raw.githubusercontent.com/open-neuromorphic/.github/assets';

function parseArgs(argv) {
  const opts = {
    localData: null,
    localCommsPrs: null,
    localCommsIssues: null,
    localWebsitePrs: null,
    localWebsiteIssues: null,
    localShortsXml: null,
    skipImages: false,
    outDir: process.cwd(),
    assetsBase: RAW_ASSETS_BASE,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--skip-images') opts.skipImages = true;
    else if (a === '--local-data' && argv[i + 1]) opts.localData = argv[++i];
    else if (a === '--local-comms-prs' && argv[i + 1]) opts.localCommsPrs = argv[++i];
    else if (a === '--local-comms-issues' && argv[i + 1]) opts.localCommsIssues = argv[++i];
    else if (a === '--local-website-prs' && argv[i + 1]) opts.localWebsitePrs = argv[++i];
    else if (a === '--local-website-issues' && argv[i + 1]) opts.localWebsiteIssues = argv[++i];
    else if (a === '--local-shorts-xml' && argv[i + 1]) opts.localShortsXml = argv[++i];
    else if (a === '--out-dir' && argv[i + 1]) opts.outDir = argv[++i];
    else if (a === '--assets-base' && argv[i + 1]) opts.assetsBase = argv[++i];
  }
  return opts;
}

// GitHub can answer 200 without a usable list or count; read as "0", it would be published.
function requireList(data) {
  if (!Array.isArray(data)) throw new Error('unexpected response, expected a list');
  return data;
}

function requireIssueSearch(data) {
  if (!Number.isInteger(data?.total_count) || data.incomplete_results) throw new Error('missing or incomplete issue count');
  return data;
}

async function fetchJson(url, headers = {}) {
  const res = await fetch(url, { headers: { 'User-Agent': 'onm-org-profile-bot', ...headers } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.json();
}

async function fetchText(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'onm-org-profile-bot' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.text();
}

function sha8(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex').slice(0, 8);
}

function decodeXmlEntities(str) {
  return String(str || '')
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'");
}

function parseShortsFromRss(xml, limit = 3) {
  const entries = [];
  const entryRe = /<entry>([\s\S]*?)<\/entry>/g;
  let match;
  while ((match = entryRe.exec(xml)) !== null && entries.length < limit) {
    const block = match[1];
    const videoId = (block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/) || [])[1] || '';
    const title = decodeXmlEntities((block.match(/<title>([^<]+)<\/title>/) || [])[1] || '');
    const published = ((block.match(/<published>([^<]+)<\/published>/) || [])[1] || '').slice(0, 10);
    if (!videoId || !title) continue;
    entries.push({
      video_id: videoId,
      title,
      date: published,
      youtube_url: `https://www.youtube.com/shorts/${videoId}`,
      thumbnail_url: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
      tag: /issue/i.test(title) ? 'Ecosystem Pulse' : 'Weekly Papers',
    });
  }
  return entries;
}

async function inlineThumbnailDataUrl(url, fallbackId) {
  const candidates = [url, `https://i.ytimg.com/vi/${fallbackId}/hqdefault.jpg`].filter(Boolean);
  for (const cand of candidates) {
    try {
      const res = await fetch(cand, { headers: { 'User-Agent': 'onm-org-profile-bot' } });
      if (!res.ok) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length > 1000) {
        return `data:image/jpeg;base64,${buf.toString('base64')}`;
      }
    } catch {
    }
  }
  return '';
}

function escapeHtml(text) {
  return String(text ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function nonBreakingSlug(text) {
  return escapeHtml(text)
    .replaceAll('-', '&#8209;')
    .replaceAll('/', '&#8288;/&#8288;');
}

function pictureTag({ name, alt, width, height, href, hashes, assetsBase, align = 'middle', ext = 'png' }) {
  const verDark = hashes[`${name}-dark`] ? `?v=${hashes[`${name}-dark`]}` : '';
  const verLight = hashes[`${name}-light`] ? `?v=${hashes[`${name}-light`]}` : '';
  const darkUrl = `${assetsBase}/${name}-dark.${ext}${verDark}`;
  const lightUrl = `${assetsBase}/${name}-light.${ext}${verLight}`;
  const sizeAttrs = [
    width ? `width="${width}"` : '',
    height ? `height="${height}"` : '',
    align ? `align="${align}"` : '',
  ].filter(Boolean).join(' ');
  const pic = [
    `<picture>`,
    `<source media="(prefers-color-scheme: dark)" srcset="${darkUrl}">`,
    `<source media="(prefers-color-scheme: light)" srcset="${lightUrl}">`,
    `<img alt="${escapeHtml(alt)}" src="${lightUrl}" ${sizeAttrs}>`,
    `</picture>`,
  ].join('');
  return href ? `<a href="${escapeHtml(href)}">${pic}</a>` : pic;
}

function isGovernancePr(pr) {
  const t = String(pr.title || '').trim();
  if (/^(chore|ci|build|style|refactor)(\([^)]*\))?:/i.test(t)) return false;
  if (/^docs\(context\):/i.test(t)) return false;
  return true;
}

function prStatusKey(pr) {
  if (pr.state === 'open' && pr.draft) return 'draft';
  if (pr.state === 'open') return 'open';
  if (pr.merged_at) return 'merged';
  return 'closed';
}

function mergeChronologicalDispatches(data, limit = 6) {
  const items = [];
  for (const a of (Array.isArray(data.recent_articles) ? data.recent_articles : [])) {
    items.push({
      date: String(a.date || '').slice(0, 10),
      chip: 'blog',
      kind: 'BLOG',
      action: 'read',
      title: a.title || '',
      url: a.url || '',
    });
  }
  for (const e of (Array.isArray(data.recent_events) ? data.recent_events : [])) {
    const isTalk = e.event_type === 'student-talks';
    const isHack = e.event_type === 'hacking-hours';
    items.push({
      date: String(e.date || '').slice(0, 10),
      chip: isTalk ? 'talk' : isHack ? 'hack' : 'workshop',
      kind: isTalk ? 'TALK' : isHack ? 'HACK' : 'WORKSHOP',
      action: 'watch',
      title: e.title || '',
      url: e.url || '',
    });
  }
  return items
    .filter((x) => x.date && x.title && x.url)
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))
    .slice(0, limit);
}

function estimatePillWidth(label, count, hasDot = false) {
  const charW = 6.2;
  const countW = 6.2;
  const pad = 20;
  const dotW = hasDot ? 10 : 0;
  const base = label.length * charW + (count !== undefined && count !== null && count !== '' ? String(count).length * countW + 6 : 0);
  return Math.max(66, Math.round(base + pad + dotW));
}

function buildNavRow1(data, theme = 'dark') {
  const links = data.site?.links || {};
  const m = data.metrics || {};
  const gov = data.governance || {};
  const a = PALETTES[theme].accent;
  return [
    { name: 'nav-website', label: 'Website', href: data.site?.url || 'https://open-neuromorphic.org/', dotColor: a.teal },
    { name: 'nav-governance', label: 'Governance', href: gov.communications_repo || 'https://github.com/open-neuromorphic/communications', dotColor: a.plum },
    { name: 'nav-software', label: 'Software', count: String(m.software_count || 0), href: links.software || 'https://open-neuromorphic.org/neuromorphic-computing/software/', dotColor: a.blue },
    { name: 'nav-hardware', label: 'Hardware', count: String(m.hardware_count || 0), href: links.hardware || 'https://open-neuromorphic.org/neuromorphic-computing/hardware/', dotColor: a.sage },
    { name: 'nav-workshops', label: 'Workshops', count: String(m.events_total || 0), href: links.workshops || 'https://open-neuromorphic.org/workshops/', dotColor: a.ochre },
  ].map((item) => ({ ...item, width: estimatePillWidth(item.label, item.count, Boolean(item.dotColor)) }));
}

function buildNavRow2(data, discordUrl, theme = 'dark') {
  const links = data.site?.links || {};
  const m = data.metrics || {};
  const a = PALETTES[theme].accent;
  return [
    { name: 'nav-discord', label: 'Discord', href: discordUrl, dotColor: a.indigo },
    { name: 'nav-youtube', label: 'YouTube', href: links.youtube_channel || 'https://www.youtube.com/@openneuromorphic', dotColor: a.terracotta },
    { name: 'nav-bluesky', label: 'Bluesky', href: BLUESKY_URL, dotColor: a.blue },
    { name: 'nav-linkedin', label: 'LinkedIn', href: LINKEDIN_URL, dotColor: a.teal },
    { name: 'nav-contributors', label: 'Contributors', count: String(m.contributors_count || 0), href: links.contributors || 'https://open-neuromorphic.org/contributors/', dotColor: a.ochre },
  ].map((item) => ({ ...item, width: estimatePillWidth(item.label, item.count, Boolean(item.dotColor)) }));
}

function buildGovDocItems(data) {
  const gov = data.governance || {};
  return [
    { name: 'gov-charter', label: 'Charter', href: gov.charter_url || 'https://open-neuromorphic.org/about/governance/organisational-charter/' },
    { name: 'gov-open-def', label: 'Open Definition', href: 'https://github.com/open-neuromorphic/communications/blob/main/docs/policies/open-definition.md' },
    { name: 'gov-leadership', label: 'Core Leadership', count: String(gov.core_leadership_count || 0), href: gov.governance_url || 'https://open-neuromorphic.org/about/governance/' },
    { name: 'gov-voting', label: 'Voting Members', count: String(gov.voting_members_count || 0), href: gov.governance_url || 'https://open-neuromorphic.org/about/governance/' },
  ].map((item) => ({ ...item, width: estimatePillWidth(item.label, item.count, false) }));
}

function buildRepoPulseItems(repoPulse, theme = 'dark') {
  const a = PALETTES[theme].accent;
  const items = [];
  for (const r of repoPulse.repos) {
    items.push({
      name: `pulse-${r.key}-prs`,
      label: `${r.shortLabel} PRs`,
      count: String(r.prs_total),
      dotColor: r.prs_ready > 0 ? a.sage : a.ochre,
      href: `https://github.com/open-neuromorphic/${r.repo}/pulls`,
    });
    items.push({
      name: `pulse-${r.key}-issues`,
      label: `${r.shortLabel} Issues`,
      count: String(r.issues_total),
      dotColor: a.blue,
      href: `https://github.com/open-neuromorphic/${r.repo}/issues`,
    });
  }
  return items.map((item) => ({ ...item, width: estimatePillWidth(item.label, item.count, true) }));
}

function generateReadme(data, govPrs, govIssues, repoPulse, shorts, hashes, assetsBase) {
  const links = data.site?.links || {};
  const m = data.metrics || {};
  const cn = data.collaboration_network || {};
  const discordUrl = `https://discord.gg/${DISCORD_INVITE_CODE}`;
  const supportersUrl = cn.supporters_url || links.supporters || 'https://open-neuromorphic.org/supporters/';
  const missionBoardUrl = data.mission_board?.url || links.mission_board || 'https://open-neuromorphic.org/getting-involved/solving-neuromorphic-computings-key-challenges/';
  const dispatches = mergeChronologicalDispatches(data, 6);
  const issues = Array.isArray(data.mission_board?.featured_issues)
    ? data.mission_board.featured_issues.slice(0, 5)
    : [];
  const navRow1 = buildNavRow1(data, 'dark');
  const navRow2 = buildNavRow2(data, discordUrl, 'dark');
  const govDocs = buildGovDocItems(data);
  const pulseItems = buildRepoPulseItems(repoPulse, 'dark');

  const lines = [];

  lines.push(`<p align="center">${pictureTag({ name: 'hero', ext: 'svg', alt: 'Open Neuromorphic — Advancing Brain-Inspired Computing', width: '100%', href: data.site?.url || 'https://open-neuromorphic.org/', hashes, assetsBase })}</p>`);
  lines.push('');

  lines.push(`<p align="center">`);
  lines.push(`  ${navRow1.map((it) => pictureTag({ name: it.name, alt: it.count ? `${it.label} (${it.count})` : it.label, width: String(it.width + 2), height: '32', href: it.href, hashes, assetsBase })).join(' ')}<br/>`);
  lines.push(`  ${navRow2.map((it) => pictureTag({ name: it.name, alt: it.count ? `${it.label} (${it.count})` : it.label, width: String(it.width + 2), height: '32', href: it.href, hashes, assetsBase })).join(' ')}`);
  lines.push(`</p>`);
  lines.push('');

  lines.push(`<p align="center">${[
    pictureTag({ name: 'cta-discord', alt: `Join the Open Neuromorphic Discord (${m.discord_members || 0}+ members)`, width: '50%', href: discordUrl, hashes, assetsBase }),
    pictureTag({ name: 'cta-contribute', alt: `Start Contributing (${m.mission_board_issues_count || 0} Mission Board issues)`, width: '50%', href: links.getting_involved || 'https://open-neuromorphic.org/getting-involved/', hashes, assetsBase }),
  ].join('')}</p>`);
  lines.push('');

  lines.push(`<p align="center">${pictureTag({ name: 'sec-ecosystem', alt: '01 Ecosystem & Scale', width: '100%', hashes, assetsBase })}</p>`);
  lines.push(`<p align="center">${[
    pictureTag({ name: 'kpi-community', ext: 'svg', alt: `Discord Community: ${m.discord_members || 0}+ researchers, engineers & students`, width: '50%', href: discordUrl, hashes, assetsBase }),
    pictureTag({ name: 'kpi-ecosystem', ext: 'svg', alt: `Software Projects: ${m.software_count || 0} open frameworks & tools catalogued`, width: '50%', href: links.software || 'https://open-neuromorphic.org/neuromorphic-computing/software/', hashes, assetsBase }),
  ].join('')}<br/>${[
    pictureTag({ name: 'kpi-collaboration', ext: 'svg', alt: `Collaboration Network: ${cn.count || 0} partner projects & institutions`, width: '50%', href: supportersUrl, hashes, assetsBase }),
    pictureTag({ name: 'kpi-stewardship', ext: 'svg', alt: `Active Initiatives: ${m.initiatives_active || 0} volunteer operational teams`, width: '50%', href: INITIATIVES_URL, hashes, assetsBase }),
  ].join('')}</p>`);

  if (shorts.length > 0) {
    lines.push(`<p align="center">${pictureTag({ name: 'sub-shorts', alt: 'Latest Research & Ecosystem Shorts', width: '100%', hashes, assetsBase })}</p>`);
    lines.push(`<p align="center">${shorts.map((s, idx) => pictureTag({ name: `short-${idx + 1}`, alt: `Watch Short: ${s.title}`, width: '33.33%', href: s.youtube_url || links.youtube_channel, hashes, assetsBase })).join('')}</p>`);
  }
  lines.push('');

  lines.push(`<p align="center">${pictureTag({ name: 'sec-pulse', alt: '02 Repository Pulse — Website & Governance', width: '100%', hashes, assetsBase })}</p>`);
  lines.push(`<p align="center">${pictureTag({ name: 'repo-pulse-infographic', alt: 'Open PRs and open issues for open-neuromorphic.github.io (Website) and communications (Governance)', width: '100%', hashes, assetsBase })}<br/>${pictureTag({ name: 'repo-pulse-legend', ext: 'svg', alt: 'Legend: PR Ready, PR Draft, Open Issue', width: '100%', hashes, assetsBase })}</p>`);
  lines.push(`<p align="center">`);
  lines.push(`  ${pulseItems.map((it) => pictureTag({ name: it.name, alt: `${it.label} (${it.count})`, width: String(it.width + 2), height: '32', href: it.href, hashes, assetsBase })).join(' ')}`);
  lines.push(`</p>`);
  lines.push('');

  if (dispatches.length > 0) {
    lines.push(`<p align="center">${pictureTag({ name: 'sec-latest', alt: '03 Latest Dispatches — Chronological', width: '100%', hashes, assetsBase })}</p>`);
    lines.push('');
    lines.push(`<table>`);
    lines.push(`  <tbody>`);
    for (const item of dispatches) {
      const btnName = item.action === 'watch' ? 'btn-watch' : 'btn-read';
      const btnW = item.action === 'watch' ? '74' : '68';
      const btnAlt = item.action === 'watch' ? `Watch: ${item.title}` : `Read: ${item.title}`;
      lines.push(`    <tr>`);
      lines.push(`      <td width="90" nowrap>${pictureTag({ name: `type-${item.chip}`, alt: item.kind, width: '74', height: '21', hashes, assetsBase })}</td>`);
      lines.push(`      <td><small><strong>${escapeHtml(item.title)}</strong> &nbsp;<code>${nonBreakingSlug(item.date)}</code></small></td>`);
      lines.push(`      <td align="right" width="88" nowrap>${pictureTag({ name: btnName, alt: btnAlt, width: btnW, height: '25', href: item.url, hashes, assetsBase })}</td>`);
      lines.push(`    </tr>`);
    }
    lines.push(`  </tbody>`);
    lines.push(`</table>`);
    lines.push('');
  }

  if (issues.length > 0) {
    lines.push(`<p align="center">${pictureTag({ name: 'sec-mission', alt: '04 Mission Board — Good First & Help Wanted Issues', width: '100%', hashes, assetsBase })}</p>`);
    lines.push(`<p align="center">${pictureTag({ name: 'sub-mission', alt: 'Featured Good First & Help Wanted Issues — Signal-boosting Collaboration Network partners', width: '100%', hashes, assetsBase })}</p>`);
    lines.push(`<table>`);
    lines.push(`  <tbody>`);
    for (const iss of issues) {
      const tagText = iss.tags && iss.tags.length > 0 ? ` &nbsp;<code>${escapeHtml(iss.tags[0])}</code>` : '';
      lines.push(`    <tr>`);
      lines.push(`      <td nowrap><small><code>${nonBreakingSlug(iss.repo)}</code></small></td>`);
      lines.push(`      <td><small>${escapeHtml(iss.title)}${tagText}</small></td>`);
      lines.push(`      <td align="right" width="86" nowrap>${pictureTag({ name: 'btn-issue', alt: `Open issue in ${iss.repo}`, width: '70', height: '25', href: iss.url, hashes, assetsBase })}</td>`);
      lines.push(`    </tr>`);
    }
    lines.push(`  </tbody>`);
    lines.push(`</table>`);
    lines.push('');
    lines.push(`<p align="center">${pictureTag({ name: 'btn-mission-all', alt: `Browse all ${m.mission_board_issues_count || issues.length} curated issues on the Mission Board`, width: '322', height: '34', href: missionBoardUrl, hashes, assetsBase })}</p>`);
    lines.push('');
  }

  lines.push(`<p align="center">${pictureTag({ name: 'sec-governance', alt: '05 Open Governance', width: '100%', hashes, assetsBase })}</p>`);
  if (govPrs.length > 0) {
    lines.push(`<p align="center">${pictureTag({ name: 'sub-gov-prs', alt: 'Recent Pull Requests — Where policies are set & action is taken', width: '100%', hashes, assetsBase })}</p>`);
    lines.push(`<table>`);
    lines.push(`  <tbody>`);
    for (const pr of govPrs) {
      const st = prStatusKey(pr);
      lines.push(`    <tr>`);
      lines.push(`      <td width="80" nowrap>${pictureTag({ name: `status-${st}`, alt: st.toUpperCase(), width: '64', height: '21', hashes, assetsBase })}</td>`);
      lines.push(`      <td><small>${escapeHtml(pr.title)} &nbsp;<code>#${pr.number}</code></small></td>`);
      lines.push(`      <td align="right" width="84" nowrap>${pictureTag({ name: 'btn-view', alt: `View PR #${pr.number}`, width: '68', height: '25', href: pr.html_url, hashes, assetsBase })}</td>`);
      lines.push(`    </tr>`);
    }
    lines.push(`  </tbody>`);
    lines.push(`</table>`);
  }
  if (govIssues.length > 0) {
    lines.push(`<p align="center">${pictureTag({ name: 'sub-gov-issues', alt: 'Recent Issue Queue — Where we discuss & set direction', width: '100%', hashes, assetsBase })}</p>`);
    lines.push(`<table>`);
    lines.push(`  <tbody>`);
    for (const iss of govIssues) {
      const upd = String(iss.updated_at || '').slice(0, 10);
      lines.push(`    <tr>`);
      lines.push(`      <td width="80" nowrap>${pictureTag({ name: 'status-issue', alt: 'ISSUE', width: '64', height: '21', hashes, assetsBase })}</td>`);
      lines.push(`      <td><small>${escapeHtml(iss.title)} &nbsp;<code>#${iss.number}</code> &nbsp;<code>${nonBreakingSlug(upd)}</code></small></td>`);
      lines.push(`      <td align="right" width="84" nowrap>${pictureTag({ name: 'btn-view', alt: `View issue #${iss.number}`, width: '68', height: '25', href: iss.html_url, hashes, assetsBase })}</td>`);
      lines.push(`    </tr>`);
    }
    lines.push(`  </tbody>`);
    lines.push(`</table>`);
  }
  lines.push(`<p align="center">`);
  lines.push(`  ${govDocs.map((it) => pictureTag({ name: it.name, alt: it.count ? `${it.label} (${it.count})` : it.label, width: String(it.width + 2), height: '32', href: it.href, hashes, assetsBase })).join(' ')}`);
  lines.push(`</p>`);
  lines.push('');

  lines.push(`<p align="center">${pictureTag({ name: 'footer', alt: 'Building neuromorphic hardware, software, or open science? Get Involved with Open Neuromorphic.', width: '100%', href: links.getting_involved || 'https://open-neuromorphic.org/getting-involved/', hashes, assetsBase })}</p>`);
  lines.push('');

  return lines.join('\n');
}

async function loadPuppeteer() {
  if (process.env.PUPPETEER_MODULE_PATH) {
    return (await import(pathToFileURL(process.env.PUPPETEER_MODULE_PATH).href)).default;
  }
  return (await import('puppeteer')).default;
}

async function renderAllAssets(data, repoPulse, shorts, assetsDir) {
  await fs.mkdir(assetsDir, { recursive: true });
  const hashes = {};

  const svgJobs = [
    { name: 'hero', render: (t) => renderHeroSvg(data, t) },
    { name: 'kpi-community', render: (t) => renderKpiCardSvg('community', data, t) },
    { name: 'kpi-ecosystem', render: (t) => renderKpiCardSvg('ecosystem', data, t) },
    { name: 'kpi-collaboration', render: (t) => renderKpiCardSvg('collaboration', data, t) },
    { name: 'kpi-stewardship', render: (t) => renderKpiCardSvg('stewardship', data, t) },
    { name: 'repo-pulse-legend', render: (t) => renderRepoPulseLegendSvg(t) },
  ];

  for (const job of svgJobs) {
    for (const theme of ['dark', 'light']) {
      const svg = job.render(theme);
      const key = `${job.name}-${theme}`;
      hashes[key] = sha8(Buffer.from(svg, 'utf8'));
      await fs.writeFile(path.join(assetsDir, `${key}.svg`), svg, 'utf8');
    }
  }

  const puppeteer = await loadPuppeteer();
  const launchOpts = { args: ['--no-sandbox', '--disable-setuid-sandbox'] };
  if (process.env.PUPPETEER_EXECUTABLE_PATH) {
    launchOpts.executablePath = process.env.PUPPETEER_EXECUTABLE_PATH;
  }
  const browser = await puppeteer.launch(launchOpts);
  const m = data.metrics || {};
  const discordUrl = `https://discord.gg/${DISCORD_INVITE_CODE}`;
  const govDocs = buildGovDocItems(data);

  const jobs = [
    ...buildNavRow1(data, 'dark').map((it, idx) => ({
      name: it.name,
      render: (t) => {
        const themed = buildNavRow1(data, t)[idx];
        return renderNavPill({ label: themed.label, count: themed.count, dotColor: themed.dotColor, width: themed.width }, t);
      },
    })),
    ...buildNavRow2(data, discordUrl, 'dark').map((it, idx) => ({
      name: it.name,
      render: (t) => {
        const themed = buildNavRow2(data, discordUrl, t)[idx];
        return renderNavPill({ label: themed.label, count: themed.count, dotColor: themed.dotColor, width: themed.width }, t);
      },
    })),
    { name: 'cta-discord', render: (t) => renderCtaCard('discord', data, t) },
    { name: 'cta-contribute', render: (t) => renderCtaCard('contribute', data, t) },
    { name: 'sec-ecosystem', render: (t) => renderSectionHeader({ index: '01', title: 'Ecosystem & Scale', meta: 'Live daily snapshot', accent: 'teal' }, t) },
    ...(shorts.length > 0 ? [
      { name: 'sub-shorts', render: (t) => renderSubHeader({ label: 'Latest Research & Ecosystem Shorts', meta: 'youtube.com/@openneuromorphic', accent: 'terracotta' }, t) },
      ...shorts.map((item, i) => ({ name: `short-${i + 1}`, render: (t) => renderShortsCard(item, i, t) })),
    ] : []),
    { name: 'sec-pulse', render: (t) => renderSectionHeader({ index: '02', title: 'Repository Pulse', meta: 'Website & Governance', accent: 'sage' }, t) },
    { name: 'repo-pulse-infographic', render: (t) => renderRepoPulseInfographic(repoPulse, t) },
    ...buildRepoPulseItems(repoPulse, 'dark').map((it, idx) => ({
      name: it.name,
      render: (t) => {
        const themed = buildRepoPulseItems(repoPulse, t)[idx];
        return renderNavPill({ label: themed.label, count: themed.count, dotColor: themed.dotColor, width: themed.width }, t);
      },
    })),
    { name: 'sec-latest', render: (t) => renderSectionHeader({ index: '03', title: 'Latest Dispatches', meta: 'Chronological · Blog & Talks', accent: 'blue' }, t) },
    { name: 'sec-mission', render: (t) => renderSectionHeader({ index: '04', title: 'Mission Board', meta: `${m.mission_board_issues_count || 0} open · ${m.mission_board_projects_count || 0} repos`, accent: 'ochre' }, t) },
    { name: 'sub-mission', render: (t) => renderSubHeader({ label: 'Featured Good First Issues', meta: 'Signal-boosting Collaboration Network partners', accent: 'ochre' }, t) },
    { name: 'sec-governance', render: (t) => renderSectionHeader({ index: '05', title: 'Open Governance', meta: 'open-neuromorphic/communications', accent: 'plum' }, t) },
    { name: 'sub-gov-prs', render: (t) => renderSubHeader({ label: 'Recent Pull Requests', meta: 'Where policies are set & action is taken', accent: 'plum' }, t) },
    { name: 'sub-gov-issues', render: (t) => renderSubHeader({ label: 'Recent Issue Queue', meta: 'Where we discuss & set direction', accent: 'blue' }, t) },
    ...govDocs.map((it) => ({
      name: it.name,
      render: (t) => renderNavPill({ label: it.label, count: it.count, width: it.width }, t),
    })),
    { name: 'btn-read', render: (t) => renderActionButton({ label: 'Read ↗', width: 68, height: 25 }, t) },
    { name: 'btn-watch', render: (t) => renderActionButton({ label: 'Watch ↗', width: 74, height: 25 }, t) },
    { name: 'btn-view', render: (t) => renderActionButton({ label: 'View ↗', width: 68, height: 25 }, t) },
    { name: 'btn-issue', render: (t) => renderActionButton({ label: 'Issue ↗', width: 70, height: 25 }, t) },
    { name: 'btn-mission-all', render: (t) => renderActionButton({ label: `Browse all ${m.mission_board_issues_count || 0} Mission Board issues ↗`, width: 322, height: 34, variant: 'teal' }, t) },
    { name: 'status-open', render: (t) => renderStatusChip('open', t) },
    { name: 'status-draft', render: (t) => renderStatusChip('draft', t) },
    { name: 'status-merged', render: (t) => renderStatusChip('merged', t) },
    { name: 'status-closed', render: (t) => renderStatusChip('closed', t) },
    { name: 'status-issue', render: (t) => renderStatusChip('issue', t) },
    { name: 'type-blog', render: (t) => renderStatusChip('blog', t) },
    { name: 'type-workshop', render: (t) => renderStatusChip('workshop', t) },
    { name: 'type-talk', render: (t) => renderStatusChip('talk', t) },
    { name: 'type-hack', render: (t) => renderStatusChip('hack', t) },
    { name: 'footer', render: (t) => renderFooterCard(data, t) },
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

  if (!opts.localData) {
    try {
      const discord = await fetchJson(DISCORD_API_URL);
      if (Number.isFinite(discord.approximate_member_count) && discord.approximate_member_count > 0) {
        data.metrics.discord_members = discord.approximate_member_count;
      }
      if (Number.isFinite(discord.approximate_presence_count) && discord.approximate_presence_count >= 0) {
        data.metrics.discord_online = discord.approximate_presence_count;
      }
    } catch (err) {
      console.warn('Warning: Discord API unavailable, using site snapshot:', err.message);
    }
  }

  const ghHeaders = process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};

  // Open PR and issue data published on the page: a failed request must not be shown as "0" or an empty list.
  const feedErrors = [];

  let govPrs = [];
  let commsAllPrs = [];
  try {
    const prs = opts.localCommsPrs
      ? JSON.parse(await fs.readFile(opts.localCommsPrs, 'utf8'))
      : await fetchJson(COMMS_PRS_URL, ghHeaders);
    commsAllPrs = requireList(prs);
    govPrs = commsAllPrs.filter(isGovernancePr).slice(0, 3);
  } catch (err) {
    feedErrors.push(`communications PR feed: ${err.message}`);
  }

  let commsIssuesPayload = { total_count: 0, items: [] };
  try {
    commsIssuesPayload = opts.localCommsIssues
      ? JSON.parse(await fs.readFile(opts.localCommsIssues, 'utf8'))
      : await fetchJson(COMMS_OPEN_ISSUES_URL, ghHeaders);
    requireIssueSearch(commsIssuesPayload);
  } catch (err) {
    feedErrors.push(`communications issue feed: ${err.message}`);
  }
  const govIssues = (Array.isArray(commsIssuesPayload.items) ? commsIssuesPayload.items : []).slice(0, 4);

  let websitePrs = [];
  try {
    websitePrs = opts.localWebsitePrs
      ? JSON.parse(await fs.readFile(opts.localWebsitePrs, 'utf8'))
      : await fetchJson(WEBSITE_OPEN_PRS_URL, ghHeaders);
    requireList(websitePrs);
  } catch (err) {
    feedErrors.push(`website open PRs: ${err.message}`);
  }

  let websiteIssuesPayload = { total_count: 0, items: [] };
  try {
    websiteIssuesPayload = opts.localWebsiteIssues
      ? JSON.parse(await fs.readFile(opts.localWebsiteIssues, 'utf8'))
      : await fetchJson(WEBSITE_OPEN_ISSUES_URL, ghHeaders);
    requireIssueSearch(websiteIssuesPayload);
  } catch (err) {
    feedErrors.push(`website open issues: ${err.message}`);
  }

  let commsOpenPrs = commsAllPrs.filter((pr) => pr.state === 'open');
  if (!opts.localCommsPrs) {
    try {
      commsOpenPrs = requireList(await fetchJson(COMMS_OPEN_PRS_URL, ghHeaders));
    } catch (err) {
      feedErrors.push(`communications open PRs: ${err.message}`);
    }
  }

  if (feedErrors.length > 0) {
    throw new Error(`GitHub data unavailable, profile not regenerated:\n  ${feedErrors.join('\n  ')}`);
  }

  const repoPulse = {
    repos: [
      {
        key: 'website',
        label: 'Website',
        shortLabel: 'Website',
        repo: 'open-neuromorphic.github.io',
        prs_total: websitePrs.length,
        prs_ready: websitePrs.filter((p) => !p.draft).length,
        prs_draft: websitePrs.filter((p) => p.draft).length,
        issues_total: Number(websiteIssuesPayload.total_count || 0),
      },
      {
        key: 'governance',
        label: 'Governance',
        shortLabel: 'Governance',
        repo: 'communications',
        prs_total: commsOpenPrs.length,
        prs_ready: commsOpenPrs.filter((p) => !p.draft).length,
        prs_draft: commsOpenPrs.filter((p) => p.draft).length,
        issues_total: Number(commsIssuesPayload.total_count || 0),
      },
    ],
  };

  let shorts = Array.isArray(data.research_shorts) ? data.research_shorts.slice(0, 3) : [];
  if (shorts.length === 0) {
    try {
      const xml = opts.localShortsXml
        ? await fs.readFile(opts.localShortsXml, 'utf8')
        : await fetchText(YOUTUBE_SHORTS_RSS);
      shorts = parseShortsFromRss(xml, 3);
    } catch (err) {
      console.warn('Warning: YouTube Shorts RSS unavailable:', err.message);
    }
  }

  if (!opts.skipImages && shorts.length > 0) {
    for (const s of shorts) {
      if (!s.video_id && s.youtube_url) {
        const m = String(s.youtube_url).match(/(?:shorts\/|v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
        if (m) s.video_id = m[1];
      }
      if (s.video_id && !s.thumbnail_data_url) {
        const localThumb = path.join(opts.outDir, 'thumbs', `${s.video_id}.jpg`);
        try {
          const buf = await fs.readFile(localThumb);
          s.thumbnail_data_url = `data:image/jpeg;base64,${buf.toString('base64')}`;
        } catch {
          s.thumbnail_data_url = await inlineThumbnailDataUrl(s.thumbnail_url, s.video_id);
        }
      }
    }
  }

  const assetsDir = path.join(opts.outDir, 'dist-assets');
  const hashes = opts.skipImages ? {} : await renderAllAssets(data, repoPulse, shorts, assetsDir);

  if (!opts.skipImages) {
    await fs.writeFile(path.join(assetsDir, 'manifest.json'), `${JSON.stringify(hashes, null, 2)}\n`);
  }

  const readme = generateReadme(data, govPrs, govIssues, repoPulse, shorts, hashes, opts.assetsBase);
  const profileDir = path.join(opts.outDir, 'profile');
  await fs.mkdir(profileDir, { recursive: true });
  await fs.writeFile(path.join(profileDir, 'README.md'), readme);

  console.log(`Generated profile/README.md (${readme.length} bytes), ${Object.keys(hashes).length} assets, ${shorts.length} shorts, ${govIssues.length} gov issues.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
