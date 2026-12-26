const FONT_SANS = '"Inter", "Helvetica Neue", "Lato", "Liberation Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif';
const FONT_MONO = 'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace';

export const PALETTES = {
  dark: {
    canvas: '#121a22',
    canvasDeep: '#0f161d',
    surface: '#17212b',
    surfaceSoft: '#1d2935',
    border: '#2b3a48',
    borderStrong: '#3d5063',
    rule: '#23303d',
    fg: '#f2efe8',
    label: '#ced4dc',
    muted: '#93a0ad',
    subtle: '#6c7b8a',
    glowPrimary: 'rgba(94, 168, 167, 0.14)',
    glowSecondary: 'rgba(163, 108, 168, 0.11)',
    glowWarm: 'rgba(224, 123, 66, 0.08)',
    accent: {
      teal: '#5ea8a7',
      terracotta: '#e07b42',
      ochre: '#e2b254',
      plum: '#a36ca8',
      blue: '#5689b8',
      sage: '#7ba66e',
      indigo: '#787cb8',
    },
    pillBg: '#16202a',
    pillText: '#e8e4dc',
    chipOpenBg: 'rgba(123, 166, 110, 0.16)',
    chipOpenBorder: 'rgba(123, 166, 110, 0.48)',
    chipDraftBg: 'rgba(226, 178, 84, 0.16)',
    chipDraftBorder: 'rgba(226, 178, 84, 0.48)',
    chipMergedBg: 'rgba(163, 108, 168, 0.16)',
    chipMergedBorder: 'rgba(163, 108, 168, 0.48)',
    chipIssueBg: 'rgba(86, 137, 184, 0.16)',
    chipIssueBorder: 'rgba(86, 137, 184, 0.48)',
    barTrack: '#1f2c39',
  },
  light: {
    canvas: '#f7f5f0',
    canvasDeep: '#f2efe8',
    surface: '#ffffff',
    surfaceSoft: '#f2efe9',
    border: '#dcd7cd',
    borderStrong: '#c1bbb0',
    rule: '#e5e1d8',
    fg: '#172029',
    label: '#38424d',
    muted: '#616d79',
    subtle: '#848f9a',
    glowPrimary: 'rgba(44, 122, 121, 0.08)',
    glowSecondary: 'rgba(125, 74, 130, 0.06)',
    glowWarm: 'rgba(196, 92, 38, 0.05)',
    accent: {
      teal: '#2c7a79',
      terracotta: '#c45c26',
      ochre: '#b58322',
      plum: '#7d4a82',
      blue: '#326291',
      sage: '#4c7a40',
      indigo: '#4e5291',
    },
    pillBg: '#ffffff',
    pillText: '#222b35',
    chipOpenBg: 'rgba(76, 122, 64, 0.11)',
    chipOpenBorder: 'rgba(76, 122, 64, 0.38)',
    chipDraftBg: 'rgba(181, 131, 34, 0.11)',
    chipDraftBorder: 'rgba(181, 131, 34, 0.38)',
    chipMergedBg: 'rgba(125, 74, 130, 0.11)',
    chipMergedBorder: 'rgba(125, 74, 130, 0.38)',
    chipIssueBg: 'rgba(50, 98, 145, 0.11)',
    chipIssueBorder: 'rgba(50, 98, 145, 0.38)',
    barTrack: '#e9e5dc',
  },
};

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function wrapPage(width, height, theme, innerHtml, padX = 0) {
  const p = PALETTES[theme];
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: ${width}px;
    height: ${height}px;
    overflow: hidden;
    background: transparent;
    color: ${p.fg};
    font-family: ${FONT_SANS};
    -webkit-font-smoothing: antialiased;
    font-variant-numeric: tabular-nums;
  }
  .frame {
    width: ${width}px;
    height: ${height}px;
    padding: 0 ${padX}px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
  }
  .mono { font-family: ${FONT_MONO}; }
</style>
</head>
<body><div class="frame">${innerHtml}</div></body>
</html>`;
}

function spectrumHairline(a, height = 2) {
  return `<div style="position:absolute;top:0;left:0;right:0;height:${height}px;display:flex;">
    <div style="flex:1;background:${a.teal};"></div>
    <div style="flex:1;background:${a.blue};"></div>
    <div style="flex:1;background:${a.indigo};"></div>
    <div style="flex:1;background:${a.plum};"></div>
    <div style="flex:1;background:${a.terracotta};"></div>
    <div style="flex:1;background:${a.ochre};"></div>
    <div style="flex:1;background:${a.sage};"></div>
  </div>`;
}

function constellationMark(a, p) {
  return `<svg width="96" height="96" viewBox="0 0 112 112" fill="none" aria-hidden="true" style="flex-shrink:0;">
    <circle cx="56" cy="56" r="46" stroke="${p.border}" stroke-width="1" stroke-dasharray="2 4"/>
    <circle cx="56" cy="56" r="28" stroke="${p.rule}" stroke-width="1"/>
    <g stroke-width="1.25" stroke-linecap="round">
      <line x1="56" y1="56" x2="26" y2="34" stroke="${a.teal}" opacity="0.8"/>
      <line x1="56" y1="56" x2="84" y2="30" stroke="${a.blue}" opacity="0.8"/>
      <line x1="56" y1="56" x2="90" y2="68" stroke="${a.sage}" opacity="0.8"/>
      <line x1="56" y1="56" x2="54" y2="94" stroke="${a.plum}" opacity="0.75"/>
      <line x1="56" y1="56" x2="22" y2="74" stroke="${a.ochre}" opacity="0.75"/>
      <line x1="26" y1="34" x2="56" y2="16" stroke="${p.borderStrong}" opacity="0.7"/>
      <line x1="84" y1="30" x2="56" y2="16" stroke="${p.borderStrong}" opacity="0.7"/>
      <line x1="22" y1="74" x2="54" y2="94" stroke="${p.borderStrong}" opacity="0.55"/>
    </g>
    <polygon points="56,43 67.5,49.5 67.5,62.5 56,69 44.5,62.5 44.5,49.5" fill="${a.teal}" fill-opacity="0.94"/>
    <circle cx="26" cy="34" r="7.5" fill="${a.terracotta}"/>
    <circle cx="84" cy="30" r="6.5" fill="${a.ochre}"/>
    <circle cx="90" cy="68" r="6" fill="${a.sage}"/>
    <circle cx="56" cy="16" r="5" fill="${a.plum}"/>
    <circle cx="22" cy="74" r="5.5" fill="${a.blue}"/>
    <circle cx="54" cy="94" r="4.5" fill="${a.terracotta}" fill-opacity="0.85"/>
    <circle cx="39" cy="49" r="2.2" fill="${p.fg}" opacity="0.7"/>
    <circle cx="71" cy="44" r="2" fill="${p.fg}" opacity="0.6"/>
  </svg>`;
}

export function renderHeroCard(data, theme = 'dark') {
  const p = PALETTES[theme];
  const a = p.accent;
  const members = Number(data.metrics?.discord_members || 0);
  const memberStr = members > 0 ? `${members.toLocaleString('en-US')}+` : '3,300+';

  const html = `
  <div style="width:860px;height:164px;border:1px solid ${p.border};border-radius:10px;background:${p.canvas};position:relative;overflow:hidden;display:flex;align-items:center;justify-content:space-between;padding:28px 34px;">
    <div style="position:absolute;top:0;left:0;width:88px;height:2px;background:${a.teal};"></div>
    <div style="display:flex;align-items:center;gap:28px;min-width:0;">
      ${constellationMark(a, p)}
      <div style="min-width:0;">
        <div class="mono" style="font-size:10px;font-weight:600;letter-spacing:0.16em;text-transform:uppercase;color:${p.muted};margin-bottom:9px;">
          <span style="color:${a.teal};margin-right:7px;">●</span>Global Open-Source Community · Research &amp; Dissemination
        </div>
        <h1 style="font-size:36px;font-weight:700;letter-spacing:-0.028em;line-height:1.06;color:${p.fg};margin-bottom:9px;">
          Open Neuromorphic
        </h1>
        <p style="font-size:13.5px;font-weight:400;line-height:1.45;color:${p.muted};max-width:460px;">
          Open software, hardware benchmarks, education, and peer-reviewed science for brain-inspired computing.
        </p>
      </div>
    </div>
    <div style="display:flex;align-items:stretch;gap:24px;flex-shrink:0;padding-left:24px;border-left:1px solid ${p.rule};height:88px;">
      <div style="display:flex;flex-direction:column;justify-content:center;align-items:flex-end;gap:6px;">
        <div class="mono" style="font-size:9.5px;letter-spacing:0.14em;text-transform:uppercase;color:${p.subtle};">Discord Community</div>
        <div style="font-size:28px;font-weight:700;letter-spacing:-0.02em;line-height:1;color:${p.fg};">${escapeHtml(memberStr)}</div>
        <div class="mono" style="font-size:10.5px;color:${a.teal};margin-top:2px;">open-neuromorphic.org ↗</div>
      </div>
    </div>
  </div>`;
  return { width: 860, height: 164, html: wrapPage(860, 164, theme, html) };
}

export function renderNavPill({ label, count, dotColor, width, compact = false }, theme = 'dark') {
  const p = PALETTES[theme];
  const dotSize = compact ? 5.5 : 6.5;
  const dotHtml = dotColor
    ? `<span style="width:${dotSize}px;height:${dotSize}px;border-radius:50%;background:${dotColor};flex-shrink:0;"></span>`
    : '';
  const countHtml = count !== undefined && count !== null && count !== ''
    ? `<span class="mono" style="font-size:${compact ? '10' : '10.5'}px;font-weight:600;color:${p.muted};margin-left:1px;">${escapeHtml(count)}</span>`
    : '';

  const html = `
  <div style="width:${width}px;height:${compact ? 30 : 32}px;border:1px solid ${p.border};border-radius:999px;background:${p.pillBg};display:inline-flex;align-items:center;justify-content:center;gap:${compact ? 5.5 : 6.5}px;padding:0 ${compact ? 11 : 13}px;white-space:nowrap;">
    ${dotHtml}
    <span style="font-size:${compact ? '10.5' : '11.5'}px;font-weight:600;letter-spacing:0.01em;color:${p.pillText};">${escapeHtml(label)}</span>
    ${countHtml}
  </div>`;
  const frameH = compact ? 32 : 34;
  return { width: width + 4, height: frameH, html: wrapPage(width + 4, frameH, theme, html, 2) };
}

export function renderCtaCard(kind, data, theme = 'dark') {
  const p = PALETTES[theme];
  const a = p.accent;
  const isDiscord = kind === 'discord';
  const accentColor = isDiscord ? a.teal : a.plum;
  const glowColor = isDiscord ? p.glowPrimary : p.glowSecondary;
  const members = Number(data.metrics?.discord_members || 0);
  const issuesCount = Number(data.metrics?.mission_board_issues_count || 0);
  const projectsCount = Number(data.metrics?.mission_board_projects_count || 0);
  const volunteerCount = Number(data.metrics?.volunteer_opportunities_count || 0);

  const kicker = isDiscord ? 'Community Hub · Free & Open' : 'Builders & Maintainers';
  const title = isDiscord ? 'Join the Discord' : 'Start Contributing';
  const body = isDiscord
    ? `${members.toLocaleString('en-US')}+ practitioners across #hardware, #software &amp; #paper-reading.`
    : `${issuesCount} Mission Board issues across ${projectsCount} repos · ${volunteerCount} volunteer roles.`;
  const cta = isDiscord ? 'Open invite →' : 'Get involved →';

  const html = `
  <div style="width:424px;height:106px;border:1px solid ${p.border};border-radius:8px;background:${p.surface};background-image:radial-gradient(circle at 95% 10%, ${glowColor}, transparent 52%);padding:18px 22px 17px 24px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;">
    <div style="position:absolute;top:14px;bottom:14px;left:0;width:3px;border-radius:0 2px 2px 0;background:${accentColor};"></div>
    <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;">
      <div>
        <div class="mono" style="font-size:9.5px;font-weight:700;letter-spacing:0.13em;text-transform:uppercase;color:${accentColor};margin-bottom:4px;">${kicker}</div>
        <div style="font-size:19px;font-weight:700;color:${p.fg};letter-spacing:-0.015em;line-height:1.15;">${title}</div>
      </div>
      <div class="mono" style="font-size:11px;font-weight:700;color:${accentColor};white-space:nowrap;">${cta}</div>
    </div>
    <p style="font-size:12px;line-height:1.4;color:${p.muted};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${body}</p>
  </div>`;
  return { width: 430, height: 106, html: wrapPage(430, 106, theme, html, 3) };
}

export function renderSectionHeader({ index, title, meta, accent = 'teal' }, theme = 'dark') {
  const p = PALETTES[theme];
  const color = p.accent[accent] || p.accent.teal;

  const html = `
  <div style="width:860px;height:48px;display:flex;flex-direction:column;justify-content:flex-end;background:transparent;">
    <div style="display:flex;align-items:baseline;justify-content:space-between;padding-bottom:9px;">
      <div style="display:flex;align-items:baseline;gap:11px;">
        <span class="mono" style="font-size:11px;font-weight:700;letter-spacing:0.08em;color:${color};">${escapeHtml(index)}</span>
        <span style="font-size:15px;font-weight:700;letter-spacing:0.025em;color:${p.fg};text-transform:uppercase;">${escapeHtml(title)}</span>
      </div>
      <div class="mono" style="font-size:10px;letter-spacing:0.1em;text-transform:uppercase;color:${p.subtle};">${escapeHtml(meta)}</div>
    </div>
    <div style="width:100%;height:1px;background:${p.rule};position:relative;">
      <div style="position:absolute;left:0;top:-0.5px;width:56px;height:2px;background:${color};"></div>
    </div>
  </div>`;
  return { width: 860, height: 48, html: wrapPage(860, 48, theme, html) };
}

export function renderSubHeader({ label, meta, accent = 'terracotta' }, theme = 'dark') {
  const p = PALETTES[theme];
  const color = p.accent[accent] || p.accent.terracotta;
  const html = `
  <div style="width:860px;height:30px;display:flex;align-items:center;justify-content:space-between;padding-top:6px;">
    <div style="display:flex;align-items:center;gap:8px;">
      <span style="width:6px;height:6px;border-radius:50%;background:${color};"></span>
      <span class="mono" style="font-size:10px;font-weight:700;letter-spacing:0.13em;text-transform:uppercase;color:${p.label};">${escapeHtml(label)}</span>
    </div>
    <span class="mono" style="font-size:9.5px;letter-spacing:0.08em;text-transform:uppercase;color:${p.subtle};">${escapeHtml(meta)}</span>
  </div>`;
  return { width: 860, height: 30, html: wrapPage(860, 30, theme, html) };
}

function kpiMiniGlyph(kind, color, p) {
  if (kind === 'community') {
    const heights = [6, 11, 8, 15, 10, 18, 13, 19, 14, 22, 18, 24];
    return `<svg width="58" height="24" viewBox="0 0 64 26" fill="none">${heights
      .map((h, i) => `<rect x="${i * 5.2}" y="${25 - h}" width="2.8" height="${h}" rx="1" fill="${color}" opacity="${0.28 + (i / heights.length) * 0.72}"/>`)
      .join('')}</svg>`;
  }
  if (kind === 'ecosystem') {
    return `<svg width="52" height="24" viewBox="0 0 58 26" fill="none">
      ${[0, 1, 2, 3, 4].map((c) => [0, 1, 2].map((r) => `<rect x="${c * 11 + 2}" y="${r * 8 + 2}" width="6" height="5" rx="1" fill="${color}" opacity="${(c + r) % 2 === 0 ? 0.92 : 0.3}"/>`).join('')).join('')}
    </svg>`;
  }
  if (kind === 'collaboration') {
    return `<svg width="56" height="24" viewBox="0 0 62 26" fill="none">
      <line x1="8" y1="13" x2="26" y2="6" stroke="${color}" stroke-width="1.2" opacity="0.5"/>
      <line x1="8" y1="13" x2="26" y2="20" stroke="${color}" stroke-width="1.2" opacity="0.5"/>
      <line x1="26" y1="6" x2="46" y2="13" stroke="${color}" stroke-width="1.4" opacity="0.8"/>
      <line x1="26" y1="20" x2="46" y2="13" stroke="${color}" stroke-width="1.2" opacity="0.5"/>
      <line x1="46" y1="13" x2="57" y2="7" stroke="${color}" stroke-width="1.2" opacity="0.5"/>
      <circle cx="8" cy="13" r="3" fill="${color}" opacity="0.65"/>
      <circle cx="26" cy="6" r="3" fill="${color}"/>
      <circle cx="26" cy="20" r="2.6" fill="${color}" opacity="0.5"/>
      <circle cx="46" cy="13" r="3.6" fill="${color}"/>
      <circle cx="57" cy="7" r="2.4" fill="${color}" opacity="0.7"/>
    </svg>`;
  }
  return `<svg width="52" height="24" viewBox="0 0 58 26" fill="none">
    <rect x="2" y="4" width="42" height="4" rx="2" fill="${color}" opacity="0.95"/>
    <rect x="2" y="11" width="54" height="4" rx="2" fill="${color}" opacity="0.55"/>
    <rect x="2" y="18" width="28" height="4" rx="2" fill="${color}" opacity="0.32"/>
  </svg>`;
}

export function renderKpiCard(kind, data, theme = 'dark') {
  const p = PALETTES[theme];
  const a = p.accent;
  const m = data.metrics || {};
  const cn = data.collaboration_network || {};
  const collabCount = Number(cn.count || m.collaborators_count || 0);

  const specs = {
    community: {
      accent: a.teal,
      label: 'Discord Community',
      value: `${Number(m.discord_members || 0).toLocaleString('en-US')}+`,
      desc: 'Researchers, engineers & students connecting daily in open channels.',
    },
    ecosystem: {
      accent: a.blue,
      label: 'Software Projects',
      value: `${Number(m.software_count || 0)}`,
      desc: `Open-source frameworks & tools catalogued (+ ${Number(m.hardware_count || 0)} hardware).`,
    },
    collaboration: {
      accent: a.ochre,
      label: 'Collaboration Network',
      value: `${collabCount}`,
      desc: 'Partner projects & institutions collaborating directly with ONM.',
    },
    stewardship: {
      accent: a.plum,
      label: 'Active Initiatives',
      value: `${Number(m.initiatives_active || 0)}`,
      desc: 'Community-led working groups, benchmarks & open science programs.',
    },
  };

  const s = specs[kind];
  const html = `
  <div style="width:207px;height:146px;border:1px solid ${p.border};border-radius:8px;background:${p.surface};padding:16px 16px 14px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;">
    <div style="position:absolute;top:0;left:0;right:0;height:2px;background:${s.accent};opacity:0.9;"></div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
      <span class="mono" style="font-size:8.6px;font-weight:700;letter-spacing:0.09em;text-transform:uppercase;color:${p.muted};white-space:nowrap;">${s.label}</span>
      <span style="width:6px;height:6px;border-radius:50%;background:${s.accent};flex-shrink:0;"></span>
    </div>
    <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:6px;">
      <div style="font-size:35px;font-weight:700;line-height:0.96;letter-spacing:-0.03em;color:${s.accent};">${escapeHtml(s.value)}</div>
      ${kpiMiniGlyph(kind, s.accent, p)}
    </div>
    <div style="border-top:1px solid ${p.rule};padding-top:9px;font-size:10.6px;line-height:1.38;color:${p.label};height:40px;overflow:hidden;">
      ${escapeHtml(s.desc)}
    </div>
  </div>`;
  return { width: 215, height: 146, html: wrapPage(215, 146, theme, html, 4) };
}

export function renderShortsCard(item, index = 0, theme = 'dark') {
  const p = PALETTES[theme];
  const a = p.accent;
  const accents = [a.terracotta, a.teal, a.ochre];
  const accentColor = accents[index % accents.length];

  const isIssues = /issue/i.test(item.title || '');
  const tag = item.tag || (isIssues ? 'Ecosystem Pulse' : 'Weekly Papers');
  const cleanTitle = String(item.title || '')
    .replace(/\s*\|\s*(?:Open Neuromorphic|ONM)\s*#Shorts\s*$/i, '')
    .replace(/\s*#Shorts\s*$/i, '')
    .trim();

  const imgSrc = item.thumbnail_data_url || item.thumbnail_url || '';
  const thumbHtml = imgSrc
    ? `<img src="${escapeHtml(imgSrc)}" alt="" style="position:absolute;top:0;left:50%;height:100%;width:auto;max-width:none;transform:translateX(-50%) scale(1.015);display:block;" />`
    : `<div style="width:100%;height:100%;background:radial-gradient(circle at 50% 35%, ${accentColor}26, ${p.canvas} 72%);"></div>`;

  const html = `
  <div style="width:278px;height:568px;border:1px solid ${p.border};border-radius:10px;background:${p.surface};overflow:hidden;display:flex;flex-direction:column;">
    <div style="width:100%;height:492px;position:relative;overflow:hidden;background:${p.canvasDeep};flex-shrink:0;">
      ${thumbHtml}
      <div style="position:absolute;top:0;left:0;right:0;height:2px;background:${accentColor};z-index:3;"></div>
      <div style="position:absolute;top:10px;right:10px;z-index:3;display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:999px;background:rgba(15,22,29,0.84);border:1px solid rgba(242,239,232,0.24);">
        <svg width="8" height="8" viewBox="0 0 24 24" fill="${accentColor}"><path d="M8 5v14l11-7z"/></svg>
        <span class="mono" style="font-size:8.5px;font-weight:700;letter-spacing:0.1em;color:#f2efe8;">SHORT</span>
      </div>
    </div>
    <div style="flex:1;padding:11px 13px 12px;border-top:1px solid ${p.rule};display:flex;flex-direction:column;justify-content:space-between;background:${p.surface};">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
        <span class="mono" style="font-size:8.5px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:${accentColor};">${escapeHtml(tag)}</span>
        <span class="mono" style="font-size:9px;color:${p.subtle};">${escapeHtml(item.date || '')}</span>
      </div>
      <div style="font-size:11.6px;font-weight:600;line-height:1.3;color:${p.fg};display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">
        ${escapeHtml(cleanTitle)}
      </div>
    </div>
  </div>`;
  return { width: 286, height: 568, html: wrapPage(286, 568, theme, html, 4) };
}

export function renderRepoPulseInfographic(repoPulse, theme = 'dark') {
  const p = PALETTES[theme];
  const a = p.accent;
  const repos = repoPulse.repos;
  const maxBar = Math.max(1, ...repos.map((r) => Math.max(r.prs_total, r.issues_total)));

  const cardsHtml = repos.map((r, idx) => {
    const accent = idx === 0 ? a.teal : a.plum;
    const prTotalPct = (r.prs_total / maxBar) * 100;
    const readyPct = r.prs_total > 0 ? (r.prs_ready / r.prs_total) * 100 : 0;
    const draftPct = r.prs_total > 0 ? (r.prs_draft / r.prs_total) * 100 : 0;
    const issuePct = (r.issues_total / maxBar) * 100;
    const prSplit = r.prs_draft > 0
      ? `${r.prs_ready} ready · ${r.prs_draft} draft`
      : `${r.prs_ready} ready`;

    return `
    <div style="flex:1;border:1px solid ${p.border};border-radius:8px;background:${p.surface};padding:18px 22px 18px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;">
      <div style="position:absolute;top:0;left:0;right:0;height:2px;background:${accent};"></div>
      <div style="display:flex;align-items:baseline;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid ${p.rule};">
        <div>
          <div class="mono" style="font-size:9px;font-weight:700;letter-spacing:0.13em;text-transform:uppercase;color:${accent};margin-bottom:3px;">${escapeHtml(r.label)}</div>
          <div class="mono" style="font-size:13px;font-weight:700;color:${p.fg};">${escapeHtml(r.repo)}</div>
        </div>
        <div class="mono" style="font-size:9.5px;color:${p.subtle};">${r.prs_total + r.issues_total} total open</div>
      </div>

      <div style="display:flex;flex-direction:column;gap:14px;padding-top:14px;">
        <div>
          <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:6px;">
            <span class="mono" style="font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${p.label};">Open PRs</span>
            <div style="display:flex;align-items:baseline;gap:8px;">
              <span class="mono" style="font-size:9.5px;color:${p.subtle};">${escapeHtml(prSplit)}</span>
              <span class="mono" style="font-size:15px;font-weight:700;color:${p.fg};">${r.prs_total}</span>
            </div>
          </div>
          <div style="height:10px;background:${p.barTrack};border-radius:999px;overflow:hidden;">
            <div style="width:${prTotalPct.toFixed(1)}%;height:100%;display:flex;border-radius:999px;overflow:hidden;">
              ${r.prs_ready > 0 ? `<div style="width:${readyPct.toFixed(1)}%;height:100%;background:${a.sage};"></div>` : ''}
              ${r.prs_draft > 0 ? `<div style="width:${draftPct.toFixed(1)}%;height:100%;background:${a.ochre};"></div>` : ''}
            </div>
          </div>
        </div>

        <div>
          <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:6px;">
            <span class="mono" style="font-size:10px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${p.label};">Open Issues</span>
            <div style="display:flex;align-items:baseline;gap:8px;">
              <span class="mono" style="font-size:9.5px;color:${p.subtle};">excluding PRs</span>
              <span class="mono" style="font-size:15px;font-weight:700;color:${p.fg};">${r.issues_total}</span>
            </div>
          </div>
          <div style="height:10px;background:${p.barTrack};border-radius:999px;overflow:hidden;">
            <div style="width:${issuePct.toFixed(1)}%;height:100%;background:${a.blue};border-radius:999px;"></div>
          </div>
        </div>
      </div>
    </div>`;
  }).join('');

  const html = `
  <div style="width:860px;height:192px;display:flex;flex-direction:column;justify-content:space-between;">
    <div style="display:flex;gap:12px;height:162px;">
      ${cardsHtml}
    </div>
    <div style="display:flex;align-items:center;justify-content:center;gap:20px;height:20px;">
      <span class="mono" style="font-size:9px;letter-spacing:0.1em;text-transform:uppercase;color:${p.subtle};display:inline-flex;align-items:center;gap:6px;"><span style="width:7px;height:7px;border-radius:50%;background:${a.sage};"></span>PR Ready</span>
      <span class="mono" style="font-size:9px;letter-spacing:0.1em;text-transform:uppercase;color:${p.subtle};display:inline-flex;align-items:center;gap:6px;"><span style="width:7px;height:7px;border-radius:50%;background:${a.ochre};"></span>PR Draft</span>
      <span class="mono" style="font-size:9px;letter-spacing:0.1em;text-transform:uppercase;color:${p.subtle};display:inline-flex;align-items:center;gap:6px;"><span style="width:7px;height:7px;border-radius:50%;background:${a.blue};"></span>Open Issue</span>
    </div>
  </div>`;
  return { width: 860, height: 192, html: wrapPage(860, 192, theme, html) };
}

export function renderActionButton({ label, width, height = 24, variant = 'default' }, theme = 'dark') {
  const p = PALETTES[theme];
  const a = p.accent;
  let bg = p.surfaceSoft;
  let border = p.border;
  let text = p.label;

  if (variant === 'teal') {
    border = p.borderStrong;
    text = a.teal;
  } else if (variant === 'blue') {
    border = p.borderStrong;
    text = a.blue;
  } else if (variant === 'ochre') {
    border = p.borderStrong;
    text = a.ochre;
  }

  const html = `
  <div style="width:${width}px;height:${height}px;border:1px solid ${border};border-radius:999px;background:${bg};display:inline-flex;align-items:center;justify-content:center;padding:0 10px;white-space:nowrap;">
    <span class="mono" style="font-size:${height >= 30 ? '11' : '10'}px;font-weight:600;letter-spacing:0.03em;color:${text};">${escapeHtml(label)}</span>
  </div>`;
  return { width, height, html: wrapPage(width, height, theme, html) };
}

export function renderStatusChip(kind, theme = 'dark') {
  const p = PALETTES[theme];
  const a = p.accent;
  const specs = {
    open: { label: 'OPEN', bg: p.chipOpenBg, border: p.chipOpenBorder, fg: a.sage },
    draft: { label: 'DRAFT', bg: p.chipDraftBg, border: p.chipDraftBorder, fg: a.ochre },
    merged: { label: 'MERGED', bg: p.chipMergedBg, border: p.chipMergedBorder, fg: a.plum },
    closed: { label: 'CLOSED', bg: p.surfaceSoft, border: p.border, fg: p.muted },
    issue: { label: 'ISSUE', bg: p.chipIssueBg, border: p.chipIssueBorder, fg: a.blue },
  };
  const s = specs[kind] || specs.closed;
  const html = `
  <div style="width:62px;height:20px;border:1px solid ${s.border};border-radius:4px;background:${s.bg};display:inline-flex;align-items:center;justify-content:center;">
    <span class="mono" style="font-size:8.8px;font-weight:700;letter-spacing:0.1em;color:${s.fg};">${s.label}</span>
  </div>`;
  return { width: 62, height: 20, html: wrapPage(62, 20, theme, html) };
}

export function renderFooterCard(data, theme = 'dark') {
  const p = PALETTES[theme];
  const a = p.accent;
  const html = `
  <div style="width:860px;height:112px;border:1px solid ${p.border};border-radius:10px;background:${p.canvas};background-image:radial-gradient(circle at 8% 50%, ${p.glowPrimary}, transparent 35%),radial-gradient(circle at 92% 50%, ${p.glowSecondary}, transparent 35%);padding:24px 32px 18px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;">
    ${spectrumHairline(a, 2)}
    <div style="display:flex;align-items:center;justify-content:space-between;gap:20px;">
      <div>
        <div style="font-size:14.5px;font-weight:700;color:${p.fg};letter-spacing:-0.01em;margin-bottom:3px;">
          Building neuromorphic hardware, software, or open science?
        </div>
        <div style="font-size:12px;color:${p.muted};">
          Host a workshop, list your platform, or partner with Open Neuromorphic’s dissemination channels.
        </div>
      </div>
      <div style="height:34px;border:1px solid ${a.teal};border-radius:999px;background:${p.surface};padding:0 16px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">
        <span class="mono" style="font-size:10.5px;font-weight:700;letter-spacing:0.05em;color:${a.teal};white-space:nowrap;">Get Involved ↗</span>
      </div>
    </div>
    <div style="border-top:1px solid ${p.rule};padding-top:10px;display:flex;align-items:center;justify-content:space-between;">
      <span class="mono" style="font-size:9.5px;letter-spacing:0.12em;text-transform:uppercase;color:${p.subtle};">Open Neuromorphic · Automated Daily Edition</span>
      <span class="mono" style="font-size:9.5px;letter-spacing:0.08em;color:${p.subtle};">open-neuromorphic.org · communications · Discord · GitHub API</span>
    </div>
  </div>`;
  return { width: 860, height: 112, html: wrapPage(860, 112, theme, html) };
}
