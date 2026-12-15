# MesaClub (prototype)

*See who's inside before you head over.*

Mobile-first prototype of an opt-in Wi-Fi presence pilot for the Cultural Center
Hrisohorafiton "Alexander the Great" in Worcester, Massachusetts. A small group of older
club regulars open one private page and see which participating members are at the club
right now.

**Sample data only. No real tracking is connected. Do not publish or deploy.**

## Pilot boundaries

- Opt-in only, with written consent. Participants can withdraw and have phone and page access removed.
- Automated through club Wi-Fi. No check-in button.
- Current presence only. No arrival/departure alerts, and no history shown to participants.
- No map, no location outside the club, no cameras, no camera footage and no AI camera scanning.
- Slack remains council-only and separate.
- Free software, no monthly subscription for the real pilot.
- Phase 1 is opt-in Wi-Fi presence only: no AI chat or agent actions and no general member
  tracking. The list is automatic and is never presented as written by a person.
- No real member data, authentication, analytics, tracking pixels, remote fonts or other
  external requests in this prototype.

## Club input (Kosta Tekelis)

- The club already has an always-on HP mini PC behind the TV relaying camera footage. It may
  replace a Raspberry Pi as the local presence collector.
- A designated guest/opt-in network, or a separate 5 GHz vs 2.4 GHz SSID on the existing
  Wi-Fi, may be possible.
- Alvis may draw up a mockup too.

## Security boundaries

- MesaClub must not use AI camera scanning or camera footage.
- Key-fob cross-reference is not Phase 1.
- If the HP mini PC is used, the presence collector is isolated from camera credentials and
  admin access, runs with least privilege, makes outbound connections only and exposes no
  inbound ports.
- A separate small computer remains the cleaner security boundary if that isolation cannot be
  verified.

## Network caveats

- Guest-network client isolation may block device discovery, so router/access-point API or
  DHCP/client-list access may be needed.
- A basement-only SSID/access point can define the designated area.
- 5 GHz is more localized but may have weaker basement coverage; 2.4 GHz reaches farther and
  may detect people upstairs or outside.

## Club icon

`public/hrisoclub-icon.svg` is the club's Alexander the Great emblem (gold line-art profile
facing right on royal blue `#0D47A1`, thin gold border), copied from the emblem published at
`https://hrisoclub.com/favicon.svg`. It is used in the top bar, as the browser icon
(`public/favicon.svg`) and for the home-screen icons (`public/hrisoclub-icon-192.png`,
`hrisoclub-icon-512.png`, `hrisoclub-icon-maskable-512.png`, `apple-touch-icon.png`).

If the council wants the original JPG instead, upload it and regenerate those files from it;
the header reads the path from `CLUB_ICON_SRC` in `src/components/club/ui.tsx`.

## Mobile and home screen

Phone-first: navy top bar, bottom navigation within thumb reach, iPhone safe-area padding,
18px base type and 56px+ touch targets. `public/manifest.webmanifest` lets a phone add
MesaClub to the home screen. There is no service worker and no offline mode.

## UX rules

`UX.md` holds the UX rules, the visual identity, the real-user testing checklist for older
club regulars, and the per-flow tracker of blocking usability/accessibility issues (target:
zero). Read it before changing any screen.

## Screens

| Path | Screen |
| --- | --- |
| `/` | Who's at the Club? (participant screen, with demo controls) |
| `/admin` | Pilot Admin (mock roster, withdraw/remove) |
| `/consent` | Consent and withdrawal text (draft for council review) |
| `/setup` | Setup Checklist |
| `/architecture` | Architecture, false-present/false-absent cases, boundaries |

## Sample names

All names are fictional and labeled as demo data in the app: Pete Sadoros, Jim Bookis and Val
Tomessa (the three with demo controls), plus Maria A. and Costas V. in the roster. Jim Bookis
is a nod to *tsimbouki* and Val Tomessa to *val' to mesa* ("put it inside"), fitting MesaClub.
Never replace them with real member names in this prototype.

## Data model (`src/lib/presence/types.ts`)

- `Participant` — `id`, `displayName` (first name in the real pilot), `initials`. The only identity the page knows. It must
  never carry or link to household, dues or membership records.
- `Enrollment` — admin-only: `consent` (`signed | pending | withdrawn`), `phoneEnrolled`,
  `pageAccess`, `lastSeenAt` (troubleshooting only, never shown to participants).
- `PresenceSnapshot` — `status` (`loading | ok | stale | error`), `presentIds`, `updatedAt`
  (last successful reading), `source` (`demo | club-computer`).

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
2. The presence collector (HP mini PC or a separate Raspberry Pi/small computer, running
   NetAlertX or similar) pushes a `PresenceSnapshot` for enrolled pilot IDs only to one
   authenticated endpoint of this app. Outbound only: the club exposes no inbound ports.
3. Add a `club-computer` implementation of `PresenceSource` that reads those snapshots through
   a server function (keeping credentials on the server), and export it from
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

## Languages (English and Greek)

- An "EN | Ελληνικά" toggle is in the top bar on every screen.
- Default is English unless the browser language is Greek. The choice is kept on the device
  (browser storage key `mesaclub.language`) and restored after a reload.
- All text lives in `src/lib/i18n/en.ts` and `src/lib/i18n/el.ts`. The two files must have the
  same shape; `src/test/i18n.test.ts` fails if a Greek entry is missing or left in English.
- Not translated: MesaClub, the club name, and the sample names Pete Sadoros, Jim Bookis and
  Val Tomessa.
- Times and dates use the selected language (`en-US` / `el-GR`), and `<html lang>` and the
  browser-tab title follow it.
- The Greek has not yet been reviewed by a fluent speaker. See the Greek review checklist in
  `UX.md`.
