# MesaClub UX

*See who's inside before you head over.*

Prototype for the Cultural Center Hrisohorafiton Alexander the Great, Worcester, Massachusetts.
Sample data only. Not published.

## 1. UX rules

1. **Answer first.** The first screen immediately shows who is here now, the last-updated time
   and the demo/live status. No marketing hero, no small talk, no check-in button.
2. **Clear states.** Every state has specific words:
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
| Not used | Gradients, glass/blur, stock imagery, dense tables, tiny text |

Sample names: Pete Sadoros, Jim Bookis, Val Tomessa (plus Maria A. and Costas V. in the roster).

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

Assistive settings (tester, on one iPhone and one Android phone)
- [ ] VoiceOver / TalkBack: every control is announced with a meaningful name; status changes are read out.
- [ ] Reduce Motion on: nothing spins or slides.
- [ ] Increase Contrast and Reduce Transparency on: everything is still readable.
- [ ] Browser zoom 200%: no sideways scrolling.

After each session, write every problem into the tracker below. "Blocking" means the person
could not finish the task, or misread who is at the club.

## 4. Blocking issues per flow (target: 0)

Last reviewed in the lab build (automated checks at 320, 430 and 820px wide). No sessions with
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
| Add to home screen | 0 | Not yet tried on a real iPhone or Android phone |

Not yet verified by a person: screen readers on real devices, largest system text size on
iOS/Android, outdoor readability, and all of section 3.
