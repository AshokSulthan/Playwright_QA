export const checkNames = ['critical-workflow', 'integration', 'security', 'accessibility'];
export const statuses = ['pending', 'pass', 'fail'];
export function newRelease(id, name) {
  return { id, name, checks: Object.fromEntries(checkNames.map(k => [k, 'pending'])), decision: null, revision: 0, history: [] };
}
export function gate(release) {
  const blockers = checkNames.filter(k => release.checks[k] !== 'pass');
  return { status: blockers.length ? 'NO-GO' : 'READY FOR REVIEW', blockers };
}
export function updateCheck(release, name, status) {
  if (!checkNames.includes(name) || !statuses.includes(status)) throw new Error('Invalid check or status');
  if (release.checks[name] === status) return;
  const previous = release.checks[name];
  const invalidated = release.decision !== null;
  release.decision = null;
  release.checks[name] = status;
  release.revision++;
  release.history.push({ type: 'check', name, previous, status, invalidated, revision: release.revision });
}
export function decide(release, reviewer, decision) {
  if (typeof reviewer !== 'string' || !reviewer.trim() || reviewer.length > 80 || !['GO','NO-GO'].includes(decision)) throw new Error('Reviewer and valid decision required');
  if (decision === 'GO' && gate(release).blockers.length) throw new Error('Unresolved quality gates');
  release.revision++;
  release.decision = { reviewer: reviewer.trim(), decision, revision: release.revision };
  release.history.push({ type: 'decision', ...release.decision });
}
