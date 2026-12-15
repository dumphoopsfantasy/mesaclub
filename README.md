# Hrisoclub Presence (prototype)

Mobile-first prototype of an opt-in Wi-Fi presence pilot for the Cultural Center
Hrisohorafiton "Alexander the Great" in Worcester, Massachusetts. A small group of older
club regulars open one private page and see which participating members are at the club
right now.

**Sample data only. No real tracking is connected. Do not publish or deploy.**

## Pilot boundaries

- Opt-in only, with written consent. Participants can withdraw and have phone and page access removed.
- Automated through club Wi-Fi. No check-in button.
- Current presence only. No arrival/departure alerts, and no history shown to participants.
- No map, no location outside the club, no cameras.
- Slack remains council-only and separate.
- Free software, no monthly subscription for the real pilot.
- No real member data, authentication, analytics, tracking pixels, remote fonts or other
  external requests in this prototype.

## Screens

| Path | Screen |
| --- | --- |
| `/` | Who's at the Club? (participant screen, with demo controls) |
| `/admin` | Pilot Admin (mock roster, withdraw/remove) |
| `/consent` | Consent and withdrawal text (draft for council review) |
| `/setup` | Setup Checklist |
| `/architecture` | Architecture, false-present/false-absent cases, boundaries |

## Data model (`src/lib/presence/types.ts`)

- `Participant` — `id`, `firstName`, `initials`. The only identity the page knows. It must
  never carry or link to household, dues or membership records.
- `Enrollment` — admin-only: `consent` (`signed | pending | withdrawn`), `phoneEnrolled`,
  `pageAccess`, `lastSeenAt` (troubleshooting only, never shown to participants).
- `PresenceSnapshot` — `presentIds`, `updatedAt`, `source` (`demo | club-computer`).

Phone MAC addresses are not part of this model; in the real pilot they stay on the presence
computer, which maps them to pilot IDs before anything leaves the club.

## Code layout

- `src/lib/presence/rules.ts` — pure pilot rules (who may be shown, withdrawal). Tested in
  `src/test/presence-rules.test.ts`.
- `src/lib/presence/source.ts` — `PresenceSource`, the single seam the screens read from.
- `src/lib/presence/demo-source.ts` + `sample-data.ts` — in-memory sample implementation.
- `src/lib/presence/index.ts` — chooses the source and exposes `usePilotState()`.

## Next integration steps

1. Council approves the consent text and setup checklist.
2. Presence computer (Raspberry Pi + NetAlertX or similar) exposes one authenticated,
   read-only endpoint returning a `PresenceSnapshot` for enrolled pilot IDs only.
3. Add a `club-computer` implementation of `PresenceSource` that polls that endpoint through
   a server function (keeping its credential on the server), and export it from
   `src/lib/presence/index.ts`. Set `demoControls` to `null` to hide all demo controls.
4. Add sign-in so only participants reach `/` and only the pilot volunteer reaches `/admin`.
5. Move the roster (enrollments) to storage kept apart from household/dues records.
6. Remove the "Demo data" labels.

---

# Built with Lovable

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Open your project in the [Lovable editor](https://lovable.dev) and keep building.

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: connect the project to GitHub and every change made in Lovable is committed straight to your repository.
- **Full ownership**: this code is yours. Push to your repository and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Built with

- TanStack Start
- TypeScript
- React
- Tailwind CSS
