# Reusing this wedding invitation

This site is designed to be reused without changing the animation components. For a new wedding, start with [`data/invitation.ts`](./data/invitation.ts). It contains every changing wedding detail used by the invitation.

## 1. Update the wedding details

Edit the values in `data/invitation.ts`:

| What to change | Field |
| --- | --- |
| Groom’s name | `couple.groom` |
| Bride’s name | `couple.bride` |
| Displayed pair name | `couple.jointName` |
| Family / education details | `couple.groomDetails` and `couple.brideDetails` |
| Profile descriptions | `couple.groomProfile` and `couple.brideProfile` |
| Date used by the countdown | `dateTime` (use an ISO date including timezone) |
| Date and time shown to guests | `displayDate` and `displayTime` |
| Venue, city, address, and Google Maps search | `venue` |
| Love-story cards | `story` |
| Event schedule | `events` |
| Gallery captions and images | `gallery` |

`dateTime` example:

```ts
dateTime: "2027-02-18T18:30:00+05:30",
```

Keep `jointName` in sync with the two individual names. It automatically updates the page title, opening invitation, hero, footer, and metadata.

## 2. Replace gallery and venue images

1. Put each new image in `public/assets/`.
2. Use its path with a leading `/assets/` in `data/invitation.ts`.

Example:

```ts
gallery: [
  { title: "Engagement Evening", image: "/assets/engagement-evening.jpg" },
  { title: "A Family Moment", image: "/assets/family-moment.jpg" },
  { title: "The Celebration", image: "/assets/celebration.jpg" },
],
```

For the large venue image and the opening background, change `palace` in [`lib/assets.ts`](./lib/assets.ts). Use a wide, high-resolution image for the best result.

## 3. Change the royal opening cover

The opening is implemented in [`components/RoyalOpening.tsx`](./components/RoyalOpening.tsx). It has no curtain component.

The replaceable opening assets are listed in [`lib/assets.ts`](./lib/assets.ts):

| Asset | Key |
| --- | --- |
| Door-panel texture | `royalDoorPanel` |
| Wax seal | `emeraldWaxSeal` |
| Hero/venue background | `palace` |
| Hero florals and light beam | `floralLeft`, `floralRight`, `lightRay` |

Add a replacement image under `public/assets/`, then update only the matching asset path in `lib/assets.ts`. The animation logic will stay the same.

## 4. Change the background music and opening sounds

The site currently creates its subtle ambient music and seal/paper effects in [`hooks/useAudioEngine.ts`](./hooks/useAudioEngine.ts). This means no audio file is required.

- Change the ambient musical character by editing the four frequencies in `startAmbient`.
- Change the background music fade by editing `master.gain.setTargetAtTime(...)` in `startAmbient`.
- Change the wax-seal sound in `playSeal`.
- Change the opening-panel sound in `playPaper`.

If you prefer an MP3 instead, place it at `public/audio/wedding-theme.mp3` and replace the generated `startAmbient` implementation in that same file with an `HTMLAudioElement` using `src="/audio/wedding-theme.mp3"`. Keep the `startAmbient` function name so the opening animation continues to work unchanged.

## 5. Change fixed headings or button copy

Most wedding-specific text is in `data/invitation.ts`. The remaining editorial section headings, RSVP labels, and map labels are in:

- [`components/ScrollExperience.tsx`](./components/ScrollExperience.tsx)
- [`components/RSVPCard.tsx`](./components/RSVPCard.tsx)
- [`components/BalconyInvitation.tsx`](./components/BalconyInvitation.tsx)

These files control copy only; avoid changing their class names or animation code unless you are intentionally changing the design.

## 6. Preview and verify

After editing, run:

```bash
npm run dev
```

Before publishing, always run:

```bash
npm run build
```

If the build succeeds, the invitation is ready to deploy.
