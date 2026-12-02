// @lovable.dev/vite-tanstack-config already includes the core TanStack Start,
// React, Tailwind, path-alias, and Nitro plugins. Do not register those plugins again.
import { env } from "node:process";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const isVercel = Boolean(env.VERCEL);

export default defineConfig({
  tanstackStart: {
    // Keep the custom SSR server wrapper in src/server.ts.
    // Router entry intentionally uses TanStack's default `src/router.tsx` convention.
    server: { entry: "server" },
  },
  // The Lovable wrapper defaults Nitro to Cloudflare. Emit Vercel Functions on Vercel.
  nitro: isVercel ? { preset: "vercel" } : true,
});
