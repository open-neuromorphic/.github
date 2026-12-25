const PALETTES = {
  dark: {
    canvas: '#131b26',
    surface: '#1c2533',
    surfaceSoft: '#222d3e',
    border: '#2d3a4d',
    hexStroke: 'rgba(148, 163, 184, 0.11)',
    fg: '#eef2f6',
    muted: '#94a3b8',
    label: '#cbd5e1',
    subtle: '#64748b',
    accent: {
      teal: '#4ca6a8',
      blue: '#5b8fb9',
      ochre: '#d4a24c',
      lavender: '#9b72b0',
      sage: '#78a879',
      terracotta: '#d97246',
    },
    ctaDiscordBg: 'linear-gradient(135deg, #1b2838 0%, #1c313a 100%)',
    ctaContribBg: 'linear-gradient(135deg, #242138 0%, #2c2536 100%)',
  },
  light: {
    canvas: '#f4f7fb',
    surface: '#ffffff',
    surfaceSoft: '#f1f5f9',
    border: '#d6dee8',
    hexStroke: 'rgba(71, 85, 105, 0.10)',
    fg: '#141d28',
    muted: '#475569',
    label: '#334155',
    subtle: '#64748b',
    accent: {
      teal: '#2f8284',
      blue: '#3b6d96',
      ochre: '#b07e28',
      lavender: '#79528f',
      sage: '#528053',
      terracotta: '#b8542a',
    },
    ctaDiscordBg: 'linear-gradient(135deg, #ecf7f7 0%, #e6f2f8 100%)',
    ctaContribBg: 'linear-gradient(135deg, #f3eef7 0%, #faf1eb 100%)',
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

function formatCompact(n) {
  const num = Number(n || 0);
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1).replace(/\.0$/, '')}k+`;
  }
  return num.toLocaleString('en-US');
}

function hexPatternSvg(stroke) {
  const encoded = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="56" height="48" viewBox="0 0 56 48"><path d="M14 2 L42 2 L54 24 L42 46 L14 46 L2 24 Z" fill="none" stroke="${stroke}" stroke-width="1"/></svg>`
  );
  return `url("data:image/svg+xml,${encoded}")`;
}

function wrapPage(width, height, theme, innerHtml) {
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
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Helvetica, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .gutter {
    width: ${width}px;
    height: ${height}px;
    padding: 0 5px;
    background: transparent;
  }
</style>
</head>
<body><div class="gutter">${innerHtml}</div></body>
</html>`;
}

export function renderHeroCard(data, theme = 'dark') {
  const p = PALETTES[theme];
  const a = p.accent;
  const members = Number(data.metrics?.discord_members || 0);
  const memberPill = members > 0 ? `${members.toLocaleString('en-US')}+ on Discord` : 'Join our Discord';
  const html = `
  <div style="width:870px;height:196px;padding:18px 28px;display:flex;align-items:center;justify-content:space-between;gap:24px;border:1px solid ${p.border};border-radius:14px;overflow:hidden;background:${p.canvas};background-image:radial-gradient(circle at 22% 50%, rgba(76,166,168,0.16), transparent 45%),radial-gradient(circle at 80% 35%, rgba(155,114,176,0.14), transparent 42%),${hexPatternSvg(p.hexStroke)};position:relative;">
    <div style="position:absolute;top:0;left:0;right:0;height:5px;background:linear-gradient(90deg,${a.teal} 0%,${a.blue} 20%,${a.ochre} 40%,${a.lavender} 60%,${a.sage} 80%,${a.terracotta} 100%);"></div>
    <div style="display:flex;align-items:center;gap:24px;min-width:0;">
      <svg width="164" height="142" viewBox="0 0 220 180" fill="none" aria-hidden="true" style="flex-shrink:0;">
        <g stroke-width="1.8" stroke-linecap="round" opacity="0.85">
          <line x1="110" y1="88" x2="54" y2="54" stroke="${a.teal}"/>
          <line x1="110" y1="88" x2="72" y2="132" stroke="${a.ochre}"/>
          <line x1="110" y1="88" x2="162" y2="50" stroke="${a.blue}"/>
          <line x1="110" y1="88" x2="170" y2="128" stroke="${a.sage}"/>
          <line x1="110" y1="88" x2="112" y2="30" stroke="${a.lavender}"/>
          <line x1="110" y1="88" x2="122" y2="148" stroke="${a.terracotta}"/>
          <line x1="54" y1="54" x2="26" y2="90" stroke="${a.lavender}"/>
          <line x1="162" y1="50" x2="196" y2="86" stroke="${a.ochre}"/>
          <line x1="72" y1="132" x2="34" y2="116" stroke="${a.terracotta}"/>
        </g>
        <polygon points="110,64 131,76 131,100 110,112 89,100 89,76" fill="${a.teal}" fill-opacity="0.92"/>
        <circle cx="56" cy="54" r="18" fill="${a.terracotta}" fill-opacity="0.9"/>
        <polygon points="74,116 92,146 56,146" fill="${a.blue}" fill-opacity="0.88"/>
        <rect x="148" y="34" width="28" height="28" rx="4" fill="${a.ochre}" fill-opacity="0.9"/>
        <polygon points="168,108 184,115 190,131 184,147 168,154 152,147 146,131 152,115" fill="${a.sage}" fill-opacity="0.9"/>
        <circle cx="112" cy="30" r="13" fill="${a.lavender}" fill-opacity="0.9"/>
        <circle cx="26" cy="90" r="11" fill="${a.lavender}" fill-opacity="0.82"/>
        <circle cx="196" cy="86" r="10" fill="${a.teal}" fill-opacity="0.82"/>
        <rect x="108" y="136" width="24" height="24" rx="4" fill="${a.blue}" fill-opacity="0.85"/>
        <polygon points="40,104 54,126 26,126" fill="${a.terracotta}" fill-opacity="0.82"/>
        <polygon points="88,42 100,49 100,63 88,70 76,63 76,49" fill="${a.sage}" fill-opacity="0.85"/>
        <circle cx="144" cy="88" r="9" fill="${a.terracotta}" fill-opacity="0.92"/>
        <circle cx="136" cy="126" r="7" fill="${a.ochre}" fill-opacity="0.9"/>
        <circle cx="38" cy="36" r="5" fill="${a.teal}"/>
        <circle cx="182" cy="34" r="5" fill="${a.lavender}"/>
        <circle cx="18" cy="136" r="4" fill="${a.ochre}"/>
      </svg>
      <div style="min-width:0;">
        <div style="font-size:10.5px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:${a.teal};margin-bottom:6px;white-space:nowrap;">
          Global Open-Source Community · Research &amp; Dissemination
        </div>
        <h1 style="font-size:40px;font-weight:800;letter-spacing:-0.02em;line-height:1.05;color:${p.fg};margin-bottom:8px;">
          Open Neuromorphic
        </h1>
        <p style="font-size:14.5px;line-height:1.4;color:${p.muted};max-width:460px;">
          Open community, software, hardware &amp; research dissemination engine for brain-inspired computing.
        </p>
      </div>
    </div>
    <div style="display:flex;flex-direction:column;align-items:flex-end;gap:10px;flex-shrink:0;">
      <div style="font-size:12.5px;font-weight:700;padding:8px 14px;border-radius:999px;background:${p.surface};border:1px solid ${a.teal};color:${p.fg};white-space:nowrap;">
        <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${a.teal};margin-right:6px;"></span>${escapeHtml(memberPill)}
      </div>
      <div style="font-size:12.5px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:${p.muted};">
        open-neuromorphic.org ↗
      </div>
    </div>
  </div>`;
  return { width: 880, height: 196, html: wrapPage(880, 196, theme, html) };
}

export function renderCtaCard(kind, data, theme = 'dark') {
  const p = PALETTES[theme];
  const a = p.accent;
  const isDiscord = kind === 'discord';
  const accentColor = isDiscord ? a.teal : a.lavender;
  const bg = isDiscord ? p.ctaDiscordBg : p.ctaContribBg;
  const members = Number(data.metrics?.discord_members || 0);
  const issuesCount = Number(data.metrics?.mission_board_issues_count || 0);
  const projectsCount = Number(data.metrics?.mission_board_projects_count || 0);
  const volunteerCount = Number(data.metrics?.volunteer_opportunities_count || 0);

  const kicker = isDiscord ? 'Primary Hub · Free &amp; Open' : 'First-Time &amp; Active Builders';
  const title = isDiscord ? 'Join the Discord' : 'Start Contributing';
  const body = isDiscord
    ? `<strong>${members.toLocaleString('en-US')}+ practitioners</strong> across #general, #hardware, #software &amp; #paper-reading.`
    : `<strong>${issuesCount} Mission Board issues</strong> across ${projectsCount} repos · ${volunteerCount} open volunteer roles.`;
  const cta = isDiscord ? 'Open invite →' : 'Explore ways to help →';

  const iconSvg = isDiscord
    ? `<svg width="26" height="26" viewBox="0 0 24 24" fill="${accentColor}"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028ZM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z"/></svg>`
    : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${accentColor}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><line x1="6" y1="9" x2="6" y2="21"/></svg>`;

  const html = `
  <div style="width:430px;height:138px;border:1px solid ${p.border};border-radius:12px;overflow:hidden;background:${bg};padding:17px 20px 15px;display:flex;flex-direction:column;justify-content:space-between;position:relative;">
    <div style="position:absolute;top:0;left:0;right:0;height:5px;background:${accentColor};"></div>
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">
      <div>
        <div style="font-size:10.5px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;color:${accentColor};margin-bottom:3px;">${kicker}</div>
        <div style="font-size:22px;font-weight:800;color:${p.fg};letter-spacing:-0.015em;line-height:1.1;">${title}</div>
      </div>
      <div style="width:44px;height:44px;border-radius:10px;background:${p.surface};border:1px solid ${p.border};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${iconSvg}
      </div>
    </div>
    <p style="font-size:13px;line-height:1.38;color:${p.label};">${body}</p>
    <div style="font-size:13px;font-weight:700;color:${accentColor};">${cta}</div>
  </div>`;
  return { width: 440, height: 138, html: wrapPage(440, 138, theme, html) };
}

function kpiSchematic(kind, a, p) {
  if (kind === 'community') {
    return `<svg width="174" height="44" viewBox="0 0 166 44" fill="none">
      <line x1="6" y1="10" x2="160" y2="10" stroke="${p.border}" stroke-width="1"/>
      <line x1="6" y1="22" x2="160" y2="22" stroke="${p.border}" stroke-width="1"/>
      <line x1="6" y1="34" x2="160" y2="34" stroke="${p.border}" stroke-width="1"/>
      <path d="M22 10 L25 2 L28 10 M58 10 L61 2 L64 10 M112 10 L115 2 L118 10" stroke="${a.teal}" stroke-width="2" stroke-linecap="round"/>
      <path d="M36 22 L39 14 L42 22 M84 22 L87 14 L90 22 M132 22 L135 14 L138 22" stroke="${a.ochre}" stroke-width="2" stroke-linecap="round"/>
      <path d="M18 34 L21 26 L24 34 M72 34 L75 26 L78 34 M144 34 L147 26 L150 34" stroke="${a.blue}" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
  }
  if (kind === 'ecosystem') {
    return `<svg width="174" height="44" viewBox="0 0 166 44" fill="none">
      <rect x="6" y="10" width="12" height="10" rx="2" fill="${a.blue}"/><rect x="20" y="10" width="12" height="10" rx="2" fill="${p.surfaceSoft}" stroke="${p.border}"/>
      <rect x="34" y="10" width="12" height="10" rx="2" fill="${a.teal}"/><rect x="48" y="10" width="12" height="10" rx="2" fill="${a.blue}"/>
      <rect x="6" y="24" width="12" height="10" rx="2" fill="${p.surfaceSoft}" stroke="${p.border}"/><rect x="20" y="24" width="12" height="10" rx="2" fill="${a.sage}"/>
      <rect x="34" y="24" width="12" height="10" rx="2" fill="${a.blue}"/><rect x="48" y="24" width="12" height="10" rx="2" fill="${p.surfaceSoft}" stroke="${p.border}"/>
      <path d="M64 15 L78 22 M64 29 L78 22" stroke="${p.muted}" stroke-width="1.5"/>
      <circle cx="88" cy="22" r="10" fill="${p.surfaceSoft}" stroke="${a.blue}" stroke-width="1.6"/>
      <text x="88" y="26" text-anchor="middle" fill="${p.fg}" font-size="11" font-weight="700">⊕</text>
      <path d="M98 22 L112 22" stroke="${p.muted}" stroke-width="1.5"/>
      <rect x="114" y="16" width="12" height="12" rx="2" fill="${a.teal}"/>
      <rect x="128" y="16" width="12" height="12" rx="2" fill="${a.blue}"/>
      <rect x="142" y="16" width="12" height="12" rx="2" fill="${a.ochre}"/>
    </svg>`;
  }
  if (kind === 'collaboration') {
    return `<svg width="174" height="44" viewBox="0 0 166 44" fill="none">
      <line x1="22" y1="22" x2="62" y2="10" stroke="${p.muted}" stroke-width="1.4" opacity="0.75"/>
      <line x1="22" y1="22" x2="62" y2="34" stroke="${p.muted}" stroke-width="1.4" opacity="0.75"/>
      <line x1="62" y1="10" x2="104" y2="22" stroke="${a.ochre}" stroke-width="1.6"/>
      <line x1="62" y1="34" x2="104" y2="22" stroke="${a.teal}" stroke-width="1.6"/>
      <line x1="104" y1="22" x2="144" y2="11" stroke="${p.muted}" stroke-width="1.4" opacity="0.75"/>
      <line x1="104" y1="22" x2="144" y2="33" stroke="${p.muted}" stroke-width="1.4" opacity="0.75"/>
      <circle cx="22" cy="22" r="6" fill="${a.blue}"/>
      <circle cx="62" cy="10" r="6" fill="${a.ochre}"/>
      <circle cx="62" cy="34" r="5" fill="${a.teal}"/>
      <circle cx="104" cy="22" r="7.5" fill="${a.terracotta}"/>
      <circle cx="144" cy="11" r="5.5" fill="${a.sage}"/>
      <circle cx="144" cy="33" r="5.5" fill="${a.lavender}"/>
    </svg>`;
  }
  return `<svg width="174" height="44" viewBox="0 0 166 44" fill="none">
    <rect x="28" y="3" width="110" height="10" rx="3" fill="${p.surfaceSoft}" stroke="${a.lavender}" stroke-width="1.4"/>
    <rect x="18" y="17" width="130" height="10" rx="3" fill="${p.surfaceSoft}" stroke="${a.teal}" stroke-width="1.4"/>
    <rect x="8" y="31" width="150" height="10" rx="3" fill="${p.surfaceSoft}" stroke="${a.sage}" stroke-width="1.4"/>
    <line x1="60" y1="13" x2="60" y2="17" stroke="${a.blue}" stroke-width="1.5"/>
    <line x1="106" y1="27" x2="106" y2="31" stroke="${a.terracotta}" stroke-width="1.5"/>
  </svg>`;
}

export function renderKpiCard(kind, data, theme = 'dark') {
  const p = PALETTES[theme];
  const a = p.accent;
  const m = data.metrics || {};
  const cn = data.collaboration_network || {};
  const collabCount = Number(cn.count || m.collaborators_count || 0);
  const collabProjects = Number(cn.projects_count || 0);
  const collabOrgs = Number(cn.organizations_count || 0);

  const specs = {
    community: {
      accent: a.teal,
      label: 'Community Scale',
      value: `${Number(m.discord_members || 0).toLocaleString('en-US')}+`,
      sub: 'Discord members<br/>global practitioners',
    },
    ecosystem: {
      accent: a.blue,
      label: 'Open Ecosystem',
      value: `${Number(m.software_count || 0)}`,
      sub: `Frameworks · ${formatCompact(m.software_stars_total)} ★<br/>+ ${Number(m.hardware_count || 0)} hardware`,
    },
    collaboration: {
      accent: a.ochre,
      label: 'Collaboration Network',
      value: `${collabCount}`,
      sub: `${collabProjects} projects + ${collabOrgs} org<br/>+ ${Number(m.contributors_count || 0)} contributors`,
    },
    stewardship: {
      accent: a.lavender,
      label: 'Open Stewardship',
      value: `${Number(m.initiatives_active || 0)}`,
      sub: `Active initiatives · ${Number(m.mission_board_issues_count || 0)} issues<br/>${Number(m.voting_members_count || 0)} Voting · ${Number(m.core_leadership_count || 0)} Core`,
    },
  };

  const s = specs[kind];
  const html = `
  <div style="width:210px;height:172px;border:1px solid ${p.border};border-radius:12px;overflow:hidden;background:${p.surface};padding:14px 15px 12px;display:flex;flex-direction:column;justify-content:space-between;position:relative;">
    <div style="position:absolute;top:0;left:0;right:0;height:5px;background:${s.accent};"></div>
    <div style="font-size:13px;font-weight:700;color:${p.label};letter-spacing:0.005em;white-space:nowrap;">${s.label}</div>
    <div style="font-size:36px;font-weight:800;line-height:1;letter-spacing:-0.025em;color:${s.accent};">${escapeHtml(s.value)}</div>
    <div style="display:flex;align-items:center;justify-content:center;padding:1px 0;">${kpiSchematic(kind, a, p)}</div>
    <div style="font-size:12.5px;font-weight:500;line-height:1.32;color:${p.muted};">${s.sub}</div>
  </div>`;
  return { width: 220, height: 172, html: wrapPage(220, 172, theme, html) };
}

export function renderShortsCard(item, index = 0, theme = 'dark') {
  const p = PALETTES[theme];
  const accents = [p.accent.teal, p.accent.ochre, p.accent.lavender];
  const accentColor = accents[index % accents.length];
  const thumbHtml = item.thumbnail_url
    ? `<img src="${escapeHtml(item.thumbnail_url)}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" />`
    : `<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 35%, ${accentColor}33, ${p.canvas} 72%);"></div>`;

  const html = `
  <div style="width:283px;height:506px;border:1px solid ${p.border};border-radius:14px;background:${p.surface};position:relative;overflow:hidden;">
    ${thumbHtml}
    <div style="position:absolute;top:0;left:0;right:0;height:5px;background:${accentColor};z-index:3;"></div>
    <div style="position:absolute;inset:0;background:linear-gradient(180deg, rgba(19,27,38,0.45) 0%, transparent 32%, rgba(19,27,38,0.88) 100%);z-index:2;"></div>
    <div style="position:absolute;top:14px;left:14px;right:14px;display:flex;justify-content:space-between;align-items:center;z-index:3;">
      <span style="font-size:11px;font-weight:700;padding:4px 10px;border-radius:999px;background:rgba(19,27,38,0.78);color:#eef2f6;border:1px solid ${accentColor};">${escapeHtml(item.tag || 'Short')}</span>
      <span style="font-size:11px;font-weight:700;padding:4px 8px;border-radius:6px;background:rgba(217,114,70,0.92);color:#fff;">YouTube</span>
    </div>
    <div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;z-index:3;">
      <div style="width:58px;height:58px;border-radius:50%;background:rgba(19,27,38,0.74);border:2px solid #fff;display:flex;align-items:center;justify-content:center;">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z"/></svg>
      </div>
    </div>
    <div style="position:absolute;left:16px;right:16px;bottom:16px;z-index:3;">
      <div style="font-size:15px;font-weight:700;line-height:1.3;color:#ffffff;margin-bottom:6px;">${escapeHtml(item.title)}</div>
      <div style="font-size:11px;color:#cbd5e1;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">${escapeHtml(item.date || '')}</div>
    </div>
  </div>`;
  return { width: 293, height: 506, html: wrapPage(293, 506, theme, html) };
}
