import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// No incremental cache: every page is static or always dynamic (no ISR),
// so there is nothing for an R2 or KV cache to hold.
export default defineCloudflareConfig();
