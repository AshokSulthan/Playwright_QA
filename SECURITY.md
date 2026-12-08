# Security and privacy limitations

Local-only demonstration; bind to 127.0.0.1. No authentication, authorization, user isolation, persistent audit log, TLS, comprehensive rate limiting or production monitoring. A demo reviewer name is not proof of identity. Never expose the service publicly or use employer/customer data. All evidence is synthetic except test execution metrics.

Implemented basic defenses: server-side GO rule enforcement; revision conflicts; JSON-only mutating requests, size checks; loopback host and origin checks; static allowlist; CSP/frame protection/nosniff; UI rendering via textContent. The release count is capped, but history is in-memory and unbounded during a session. Local evidence can be modified by a user with filesystem access; it is not signed attestation. These are limited safeguards, not a formal security audit.

Before sharing publicly: review repository contents for secrets, run dependency audit (`npm audit`), inspect the generated lockfile, run the browser/security suite and resolve significant findings. Do not publish local screenshots containing private data, generated credentials, or proprietary code. Before any deployment: authenticated users and RBAC, validated inputs and rate limits, persistence, immutable signed audit evidence, threat modeling, independent security review, and approved data-handling policies.
