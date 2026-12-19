# ProGameFinds OpenClaw Workspace

This directory defines an OpenClaw-compatible workspace for ProGameFinds. It is a set of instructions and Agent Skills, not an installed or running Gateway.

## Contents
- `AGENTS.md`: role definitions, execution policy and release gates.
- `SOUL.md`: assistant identity and safety principles.
- `skills/*/SKILL.md`: ten reusable specialist workflows.

## Runtime status
Workspace definitions are version-controlled. OpenClaw Gateway installation, provider authentication, OmniRoute integration, n8n connectivity and production publishing are separate deployment tasks and must be independently tested.

## Safe operating mode
Research, drafting and validation may be automated. Public publishing, account changes, external outreach and paid actions remain disabled until explicitly approved. Never store API keys in this repository.

## Local validation
Run from the repository root:

```sh
node automation/progamefinds-intelligence/validate-openclaw-workspace.mjs
node automation/progamefinds-intelligence/run-audit.mjs
```

A successful validation proves repository structure only. It does not prove Gateway, model, workflow or website connectivity.
