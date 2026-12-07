# Quality Engineering Leadership Lab

**v0.2 — release readiness, risk-based testing and evidence-driven quality governance**

A runnable, local-only portfolio demonstration built with Node.js and Playwright/TypeScript. It models a release board with synthetic evidence checks, backend-enforced GO/NO-GO rules, optimistic revision checks, a human review decision and review history. The dashboard also reads actual local Playwright JSON test results; those metrics are separate from the manually entered release checks. No employer systems, real customer data, credentials or production deployment are involved.

## Quick start

Requirements: Node.js 22+, npm, Git. From the project directory:

```powershell
npm install
npx playwright install chromium firefox webkit
npm run check
npm test
npm run test:e2e
npm run report
```

The first `npm install` generates `package-lock.json`. Commit it with the source; CI intentionally uses `npm ci`. Dependencies are pinned directly, but the lockfile is required for reproducible transitive dependencies. On Linux, if browsers need OS dependencies, run `npx playwright install --with-deps chromium firefox webkit` on a supported distribution.

To view the dashboard (a separate local server on port 4173):

```powershell
npm start
```

Open http://127.0.0.1:4173. The test suite starts its own server on port 4174, so the dashboard can remain open. Refresh evidence after the suite finishes. To stop either server press Ctrl+C. The local evidence file is ignored by Git; do not commit generated reports. If a run is interrupted or cannot generate a report, the dashboard should show no evidence or a NOT VERIFIED result. Do not run simultaneous suite wrappers against the same report directory.

## Demonstration

1. Create a fictional release. All four synthetic checks begin pending; the server rejects GO.
2. Mark all checks pass. The status becomes READY FOR REVIEW, not GO.
3. Enter a demo reviewer and approve GO. The review is recorded in the in-memory history.
4. Change any check. The earlier decision is invalidated. Concurrent stale updates are rejected.
5. Run the full Playwright suite and refresh evidence. The dashboard displays measured pass/fail/flaky/skipped counts from its JSON report, independently of synthetic release checks.

## Framework and coverage

| Layer | Approach |
|---|---|
| Business rules | Node test runner, deterministic gate and evidence rules |
| HTTP integration | Real local server, negative cases, concurrency and request validation |
| UI | Playwright TypeScript, page object, custom fixture, data-driven tests |
| Browser matrix | Desktop Chromium, Firefox, WebKit; emulated Pixel 7 and iPhone 13 |
| API | Playwright request fixture, response-shape checks, revision and gate enforcement |
| Accessibility | axe-core scans on desktop and emulated mobile Chromium; keyboard smoke |
| Security smoke | CSP/frame protection, origin/host checks, malformed input, path allowlist |
| Reports | Playwright HTML, JSON, JUnit; trace, screenshot and video on failure |
| CI | GitHub Actions and optional Azure Pipelines configurations |

The configuration declares 53 Playwright test executions (40 UI, 2 axe scans, 11 API/security) across six projects. Actual counts and results must be taken from the report, not from this estimate. Mobile device profiles emulate browser settings; they do not test native apps or physical devices. The optional smoke command (`npm run test:smoke`) runs only tagged desktop Chromium tests and cannot produce a full PASS evidence status. A full wrapper run rejects failures, skips, flaky results, zero tests and missing JSON evidence. It records CI commit metadata when available. No tests are deliberately marked expected-to-fail. The browser suite tests this lab, not an external production system.

## Architecture

```mermaid
flowchart LR
  UI[Release dashboard] --> API[Local HTTP API]
  API --> Rules[Deterministic gate rules]
  Rules --> State[In-memory release and review history]
  Reviewer[Demo reviewer] --> UI
  Tests[Node and Playwright suites] --> API
  Tests --> CI[CI quality gate]
  Tests --> JSON[Playwright JSON report]
  JSON --> Evidence[Evidence summary]
  Evidence --> API
```

Passing automated tests and passing synthetic checks are distinct. The dashboard never automatically sets manual check statuses or approves releases from its test report. The evidence summary is a local convenience, not signed CI attestation or evidence for a particular release.

## Documentation

- [Risk and coverage matrix](docs/risk-matrix.md)
- [ADR-001 — separate evidence and decision](docs/adr-001.md)
- [ADR-002 — test evidence and optimistic revisions](docs/adr-002.md)
- [Product brief and acceptance criteria](docs/product-brief.md)
- [Release readiness checklist](docs/release-readiness.md)
- [Verification results](docs/local-test-results.txt)
- [Security and limitations](SECURITY.md)
- [PR preparation](docs/pr-guide.md)

## Current verification status

The v0.2 source passed the local Node.js test suite and JavaScript syntax checks. The TypeScript files passed a syntax/transpilation check using a globally available compiler, not a full type check. The container could not install npm packages (DNS failure) and an independent Chromium browser attempt was blocked by the environment; therefore, v0.2 Playwright/axe execution, dependency audit, and CI are not yet verified. The earlier v0.1 report of 4 passing executions does not establish v0.2 results. Run the steps above and attach your own evidence before claiming a browser/CI pass. This is an AI-assisted starter, intended to be reviewed, understood and extended by the portfolio owner.
