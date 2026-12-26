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
    label: '#d4dae2',
    muted: '#9aa7b5',
    subtle: '#758596',
    liveDot: '#3fb950',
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
    pillText: '#ece8e0',
    chipOpenBg: 'rgba(123, 166, 110, 0.16)',
    chipOpenBorder: 'rgba(123, 166, 110, 0.48)',
    chipDraftBg: 'rgba(226, 178, 84, 0.16)',
    chipDraftBorder: 'rgba(226, 178, 84, 0.48)',
    chipMergedBg: 'rgba(163, 108, 168, 0.16)',
    chipMergedBorder: 'rgba(163, 108, 168, 0.48)',
    chipIssueBg: 'rgba(86, 137, 184, 0.16)',
    chipIssueBorder: 'rgba(86, 137, 184, 0.48)',
    chipTealBg: 'rgba(94, 168, 167, 0.16)',
    chipTealBorder: 'rgba(94, 168, 167, 0.48)',
    chipTerracottaBg: 'rgba(224, 123, 66, 0.16)',
    chipTerracottaBorder: 'rgba(224, 123, 66, 0.48)',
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
    label: '#343e49',
    muted: '#596573',
    subtle: '#7a8591',
    liveDot: '#2da44e',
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
    pillText: '#1e2731',
    chipOpenBg: 'rgba(76, 122, 64, 0.11)',
    chipOpenBorder: 'rgba(76, 122, 64, 0.38)',
    chipDraftBg: 'rgba(181, 131, 34, 0.11)',
    chipDraftBorder: 'rgba(181, 131, 34, 0.38)',
    chipMergedBg: 'rgba(125, 74, 130, 0.11)',
    chipMergedBorder: 'rgba(125, 74, 130, 0.38)',
    chipIssueBg: 'rgba(50, 98, 145, 0.11)',
    chipIssueBorder: 'rgba(50, 98, 145, 0.38)',
    chipTealBg: 'rgba(44, 122, 121, 0.11)',
    chipTealBorder: 'rgba(44, 122, 121, 0.38)',
    chipTerracottaBg: 'rgba(196, 92, 38, 0.11)',
    chipTerracottaBorder: 'rgba(196, 92, 38, 0.38)',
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

function wrapPage(width, height, theme, innerHtml, pad = '0') {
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
    padding: ${pad};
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

function fmtNum(n, digits = 1) {
  const s = Number(n).toFixed(digits);
  return s.replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1');
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function buildHeroNetworkSvg(p, a) {
  const cx = 56;
  const cy = 56;
  const steps = 48;
  const dur = '18s';

  const nodes = [
    { color: a.terracotta, rDot: 6.4, r0: 37, ampR: 6.5, fR: 2, pR: 0.3,  kAng:  1, ang0: -2.35, ampAng: 0.18, fAng: 2, pAng: 0.5, fillOp: 0.96 },
    { color: a.ochre,      rDot: 5.9, r0: 40, ampR: 5.5, fR: 1, pR: 1.4,  kAng: -1, ang0: -0.55, ampAng: 0.22, fAng: 2, pAng: 1.2, fillOp: 0.96 },
    { color: a.sage,       rDot: 5.5, r0: 38, ampR: 7.0, fR: 2, pR: 2.6,  kAng:  1, ang0:  0.45, ampAng: 0.16, fAng: 1, pAng: 2.0, fillOp: 0.96 },
    { color: a.plum,       rDot: 5.0, r0: 43, ampR: 3.5, fR: 3, pR: 0.9,  kAng: -1, ang0: -1.55, ampAng: 0.20, fAng: 2, pAng: 2.8, fillOp: 0.95 },
    { color: a.blue,       rDot: 5.4, r0: 36, ampR: 7.5, fR: 2, pR: 4.1,  kAng:  1, ang0:  2.55, ampAng: 0.18, fAng: 2, pAng: 0.9, fillOp: 0.95 },
    { color: a.terracotta, rDot: 4.4, r0: 42, ampR: 4.5, fR: 2, pR: 5.2,  kAng: -1, ang0:  1.60, ampAng: 0.22, fAng: 1, pAng: 3.7, fillOp: 0.86 },
    { color: a.indigo,     rDot: 4.2, r0: 44, ampR: 3.0, fR: 1, pR: 2.1,  kAng:  2, ang0:  0.95, ampAng: 0.12, fAng: 2, pAng: 1.5, fillOp: 0.92 },
  ];

  const trajectories = nodes.map((n) => {
    const xs = [];
    const ys = [];
    for (let k = 0; k <= steps; k++) {
      const u = k === steps ? 0 : k / steps;
      const tau = 2 * Math.PI * u;
      const r = n.r0 + n.ampR * Math.sin(n.fR * tau + n.pR);
      const ang = n.ang0 + n.kAng * tau + n.ampAng * Math.sin(n.fAng * tau + n.pAng);
      xs.push(cx + r * Math.cos(ang));
      ys.push(cy + r * Math.sin(ang));
    }
    return { ...n, xs, ys };
  });

  const hubLines = trajectories.map((n) => {
    const ops = n.xs.map((x, k) => {
      const d = Math.hypot(x - cx, n.ys[k] - cy);
      const op = 0.08 + 0.62 * smoothstep(43.5, 29.5, d);
      return fmtNum(op, 2);
    });
    return `<line x1="${cx}" y1="${cy}" x2="${fmtNum(n.xs[0])}" y2="${fmtNum(n.ys[0])}" stroke="${n.color}" stroke-width="1.2" opacity="${ops[0]}">
          <animate attributeName="x2" values="${n.xs.map((v) => fmtNum(v)).join(';')}" dur="${dur}" repeatCount="indefinite" />
          <animate attributeName="y2" values="${n.ys.map((v) => fmtNum(v)).join(';')}" dur="${dur}" repeatCount="indefinite" />
          <animate attributeName="opacity" values="${ops.join(';')}" dur="${dur}" repeatCount="indefinite" />
        </line>`;
  });

  const outerLines = [];
  for (let i = 0; i < trajectories.length; i++) {
    for (let j = i + 1; j < trajectories.length; j++) {
      const ni = trajectories[i];
      const nj = trajectories[j];
      const ops = [];
      let maxOp = 0;
      for (let k = 0; k <= steps; k++) {
        const d = Math.hypot(ni.xs[k] - nj.xs[k], ni.ys[k] - nj.ys[k]);
        const op = 0.85 * smoothstep(46, 17, d);
        if (op > maxOp) maxOp = op;
        ops.push(fmtNum(op, 2));
      }
      if (maxOp < 0.12) continue;
      const strokeColor = (i + j) % 3 === 0 ? p.borderStrong : ((i + j) % 2 === 0 ? ni.color : nj.color);
      outerLines.push(`<line x1="${fmtNum(ni.xs[0])}" y1="${fmtNum(ni.ys[0])}" x2="${fmtNum(nj.xs[0])}" y2="${fmtNum(nj.ys[0])}" stroke="${strokeColor}" stroke-width="1.35" opacity="${ops[0]}">
          <animate attributeName="x1" values="${ni.xs.map((v) => fmtNum(v)).join(';')}" dur="${dur}" repeatCount="indefinite" />
          <animate attributeName="y1" values="${ni.ys.map((v) => fmtNum(v)).join(';')}" dur="${dur}" repeatCount="indefinite" />
          <animate attributeName="x2" values="${nj.xs.map((v) => fmtNum(v)).join(';')}" dur="${dur}" repeatCount="indefinite" />
          <animate attributeName="y2" values="${nj.ys.map((v) => fmtNum(v)).join(';')}" dur="${dur}" repeatCount="indefinite" />
          <animate attributeName="opacity" values="${ops.join(';')}" dur="${dur}" repeatCount="indefinite" />
        </line>`);
    }
  }

  const nodeCircles = trajectories.map((n) => `<circle cx="${fmtNum(n.xs[0])}" cy="${fmtNum(n.ys[0])}" r="${n.rDot}" fill="${n.color}" fill-opacity="${n.fillOp}">
        <animate attributeName="cx" values="${n.xs.map((v) => fmtNum(v)).join(';')}" dur="${dur}" repeatCount="indefinite" />
        <animate attributeName="cy" values="${n.ys.map((v) => fmtNum(v)).join(';')}" dur="${dur}" repeatCount="indefinite" />
      </circle>`);

  return `<g transform="translate(26, 35) scale(0.857)">
      <circle cx="${cx}" cy="${cy}" r="46" stroke="${p.border}" stroke-width="1.1" stroke-dasharray="2.2 4.2" />
      <circle cx="${cx}" cy="${cy}" r="27" stroke="${p.rule}" stroke-width="1.1" />
      <g stroke-linecap="round">
        ${hubLines.join('\n        ')}
        ${outerLines.join('\n        ')}
      </g>
      <polygon points="56,43 67.5,49.5 67.5,62.5 56,69 44.5,62.5 44.5,49.5" fill="${a.teal}" fill-opacity="0.96">
        <animate attributeName="fill-opacity" values="0.96;0.84;0.96" keyTimes="0;0.5;1" dur="6s" repeatCount="indefinite" />
      </polygon>
      ${nodeCircles.join('\n      ')}
    </g>`;
}

export function renderHeroSvg(data, theme = 'dark') {
  const p = PALETTES[theme];
  const a = p.accent;
  const members = Number(data.metrics?.discord_members || 0);
  const memberStr = members > 0 ? `${members.toLocaleString('en-US')}+` : '3,300+';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="700" height="166" viewBox="0 0 700 166" fill="none" role="img" aria-label="Open Neuromorphic — ${escapeHtml(memberStr)} Discord members">
  <defs>
    <clipPath id="hero-clip">
      <rect x="0.5" y="0.5" width="699" height="165" rx="10" />
    </clipPath>
  </defs>
  <g clip-path="url(#hero-clip)">
    <rect x="0.5" y="0.5" width="699" height="165" rx="10" fill="${p.canvas}" />
    <rect x="0" y="0" width="88" height="2.5" fill="${a.teal}" />

    ${buildHeroNetworkSvg(p, a)}

    <circle cx="146" cy="41.8" r="2.6" fill="${a.teal}" />
    <text x="155" y="45" fill="${p.muted}" font-family="${escapeHtml(FONT_MONO)}" font-size="10" font-weight="600" letter-spacing="1.2">OPEN-SOURCE COMMUNITY · RESEARCH &amp; SCIENCE</text>

    <text x="142" y="84" fill="${p.fg}" font-family="${escapeHtml(FONT_SANS)}" font-size="32" font-weight="700" letter-spacing="-0.7">Open Neuromorphic</text>

    <text x="143" y="109" fill="${p.muted}" font-family="${escapeHtml(FONT_SANS)}" font-size="13.2" font-weight="400">Open software, hardware guides, and</text>
    <text x="143" y="128" fill="${p.muted}" font-family="${escapeHtml(FONT_SANS)}" font-size="13.2" font-weight="400">education for brain-inspired computing.</text>

    <line x1="510" y1="36" x2="510" y2="130" stroke="${p.rule}" stroke-width="1" />

    <g>
      <circle cx="611" cy="51.2" r="3" fill="${p.liveDot}" opacity="0.7">
        <animate attributeName="r" values="3;7.8;3" keyTimes="0;0.72;1" dur="2.6s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.68;0;0" keyTimes="0;0.72;1" dur="2.6s" repeatCount="indefinite" />
      </circle>
      <circle cx="611" cy="51.2" r="3" fill="${p.liveDot}">
        <animate attributeName="opacity" values="1;0.55;1" keyTimes="0;0.5;1" dur="2.6s" repeatCount="indefinite" />
      </circle>
    </g>
    <text x="674" y="54.5" text-anchor="end" fill="${p.subtle}" font-family="${escapeHtml(FONT_MONO)}" font-size="10" font-weight="600" letter-spacing="1.3">DISCORD</text>

    <text x="674" y="93" text-anchor="end" fill="${p.fg}" font-family="${escapeHtml(FONT_SANS)}" font-size="29" font-weight="700" letter-spacing="-0.6">${escapeHtml(memberStr)}</text>
    <text x="674" y="117" text-anchor="end" fill="${a.teal}" font-family="${escapeHtml(FONT_MONO)}" font-size="10.8" font-weight="600">open-neuromorphic.org ↗</text>
  </g>
  <rect x="0.5" y="0.5" width="699" height="165" rx="10" stroke="${p.border}" stroke-width="1" fill="none" />
</svg>`;
}

export function renderNavPill({ label, count, dotColor, width }, theme = 'dark') {
  const p = PALETTES[theme];
  const dotHtml = dotColor
    ? `<span style="width:5.5px;height:5.5px;border-radius:50%;background:${dotColor};flex-shrink:0;"></span>`
    : '';
  const countHtml = count !== undefined && count !== null && count !== ''
    ? `<span class="mono" style="font-size:10px;font-weight:700;color:${p.muted};margin-left:1px;">${escapeHtml(count)}</span>`
    : '';

  const h = 28;
  const html = `
  <div style="width:${width}px;height:${h}px;border:1px solid ${p.border};border-radius:999px;background:${p.pillBg};display:inline-flex;align-items:center;justify-content:center;gap:5.5px;padding:0 9px;white-space:nowrap;">
    ${dotHtml}
    <span style="display:inline-flex;align-items:baseline;gap:5px;line-height:1;">
      <span style="font-size:11px;font-weight:600;letter-spacing:0.005em;color:${p.pillText};">${escapeHtml(label)}</span>
      ${countHtml}
    </span>
  </div>`;
  return { width: width + 2, height: h + 4, html: wrapPage(width + 2, h + 4, theme, html, '2px 1px') };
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

  const kicker = isDiscord ? 'Community · Free & Open' : 'Builders & Maintainers';
  const title = isDiscord ? 'Join the Discord' : 'Start Contributing';
  const body = isDiscord
    ? `${members.toLocaleString('en-US')}+ practitioners across #hardware, #software &amp; #paper-reading.`
    : `${issuesCount} Mission Board issues across ${projectsCount} repos · ${volunteerCount} volunteer roles.`;
  const cta = isDiscord ? 'Open invite →' : 'Get involved →';
  const pad = isDiscord ? '0 6px 0 0' : '0 0 0 6px';

  const html = `
  <div style="width:344px;height:118px;border:1px solid ${p.border};border-radius:8px;background:${p.surface};background-image:radial-gradient(circle at 95% 10%, ${glowColor}, transparent 52%);padding:17px 19px 17px 21px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;">
    <div style="position:absolute;top:14px;bottom:14px;left:0;width:3px;border-radius:0 2px 2px 0;background:${accentColor};"></div>
    <div style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;">
      <div>
        <div class="mono" style="font-size:10.5px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:${accentColor};margin-bottom:4px;">${kicker}</div>
        <div style="font-size:20px;font-weight:700;color:${p.fg};letter-spacing:-0.015em;line-height:1.15;">${title}</div>
      </div>
      <div class="mono" style="font-size:11.5px;font-weight:700;color:${accentColor};white-space:nowrap;">${cta}</div>
    </div>
    <p style="font-size:13px;line-height:1.38;color:${p.muted};">${body}</p>
  </div>`;
  return { width: 350, height: 118, html: wrapPage(350, 118, theme, html, pad) };
}

export function renderSectionHeader({ index, title, meta, accent = 'teal' }, theme = 'dark') {
  const p = PALETTES[theme];
  const color = p.accent[accent] || p.accent.teal;

  const html = `
  <div style="width:700px;height:48px;display:flex;flex-direction:column;justify-content:flex-end;background:transparent;">
    <div style="display:flex;align-items:baseline;justify-content:space-between;padding-bottom:9px;">
      <div style="display:flex;align-items:baseline;gap:10px;">
        <span class="mono" style="font-size:12px;font-weight:700;letter-spacing:0.06em;color:${color};">${escapeHtml(index)}</span>
        <span style="font-size:15.5px;font-weight:700;letter-spacing:0.025em;color:${p.fg};text-transform:uppercase;">${escapeHtml(title)}</span>
      </div>
      <div class="mono" style="font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:${p.subtle};">${escapeHtml(meta)}</div>
    </div>
    <div style="width:100%;height:1px;background:${p.rule};position:relative;">
      <div style="position:absolute;left:0;top:-0.5px;width:54px;height:2px;background:${color};"></div>
    </div>
  </div>`;
  return { width: 700, height: 48, html: wrapPage(700, 48, theme, html) };
}

export function renderSubHeader({ label, meta, accent = 'terracotta' }, theme = 'dark') {
  const p = PALETTES[theme];
  const color = p.accent[accent] || p.accent.terracotta;
  const html = `
  <div style="width:700px;height:32px;display:flex;align-items:center;justify-content:space-between;padding-top:6px;">
    <div style="display:flex;align-items:center;gap:8px;">
      <span style="width:6.5px;height:6.5px;border-radius:50%;background:${color};transform:translateY(-1.5px);"></span>
      <span class="mono" style="font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:${p.label};">${escapeHtml(label)}</span>
    </div>
    <span class="mono" style="font-size:10.5px;letter-spacing:0.04em;text-transform:uppercase;color:${p.subtle};">${escapeHtml(meta)}</span>
  </div>`;
  return { width: 700, height: 32, html: wrapPage(700, 32, theme, html) };
}

function buildPulsingSquaresSvg(color) {
  const steps = 16;
  const dur = '10s';
  // Deterministic mellow pulse schedule per cell (5 cols x 3 rows)
  const cells = [
    // col 0
    { c: 0, r: 0, base: 0.28, amp: 0.64, phase: 0.05, freq: 1 },
    { c: 0, r: 1, base: 0.24, amp: 0.22, phase: 0.62, freq: 1 },
    { c: 0, r: 2, base: 0.30, amp: 0.60, phase: 0.42, freq: 1 },
    // col 1
    { c: 1, r: 0, base: 0.24, amp: 0.56, phase: 0.78, freq: 1 },
    { c: 1, r: 1, base: 0.32, amp: 0.62, phase: 0.22, freq: 2 },
    { c: 1, r: 2, base: 0.22, amp: 0.16, phase: 0.50, freq: 1 },
    // col 2
    { c: 2, r: 0, base: 0.30, amp: 0.62, phase: 0.54, freq: 1 },
    { c: 2, r: 1, base: 0.26, amp: 0.58, phase: 0.90, freq: 1 },
    { c: 2, r: 2, base: 0.28, amp: 0.64, phase: 0.14, freq: 1 },
    // col 3
    { c: 3, r: 0, base: 0.22, amp: 0.20, phase: 0.35, freq: 1 },
    { c: 3, r: 1, base: 0.30, amp: 0.64, phase: 0.68, freq: 2 },
    { c: 3, r: 2, base: 0.25, amp: 0.54, phase: 0.85, freq: 1 },
    // col 4
    { c: 4, r: 0, base: 0.30, amp: 0.62, phase: 0.30, freq: 1 },
    { c: 4, r: 1, base: 0.24, amp: 0.58, phase: 0.48, freq: 1 },
    { c: 4, r: 2, base: 0.28, amp: 0.60, phase: 0.74, freq: 1 },
  ];

  const rects = cells.map(({ c, r, base, amp, phase, freq }) => {
    const vals = [];
    for (let k = 0; k <= steps; k++) {
      const u = k === steps ? 0 : k / steps;
      // Smooth raised-cosine swell for calm, mellow dwells
      const wave = 0.5 * (1 + Math.cos(2 * Math.PI * (freq * u - phase)));
      const op = base + amp * Math.pow(wave, 1.35);
      vals.push(fmtNum(op, 2));
    }
    const x = fmtNum(c * 12.2 + 1.5, 1);
    const y = fmtNum(r * 9 + 1.5, 1);
    return `<rect x="${x}" y="${y}" width="7.4" height="5.8" rx="1.2" fill="${color}" opacity="${vals[0]}">
        <animate attributeName="opacity" values="${vals.join(';')}" dur="${dur}" repeatCount="indefinite" />
      </rect>`;
  });

  return `<g transform="translate(260, 49)">${rects.join('')}</g>`;
}

function buildCollaborationNetworkSvg(color) {
  const nodes = [
    { x: 7,  y: 19, r: 2.3, op: 0.72 }, // 0 left outer
    { x: 20, y: 7,  r: 2.6, op: 0.85 }, // 1 upper-left
    { x: 22, y: 29, r: 2.4, op: 0.68 }, // 2 lower-left
    { x: 35, y: 17, r: 3.6, op: 0.98, hub: true }, // 3 left hub
    { x: 48, y: 6,  r: 2.3, op: 0.78 }, // 4 top center
    { x: 49, y: 30, r: 2.5, op: 0.75 }, // 5 bottom center
    { x: 61, y: 18, r: 3.4, op: 0.96, hub: true }, // 6 right hub
    { x: 76, y: 9,  r: 2.5, op: 0.84 }, // 7 upper-right
    { x: 75, y: 28, r: 2.2, op: 0.68 }, // 8 lower-right
  ];

  const edges = [
    [0, 1, 0.36],
    [0, 2, 0.30],
    [0, 3, 0.42],
    [1, 3, 0.48],
    [2, 3, 0.40],
    [1, 4, 0.30],
    [3, 4, 0.42],
    [3, 5, 0.38],
    [3, 6, 0.56, true], // main bridge
    [4, 6, 0.40],
    [5, 6, 0.44],
    [6, 7, 0.48],
    [6, 8, 0.40],
    [7, 8, 0.28],
  ];

  const dur = '8s';

  const edgeMarkup = edges.map(([aIdx, bIdx, op, isBridge]) => {
    const na = nodes[aIdx];
    const nb = nodes[bIdx];
    if (isBridge) {
      return `<line x1="${na.x}" y1="${na.y}" x2="${nb.x}" y2="${nb.y}" stroke="${color}" stroke-width="1.35" opacity="${op}">
          <animate attributeName="opacity" values="0.45;0.92;0.45;0.92;0.45" keyTimes="0;0.28;0.52;0.78;1" dur="${dur}" repeatCount="indefinite" />
        </line>`;
    }
    return `<line x1="${na.x}" y1="${na.y}" x2="${nb.x}" y2="${nb.y}" stroke="${color}" stroke-width="1.05" opacity="${op}" />`;
  });

  // Two calm signal pulses gliding across staggered multi-hop partner routes
  function buildSignalPulse(pathIndices, keyTimes, opVals) {
    const xs = pathIndices.map((i) => nodes[i].x).join(';');
    const ys = pathIndices.map((i) => nodes[i].y).join(';');
    const kt = keyTimes.join(';');
    const ops = opVals.join(';');
    return `<circle cx="${nodes[pathIndices[0]].x}" cy="${nodes[pathIndices[0]].y}" r="1.9" fill="${color}" opacity="0">
        <animate attributeName="cx" values="${xs}" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite" />
        <animate attributeName="cy" values="${ys}" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite" />
        <animate attributeName="opacity" values="${ops}" keyTimes="${kt}" dur="${dur}" repeatCount="indefinite" />
      </circle>`;
  }

  const pulseA = buildSignalPulse(
    [0, 0, 1, 3, 6, 7, 7],
    [0, 0.04, 0.16, 0.28, 0.42, 0.56, 1],
    [0, 0.95, 0.95, 1, 0.95, 0, 0]
  );
  const pulseB = buildSignalPulse(
    [8, 8, 6, 5, 3, 2, 2],
    [0, 0.44, 0.56, 0.70, 0.82, 0.95, 1],
    [0, 0.92, 0.95, 0.95, 0.95, 0, 0]
  );

  // Subtle breathing halos on the two main hubs synced to signal arrivals
  const hubHalos = `
      <circle cx="${nodes[3].x}" cy="${nodes[3].y}" r="3.6" stroke="${color}" stroke-width="1" fill="none" opacity="0">
        <animate attributeName="r" values="3.6;3.6;8.2;3.6" keyTimes="0;0.24;0.48;1" dur="${dur}" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;0.55;0;0" keyTimes="0;0.26;0.48;1" dur="${dur}" repeatCount="indefinite" />
      </circle>
      <circle cx="${nodes[6].x}" cy="${nodes[6].y}" r="3.4" stroke="${color}" stroke-width="1" fill="none" opacity="0">
        <animate attributeName="r" values="3.4;3.4;7.8;3.4" keyTimes="0;0.54;0.78;1" dur="${dur}" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;0.52;0;0" keyTimes="0;0.56;0.78;1" dur="${dur}" repeatCount="indefinite" />
      </circle>`;

  const nodeMarkup = nodes.map((n) => {
    if (n.hub) {
      return `<circle cx="${n.x}" cy="${n.y}" r="${fmtNum(n.r + 1.8, 1)}" stroke="${color}" stroke-width="0.85" stroke-opacity="0.32" fill="none" /><circle cx="${n.x}" cy="${n.y}" r="${n.r}" fill="${color}" opacity="${n.op}" />`;
    }
    return `<circle cx="${n.x}" cy="${n.y}" r="${n.r}" fill="${color}" opacity="${n.op}" />`;
  });

  return `<g transform="translate(242, 43)" stroke-linecap="round">
      ${edgeMarkup.join('')}
      ${hubHalos}
      ${pulseA}
      ${pulseB}
      ${nodeMarkup.join('')}
    </g>`;
}

function buildScrollingBarsSvg(color) {
  // 4 distinct initiative bars cycling upward through 3 visible slots
  // Slots: top y=3.5 (op 0.95), mid y=11.75 (op 0.58), bot y=20.0 (op 0.32), below y=28.25 (op 0), above y=-4.75 (op 0)
  const widths = [44, 58, 34, 50];
  const dur = '9.6s';
  // 4 equal steps of 0.25 each: hold 0..0.165, ease-scroll 0.165..0.244, wrap if exited at 0.244->0.247
  const slotPos = [
    { y: 3.5,   op: 0.95 }, // 0: top
    { y: 11.75, op: 0.58 }, // 1: mid
    { y: 20.0,  op: 0.32 }, // 2: bot
    { y: 28.25, op: 0.00 }, // 3: hidden below
  ];
  const exitPos = { y: -4.75, op: 0.00 };

  const bars = widths.map((w, idx) => {
    const ys = [];
    const ops = [];
    const kts = [];
    const splines = [];

    const pushPt = (t, y, op, splineFromPrev) => {
      if (kts.length > 0) splines.push(splineFromPrev);
      kts.push(fmtNum(t, 4));
      ys.push(fmtNum(y, 2));
      ops.push(fmtNum(op, 2));
    };

    const startSlot = idx;
    pushPt(0, slotPos[startSlot].y, slotPos[startSlot].op, '0 0 1 1');

    for (let s = 0; s < 4; s++) {
      const cur = (idx - s + 4) % 4;
      const tBase = s * 0.25;
      const tHold = tBase + 0.165;
      const tMove = tBase + 0.244;
      const tEnd = (s + 1) * 0.25;

      pushPt(tHold, slotPos[cur].y, slotPos[cur].op, '0 0 1 1');

      if (cur === 0) {
        pushPt(tMove, exitPos.y, exitPos.op, '0.4 0 0.2 1');
        pushPt(tBase + 0.247, slotPos[3].y, slotPos[3].op, '0 0 1 1');
        pushPt(tEnd, slotPos[3].y, slotPos[3].op, '0 0 1 1');
      } else {
        const next = cur - 1;
        pushPt(tMove, slotPos[next].y, slotPos[next].op, '0.4 0 0.2 1');
        pushPt(tEnd, slotPos[next].y, slotPos[next].op, '0 0 1 1');
      }
    }

    const ktStr = kts.join(';');
    const spStr = splines.join(';');
    return `<rect x="2" y="${ys[0]}" width="${w}" height="4.5" rx="2.25" fill="${color}" opacity="${ops[0]}">
        <animate attributeName="y" values="${ys.join(';')}" keyTimes="${ktStr}" calcMode="spline" keySplines="${spStr}" dur="${dur}" repeatCount="indefinite" />
        <animate attributeName="opacity" values="${ops.join(';')}" keyTimes="${ktStr}" calcMode="spline" keySplines="${spStr}" dur="${dur}" repeatCount="indefinite" />
      </rect>`;
  });

  return `<g transform="translate(260, 49)" clip-path="url(#kpi-init-clip)">
      ${bars.join('')}
    </g>`;
}

function buildCommunityBarsSvg(color) {
  const baseHeights = [7, 12, 9, 15.5, 11, 18.5, 13.5, 20.5, 15.5, 22.5, 18.5, 23.5];
  const steps = 24;
  const dur = '7.2s';

  const rects = baseHeights.map((baseH, i) => {
    const baseOp = 0.26 + (i / baseHeights.length) * 0.64;
    const boost = 1.8 + (i / (baseHeights.length - 1)) * 1.9;
    const ys = [];
    const hs = [];
    const ops = [];

    for (let k = 0; k <= steps; k++) {
      const u = k === steps ? 0 : k / steps;
      const wave = Math.pow(0.5 * (1 + Math.cos(2 * Math.PI * (u - i / 16))), 4);
      const h = baseH + boost * wave;
      const y = 27 - h;
      const op = Math.min(1, baseOp + 0.26 * wave);
      ys.push(fmtNum(y, 1));
      hs.push(fmtNum(h, 1));
      ops.push(fmtNum(op, 2));
    }

    return `<rect x="${fmtNum(i * 5.6, 1)}" y="${ys[0]}" width="3.2" height="${hs[0]}" rx="1" fill="${color}" opacity="${ops[0]}">
        <animate attributeName="y" values="${ys.join(';')}" dur="${dur}" repeatCount="indefinite" />
        <animate attributeName="height" values="${hs.join(';')}" dur="${dur}" repeatCount="indefinite" />
        <animate attributeName="opacity" values="${ops.join(';')}" dur="${dur}" repeatCount="indefinite" />
      </rect>`;
  });

  return `<g transform="translate(256, 49)">${rects.join('')}</g>`;
}

export function renderKpiCardSvg(kind, data, theme = 'dark') {
  const p = PALETTES[theme];
  const a = p.accent;
  const m = data.metrics || {};
  const cn = data.collaboration_network || {};
  const collabCount = Number(cn.count || m.collaborators_count || 0);
  const hwCount = Number(m.hardware_count || 0);

  const specs = {
    community: {
      accent: a.teal,
      label: 'DISCORD COMMUNITY',
      value: `${Number(m.discord_members || 0).toLocaleString('en-US')}+`,
      descLines: [
        'Researchers, engineers & students',
        'connecting daily in open channels.',
      ],
      ox: 0,
      oy: 0,
      glyph: buildCommunityBarsSvg(a.teal),
      extraDefs: '',
    },
    ecosystem: {
      accent: a.blue,
      label: 'SOFTWARE PROJECTS',
      value: `${Number(m.software_count || 0)}`,
      descLines: [
        'Open-source frameworks & tools catalogued',
        `(+ ${hwCount} hardware platforms).`,
      ],
      ox: 6,
      oy: 0,
      glyph: buildPulsingSquaresSvg(a.blue),
      extraDefs: '',
    },
    collaboration: {
      accent: a.ochre,
      label: 'COLLABORATION NETWORK',
      value: `${collabCount}`,
      descLines: [
        'Partner projects & institutions actively',
        'collaborating with ONM.',
      ],
      ox: 0,
      oy: 6,
      glyph: buildCollaborationNetworkSvg(a.ochre),
      extraDefs: '',
    },
    stewardship: {
      accent: a.plum,
      label: 'ACTIVE INITIATIVES',
      value: `${Number(m.initiatives_active || 0)}`,
      descLines: [
        'Volunteer teams running our directories,',
        'workshops, website & operations.',
      ],
      ox: 6,
      oy: 6,
      glyph: buildScrollingBarsSvg(a.plum),
      extraDefs: '<clipPath id="kpi-init-clip"><rect x="0" y="0" width="64" height="28" /></clipPath>',
    },
  };

  const s = specs[kind];
  const clipId = `kpi-card-clip-${kind}`;
  const aria = `${s.label}: ${s.value} — ${s.descLines.join(' ')}`;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="350" height="138" viewBox="0 0 350 138" fill="none" role="img" aria-label="${escapeHtml(aria)}">
  <defs>
    <clipPath id="${clipId}">
      <rect x="0.5" y="0.5" width="343" height="131" rx="8" />
    </clipPath>
    ${s.extraDefs}
  </defs>
  <g transform="translate(${s.ox}, ${s.oy})">
    <g clip-path="url(#${clipId})">
      <rect x="0.5" y="0.5" width="343" height="131" rx="8" fill="${p.surface}" />
      <rect x="0" y="0" width="344" height="2" fill="${s.accent}" fill-opacity="0.9" />

      <text x="20" y="26.5" fill="${p.muted}" font-family="${escapeHtml(FONT_MONO)}" font-size="11" font-weight="700" letter-spacing="1.1">${escapeHtml(s.label)}</text>
      <circle cx="320.5" cy="22.8" r="3.5" fill="${s.accent}" />

      <text x="20" y="76" fill="${s.accent}" font-family="${escapeHtml(FONT_SANS)}" font-size="38" font-weight="700" letter-spacing="-1.1">${escapeHtml(s.value)}</text>
      ${s.glyph}

      <line x1="20" y1="88.5" x2="324" y2="88.5" stroke="${p.rule}" stroke-width="1" />
      <text x="20" y="105.5" fill="${p.label}" font-family="${escapeHtml(FONT_SANS)}" font-size="12.2" font-weight="400">${escapeHtml(s.descLines[0])}</text>
      <text x="20" y="121.5" fill="${p.label}" font-family="${escapeHtml(FONT_SANS)}" font-size="12.2" font-weight="400">${escapeHtml(s.descLines[1])}</text>
    </g>
    <rect x="0.5" y="0.5" width="343" height="131" rx="8" stroke="${p.border}" stroke-width="1" fill="none" />
  </g>
</svg>`;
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
  const sourceThumbH = 396;
  const thumbH = 352;
  const cardH = thumbH + 86;
  const thumbHtml = imgSrc
    ? `<img src="${escapeHtml(imgSrc)}" alt="" style="position:absolute;top:0;left:50%;height:${sourceThumbH}px;width:auto;max-width:none;transform:translateX(-50%) scale(1.015);display:block;" />`
    : `<div style="width:100%;height:100%;background:radial-gradient(circle at 50% 35%, ${accentColor}26, ${p.canvas} 72%);"></div>`;

  const cardW = 225;
  const pad = index === 0 ? '0 8px 0 0' : index === 1 ? '0 4px 0 4px' : '0 0 0 8px';
  const frameW = cardW + 8;

  const html = `
  <div style="width:${cardW}px;height:${cardH}px;border:1px solid ${p.border};border-radius:10px;background:${p.surface};overflow:hidden;display:flex;flex-direction:column;">
    <div style="width:100%;height:${thumbH}px;position:relative;overflow:hidden;background:${p.canvasDeep};flex-shrink:0;">
      ${thumbHtml}
      <div style="position:absolute;top:0;left:0;right:0;height:2px;background:${accentColor};z-index:3;"></div>
      <div style="position:absolute;top:10px;right:10px;z-index:3;height:26px;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:0 11px 0 10px;border-radius:999px;background:rgba(15,22,29,0.88);border:1px solid rgba(242,239,232,0.32);">
        <svg width="11" height="11" viewBox="0 0 12 12" fill="${accentColor}" style="display:block;flex-shrink:0;transform:translateY(-0.5px);"><path d="M2.5 1.4L10.6 6L2.5 10.6Z"/></svg>
        <span class="mono" style="font-size:10.5px;font-weight:700;line-height:1;letter-spacing:0.1em;color:#f2efe8;transform:translateY(1.5px);">SHORT</span>
      </div>
    </div>
    <div style="flex:1;padding:11px 12px 12px;border-top:1px solid ${p.rule};display:flex;flex-direction:column;justify-content:space-between;background:${p.surface};">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
        <span class="mono" style="font-size:9.5px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${accentColor};">${escapeHtml(tag)}</span>
        <span class="mono" style="font-size:9.5px;color:${p.subtle};">${escapeHtml(item.date || '')}</span>
      </div>
      <div style="font-size:12.5px;font-weight:600;line-height:1.3;color:${p.fg};display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">
        ${escapeHtml(cleanTitle)}
      </div>
    </div>
  </div>`;
  return { width: frameW, height: cardH, html: wrapPage(frameW, cardH, theme, html, pad) };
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
    <div style="flex:1;border:1px solid ${p.border};border-radius:8px;background:${p.surface};padding:18px 20px 20px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;">
      <div style="position:absolute;top:0;left:0;right:0;height:2px;background:${accent};"></div>
      <div style="display:flex;align-items:baseline;justify-content:space-between;padding-bottom:13px;border-bottom:1px solid ${p.rule};">
        <div>
          <div class="mono" style="font-size:10.5px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:${accent};margin-bottom:4px;">${escapeHtml(r.label)}</div>
          <div class="mono" style="font-size:14px;font-weight:700;color:${p.fg};">${escapeHtml(r.repo)}</div>
        </div>
        <div class="mono" style="font-size:11px;color:${p.subtle};">${r.prs_total + r.issues_total} open</div>
      </div>

      <div style="display:flex;flex-direction:column;gap:16px;padding-top:15px;">
        <div>
          <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:7px;">
            <span class="mono" style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${p.label};">Open PRs</span>
            <div style="display:flex;align-items:baseline;gap:8px;">
              <span class="mono" style="font-size:11px;color:${p.subtle};">${escapeHtml(prSplit)}</span>
              <span class="mono" style="font-size:16px;font-weight:700;color:${p.fg};">${r.prs_total}</span>
            </div>
          </div>
          <div style="height:11px;background:${p.barTrack};border-radius:999px;overflow:hidden;">
            <div style="width:${prTotalPct.toFixed(1)}%;height:100%;display:flex;border-radius:999px;overflow:hidden;">
              ${r.prs_ready > 0 ? `<div style="width:${readyPct.toFixed(1)}%;height:100%;background:${a.sage};"></div>` : ''}
              ${r.prs_draft > 0 ? `<div style="width:${draftPct.toFixed(1)}%;height:100%;background:${a.ochre};"></div>` : ''}
            </div>
          </div>
        </div>

        <div>
          <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:7px;">
            <span class="mono" style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${p.label};">Open Issues</span>
            <div style="display:flex;align-items:baseline;gap:8px;">
              <span class="mono" style="font-size:11px;color:${p.subtle};">excl. PRs</span>
              <span class="mono" style="font-size:16px;font-weight:700;color:${p.fg};">${r.issues_total}</span>
            </div>
          </div>
          <div style="height:11px;background:${p.barTrack};border-radius:999px;overflow:hidden;">
            <div style="width:${issuePct.toFixed(1)}%;height:100%;background:${a.blue};border-radius:999px;"></div>
          </div>
        </div>
      </div>
    </div>`;
  }).join('');

  const html = `
  <div style="width:700px;height:190px;display:flex;gap:12px;">
    ${cardsHtml}
  </div>`;
  return { width: 700, height: 190, html: wrapPage(700, 190, theme, html) };
}

export function renderRepoPulseLegendSvg(theme = 'dark') {
  const p = PALETTES[theme];
  const a = p.accent;
  const textY = 17.5;
  const dotY = 14;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="700" height="28" viewBox="0 0 700 28" fill="none" role="img" aria-label="Legend: PR Ready, PR Draft, Open Issue">
  <g>
    <circle cx="208" cy="${dotY}" r="3.6" fill="${a.sage}" opacity="0.7">
      <animate attributeName="r" values="3.6;8.4;3.6" keyTimes="0;0.72;1" dur="2.6s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.65;0;0" keyTimes="0;0.72;1" dur="2.6s" repeatCount="indefinite" />
    </circle>
    <circle cx="208" cy="${dotY}" r="3.6" fill="${a.sage}">
      <animate attributeName="opacity" values="1;0.58;1" keyTimes="0;0.5;1" dur="2.6s" repeatCount="indefinite" />
    </circle>
    <text x="219" y="${textY}" fill="${p.muted}" font-family="${escapeHtml(FONT_MONO)}" font-size="10.5" font-weight="600" letter-spacing="0.85">PR READY</text>

    <circle cx="312" cy="${dotY}" r="3.6" fill="${a.ochre}" />
    <text x="323" y="${textY}" fill="${p.muted}" font-family="${escapeHtml(FONT_MONO)}" font-size="10.5" font-weight="600" letter-spacing="0.85">PR DRAFT</text>

    <circle cx="416" cy="${dotY}" r="3.6" fill="${a.blue}" />
    <text x="427" y="${textY}" fill="${p.muted}" font-family="${escapeHtml(FONT_MONO)}" font-size="10.5" font-weight="600" letter-spacing="0.85">OPEN ISSUE</text>
  </g>
</svg>`;
}

export function renderActionButton({ label, width, height = 25, variant = 'default' }, theme = 'dark') {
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

  const fontSize = height >= 32 ? '11.5' : '10.5';
  const yNudge = height >= 32 ? '2.25px' : '2px';
  const html = `
  <div style="width:${width}px;height:${height}px;border:1px solid ${border};border-radius:999px;background:${bg};display:inline-flex;align-items:center;justify-content:center;padding:0 10px;white-space:nowrap;">
    <span class="mono" style="font-size:${fontSize}px;font-weight:600;line-height:1;letter-spacing:0.02em;color:${text};transform:translateY(${yNudge});">${escapeHtml(label)}</span>
  </div>`;
  return { width, height, html: wrapPage(width, height, theme, html) };
}

export function renderStatusChip(kind, theme = 'dark') {
  const p = PALETTES[theme];
  const a = p.accent;
  const specs = {
    open: { label: 'OPEN', width: 64, bg: p.chipOpenBg, border: p.chipOpenBorder, fg: a.sage },
    draft: { label: 'DRAFT', width: 64, bg: p.chipDraftBg, border: p.chipDraftBorder, fg: a.ochre },
    merged: { label: 'MERGED', width: 64, bg: p.chipMergedBg, border: p.chipMergedBorder, fg: a.plum },
    closed: { label: 'CLOSED', width: 64, bg: p.surfaceSoft, border: p.border, fg: p.muted },
    issue: { label: 'ISSUE', width: 64, bg: p.chipIssueBg, border: p.chipIssueBorder, fg: a.blue },
    blog: { label: 'BLOG', width: 74, bg: p.chipIssueBg, border: p.chipIssueBorder, fg: a.blue },
    workshop: { label: 'WORKSHOP', width: 74, bg: p.chipDraftBg, border: p.chipDraftBorder, fg: a.ochre },
    talk: { label: 'TALK', width: 74, bg: p.chipTealBg, border: p.chipTealBorder, fg: a.teal },
    hack: { label: 'HACK', width: 74, bg: p.chipTerracottaBg, border: p.chipTerracottaBorder, fg: a.terracotta },
  };
  const s = specs[kind] || specs.closed;
  const html = `
  <div style="width:${s.width}px;height:21px;border:1px solid ${s.border};border-radius:4px;background:${s.bg};display:inline-flex;align-items:center;justify-content:center;">
    <span class="mono" style="font-size:9px;font-weight:700;line-height:1;letter-spacing:0.08em;color:${s.fg};transform:translateY(1.5px);">${s.label}</span>
  </div>`;
  return { width: s.width, height: 21, html: wrapPage(s.width, 21, theme, html) };
}

export function renderFooterCard(data, theme = 'dark') {
  const p = PALETTES[theme];
  const a = p.accent;
  const html = `
  <div style="width:700px;height:126px;border:1px solid ${p.border};border-top:none;border-radius:0 0 10px 10px;background:${p.canvas};background-image:radial-gradient(circle at 8% 50%, ${p.glowPrimary}, transparent 35%),radial-gradient(circle at 92% 50%, ${p.glowSecondary}, transparent 35%);padding:22px 26px 18px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;">
    ${spectrumHairline(a, 2)}
    <div style="display:flex;align-items:center;justify-content:space-between;gap:18px;">
      <div>
        <div style="font-size:15px;font-weight:700;color:${p.fg};letter-spacing:-0.01em;margin-bottom:4px;">
          Building neuromorphic hardware, software, or open science?
        </div>
        <div style="font-size:13px;color:${p.muted};line-height:1.35;">
          Host a workshop, list your platform, or partner with Open Neuromorphic.
        </div>
      </div>
      <div style="height:36px;border:1px solid ${a.teal};border-radius:999px;background:${p.surface};padding:0 16px;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">
        <span class="mono" style="font-size:11.5px;font-weight:700;line-height:1;letter-spacing:0.04em;color:${a.teal};white-space:nowrap;transform:translateY(2.25px);">Get Involved ↗</span>
      </div>
    </div>
    <div style="border-top:1px solid ${p.rule};padding-top:10px;display:flex;align-items:center;justify-content:space-between;">
      <span class="mono" style="font-size:10px;letter-spacing:0.1em;text-transform:uppercase;color:${p.subtle};">Open Neuromorphic · Automated Daily Edition</span>
      <span class="mono" style="font-size:10px;letter-spacing:0.05em;color:${p.subtle};">open-neuromorphic.org · Discord · GitHub API</span>
    </div>
  </div>`;
  return { width: 700, height: 126, html: wrapPage(700, 126, theme, html) };
}
