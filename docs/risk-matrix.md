# Risk-based coverage and traceability

| ID | Risk | Severity | Acceptance criterion | Evidence |
|---|---|---|---|---|
| R1 | Release approved without required checks | Critical | Server rejects GO with pending/failed evidence | Node unit/API; Playwright direct API and UI |
| R2 | Stale approval after evidence changes | Critical | Changed evidence clears decision; stale revision rejected | Node unit/API; browser and direct API |
| R3 | Automation mistaken for human sign-off | High | Passing all manual checks shows READY FOR REVIEW; no decision until review | Unit; UI |
| R4 | Invalid input or cross-release state contamination | High | Invalid data rejected, separate releases | Node API; Playwright API and UI |
| R5 | Incorrect automated evidence | High | Missing/invalid/partial/failed run never reports full PASS; counts reflect JSON | Node evidence suite; manual verification |
| R6 | Browser workflow unusable | High | Core workflow succeeds on configured desktop and mobile emulations | Playwright browser matrix |
| R7 | Basic accessibility defects | High | No violations for selected axe tags; keyboard smoke | Playwright axe and UI; manual assistive-tech review pending |
| R8 | Unsafe browser requests or static file exposure | High | Host/origin guarded, JSON required, body size capped, source not exposed | Node API; Playwright security smoke |

A passing test is not proof of complete risk elimination. Critical failures, unresolved high-risk issues and missing evidence block release readiness. Manual review: keyboard-only full workflow, screen reader, 320px layout, dependency audit, and actual cross-browser runs.
