/**
 * The site's photo shot list. Until a photo exists, `<Photo>` shows a labelled placeholder.
 * To use a real (or interim AI-generated) photo: put the file in src/assets/images/photos/,
 * import it here and set `src`. The full brief for the photographer is in docs/photo-brief.md.
 */
export interface PhotoShot {
  /** What the photo shows; displayed on the placeholder */
  title: string
  /** Text for screen readers once the real photo is in place */
  alt: string
  src?: string
}

export const PHOTO_SHOTS = {
  heroPartners: {
    title: 'Partners in the office, natural light',
    alt: 'The ANDS partners in their Bhaktapur office',
  },
  teamAtWork: {
    title: 'The team reviewing accounts together',
    alt: 'ANDS team members reviewing a client’s accounts',
  },
  clientMeeting: {
    title: 'A partner meeting a client in the meeting room',
    alt: 'An ANDS partner in a meeting with a client',
  },
  teamGroup: {
    title: 'The whole team together in the office',
    alt: 'The ANDS team in their office',
  },
  portrait: {
    title: 'Individual portrait on a plain background',
    alt: 'Portrait of an ANDS team member',
  },
  officeEntrance: {
    title: 'Office entrance and signboard',
    alt: 'Entrance of the ANDS office in Sallahghari, Bhaktapur',
  },
  workDetail: {
    title: 'Close-up: files, a tax form and a laptop with spreadsheets',
    alt: 'Files, tax forms and spreadsheets on a desk',
  },
} satisfies Record<string, PhotoShot>

export type PhotoShotId = keyof typeof PHOTO_SHOTS
