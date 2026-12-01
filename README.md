# story-portfolio

Cinematic, scroll-driven autobiographical story portfolio for **SURYA V M**.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Cloudflare Deployment

### Cloudflare Pages
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node version:** `20` (configured via `.node-version`)

### Cloudflare Workers (Static Assets)
- Configured via `wrangler.jsonc` (`assets.directory = "./dist"`).
- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
