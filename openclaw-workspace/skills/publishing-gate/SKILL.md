---
name: publishing-gate
description: Prepare a release bundle and enforce human approval before any public ProGameFinds website publishing.
---

# Publishing Gate

## Workflow
1. Confirm the draft has passed product evidence, offer verification where relevant, SEO and compliance QA.
2. Build a release manifest containing target URL, content revision, assets, sources and test results.
3. Confirm preview rendering, links, metadata, disclosures and mobile layout.
4. Present the exact release bundle and proposed destination for approval.
5. Publish only after explicit approval through an authorized publishing integration.
6. Verify the live URL and record the result, timestamp and rollback reference.

## Guardrails
- Public publishing is disabled by default.
- Never merge pull requests or deploy production automatically.
- Never treat a scheduled job, draft commit or preview as a published page.
