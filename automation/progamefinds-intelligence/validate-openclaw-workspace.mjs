import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const workspace = join(root, "openclaw-workspace");
const required = [
  "daily-orchestrator", "gaming-research", "product-evidence",
  "offer-verification", "content-studio", "visual-studio",
  "seo-audit", "compliance-qa", "publishing-gate", "growth-analytics"
];
const errors = [];
for (const name of ["AGENTS.md", "SOUL.md", "README.md"]) {
  try { await readFile(join(workspace, name), "utf8"); }
  catch { errors.push(`Missing workspace file: ${name}`); }
}
for (const name of required) {
  const path = join(workspace, "skills", name, "SKILL.md");
  try {
    const content = await readFile(path, "utf8");
    if (!content.startsWith("---\\n") || !content.includes(`name: ${name}\\n`) || !content.includes("description:")) {
      errors.push(`Invalid Agent Skill metadata: ${name}`);
    }
  } catch { errors.push(`Missing skill: ${name}`); }
}
const registry = JSON.parse(await readFile(join(root, "automation/progamefinds-intelligence/agent-registry.json"), "utf8"));
if (!Array.isArray(registry.agents) || registry.agents.length !== required.length) errors.push("Agent registry count mismatch");
for (const agent of registry.agents ?? []) {
  if (!agent.skill_path) errors.push(`Agent has no skill path: ${agent.id}`);
  else {
    try { await readFile(join(root, agent.skill_path), "utf8"); }
    catch { errors.push(`Agent skill path missing: ${agent.id}`); }
  }
}
if (registry.defaults?.public_publishing !== false) errors.push("Public publishing safety default must remain disabled");
if (registry.defaults?.affiliate_link_creation !== false) errors.push("Affiliate link creation safety default must remain disabled");
console.log(`OpenClaw workspace validation: ${errors.length ? "FAILED" : "PASSED"}`);
console.log(`Skills checked: ${required.length}; agents checked: ${registry.agents?.length ?? 0}`);
for (const error of errors) console.error(`- ${error}`);
if (errors.length) process.exitCode = 1;
