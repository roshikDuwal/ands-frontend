// Interim photos from Unsplash (free for commercial use, no attribution required: https://unsplash.com/license).
// Replace with real photos of ANDS when they are taken.
import accountsDeskImg from '@/assets/images/accounts-desk.webp' // Cht Gsml, unsplash.com/photos/FVwy7PBiSUo
import calculatorWorkImg from '@/assets/images/calculator-work.webp' // Towfiqu barbhuiya, unsplash.com/photos/JhevWHCbVyw
import conferenceRoomImg from '@/assets/images/conference-room.webp' // Smartworks Coworking, unsplash.com/photos/Uz8THWPXwhI
import consultantDeskImg from '@/assets/images/consultant-desk.webp' // Skytech Aviation, unsplash.com/photos/JFD4nvAn0X4
import teamMeetingImg from '@/assets/images/team-meeting.webp' // Ngital, unsplash.com/photos/RdEFWm0N84o

/**
 * The site's photo shot list. Until a photo exists, `<Photo>` shows a labelled placeholder.
 * Shots with `src` use interim images; swap them for real photos of ANDS when they are taken:
 * put the file in src/assets/images/, import it here and set `src`.
 * The full brief for the photographer is in docs/photo-brief.md.
 */
export interface PhotoShot {
  /** What the photo shows; displayed on the placeholder */
  title: string
  /** Text for screen readers, describing the image as it is */
  alt: string
  src?: string
}

export const PHOTO_SHOTS = {
  heroPartners: {
    title: 'Partners in the office, natural light',
    alt: 'A team of young professionals working together on laptops around a meeting table',
    src: teamMeetingImg,
  },
  teamAtWork: {
    title: 'The team reviewing accounts together',
    alt: 'An accountant working on a calculator at a desk',
    src: calculatorWorkImg,
  },
  clientMeeting: {
    title: 'A partner meeting a client in the meeting room',
    alt: 'A consultant at her office desk with a laptop',
    src: consultantDeskImg,
  },
  teamGroup: {
    title: 'The whole team together in the office',
    alt: 'A team meeting in a conference room, with a colleague presenting on screen',
    src: conferenceRoomImg,
  },
  portrait: {
    title: 'Individual portrait on a plain background',
    alt: 'Portrait of an ANDS team member',
  },
  officeEntrance: {
    title: 'Office entrance and signboard',
    alt: 'Entrance of the ANDS office in Kusunti-13, Lalitpur',
  },
  workDetail: {
    title: 'Close-up: files, a calculator and financial charts',
    alt: 'A calculator, financial charts and files on a desk',
    src: accountsDeskImg,
  },
} satisfies Record<string, PhotoShot>

export type PhotoShotId = keyof typeof PHOTO_SHOTS
