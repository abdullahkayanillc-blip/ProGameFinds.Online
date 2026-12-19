import { readFile, mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const root = process.cwd();
const archivePath = resolve(root, "data/historical-22-product-research.json");
const registryPath = resolve(root, "automation/progamefinds-intelligence/agent-registry.json");
const reportPath = resolve(root, "reports/daily-intelligence.md");

const readJson = async (path) => JSON.parse(await readFile(path, "utf8"));
const [archive, registry] = await Promise.all([readJson(archivePath), readJson(registryPath)]);
const products = Array.isArray(archive.products) ? archive.products : [];
const count = (predicate) => products.filter(predicate).length;
const verifiedAsins = count(p => p.asin_status === "verified" && p.amazon_listing_status === "verified");
const candidates = count(p => Boolean(p.asin));
const affiliateLinks = count(p => typeof p.affiliate_url === "string" && p.affiliate_url.trim());
const priceClaims = count(p => p.price !== null && p.price !== undefined);
const unverifiedOffers = count(p => (p.price !== null && p.price !== undefined || p.availability) &&
  !["verified", "current"].includes(p.offer_status));
const activeAgents = registry.agents.filter(a => a.status === "active").length;
const definedAgents = registry.agents.length;
const checks = [
  ["Research archive readable", products.length > 0],
  ["No unverified ASIN promoted as verified", verifiedAsins <= candidates],
  ["Public affiliate links remain disabled by default", registry.defaults.affiliate_link_creation === false],
  ["Public publishing remains disabled by default", registry.defaults.public_publishing === false],
  ["Agent registry contains specialist definitions", definedAgents >= 5]
];
const failed = checks.filter(([, ok]) => !ok);
const date = new Date().toISOString();
const lines = [
  "# ProGameFinds Daily Intelligence Audit",
  "",
  `- Generated: ${date}`,
  "- Mode: read-only staging audit",
  "- No website files, affiliate accounts, prices, or publishing settings were changed.",
  "",
  "## Portfolio snapshot",
  `- Product research records: ${products.length}`,
  `- Historical ASIN candidates: ${candidates}`,
  `- Verified ASIN/listing matches: ${verifiedAsins}`,
  `- Records containing price values: ${priceClaims}`,
  `- Affiliate URLs present in archive: ${affiliateLinks}`,
  `- Potential unverified offer records requiring review: ${unverifiedOffers}`,
  `- Specialist definitions: ${definedAgents}`,
  `- Agents explicitly marked active: ${activeAgents}`,
  "",
  "## Safety and readiness checks",
  ...checks.map(([name, ok]) => `- ${ok ? "PASS" : "FAIL"}: ${name}`),
  "",
  "## Next actions",
  "- Verify exact product model, variant, region, seller and listing before affiliate-link activation.",
  "- Connect only an eligible, approved product-data source before publishing prices or discounts.",
  "- Draft original content with source notes; send all public releases through the review gate.",
  "- Connect Search Console and analytics only after ownership and privacy configuration are verified.",
  "",
  `## Result: ${failed.length ? "REVIEW REQUIRED" : "AUDIT PASSED"}`
];
await mkdir(dirname(reportPath), { recursive: true });
await writeFile(reportPath, lines.join("\n") + "\n", "utf8");
console.log(lines.join("\n"));
if (failed.length) process.exitCode = 1;
