# Typography

The type system comes from the logo. Tokens live in `src/styles/theme/typography.css` and `theme/colors.css`;
role class strings live in `src/components/common/typography/Typography.styles.ts`.

## Fonts

| Token            | Font       | Why                                                              | Used for                         |
| ---------------- | ---------- | ---------------------------------------------------------------- | -------------------------------- |
| `font-primary`   | Montserrat | Geometric sans, closest match to "CONSULTING GROUP" in the logo  | Headings, eyebrows, buttons, nav |
| `font-secondary` | Inter      | Very readable at small sizes; tabular figures for financial text | Body text, descriptions, forms   |

The body defaults to `font-secondary`, and `h1`–`h4` default to `font-primary`.

## Roles

Each class sets size, line height, letter spacing and weight together. Tailwind's default
sizes (`text-sm`, `text-xl`, …) are switched off, so always pick a role.

| Class          | Size       | Use it for                                               |
| -------------- | ---------- | -------------------------------------------------------- |
| `text-display` | 36 → 56px  | Home hero only                                           |
| `text-h1`      | 28 → 40px  | The page title. One per page                             |
| `text-h2`      | 24 → 32px  | Section titles                                           |
| `text-h3`      | 18 → 21px  | Card and sub-section titles                              |
| `text-h4`      | 17px       | Small titles inside content                              |
| `text-eyebrow` | 12px, caps | Label above a heading saying where the visitor is (teal) |
| `text-label`   | 13px, caps | Buttons, navigation, "Read more"                         |
| `text-lead`    | 17 → 19px  | One- or two-sentence summary under a heading             |
| `text-body`    | 16px       | Paragraphs and lists                                     |
| `text-small`   | 14px       | Secondary details: footer, menus, contact details        |
| `text-caption` | 12px       | Fine print: copyright, utility bar                       |

Sizes with an arrow grow smoothly with the screen width (CSS `clamp()`), so they need no breakpoint classes.

## Colours

`text-ink` for headings and body, `text-muted` for supporting text, `text-brand-teal` (the logo's teal)
for eyebrows, links and accents. On photos and video use the `inverse` tone of `SectionHeading`.

## How pages connect

Every page follows the same pattern, so visitors always know where they are and where to go next:

1. **Opening:** `SectionHeading` with `level={1}`: eyebrow (where you are) → title → lead.
   On service pages the eyebrow is the category, e.g. "Audit & Assurance".
2. **Sections:** `SectionHeading` (level 2) with the same eyebrow → title pattern.
3. **Closing:** `NextStep` sends the visitor onward: Home → Services → a service → Contact;
   About → Services.

Long-form service text is left-aligned and limited to about 75 characters per line (`max-w-3xl`).
