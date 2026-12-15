# MesaClub UX

*See who's inside before you head over.*

Prototype for the Cultural Center Hrisohorafiton Alexander the Great, Worcester, Massachusetts.
Sample data only. Not published.

## 1. UX rules

1. **Answer first.** The first screen immediately shows who is here now, the last-updated time
   and the demo/live status. No marketing hero, no small talk, no check-in button.
2. **Clear states.** Every state has specific words:
   - Normal: "Updated just now." during the first minute after a reading, then "Last
     updated <time>."
   - Loading: "Checking who is here…" with what is being asked.
   - Nobody here: "Nobody is here right now."
   - Stale/offline: says it may be out of date, shows the last successful update, labels each
     name "Here at <time>" instead of "Here now", and gives the next step (it keeps trying;
     phone the club) plus "Try again now".
   - Error: plain explanation ("the club computer did not answer… your phone is fine") and
     "Try again now". No names are shown.
   - Demo data / made-up names label is always visible on every screen.
   - On a 320x640 phone the status card and the first name fit above the bottom bar.
3. **Confirmation cards.** Removing a participant, revoking page access and recording a
   withdrawal each need a confirmation that names the exact person and action. The confirm
   button names the action ("Remove Val Tomessa"), never "OK". Cancel is always there. After
   confirming, a result card says what happened and, in the demo, offers "Undo: restore <name>".
4. **Accessibility.** Target WCAG 2.2 AA. Large type (18px base), touch targets of 56px or
   more, strong contrast, a descriptive label on every control, no icon-only button without a
   name, semantic headings in reading order, one main landmark, a skip link, visible focus.
   Presence is never colour alone: it is always paired with the words "Here now". Respect
   larger text, reduced motion, reduced transparency and increased contrast settings.
5. **Adaptive layout.** Mobile first. No fixed widths and no horizontal scrolling on small
   phones, large phones, tablets or foldables. Navigation is at the bottom within thumb reach
   on phones and moves to the side from 768px. State survives resize and rotation.
6. **Disclosure and trust.** Demo data and sample names are labeled. The list is automatic
   and is never presented as written by a person. Phase 1 is opt-in Wi-Fi presence only: no AI
   camera scanning, no AI chat or agent actions, no alerts, no map, no location history, no
   general member tracking.
7. **Motion and translucency.** Subtle state transitions only. No scroll-driven or decorative
   animation, nothing that delays the answer. No glassy cards: surfaces are solid navy, white,
   pale gray and gold. The only see-through layer is the dark backdrop behind a confirmation,
   which becomes solid when the phone asks for reduced transparency.
8. **Keep this file current**, including the tracker in section 4.
9. **Bilingual.** Every screen works fully in English and Greek.
   - Toggle: "EN | ΕΛ" sits in the top bar on every screen, on one row with the emblem
     and the MesaClub wordmark down to 320px wide. Each button is at least 44px tall and wide,
     is named in its own language ("English", "Ελληνικά"), and the selected one is gold,
     underlined and announced as pressed.
   - Default language: English, unless the browser language is Greek.
   - Persistence: the choice is remembered on the device and restored after a reload. A saved
     choice always wins over the browser language.
   - Everything is translated: screens, demo controls, loading/empty/offline/error states,
     confirmations, result and undo messages, buttons, navigation, footer, accessibility
     labels and the browser-tab title. Never translated: MesaClub, Cultural Center
     Hrisohorafiton Alexander the Great, and the sample names Pete Sadoros, Jim Bookis and
     Val Tomessa.
   - Greek is written as natural spoken Greek, not word for word. Fixed wordings: tagline
     "Δες ποιος είναι μέσα πριν πας"; Who's here "Ποιος είναι εδώ"; Here now "Εδώ τώρα";
     Updated just now "Μόλις ενημερώθηκε"; "Δοκιμαστικά δεδομένα. Ψεύτικα ονόματα, όχι
     πραγματικά μέλη."
   - Times and dates follow the selected language (4:32 PM / 4:32 μ.μ.), and the page's
     language is marked as Greek for screen readers when Greek is selected.
   - New text is always added in both languages at the same time.

## 2. Visual identity

Modelled on hrisoclub.com.

| Element | Treatment |
| --- | --- |
| Royal blue `#0E47A1` | Headlines, primary buttons, avatars |
| Navy (darker royal blue) | Top bar and navigation, solid |
| Bright gold `#FACC15` | Demo banner and pill, "Here now" pill, active nav item, secondary button, line accents |
| Pale gray `#F3F4F6` | Page background |
| White | Rounded cards with a soft shadow |
| Dark gray / ink | Body text |
| Type | System sans-serif, bold navy headlines, regular gray subheadings, no decorative serif, no remote fonts |
| Buttons | Pill-shaped, navy or gold, full width on phones |
| Emblem | The club's gold line-art Alexander the Great profile on royal blue (`public/hrisoclub-icon.svg`), in the top bar and as the home-screen icon. Never a generic or generated substitute. |
| Dark look | Follows the phone or computer setting automatically (no switch in the app). Dark ink page, dark navy cards, navy bars, the same gold; headlines and buttons become light royal blue with dark text. Solid surfaces, same contrast target. |
| Not used | Gradients, glass/blur, stock imagery, dense tables, tiny text |

The demo starts and resets with Pete Sadoros, Jim Bookis, and Val Tomessa present.
The other fictional participants remain available in the demo toggles; Maria A. and Costas V. are consent examples in the roster.

## 3. Real-user testing checklist

For older club regulars, on their own phones, one person at a time, at the club or at home.
The tester watches and does not help unless the person is stuck for 30 seconds. Use the demo
controls beforehand to set each state; do not hand the person the demo controls.

Before starting
- [ ] Explain it is a demo with made-up names and that nothing about them is recorded.
- [ ] Note phone model, text-size setting, and whether they wear reading glasses.
- [ ] Open the page for them once; then let them hold the phone the way they normally do.

Who's at the Club? (participant)
- [ ] Within 5 seconds, can they say who is at the club, without scrolling?
- [ ] Can they say when it was last updated?
- [ ] Do they understand the names are made up (demo)?
- [ ] With nobody here: do they understand nobody is there, not that the page is broken?
- [ ] Offline state: do they notice it may be out of date, and say what they would do next?
- [ ] Error state: do they find and press "Try again now" without help?
- [ ] Do they look for a button to "check in"? (They should not need one; note any confusion.)
- [ ] One-handed: can they scroll and press with the thumb of the hand holding the phone?
- [ ] Can they read every word at arm's length, indoors and near a window?
- [ ] With the phone's text size at its largest: is anything cut off or overlapping?
- [ ] Turn the phone sideways and back: is the same information still there?

Consent
- [ ] After reading (or hearing) it, can they say in their own words what is shared and what is not?
- [ ] Can they say how to stop taking part?

Pilot Admin (council volunteer)
- [ ] Can they tell who has consented, whose phone is enrolled and who has page access?
- [ ] Record a withdrawal: do they read the confirmation and name the person before confirming?
- [ ] Do they find Cancel? Do they find Undo afterwards?

Setup Checklist and Architecture (council / technical volunteer)
- [ ] Can they tick steps with a thumb and read the count?
- [ ] Can they explain "Wi-Fi detects the phone, not the person" back to you?

Greek review checklist (a fluent Greek speaker from the club, ideally one older regular and
one council member, with the toggle on ΕΛ)
- [ ] Does every screen read like something a club member would say, not like a translation?
- [ ] Is the informal singular ("Δες", "Δοκίμασε ξανά") the right tone for older regulars, or should it be the polite plural?
- [ ] Are these word choices right: «Σύλλογος» for the club, «πιλοτικό» for the pilot, «συναίνεση» for consent, «δηλωμένο κινητό» for an enrolled phone, «υπολογιστής παρουσίας» for the presence collector, «αποχώρηση» for withdrawal?
- [ ] Bottom-bar short labels: Εδώ, Λίστα, Όροι, Βήματα, Σχέδιο. Is «Όροι» clear enough for the Consent screen? (The full word «Συναίνεση» does not fit the bottom bar on phones.)
- [ ] Names stay in Latin letters, so sentences use «ο/η» and «τον/την» (for example «Να αφαιρεθεί ο/η Val Tomessa από το πιλοτικό;»). Acceptable, or reword?
- [ ] Technical terms kept in English beside the Greek (access point, client isolation, key fob, DHCP, API, Private Wi-Fi Address / Fixed): are the Greek iPhone setting names correct on a phone set to Greek?
- [ ] Consent text: is it accurate and complete compared with the English, line by line? The council must approve both versions.
- [ ] Times read correctly (π.μ. / μ.μ.) and nothing shows a doubled full stop.
- [ ] Switch language on each screen, mid-task (for example with a confirmation open or a result showing): nothing is lost and nothing stays in the other language.
- [ ] Close and reopen the page: is the chosen language still selected?
- [ ] With the phone set to Greek and no earlier choice: does the page open in Greek?
- [ ] Largest text size in Greek: is anything cut off, especially the top bar and bottom bar?

Assistive settings (tester, on one iPhone and one Android phone)
- [ ] VoiceOver / TalkBack: every control is announced with a meaningful name; status changes are read out.
- [ ] Reduce Motion on: nothing spins or slides.
- [ ] Increase Contrast and Reduce Transparency on: everything is still readable.
- [ ] Browser zoom 200%: no sideways scrolling.

After each session, write every problem into the tracker below. "Blocking" means the person
could not finish the task, or misread who is at the club.

## 4. Blocking issues per flow (target: 0)

Last reviewed in the lab build (automated checks at 320, 360, 390, 430 and 820px wide, in English and Greek). No sessions with
real club members have been run yet.

| Flow | Blocking issues | Open non-blocking notes |
| --- | --- | --- |
| See who is here (normal, nobody here) | 0 | Full sample names wrap to two lines on small phones |
| Loading / offline / error and retry | 0 | Real retry timing unknown until the club computer is connected |
| Record withdrawal / revoke access / remove, with undo | 0 | Undo is demo-only; the real pilot needs a restore procedure |
| Read consent and withdrawal text | 0 | Wording is a draft pending council review; long page on small phones |
| Setup Checklist | 0 | Ticks are not saved between visits |
| Architecture | 0 | None |
| Navigation and layout (phone, tablet, rotation) | 0 | Bottom-bar labels shrink slightly below 360px wide |
| Language toggle (EN / ΕΛ), default and persistence | 0 | Greek wording not yet reviewed by a fluent speaker; first paint is English for a moment before a saved Greek choice applies; link-preview title and home-screen app description stay English |
| Light and dark look (follows device setting) | 0 | Checked in the lab only, not on real phones; on a 320x640 phone the first name shows but its "Here now" label is partly under the bottom bar |
| Add to home screen | 0 | Not yet tried on a real iPhone or Android phone |

Not yet verified by a person: the Greek wording, screen readers on real devices, largest system text size on
iOS/Android, outdoor readability, and all of section 3.
