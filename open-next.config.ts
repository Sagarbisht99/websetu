import { defineCloudflareConfig } from "@opennextjs/cloudflare";

/**
 * OpenNext config for Cloudflare Workers.
 *
 * R2 incremental caching is not enabled yet: R2 has to be switched on in the
 * Cloudflare dashboard first. Add the R2 binding and the incremental cache
 * override here once it is enabled.
 */
export default defineCloudflareConfig();
