# Quality Engineering Leadership Lab

[![Quality gate](https://github.com/AshokSulthan/Playwright_QA/actions/workflows/quality-gate.yml/badge.svg)](https://github.com/AshokSulthan/Playwright_QA/actions/workflows/quality-gate.yml)

## About the Project

I built this project to explore how test automation can support release decisions beyond traditional pass/fail reporting.

The application simulates a release management workflow where quality teams can review test evidence, track release criteria, identify risks, and make GO/NO-GO decisions before approving a release.

The focus is on building a maintainable automation framework, integrating it with CI/CD, and making test results useful for release decisions.

## Tech Stack

| Technology | Purpose |
|---|---|
| Playwright | UI and API automation |
| TypeScript | Automation framework |
| Node.js | Backend and business logic |
| JavaScript, HTML, CSS | Application dashboard |
| axe-core | Accessibility testing |
| GitHub Actions | Continuous integration |
| Azure DevOps | Additional pipeline configuration |
| Git | Version control |

## Key Features

- Page Object Model with reusable fixtures and test data.
- Cross-browser testing using Chromium, Firefox, and WebKit.
- Mobile browser testing using Android and iOS device emulation.
- API testing, request validation, and negative scenarios.
- Accessibility testing using axe-core.
- Application-level security checks.
- Release readiness dashboard with GO/NO-GO decisions.
- Human approval and review history.
- Automated HTML, JSON, and JUnit test reports.
- Screenshots, videos, and traces for failed tests.

## Test Results

The framework was successfully validated through GitHub Actions using Node.js 22 and Ubuntu 24.04.

| Validation | Result |
|---|---|
| JavaScript syntax checks | 9/9 passed |
| Unit and API-related tests | 22/22 passed |
| Playwright test executions | 53/53 passed |
| Total test executions | 75 |
| Failed tests | 0 |
| Playwright execution time | 36.7 seconds |
| Reported npm dependency vulnerabilities | 0 |
| CI quality gate | Passed |

[View GitHub Actions execution](https://github.com/AshokSulthan/Playwright_QA/actions/runs/47988415403)

## Project Structure

```text
Playwright_QA/
├── .github/
│   └── workflows/
├── docs/
├── fixtures/
├── pages/
├── public/
├── scripts/
├── src/
├── test-data/
├── tests/
│   ├── accessibility/
│   ├── api/
│   ├── e2e/
│   └── security/
├── playwright.config.ts
├── azure-pipelines.yml
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 22 or higher
- npm
- Git

Clone the repository:

```bash
git clone https://github.com/AshokSulthan/Playwright_QA.git
cd Playwright_QA
```

Install dependencies:

```bash
npm ci
npx playwright install chromium firefox webkit
```

Start the application:

```bash
npm start
```

Open http://localhost:4173 in your browser.

## Running Tests

Run source validation:

```bash
npm run check
```

Run unit and API-related tests:

```bash
npm test
```

Run the Playwright suite:

```bash
npm run test:e2e
```

Run smoke tests:

```bash
npm run test:smoke
```

Open the Playwright HTML report:

```bash
npm run report
```

The automated browser tests use a separate server on port 4174, allowing the application dashboard to remain open during execution.

## Release Management Workflow

The application follows a simple release approval process.

1. Create a release.
2. Review critical workflow, integration, security, and accessibility checks.
3. Update the release criteria based on available evidence.
4. Review the overall release readiness.
5. Record a GO or NO-GO decision.

Passing all checks does not automatically approve a release. A reviewer must make the final decision.

If a check changes after approval, the previous decision is invalidated and the release requires another review.

Actual Playwright execution results are displayed separately from the manually entered release criteria.

## Architecture

```mermaid
flowchart LR
    A[Release Dashboard] --> B[Node.js API]
    B --> C[Release Quality Rules]
    C --> D[Release State and Review History]
    E[Playwright Tests] --> B
    E --> F[GitHub Actions]
    E --> G[Test Reports]
    G --> A
```

## CI/CD

GitHub Actions runs the following steps:

1. Install dependencies using the lockfile.
2. Validate source files.
3. Execute unit and API-related tests.
4. Install Playwright browsers.
5. Execute the automated test suite.
6. Publish test reports and execution artifacts.

The CI runner is pinned to Ubuntu 24.04 to maintain compatibility with the current Playwright version.

An Azure DevOps pipeline configuration is also included for future integration.

## Documentation

- [Risk and Coverage Matrix](docs/risk-matrix.md)
- [Product Brief and Acceptance Criteria](docs/product-brief.md)
- [Release Readiness Checklist](docs/release-readiness.md)
- [Architecture Decision Record 001](docs/adr-001.md)
- [Architecture Decision Record 002](docs/adr-002.md)
- [Security and Limitations](SECURITY.md)

## Current Limitations

- The application uses synthetic data and in-memory storage.
- Mobile tests use browser emulation, not physical devices.
- Security tests cover basic application controls and are not a replacement for penetration testing.
- Full TypeScript type checking is not yet configured.
- Azure DevOps pipeline execution has not been independently verified.
- The application currently runs locally.

## Future Improvements

- Publicly accessible application demo.
- Published test execution reports.
- Docker-based execution.
- Performance and load testing.
- API contract testing with additional service dependencies.
- Persistent release history.
- Improved test analytics and failure investigation.

---

This is a personal engineering portfolio project. All application data and release scenarios are synthetic and are not associated with any employer or production system.
