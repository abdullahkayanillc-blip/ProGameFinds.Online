import { readFile } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const workspace = join(root, "openclaw-workspace");
const required = [
  "daily-orchestrator", "gaming-research", "product-evidence",
  "offer-verification", "content-studio", "visual-studio",
  "seo-audit", "compliance-qa", "publishing-gate", "growth-analytics"
];
const errors = [];
const newline = String.fromCharCode(10);

for (const file of ["AGENTS.md", "SOUL.md", "README.md"]) {
  try {
    const body = await readFile(join(workspace, file), "utf8");
    if (body.trim().length < 100) errors.push(`Workspace file is unexpectedly short: ${file}`);
  } catch {
    errors.push(`Missing workspace file: ${file}`);
  }
}

for (const name of required) {
  const path = join(workspace, "skills", name, "SKILL.md");
  try {
    const body = await readFile(path, "utf8");
    const lines = body.split(newline);
    const closing = lines.indexOf("---", 1);
    const metadata = closing > 1 ? lines.slice(1, closing) : [];
    const skillName = metadata.find(line => line.startsWith("name:"))?.slice(5).trim();
    const description = metadata.find(line => line.startsWith("description:"))?.slice(12).trim();
    if (lines[0] !== "---" || skillName !== name || !description || description.length < 20) {
      errors.push(`Invalid Agent Skill metadata: ${name}`);
    }
    if (body.trim().length < 250) errors.push(`Skill instructions are unexpectedly short: ${name}`);
  } catch {
    errors.push(`Missing skill: ${name}`);
  }
}

let registry;
try {
  registry = JSON.parse(await readFile(join(root, "automation/progamefinds-intelligence/agent-registry.json"), "utf8"));
} catch {
  errors.push("Agent registry is missing or invalid JSON");
  registry = {};
}
if (!Array.isArray(registry.agents) || registry.agents.length !== required.length) {
  errors.push("Agent registry count mismatch");
}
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
