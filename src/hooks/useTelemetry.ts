import { useEffect, useState } from 'react';
import type { TelemetryData } from '../types';

export const FALLBACK_TELEMETRY: TelemetryData = {
  generatedAt: '2026-12-26T16:30:00.000Z',
  source: 'verified-snapshot',
  github: {
    username: 'Revanth0305',
    publicRepos: 25,
    totalStars: 0,
    totalForks: 0,
    followers: 0,
    latestPushAt: '2026-12-26T16:00:33Z',
    recentCommitsSample: null,
    languages: [
      { name: 'JavaScript', repoCount: 9, color: '#f59e0b' },
      { name: 'Python', repoCount: 7, color: '#38bdf8' },
      { name: 'Java', repoCount: 1, color: '#22d3ee' },
      { name: 'C++', repoCount: 1, color: '#818cf8' },
      { name: 'MATLAB', repoCount: 1, color: '#c084fc' },
    ],
    contributionWeeks: [
      { week: '10-10', count: 0 },
      { week: '10-17', count: 0 },
      { week: '10-24', count: 0 },
      { week: '10-31', count: 0 },
      { week: '11-07', count: 0 },
      { week: '11-14', count: 1 },
      { week: '11-21', count: 0 },
      { week: '11-28', count: 0 },
      { week: '12-05', count: 0 },
      { week: '12-12', count: 8 },
      { week: '12-19', count: 3 },
      { week: '12-26', count: 8 },
    ],
    repos: [
      { name: 'Skin-Disease-Detection', language: 'Python', pushedAt: '2026-12-24T02:39:57Z', stars: 0, forks: 0 },
      { name: 'ai-developer-workspace', language: 'Java', pushedAt: '2026-12-23T16:19:05Z', stars: 0, forks: 0 },
      { name: 'leadforge-scraper', language: 'Python', pushedAt: '2026-12-23T16:19:01Z', stars: 0, forks: 0 },
      { name: 'predictive-maintenance', language: 'Python', pushedAt: '2026-12-23T16:18:57Z', stars: 0, forks: 0 },
      { name: 'ai-qa-automation-platform', language: 'Python', pushedAt: '2026-12-23T16:18:53Z', stars: 0, forks: 0 },
      { name: 'intelligent-document-processing', language: 'Python', pushedAt: '2026-12-23T16:18:49Z', stars: 0, forks: 0 },
      { name: 'business-data-insights-dashboard', language: 'Python', pushedAt: '2026-12-23T16:18:45Z', stars: 0, forks: 0 },
      { name: 'Revanth0305', language: null, pushedAt: '2026-12-25T04:11:51Z', stars: 0, forks: 0 },
    ],
  },
  endpoints: [
    { id: 'dermalens', name: 'DermaLens AI', url: 'https://dermalens-ai.netlify.app', status: 200, ok: true, checkedAt: '2026-12-26T16:30:00.000Z', note: 'Static Netlify frontend check' },
    { id: 'docuverify', name: 'DocuVerify IDP', url: 'https://docuverify-idp.netlify.app', status: 200, ok: true, checkedAt: '2026-12-26T16:30:00.000Z', note: 'Static Netlify frontend check' },
    { id: 'bi-dashboard', name: 'BI Insights', url: 'https://business-data-insights-bi.netlify.app', status: 200, ok: true, checkedAt: '2026-12-26T16:30:00.000Z', note: 'Static Netlify frontend check' },
    { id: 'testpilot', name: 'TestPilot QA', url: 'https://testpilot-qa-8y7y.netlify.app', status: 200, ok: true, checkedAt: '2026-12-26T16:30:00.000Z', note: 'Static Netlify frontend check' },
    { id: 'pulseguard', name: 'PulseGuard PdM', url: 'https://pulseguard-pdm.netlify.app', status: 200, ok: true, checkedAt: '2026-12-26T16:30:00.000Z', note: 'Static Netlify frontend check' },
    { id: 'leadforge', name: 'LeadForge Scraper', url: 'https://leadforge-scrape.netlify.app', status: 200, ok: true, checkedAt: '2026-12-26T16:30:00.000Z', note: 'Static Netlify frontend check' },
    { id: 'ai-workspace', name: 'AI Dev Workspace', url: 'https://ai-developer-workspace-preview.netlify.app', status: 200, ok: true, checkedAt: '2026-12-26T16:30:00.000Z', note: 'Static Netlify preview check' },
    { id: 'fleetwise', name: 'FleetWise (?demo=1)', url: 'https://fleetwise-web-2wg3.onrender.com/?demo=1', status: null, ok: true, checkedAt: '2026-12-26T16:30:00.000Z', note: 'Browser demo link — ping skipped to preserve free-tier sleep' },
  ],
};

export function useTelemetry() {
  const [data, setData] = useState<TelemetryData>(FALLBACK_TELEMETRY);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/telemetry.json', { cache: 'no-cache' })
      .then((res) => (res.ok ? res.json() : null))
      .then((json: TelemetryData | null) => {
        if (active && json?.github && json?.endpoints) {
          setData(json);
        }
      })
      .catch(() => {
        // Keep verified fallback snapshot if fetch is unavailable (e.g. unit tests)
      })
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, []);

  return { telemetry: data, loaded };
}

export function formatRelativeTime(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  if (!Number.isFinite(diffMs) || diffMs < 0) return 'just now';
  const mins = Math.floor(diffMs / 60000);
  if (mins < 60) return `${Math.max(1, mins)}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 48) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
