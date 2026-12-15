/**
 * English text for every screen. The Greek file must mirror this shape exactly
 * (checked by src/test/i18n.test.ts). Never translate the app name, the club name
 * or the sample participant names.
 */
export const en = {
  tagline: "See who's inside before you head over.",
  pageTitle: (title: string) => `${title} — MesaClub`,
  shell: {
    skip: "Skip to content",
    emblemAlt: "Hrisoclub emblem: Alexander the Great in profile",
    navLabel: "Main",
    languageLabel: "Language",
    nav: {
      here: { short: "Here", label: "Who's here" },
      admin: { short: "Admin", label: "Pilot Admin" },
      consent: { short: "Consent", label: "Consent" },
      setup: { short: "Setup", label: "Setup Checklist" },
      architecture: { short: "Plan", label: "Architecture" },
    },
  },
  demo: {
    pill: "Demo data",
    strong: "Demo data.",
    reset: "Reset sample data",
  },
  system: {
    notFoundTitle: "Page not found",
    notFoundText: "The page you're looking for doesn't exist or has been moved.",
    errorTitle: "This page didn't load",
    errorText: "Something went wrong on our end. You can try again or head back home.",
    tryAgain: "Try again",
    goHome: "Go to Who's here",
  },
  home: {
    title: "Who's at the Club?",
    madeUp: "Made-up names",
    headline: {
      loading: "Checking who is here…",
      stale: "Offline. This may be out of date",
      error: "Could not load who is here",
      nobody: "Nobody is here right now",
      count: (n: number) => (n === 1 ? "1 friend is here now" : `${n} friends are here now`),
    },
    updatedJustNow: "Updated just now.",
    updatedAt: (time: string) => `Last updated ${time}.`,
    whenEmpty: "When a friend arrives, their name will appear here.",
    detailLoading:
      "Asking the club Wi-Fi which enrolled phones are connected. This takes a few seconds.",
    detailStale: (time: string) =>
      `Last successful update: ${time}. The club computer is not answering, so the names below are from then. This page keeps trying by itself. If it stays like this, phone the club before you head over.`,
    detailError:
      "The club computer did not answer, so there is nothing to show yet. Your phone is fine. Try again, or phone the club before you head over.",
    hereNow: "Here now",
    hereAt: (time: string) => `Here at ${time}`,
    retry: "Try again now",
    automatic: "This page updates by itself. There is nothing to press.",
    controls: {
      title: "Demo controls",
      intro:
        "For testing the prototype only. No real tracking is connected. The real page has no buttons: the club Wi-Fi does this automatically.",
      people: "Simulate people",
      withdrawn: (name: string) => `${name} has withdrawn`,
      leaving: (name: string) => `Simulate ${name} leaving`,
      arriving: (name: string) => `Simulate ${name} arriving`,
      everyoneArrives: "Simulate everyone there",
      everyoneLeaves: "Simulate everyone leaving",
      states: "Simulate page states",
      stateLabels: {
        ok: "Show normal",
        loading: "Show loading",
        stale: "Show offline",
        error: "Show error",
      },
    },
    footerBeforeClub: "Demo data: every name is made up, not a real member. Prototype for the",
    footerAfterClub:
      ", Worcester, Massachusetts. This list is produced automatically, not written by a person or an AI. Not published. No member data is collected.",
  },
  admin: {
    title: "Pilot Admin",
    intro:
      "The short list a council volunteer would keep for the pilot: who agreed, whose phone is set up, and who can open the page.",
    banner:
      "Made-up names, not real members. No real tracking is connected, and nothing you do here is saved.",
    doneTitle: "Done",
    restoredTitle: "Restored",
    undo: (name: string) => `Undo: restore ${name}`,
    undone: (name: string) => `Undone. ${name} is restored as before.`,
    dismiss: "Dismiss this message",
    sample: "Sample",
    facts: {
      consent: "Consent",
      phone: "Phone enrolled",
      access: "Page access",
      lastSeen: "Last seen",
    },
    consentStatus: {
      signed: "Signed (written)",
      pending: "Not signed yet",
      withdrawn: "Withdrawn",
    },
    yes: "Yes",
    no: "No",
    active: "Active",
    none: "None",
    hereNow: "Here now",
    noRecord: "No record",
    today: (time: string) => `Today, ${time}`,
    actionLabel: (action: string, name: string) => `${action}: ${name}`,
    actions: {
      revoke: {
        button: "Revoke page access",
        title: (name: string) => `Revoke page access for ${name}?`,
        effect:
          "They will no longer be able to open the Who's at the Club page. Their consent and phone enrollment stay as they are.",
        confirm: (name: string) => `Revoke access for ${name}`,
        done: (name: string) =>
          `Page access is revoked for ${name}. They can no longer open the page.`,
      },
      withdraw: {
        button: "Record withdrawal",
        title: (name: string) => `Record withdrawal for ${name}?`,
        effect:
          "Their phone is taken off the pilot Wi-Fi list, their page access is turned off, their last-seen record is deleted, and their name stops appearing for others.",
        confirm: (name: string) => `Record withdrawal for ${name}`,
        done: (name: string) =>
          `Withdrawal is recorded for ${name}. Their phone and page access are removed and their name no longer appears.`,
      },
      remove: {
        button: "Remove from pilot",
        title: (name: string) => `Remove ${name} from the pilot?`,
        effect:
          "Their whole row is deleted from the pilot list: consent status, phone enrollment, page access and last-seen record.",
        confirm: (name: string) => `Remove ${name}`,
        done: (name: string) => `${name} is removed from the pilot list.`,
      },
    },
    demoNote: "This is a demo: nothing real happens.",
    cancel: "Cancel",
    emptyTitle: "No one is in the pilot list",
    emptyText: "Reset the sample data to bring the made-up names back.",
    note: "\"Last seen\" is for the pilot volunteer only, to check that a phone is working. Participants never see it, and no list of arrivals or departures is kept.",
  },
  consent: {
    title: "Consent",
    intro:
      "Draft wording for the paper form each participant reads and signs. Taking part is a choice. Nobody is added without signing.",
    banner:
      "Draft text for the council to review. No one has signed anything, and this page collects nothing.",
    whatTitle: "What this is",
    whatText:
      "A small group of club friends can open one private page at home and see which of them is at the club right now. That way you do not have to drive by to find out.",
    agreeTitle: "What I agree to",
    agree: [
      "My phone will join a special club Wi-Fi network set up for this pilot.",
      "When my phone is on that Wi-Fi, my first name will show as “Here now” on the private page.",
      "When my phone leaves the Wi-Fi, my name comes off the page a few minutes later.",
      "Only the other people in the pilot, and the council volunteer who runs it, can open the page.",
    ],
    neverTitle: "What will never happen",
    never: [
      "No one is told when I arrive or when I leave. There are no alerts.",
      "No one can see where I am when I am not at the club. There is no map.",
      "Participants cannot see a history of my visits.",
      "No cameras or camera footage are used, and nothing scans video to recognise people.",
      "My club key fob is not checked against this page.",
      "My name here is not connected to my household, dues or membership records.",
      "Nothing is posted to Slack. Slack stays with the council only.",
      "Nothing is sold, shared outside the club, or sent to another company.",
    ],
    knowTitle: "What I should know",
    know: [
      "The Wi-Fi notices my phone, not me. If I leave my phone at the club, the page may say I am there. If my phone is off or at home, the page will not show me.",
      "I do not have to press anything. There is no check-in button.",
      "The pilot volunteer can see when my phone was last noticed, only to fix problems.",
    ],
    changeTitle: "If I change my mind",
    changeText:
      "I can stop at any time, for any reason, by telling the pilot volunteer or any council member, in person or by phone. I do not need to explain.",
    change: [
      "My phone is taken off the pilot Wi-Fi list.",
      "My access to the private page is turned off.",
      "My name stops appearing for everyone else.",
      "The pilot record about my phone is deleted.",
      "Stopping does not affect my membership or my welcome at the club in any way.",
    ],
    signTitle: "Signature (on paper)",
    signText: "I confirm I am 18 years or older. I have read this, or it was read to me, and I choose to take part.",
    signFields: ["Name", "Date of birth", "Signature", "Date", "Age verified by (council member)", "ID type viewed (do not record ID number)", "Explained by (council member)"],
    signNote: "18+ only. Council verifies age before enrollment. Do not copy the ID or record the ID number. The signed paper is kept by the council, separate from this page.",
  },
  setup: {
    title: "Setup Checklist",
    intro:
      "What has to be in place before the real pilot starts. Everything uses equipment the club owns and free software.",
    banner: "Planning list only. Ticks are not saved and nothing here touches the club network.",
    progress: (done: number, total: number) => `${done} of ${total} done`,
    steps: [
      {
        id: "router",
        title: "Inspect the router and access point",
        detail:
          "Write down the make and model and who holds the admin password. Check three things: can it offer a guest or opt-in network, can it give the 5 GHz and 2.4 GHz bands separate names, and does it show a list of connected devices (client list, DHCP list or an API).",
      },
      {
        id: "ssid",
        title: "Choose the designated opt-in Wi-Fi network",
        detail:
          "Either a dedicated guest/opt-in network, or a separate 5 GHz or 2.4 GHz network name on the existing Wi-Fi, used only by pilot phones. Phones on the regular club Wi-Fi are never looked at. A basement-only network name or access point can define the designated area.",
      },
      {
        id: "band",
        title: "Pick the band by walking the building",
        detail:
          "5 GHz stays closer to the access point but may be weak in the basement. 2.4 GHz reaches farther and may pick up people upstairs or outside. Test both where members actually sit before deciding.",
      },
      {
        id: "isolation",
        title: "Isolate the pilot network, then check phones can still be counted",
        detail:
          "Pilot phones should not reach office computers, the cameras or each other. Caveat: guest-network client isolation can also hide phones from a scan. If so, the collector reads the router or access point's client list, DHCP list or API instead.",
      },
      {
        id: "computer",
        title: "Choose the presence collector",
        detail:
          "Kosta Tekelis notes the club already has an always-on HP mini PC behind the TV that relays camera footage. It may be used instead of a Raspberry Pi. A separate small computer (Raspberry Pi or spare PC) is the cleaner security boundary.",
      },
      {
        id: "hp-isolation",
        title: "If the HP mini PC is used, verify it is walled off from the cameras",
        detail:
          "The collector runs under its own limited account with no camera passwords and no camera or admin access, with least privilege. It makes outbound connections only and opens no inbound ports. If any of this cannot be verified, use a separate small computer.",
      },
      {
        id: "software",
        title: "Install NetAlertX or similar free presence software",
        detail:
          "Free, open-source software that lists the devices on a network. No monthly subscription and no cloud account. Turn off alert and notification features. It must not read camera footage or do any AI camera scanning.",
      },
      {
        id: "enroll",
        title: "Enroll each participant's phone",
        detail:
          "Only after the paper consent is signed. With the participant present, join their phone to the pilot Wi-Fi and label that one device with their first name.",
      },
      {
        id: "iphone",
        title: "iPhone: set Private Wi-Fi Address to Fixed",
        detail:
          "On the iPhone open Settings, Wi-Fi, tap the (i) beside the pilot network, then Private Wi-Fi Address, and choose Fixed. Otherwise the phone can look like a new device and drop off the page. On Android, check the network's privacy setting keeps the same address for this network.",
      },
      {
        id: "tests",
        title: "Run the pilot tests",
        detail:
          "Arrive, leave, phone asleep in a pocket for an hour, phone left behind, phone switched off, two people at once, nobody here. Also stand upstairs and outside to see whether the page wrongly says here. Note how many minutes each change takes to show.",
      },
      {
        id: "mockup",
        title: "Compare mockups",
        detail:
          "Alvis may draw up a mockup too. Put it beside this prototype and let the council and a few regulars choose what reads best.",
      },
      {
        id: "council",
        title: "Get council approval",
        detail:
          "The council reviews the consent wording, the security checks, the test notes and who runs the pilot, and votes before any real participant is enrolled.",
      },
    ],
  },
  architecture: {
    title: "Architecture",
    intro:
      "How the real pilot would work, in four steps. None of it is connected in this prototype.",
    banner: "This is a plan. The page you see today runs on sample data only.",
    flowLabel: "How presence reaches the page",
    flow: [
      {
        title: "Participant's phone",
        text: "An enrolled phone in a pocket or on the table. Nothing to open, nothing to press.",
      },
      {
        title: "Designated club Wi-Fi",
        text: "The phone joins the pilot-only network by itself when it is inside the club. This may be a guest/opt-in network or a separate 5 GHz or 2.4 GHz network name.",
      },
      {
        title: "Local presence collector",
        text: "The club's always-on HP mini PC, or a separate Raspberry Pi or small computer, checks which enrolled phones are connected right now. It sends that outward only.",
      },
      {
        title: "Private presence page",
        text: "Participants open one page at home and see first names marked “Here now”.",
      },
    ],
    phoneTitle: "Wi-Fi detects the phone, not the person",
    phoneText:
      "The system only knows that a phone is connected to the club Wi-Fi. It cannot know who is holding it, or whether anyone is. Treat “Here now” as a good hint, not a promise.",
    sections: [
      {
        title: "When the page can say “here” by mistake",
        items: [
          "The phone was left behind at the club.",
          "Someone else brought the participant's phone.",
          "The person just left; the name stays for a few minutes until the system notices.",
          "The phone is upstairs, in the parking lot or next door, still within Wi-Fi reach. This is more likely on 2.4 GHz.",
        ],
      },
      {
        title: "When the page can miss someone who is there",
        items: [
          "The phone is at home, switched off, out of battery or in airplane mode.",
          "Wi-Fi is turned off on the phone, or it joined the regular club Wi-Fi instead.",
          "The phone is asleep and dropped off Wi-Fi to save battery.",
          "The iPhone's Private Wi-Fi Address is not set to Fixed, so it looks like an unknown device.",
          "A new or reset phone that has not been enrolled again.",
          "The club's internet, router or presence collector is down.",
          "Weak 5 GHz signal in the basement drops the phone off the pilot network.",
        ],
      },
      {
        title: "Security boundaries",
        items: [
          "MesaClub must not use camera footage or AI camera scanning. Presence comes from Wi-Fi only.",
          "Key-fob cross-reference is not part of Phase 1.",
          "If the HP mini PC is used, the presence collector is kept apart from camera passwords and camera or admin access.",
          "The collector runs with least privilege: its own limited account, only what it needs.",
          "The collector makes outbound connections only and exposes no inbound ports. Nothing from outside connects into the club.",
          "If that isolation cannot be verified, a separate small computer remains the cleaner security boundary.",
        ],
      },
      {
        title: "Network caveats",
        items: [
          "Guest-network client isolation may block device discovery. The collector may then need the router or access point's API, or its DHCP or client list.",
          "A basement-only network name or access point can define the designated area.",
          "5 GHz is more localized but may have weaker basement coverage.",
          "2.4 GHz reaches farther and may detect people upstairs or outside.",
        ],
      },
      {
        title: "Club input so far",
        items: [
          "Kosta Tekelis: the club already has an always-on HP mini PC behind the TV relaying camera footage. It may replace a Raspberry Pi as the local presence collector.",
          "Kosta Tekelis: a designated guest/opt-in network, or a separate 5 GHz vs 2.4 GHz network name on the existing Wi-Fi, may be possible.",
          "Alvis may draw up a mockup too.",
        ],
      },
      {
        title: "Pilot boundaries",
        items: [
          "Opt-in only, with written consent. Anyone can withdraw and have phone and page access removed.",
          "Automatic through club Wi-Fi. No check-in button.",
          "Current presence only. No alerts, no history for participants.",
          "No map, no location outside the club, no cameras or AI scanning.",
          "Slack stays council-only and separate.",
          "Phase 1 is opt-in Wi-Fi presence only: no AI camera scanning, no AI chat or agent actions, no general member tracking.",
          "The list is produced automatically by the club Wi-Fi. It is never presented as written by a person.",
          "Free software, no monthly subscription.",
        ],
      },
      {
        title: "What is stored, and where",
        items: [
          "Participant: a pilot ID, first name and initials. Nothing else, and no link to household or dues records.",
          "Enrollment (volunteer only): consent status, phone enrolled, page access, last seen.",
          "Presence: the list of pilot IDs here right now and the time it was last checked.",
          "Phone hardware addresses stay on the presence collector at the club and are never sent to the page.",
        ],
      },
      {
        title: "Next steps to connect the real thing",
        items: [
          "Council approves the consent wording and the checklist.",
          "The presence collector sends one small, password-protected update outward: who is here now. Nothing connects into the club.",
          "This page swaps its sample data for those updates and refreshes every minute or so.",
          "A private sign-in is added so only participants can open the page.",
          "The demo label and demo controls are removed.",
        ],
      },
    ],
  },
};

export type Messages = typeof en;
