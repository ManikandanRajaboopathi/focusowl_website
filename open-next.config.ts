import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// R2 incremental cache requires wrangler.jsonc binding NEXT_INC_CACHE_R2_BUCKET
// and an R2 bucket on the account (see package.json scripts / deploy notes).
// See https://opennext.js.org/cloudflare/caching
export default defineCloudflareConfig({
  
});
