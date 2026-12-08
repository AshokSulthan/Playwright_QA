# Release readiness / GO-NO-GO checklist

- [ ] Review source changes, scope and acceptance criteria.
- [ ] Confirm Node tests and source checks pass.
- [ ] Confirm full Playwright run passes (no skips/flaky/failures) and inspect report.
- [ ] Confirm generated evidence matches report and no simulated checks are represented as automated results.
- [ ] Review dependency audit and security findings; check for secrets and generated artifacts.
- [ ] Verify mobile browser layouts, keyboard flow and selected axe checks; document manual accessibility gaps.
- [ ] Confirm GitHub Actions passes for the actual PR commit; Azure pipeline remains optional until configured.
- [ ] Document residual risks, owner and rationale; separate automated evidence from human sign-off.
- [ ] Do not merge when critical checks fail or required evidence is missing.

Record commit SHA, environment, exact test commands, counts, artifact links, open defects, reviewer, and human decision. This checklist is for portfolio release, not a production deployment authorization.
