#!/usr/bin/env node
/**
 * Refreshes src/data/commits-snapshot.json from public GitHub commit history
 * across Ayush's active side-project repositories (excluding bots & chore(deps)).
 *
 * Usage:
 *   node scripts/refresh-commits.mjs
 *   GITHUB_TOKEN=... node scripts/refresh-commits.mjs
 */

import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const REPOS = [
  'ayush987goyal/dumb-charades-app',
  'ayush987goyal/judgement-score-taker',
  'ayush987goyal/phase10-score-taker',
  'ayush987goyal/terraforming-mars-score-calculator',
  'ayush987goyal/anime-filler-skipper',
  'ayush987goyal/ayush987goyal.dev',
  'ayush987goyal/umami-analytics-construct',
  'ayush987goyal/verdaccio-service-construct',
];

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'ayush987goyal.dev-commit-refresh',
};
if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

async function fetchAllCommits(repo) {
  const all = [];
  let page = 1;
  while (true) {
    const res = await fetch(`https://api.github.com/repos/${repo}/commits?per_page=100&page=${page}`, {
      headers,
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      const detail = (await res.text().catch(() => '')).slice(0, 200).trim();
      throw new Error(
        `Failed fetching ${repo} page ${page}: HTTP ${res.status}${detail ? ` (${detail})` : ''}`
      );
    }
    const batch = await res.json();
    if (!Array.isArray(batch) || batch.length === 0) break;
    all.push(...batch);
    if (batch.length < 100) break;
    page += 1;
  }
  return all;
}

function getIstParts(isoDate) {
  const d = new Date(isoDate);
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    hourCycle: 'h23',
    weekday: 'short',
  }).formatToParts(d);
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0);
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  return { hour, isWeekend: weekday === 'Sat' || weekday === 'Sun' };
}

const hours = Array(24).fill(0);
const byHourCounts = Array.from({ length: 24 }, () => new Map());
let total = 0;
let offClockCount = 0;

const repoCommits = await Promise.all(
  REPOS.map(async (repo) => ({
    shortName: repo.split('/')[1],
    commits: await fetchAllCommits(repo),
  }))
);

for (const { shortName, commits } of repoCommits) {
  for (const c of commits) {
    const msg = (c.commit?.message ?? '').split('\n')[0];
    const authorName = c.commit?.author?.name ?? '';
    const authorEmail = c.commit?.author?.email ?? '';
    const login = c.author?.login ?? '';
    const isBot =
      authorName.includes('[bot]') ||
      login.includes('[bot]') ||
      authorEmail.toLowerCase().includes('bot') ||
      authorName.toLowerCase().includes('github-actions') ||
      authorName.toLowerCase().includes('dependabot');
    if (isBot || msg.startsWith('chore(deps)')) continue;

    const dateStr = c.commit?.author?.date;
    if (!dateStr) continue;
    const { hour, isWeekend } = getIstParts(dateStr);
    hours[hour] += 1;
    byHourCounts[hour].set(shortName, (byHourCounts[hour].get(shortName) ?? 0) + 1);
    total += 1;
    if (isWeekend || hour < 9 || hour >= 18) offClockCount += 1;
  }
}

const byHourRepos = {};
for (let h = 0; h < 24; h += 1) {
  if (byHourCounts[h].size > 0) {
    byHourRepos[String(h)] = [...byHourCounts[h].entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name);
  }
}

const snapshot = {
  generatedAt: new Date().toISOString().slice(0, 10),
  repos: REPOS,
  hours,
  total,
  offClockCount,
  offClockPct: total > 0 ? Math.round((offClockCount / total) * 100) : 0,
  byHourRepos,
};

const outPath = resolve(import.meta.dirname, '../src/data/commits-snapshot.json');
writeFileSync(outPath, `${JSON.stringify(snapshot, null, 2)}\n`);
console.log(`Updated ${outPath}: ${total} human commits, ${snapshot.offClockPct}% off the clock.`);
