# Architecture

## Stack

| Concern   | Choice                                                                           |
| --------- | -------------------------------------------------------------------------------- |
| Framework | React 19 + TanStack Start (file-based routing via TanStack Router)               |
| Language  | TypeScript (strict)                                                              |
| Styling   | Tailwind CSS v4; design tokens in `src/styles/theme/` (`@theme`)                 |
| Build     | Vite, with Nitro producing a Node server                                         |
| Animation | CSS only: transitions and scroll-driven `reveal` (`src/styles/theme/motion.css`) |
| Testing   | Vitest + Testing Library (unit)                                                  |

## Rendering

Every page is plain content, so **all pages are prerendered to static HTML at build time**
(`prerender` in `vite.config.ts`). Visitors and search engines get complete HTML immediately;
React then hydrates it and later navigation happens client-side without full reloads.

The build produces `.output/`:

- `.output/public/`: the prerendered HTML, CSS, JS, images and videos. This folder alone can be
  deployed to any static host.
- `.output/server/index.mjs`: a Node server (`npm start`) that serves the same files and
  renders any page on demand, including a real 404 status for unknown URLs.

Each route's code is loaded on demand. Hovering or focusing a link preloads the target page.

## Contact form data flow

```
ContactForm ─▶ useContactForm ─▶ validateContactFields ─(valid)─▶ sendContactMessage ─▶ apiClient.postJson
   (UI)       (state, inline errors)     (validation/)                  (services/)          fetch(VITE_API_BASE_URL + /register)
```

The Express server at the repo root (`server.js` / `router.js`) receives the POST and emails
it. The browser calls it directly; Express allows cross-origin requests (`cors()`).
`VITE_API_BASE_URL` tells the site where the API lives and is read at **build time**:

| File               | Value                                 |
| ------------------ | ------------------------------------- |
| `.env.development` | `http://localhost:8006`               |
| `.env.production`  | Must be set to the deployed API's URL |

## Scroll animations

Sections fade in as they scroll into view with the `reveal` utility: a CSS scroll-driven
animation, so no JavaScript runs and server-rendered HTML is never changed before hydration.
Browsers without support, and visitors who ask for reduced motion, see the content in place.
Rules for all motion are at the top of `src/styles/theme/motion.css`.
