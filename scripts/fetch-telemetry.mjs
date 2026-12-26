import fs from 'node:fs/promises';
import path from 'node:path';

const USERNAME = process.env.GITHUB_USERNAME || 'Revanth0305';
const OUTPUT_PATH = path.resolve(process.cwd(), 'public', 'telemetry.json');

const LANGUAGE_COLORS = {
  Python: '#38bdf8',
  Java: '#22d3ee',
  TypeScript: '#2dd4bf',
  JavaScript: '#f59e0b',
  'C++': '#818cf8',
  C: '#a78bfa',
  HTML: '#fb7185',
  CSS: '#34d399',
  MATLAB: '#c084fc',
  Other: '#64748b',
};

// Static Netlify frontends only — intentionally skips sleeping Render/Railway APIs to preserve $0 free-tier compute.
const STATIC_ENDPOINTS = [
  { id: 'dermalens', name: 'DermaLens AI', url: 'https://dermalens-ai.netlify.app', note: 'Static Netlify frontend check' },
  { id: 'docuverify', name: 'DocuVerify IDP', url: 'https://docuverify-idp.netlify.app', note: 'Static Netlify frontend check' },
  { id: 'bi-dashboard', name: 'BI Insights', url: 'https://business-data-insights-bi.netlify.app', note: 'Static Netlify frontend check' },
  { id: 'testpilot', name: 'TestPilot QA', url: 'https://testpilot-qa-8y7y.netlify.app', note: 'Static Netlify frontend check' },
  { id: 'pulseguard', name: 'PulseGuard PdM', url: 'https://pulseguard-pdm.netlify.app', note: 'Static Netlify frontend check' },
  { id: 'leadforge', name: 'LeadForge Scraper', url: 'https://leadforge-scrape.netlify.app', note: 'Static Netlify frontend check' },
  { id: 'ai-workspace', name: 'AI Dev Workspace', url: 'https://ai-developer-workspace-preview.netlify.app', note: 'Static Netlify preview check' },
  {
    id: 'fleetwise',
    name: 'FleetWise (?demo=1)',
    url: 'https://fleetwise-web-2wg3.onrender.com/?demo=1',
    skipPing: true,
    note: 'Browser demo link — ping skipped to preserve free-tier sleep',
  },
];

function ghHeaders() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'revanth-os-telemetry-sync',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

async function fetchJson(url) {
  const res = await fetch(url, { headers: ghHeaders(), signal: AbortSignal.timeout(15000) });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return res.json();
}

async function checkEndpoint(ep) {
  const checkedAt = new Date().toISOString();
  if (ep.skipPing) {
    return { id: ep.id, name: ep.name, url: ep.url, status: null, ok: true, checkedAt, note: ep.note };
  }
  try {
    const res = await fetch(ep.url, {
      method: 'HEAD',
      redirect: 'follow',
      signal: AbortSignal.timeout(10000),
    });
    return {
      id: ep.id,
      name: ep.name,
      url: ep.url,
      status: res.status,
      ok: res.status >= 200 && res.status < 400,
      checkedAt,
      note: ep.note,
    };
  } catch {
    return {
      id: ep.id,
      name: ep.name,
      url: ep.url,
      status: null,
      ok: false,
      checkedAt,
      note: 'Check unreachable during sync',
    };
  }
}

function buildWeeklyBuckets(repos, events) {
  // Count real repo pushes + public push events grouped by ISO week (last 12 weeks ending now).
  const now = new Date();
  const buckets = [];
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 7 * 24 * 60 * 60 * 1000);
    const label = `${d.toISOString().slice(5, 10)}`;
    buckets.push({ start: d.getTime() - 7 * 24 * 60 * 60 * 1000, end: d.getTime(), week: label, count: 0 });
  }

  for (const ev of events) {
    if (ev.type !== 'PushEvent' || !ev.created_at) continue;
    const t = new Date(ev.created_at).getTime();
    const commits = ev.payload?.size || ev.payload?.commits?.length || 1;
    const bucket = buckets.find((b) => t > b.start && t <= b.end);
    if (bucket) bucket.count += commits;
  }

  // Also ensure repo latest push timestamps are represented if events API has aged out
  if (buckets.every((b) => b.count === 0)) {
    for (const r of repos) {
      if (!r.pushed_at) continue;
      const t = new Date(r.pushed_at).getTime();
      const bucket = buckets.find((b) => t > b.start && t <= b.end);
      if (bucket) bucket.count += 1;
    }
  }

  return buckets.map(({ week, count }) => ({ week, count }));
}

async function main() {
  const [user, reposRaw] = await Promise.all([
    fetchJson(`https://api.github.com/users/${USERNAME}`),
    fetchJson(`https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=pushed`),
  ]);

  let events = [];
  try {
    events = await fetchJson(`https://api.github.com/users/${USERNAME}/events/public?per_page=100`);
  } catch {
    events = [];
  }

  const owned = Array.isArray(reposRaw) ? reposRaw.filter((r) => !r.fork) : [];
  const langCounts = new Map();
  for (const r of owned) {
    const lang = r.language || 'Other';
    if (lang === 'Other' && !r.description) continue;
    langCounts.set(lang, (langCounts.get(lang) || 0) + 1);
  }

  const languages = [...langCounts.entries()]
    .map(([name, repoCount]) => ({
      name,
      repoCount,
      color: LANGUAGE_COLORS[name] || LANGUAGE_COLORS.Other,
    }))
    .sort((a, b) => b.repoCount - a.repoCount || a.name.localeCompare(b.name));

  const recentCommitsSample = Array.isArray(events)
    ? events
        .filter((e) => e.type === 'PushEvent')
        .reduce((sum, e) => sum + (e.payload?.size || e.payload?.commits?.length || 1), 0)
    : null;

  const endpoints = await Promise.all(STATIC_ENDPOINTS.map(checkEndpoint));

  const repos = owned.slice(0, 20).map((r) => ({
    name: r.name,
    language: r.language,
    pushedAt: r.pushed_at,
    stars: r.stargazers_count || 0,
    forks: r.forks_count || 0,
    isPrivate: Boolean(r.private),
  }));

  const latestPushAt =
    owned.map((r) => r.pushed_at).filter(Boolean).sort().reverse()[0] || user.updated_at || new Date().toISOString();

  const telemetry = {
    generatedAt: new Date().toISOString(),
    source: 'github-actions',
    workflowRunUrl:
      process.env.GITHUB_REPOSITORY && process.env.GITHUB_RUN_ID
        ? `https://github.com/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}`
        : `https://github.com/${USERNAME}`,
    github: {
      username: user.login || USERNAME,
      publicRepos: user.public_repos ?? owned.length,
      totalStars: owned.reduce((s, r) => s + (r.stargazers_count || 0), 0),
      totalForks: owned.reduce((s, r) => s + (r.forks_count || 0), 0),
      followers: user.followers || 0,
      latestPushAt,
      recentCommitsSample,
      languages,
      contributionWeeks: buildWeeklyBuckets(owned, Array.isArray(events) ? events : []),
      repos,
    },
    endpoints,
  };

  await fs.mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await fs.writeFile(OUTPUT_PATH, JSON.stringify(telemetry, null, 2) + '\n', 'utf8');
  console.log(`Updated ${OUTPUT_PATH} (${telemetry.github.publicRepos} repos, ${endpoints.length} endpoints)`);
}

main().catch((err) => {
  console.error('Telemetry sync failed:', err);
  process.exit(1);
});
