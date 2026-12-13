import { defineCloudflareConfig } from "@opennextjs/cloudflare";

/**
 * OpenNext config for Cloudflare Workers.
 *
 * `buildCommand` is required: `opennextjs-cloudflare build` (the package
 * `build` script) shells out to a build command to produce the Next.js output.
 * Without this override it would run `npm run build`, which is the OpenNext
 * build itself, and recurse forever. Point it at the plain Next.js build.
 *
 * R2 incremental caching is not enabled yet: R2 has to be switched on in the
 * Cloudflare dashboard first. Add the R2 binding and the incremental cache
 * override here once it is enabled.
 */
export default {
  ...defineCloudflareConfig(),
  buildCommand: "npm run build:next",
};
