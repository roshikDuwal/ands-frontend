# ANDS: Frontend

Marketing site for ANDS (Accounting and Digital Shoutout), built with React 19, TanStack Start,
TypeScript and Tailwind CSS. See [docs/architecture.md](docs/architecture.md) and
[docs/folder-structure.md](docs/folder-structure.md).

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

The contact form posts to the Express API in the repo root. To run both together, run
`npm run dev` from the **repo root** instead (API on port 8006, site on port 3000).

## Scripts

| Command             | What it does                                                    |
| ------------------- | --------------------------------------------------------------- |
| `npm run dev`       | Dev server with hot reload                                      |
| `npm run build`     | Production build + prerender every page into `.output/`         |
| `npm start`         | Serve the production build with Node (`PORT` env, default 3000) |
| `npm run typecheck` | TypeScript check                                                |
| `npm run lint`      | ESLint                                                          |
| `npm run format`    | Prettier (also sorts Tailwind classes)                          |
| `npm test`          | Unit tests (Vitest)                                             |

## Deploying

1. Set `VITE_API_BASE_URL` in `.env.production` to the public URL of the Express API.
2. `npm run build`
3. Either
   - **static hosting:** upload `.output/public/`, or
   - **Node hosting:** copy `.output/` and run `node .output/server/index.mjs`.
