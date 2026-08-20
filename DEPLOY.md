# Deploying Harry White Creativity to Cloudflare

The site is a TanStack Start app. `vite build` produces:

- `dist/client` — static assets
- `dist/server` — the Cloudflare worker (`index.mjs`) plus a generated `wrangler.json`

## One-time setup (VS Code terminal)

```bash
npm install
npx wrangler login
```

## Deploy (recommended — Cloudflare Workers with static assets, full SSR)

```bash
npm run build
npx wrangler deploy
```

Or in one step:

```bash
npm run deploy
```

`wrangler deploy` picks up the generated config at `dist/server/wrangler.json`
(via `.wrangler/deploy/config.json`), so no extra flags are needed. If your
shell ignores that, run it explicitly:

```bash
npx wrangler deploy -c dist/server/wrangler.json
```

The worker is named `harry-white-creativity`, so it goes live at
`https://harry-white-creativity.<your-subdomain>.workers.dev`.

## Deploy to Cloudflare Pages (static only)

Pages serves the pre-rendered/static client build. Server rendering and any
server routes will not run there.

```bash
npm run build
npx wrangler pages project create harry-white-creativity   # first time only
npx wrangler pages deploy dist/client --project-name harry-white-creativity
```

## Custom domain

```bash
npx wrangler deployments list
```

Then add the domain in the Cloudflare dashboard under
Workers & Pages → harry-white-creativity → Settings → Domains & Routes.

## Notes

- Contact, admissions, and newsletter forms send through EmailJS from the
  browser (service `service_921i5k2`), so no server secrets or environment
  variables are required for deployment.
- Local preview of the production build: `npx vite preview`.
