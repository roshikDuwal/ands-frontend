/**
 * Text roles. Use these instead of raw sizes so the same kind of text looks the same on every page.
 * Colours are left out on purpose (except the eyebrow) so a role works on light and dark backgrounds.
 * See docs/typography.md for when to use each one.
 */
export const typography = {
  /** Home hero only */
  display: 'font-primary text-display uppercase',
  /** One per page: the page's main message */
  h1: 'font-primary text-h1',
  /** Section titles */
  h2: 'font-primary text-h2',
  /** Card and sub-section titles */
  h3: 'font-primary text-h3',
  /** Small titles inside content */
  h4: 'font-primary text-h4',
  /** Says where the visitor is; sits above a heading */
  eyebrow: 'font-primary text-eyebrow uppercase',
  /** Buttons, navigation, "read more" */
  label: 'font-primary text-label uppercase',
  /** Summary under a page or section heading */
  lead: 'font-secondary text-lead',
  body: 'font-secondary text-body',
  small: 'font-secondary text-small',
  caption: 'font-secondary text-caption',
} as const
