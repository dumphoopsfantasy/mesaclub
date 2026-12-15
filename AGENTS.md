<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Screens read presence only through `PresenceSource` (`src/lib/presence/source.ts`) via `usePilotState()`; never import sample data into a route. Why: the demo source will be replaced by an authenticated feed pushed outbound by the club presence collector (no inbound ports at the club).
- Pilot rules (who may be shown, withdrawal) live as pure functions in `src/lib/presence/rules.ts` with tests in `src/test/presence-rules.test.ts`. Why: they encode consent boundaries and must stay verifiable.
- `Participant` holds only pilot id, display name (first name in the real pilot) and initials; never add or join household, dues or membership fields. Why: identity must stay separate from club records.
- Demo-only actions go through `demoControls` (null when a real source is connected); never add a real check-in action. Why: presence is automatic via Wi-Fi only.
- No remote fonts, analytics, tracking or third-party requests; fonts are system stacks in `src/styles.css`. Why: no external data collection.
- Colors come from tokens in `src/styles.css` (royal blue `primary`, darker `navy` for bars, `gold`, pale gray `background`, white cards with `shadow-card`); no gradients; sans-serif only; base font size is 18px and `text-xs`/`text-sm` are avoided. Why: matches hrisoclub.com and stays legible for older users.
- App name and club name are the constants in `src/components/club/ui.tsx` and are never translated; the tagline is in the i18n dictionaries. Why: one place to rebrand.
- All user-visible text, including aria labels, lives in `src/lib/i18n/en.ts` and `el.ts` (same shape, enforced by `src/test/i18n.test.ts`) and is read with `useT()`; never write a sentence inline in a route or component. Dates and times are formatted with the `locale` from `useT()`. Why: every screen must work in English and Greek.
- The language store (`src/lib/i18n/language.ts`) renders English on the server and applies the saved or browser language on the client via `useSyncExternalStore`; `AppShell` sets `<html lang>` and `Page` sets `document.title`. Route `head()` metadata stays English. Why: avoids hydration mismatches without a cookie.
- Top bar and bottom navigation are `AppShell`, rendered once in `src/routes/__root.tsx`; routes render `<Page>` only and must fit 320px wide without horizontal scroll (stack, never tables). Why: phone-first, one-handed use with iPhone safe areas.
- Home-screen support is manifest-only (`public/manifest.webmanifest`); no service worker. Why: offline was not requested and workers break previews.
- The club emblem is `public/hrisoclub-icon.svg` via `CLUB_ICON_SRC`; never swap in a generic or generated icon. Why: it is the club's own mark.
- Shared page frame and controls live in `src/components/club/ui.tsx`. Why: one place for large-type, large-target styling.
- `UX.md` is the source of truth for UX rules, visual identity and the usability issue tracker; update its tracker when a flow changes. Why: blocking issues per flow must stay at zero.
- The home screen answers first: status card (demo label, who is here, last updated) then names; no hero or intro above it. Why: the answer must be visible without scrolling.
- Every presence status (`loading | ok | stale | error`) has specific text; names are chosen by `shownParticipants()` and stale names are labeled with their time, never "Here now". Why: an out-of-date list must not look current.
- Pilot Admin actions (`revoke`, `withdraw`, `remove`) go through the one confirmation dialog in `src/routes/admin.tsx`: the title and confirm button name the person and action, Cancel is always present, and a result card with demo undo follows. Why: no destructive action by accident.
- One `<main>` lives in `AppShell`; routes never render their own. Surfaces are solid (no backdrop blur or see-through cards); the only alpha is the dialog `--overlay`. Preference media queries (contrast, transparency, motion) live in `src/styles.css`. Why: WCAG 2.2 AA and readability.
- Dark mode follows the device via `prefers-color-scheme` only: dark tokens live in a media query in `src/styles.css`, the `dark:` variant maps to that query, and there is no `.dark` class or in-app theme switch. Why: the user asked for system light/dark, and one source avoids hydration flashes.
- Anything on a navy surface (bars, navy cards) carries the `on-navy` class so headings and focus rings take the surface text colour. Why: base headings are `primary`, which is unreadable on navy.
