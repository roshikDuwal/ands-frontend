# Folder structure

The layout follows the team's standard frontend structure. Only the folders this site
actually needs exist today. Add the others (`store/`, `i18n/`, `data/queries`, `permission/`, …)
when a feature needs them, using the same conventions.

```
client/
├── public/                    Served as-is at the site root (favicon, manifest)
├── src/
│   ├── @types/                Global type declarations (env variables)
│   ├── assets/
│   │   ├── images/            Imported in components; hashed at build time
│   │   └── videos/
│   ├── components/
│   │   ├── common/            Generic UI building blocks: button, card, input, textarea
│   │   ├── shared/            App-wide pieces with some behaviour: scrollToTopButton, videoBanner
│   │   ├── feature/           Components owned by one area of the site
│   │   │   ├── home/          heroSlider, featureCard, highlightsSlider, teamSection, clientSectorGrid
│   │   │   ├── services/      serviceCard, serviceOverview, serviceArticle
│   │   │   └── contact/       contactForm, officeDetails
│   │   └── layout/            header (utility bar, desktop mega menu, mobile menu), footer
│   ├── config/                app.config.ts (company details), env.config.ts
│   ├── constants/
│   │   ├── api/               API endpoint paths
│   │   ├── content/           Copy shared by several pages (services, client sectors)
│   │   ├── routes/            ROUTES: every URL in one place
│   │   └── navigation.constants.ts   Menu and footer link lists
│   ├── hooks/
│   │   ├── common/            useScrolledPast, useHeaderScroll
│   │   └── contact/           useContactForm
│   ├── icons/                 Single re-export point for every icon
│   ├── layout/mainLayout/     Header + page + footer shell
│   ├── model/                 TypeScript types for domain data
│   ├── pages/                 One component per page; composes feature components
│   ├── routes/                TanStack file-based routes (see below)
│   ├── services/
│   │   ├── core/apiClient.ts  fetch wrapper
│   │   └── contact/           contact.service.ts
│   ├── styles/                global.css (entry), base.css, vendor.css, theme/ (colors, typography, motion tokens)
│   ├── utils/string/cn.ts     Class-name joiner
│   ├── validation/contact/    Contact-form rules
│   ├── router.tsx             Router factory used by TanStack Start
│   └── routeTree.gen.ts       GENERATED: do not edit
├── tests/
│   ├── unit/                  Vitest (`npm test`)
│   └── setup/
└── docs/
```

## Deviations from the standard structure

- **`src/routes/` holds TanStack Start's file-based routes**, not `AppRoutes.tsx` /
  `public.routes.tsx`. The file path _is_ the URL: `routes/services/BusinessServices/Payroll.tsx`
  serves `/services/BusinessServices/Payroll`. Route files stay thin: a page title and the
  page component from `src/pages/`.
- **No `App.tsx` or `main.tsx`.** TanStack Start owns the entry points. The HTML document lives
  in `routes/__root.tsx` and the router in `router.tsx`.
- **`.styles.ts` files hold Tailwind class strings** (there is no CSS-in-JS). Use one when a
  component has enough classes to hide its markup; small components keep classes inline.
- **`assets/videos/`** was added; the standard structure has no folder for video.

## Conventions

- Folders are `camelCase`; React components and their files are `PascalCase`.
- Each component folder has `Component.tsx`, optional `Component.styles.ts`, and an `index.ts`
  that re-exports it. Import from the folder: `@/components/common/button`.
- Import with the `@/` alias (maps to `src/`) rather than long relative paths.
- Put URLs in `ROUTES`, company details in `appConfig`, and copy used by more than one
  page in `constants/content/`, never hard-coded in components.
