import { readFile } from 'node:fs/promises';
export function summarize(report, exitCode, { generatedAt = new Date().toISOString(), commit = null, scope = 'full' } = {}) {
  const stats = report?.stats;
  const keys = ['expected', 'unexpected', 'flaky', 'skipped'];
  if (!stats || !keys.every(k => Number.isSafeInteger(stats[k]) && stats[k] >= 0)) throw new Error('Invalid Playwright JSON report');
  const counts = { passed: stats.expected, failed: stats.unexpected, flaky: stats.flaky, skipped: stats.skipped };
  const total = Object.values(counts).reduce((a,b)=>a+b,0);
  return { schema: 1, generatedAt, commit, scope, total, ...counts, durationMs: Number.isFinite(stats.duration) ? stats.duration : null,
    status: exitCode === 0 && total > 0 && counts.passed === total && scope === 'full' ? 'PASS' : 'NOT VERIFIED',
    source: 'Playwright JSON report', note: 'Local test evidence only. Never automatically approves a release.' };
}
export async function readEvidence(file = new URL('../reports/evidence.json', import.meta.url)) {
  try {
    const result = JSON.parse(await readFile(file, 'utf8'));
    if (result.schema !== 1 || !['PASS','NOT VERIFIED'].includes(result.status) || !['total','passed','failed','flaky','skipped'].every(k=>Number.isSafeInteger(result[k])&&result[k]>=0) || result.total !== result.passed+result.failed+result.flaky+result.skipped || (result.status==='PASS' && (result.total===0 || result.passed!==result.total || result.scope!=='full'))) return null;
    return result;
  } catch { return null; }
}
