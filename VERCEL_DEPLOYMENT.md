# Vercel deployment — PC PHONE CORNER

## What was corrected

- Updated `@tanstack/react-start` to `1.168.61` (the fixed release line for CVE-2026-102989).
- Updated the direct TanStack Router dependency to `1.170.42`, matching the React Start release.
- Aligned `@tanstack/router-plugin` to `1.168.43`, which is built against Router `1.170.42`; this avoids the peer-dependency conflict introduced by plugin `1.168.48`.
- Configured Nitro to use the `vercel` preset during Vercel builds.
- Restored TanStack Start’s documented router entry filename `src/router.tsx` and removed the custom `router.entry` override so the framework uses its normal extension-resolution logic.
- Added `vercel.json` framework detection for TanStack Start.
- Removed the old Bun lockfile so Vercel uses npm and does not reuse the vulnerable pinned dependency tree.
- Excluded `.env` files from Git and included a safe `.env.example` template.

## 1. Prepare the project locally

Use Node.js 22.12 or newer. Open this project folder in VS Code, then run:

```bash
npm install
npm run build
```

The first command resolves the patched, compatible dependencies and creates `package-lock.json`. Keep that generated file in the project and commit it with the source files. Do not restore the old `bun.lock`. The TanStack versions are intentionally pinned to a compatible set; do not independently upgrade only the router plugin.

## 2. Set Supabase variables in Vercel

Open **Vercel → Project → Settings → Environment Variables** and add the following variables for Production, Preview, and Development as appropriate:

| Variable | Value / purpose |
| --- | --- |
| `VITE_SUPABASE_URL` | Your Supabase project URL (public) |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Your Supabase publishable key (public) |
| `SUPABASE_URL` | The same Supabase project URL (server-side) |
| `SUPABASE_PUBLISHABLE_KEY` | The same publishable key (server-side auth) |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase secret/service-role key for admin server functions; keep private |

Do not put the service-role/secret key in a `VITE_` variable. Never paste it into frontend code or commit it to Git. The `.env` supplied with the original archive did not contain this server-only admin key, so obtain it from your Supabase project's API Keys settings.

## 3. Update the GitHub repository

Replace the repository contents with the corrected project files and push the changes to the connected branch. Delete the old `bun.lock` from GitHub if it is still present; keeping it would leave Vercel with the stale vulnerable dependency tree. Make sure GitHub contains `src/router.tsx` and `src/routes/__root.tsx` at the repository root, alongside `package.json`; remove any stale `src/router.ts` file. Vercel must build the same root folder that contains this `package.json`. Make sure `.env` is not committed. If it was already tracked by Git, remove it from tracking with:

```bash
git rm --cached .env
```

Then commit and push the changes. Do not commit any real `.env` file or Supabase secret key.

## 4. Check Vercel project settings

- **Root Directory:** the folder containing this `package.json` and `vercel.json`
- **Framework Preset:** TanStack Start
- **Install Command:** `npm install` (or leave Automatic)
- **Build Command:** `npm run build` (or leave Automatic)
- **Output Directory:** leave Automatic; Nitro creates the Vercel output

After adding environment variables and pushing the updated code, trigger a fresh deployment with the build cache cleared once.

## 5. Post-deployment verification

Check the sign-in flow, dashboard, inventory, sales/POS, repairs, and admin-only actions. Admin functions require `SUPABASE_SERVICE_ROLE_KEY`; if it is missing, the app can load but admin operations that use the service-role client will fail.


## Router-entry verification

Before redeploying, open the connected GitHub repository on the exact branch Vercel builds and confirm the file `src/router.tsx` is present (not merely on your local machine). In Vercel, confirm the deployment commit includes that file and the project Root Directory points to this project folder. The build uses TanStack Start’s default `router` entry resolution, with no explicit `router.entry` override.
