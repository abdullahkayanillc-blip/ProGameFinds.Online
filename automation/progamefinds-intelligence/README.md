# ProGameFinds Intelligence Automation

A dependency-free, read-only starter for the ProGameFinds gaming-content business.

## Included
- Specialist agent registry for orchestration, research, product evidence, offer verification, content, visuals, SEO, compliance, publishing coordination and analytics.
- Daily audit script that reads the historical product research archive and creates `reports/daily-intelligence.md`.
- Scheduled GitHub Actions workflow and manual dispatch.

## Safety defaults
- Staging/read-only mode.
- Public publishing disabled.
- Affiliate-link creation disabled.
- No invented ASIN/model matches, prices, discounts, stock, ratings or earnings.
- No credentials or secrets are read or printed.
- No external websites are scraped and no account is modified.
- Agent entries are definitions, not proof that autonomous model execution is connected.

## Run locally
```sh
node automation/progamefinds-intelligence/run-audit.mjs
```

No npm dependencies are required. Node.js 20+ is recommended.

## Next integration stages
1. Connect the existing JARVIS task queue and verify a live model route.
2. Connect an eligible, approved Amazon product-data source; keep prices and offer claims blocked until then.
3. Connect approved analytics/search data sources.
4. Generate source-backed content drafts and visual briefs.
5. Add reviewable website release bundles.
6. Enable production publishing only after account-holder eligibility, policy checks, preview QA and explicit production approval.

GitHub Actions scheduled runs are subject to GitHub plan quotas and schedule delays.
