# Photo brief

The site uses real photos of the ANDS team, office and work, never generic stock. Until a photo
exists, the page shows a labelled placeholder of the right size and shape.

## Replacing a placeholder

1. Save the photo in `src/assets/images/photos/` as `.webp`, at least 1600px on the long side.
2. In `src/constants/content/photos.constants.ts`, import it and set `src` on its shot:

   ```ts
   import heroPartners from '@/assets/images/photos/hero-partners.webp'
   heroPartners: { title: '…', alt: '…', src: heroPartners },
   ```

Interim AI-generated images can be swapped in the same way. Replace them with real photos
before launch: clients will meet the people in these pictures.

## Art direction

- Natural daylight, warm and calm; no harsh flash.
- Real people at real work: no posing at the camera, no handshakes, no thumbs-up.
- Neutral, uncluttered backgrounds; a touch of the brand teal (a folder, a mug, a wall) is welcome.
- Same colour treatment across all photos, so they feel like one set.
- Get written consent from everyone who appears.

## Shot list

| Shot id          | Used on            | Shape         | What to capture                                                                                          |
| ---------------- | ------------------ | ------------- | -------------------------------------------------------------------------------------------------------- |
| `heroPartners`   | Home hero          | Landscape 5:4 | The partners together in the office, relaxed and confident, room to breathe                              |
| `teamAtWork`     | Home "Who we are"  | Portrait 3:4  | Two or three team members reviewing accounts at a desk or screen                                         |
| `clientMeeting`  | Home "Who we are"  | Square        | A partner listening to a client across a meeting-room table                                              |
| `workDetail`     | Home "Who we are"  | Portrait 3:4  | Close-up: files, a tax form, a calculator, a laptop with a spreadsheet                                   |
| `teamGroup`      | About, top of page | Panorama 21:9 | The whole team together in the office, natural and relaxed                                               |
| `portrait`       | About "Our people" | Portrait 4:5  | One portrait per team member on the same plain background; set each as `photo` in `company.constants.ts` |
| `officeEntrance` | Contact (planned)  | Landscape 4:3 | Office entrance and signboard, so visitors recognise the place                                           |

## Interim AI image prompts

Use these only until the real photos are taken.

- **heroPartners:** "Two Nepali chartered accountants, a man and a woman in smart business attire,
  standing in a bright modern accounting office in Bhaktapur, natural window light, calm and confident,
  documentary style, shallow depth of field, muted teal accents"
- **teamAtWork:** "Three young Nepali accountants reviewing financial statements together on a laptop
  at a wooden desk, natural light, candid, documentary photography, portrait orientation"
- **clientMeeting:** "Nepali accountant listening attentively to a small business owner across a
  meeting table with documents, soft daylight, candid, square format"
- **workDetail:** "Close-up of a desk with ledger files, a Nepali tax form, a calculator and a laptop
  showing a spreadsheet, soft natural light, shallow depth of field"
- **teamGroup:** "A small team of six Nepali accountants and advisers standing together in a bright
  modern office in Bhaktapur, natural light, relaxed and friendly, wide panoramic composition"
- **officeEntrance:** "Entrance of a small professional accounting office in Bhaktapur, Nepal, with a
  clean signboard, daytime, street-level view"
