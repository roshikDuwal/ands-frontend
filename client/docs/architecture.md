# Architecture

## Stack

| Concern   | Choice                                                               |
| --------- | -------------------------------------------------------------------- |
| Framework | React 19 + TanStack Start (file-based routing via TanStack Router)   |
| Language  | TypeScript (strict)                                                  |
| Styling   | Tailwind CSS v4; design tokens in `src/styles/global.css` (`@theme`) |
| Build     | Vite, with Nitro producing a Node server                             |
| Animation | Swiper (carousels), AOS (scroll-in animations)                       |
| Feedback  | react-toastify                                                       |
| Testing   | Vitest + Testing Library (unit)                                      |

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
ContactForm ─▶ useContactForm ─▶ validateContactForm ─(valid)─▶ sendContactMessage ─▶ apiClient.postJson
   (UI)          (state, toasts)       (validation/)                  (services/)          fetch(VITE_API_BASE_URL + /register)
```

The Express server at the repo root (`server.js` / `router.js`) receives the POST and emails
it. The browser calls it directly; Express allows cross-origin requests (`cors()`).
`VITE_API_BASE_URL` tells the site where the API lives and is read at **build time**:

| File               | Value                                 |
| ------------------ | ------------------------------------- |
| `.env.development` | `http://localhost:8006`               |
| `.env.production`  | Must be set to the deployed API's URL |

## Scroll animations and hydration

AOS changes `class` attributes on `[data-aos]` elements. If that happened before a page hydrated,
React would report a hydration mismatch. So each page that uses animations calls
`useScrollAnimations()` itself. A page's effects run only after that page has hydrated.
