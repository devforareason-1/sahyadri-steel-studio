// Builds the site for Cloudflare Workers and then publishes it.
//   node scripts/cloudflare.mjs deploy   → production: live, indexed by search engines
//   node scripts/cloudflare.mjs upload   → a preview version: not indexed
//   node scripts/cloudflare.mjs preview  → runs the built Worker locally: not indexed
// Only `deploy` sets SITE_INDEXABLE, which layout.tsx reads at build time,
// so a preview can never be indexed by mistake.
import { spawnSync } from "node:child_process";

const command = process.argv[2];
if (!["deploy", "upload", "preview"].includes(command)) {
  console.error("Usage: node scripts/cloudflare.mjs <deploy|upload|preview>");
  process.exit(1);
}

const env = { ...process.env, SITE_INDEXABLE: command === "deploy" ? "true" : "" };
const run = (...args) => {
  const result = spawnSync("npx", ["opennextjs-cloudflare", ...args], {
    stdio: "inherit",
    env,
    shell: process.platform === "win32",
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
};

run("build");
// Keep the variables and secrets set in the Cloudflare dashboard on each deploy.
run(command, ...(command === "preview" ? [] : ["--", "--keep-vars"]));
