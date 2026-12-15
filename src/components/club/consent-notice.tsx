import { BulletList, Section } from "@/components/club/ui";
import { useT } from "@/lib/i18n";

const copy = {
  en: {
    title: "Full consent and privacy notice",
    intro:
      "Draft for council review. This draft is not legal advice. The club should have a Massachusetts attorney or its insurer review it before the pilot begins.",
    sections: [
      {
        title: "What MesaClub is",
        text: "MesaClub is a voluntary pilot for adult club members. It helps participating members see whether other participating members are currently at the club before they head over. It works only when a participating member's phone joins the designated MesaClub Wi-Fi network at the club. When the phone is seen on that network, MesaClub may show the member's name as “Here now” to approved MesaClub viewers.",
      },
      {
        title: "What MesaClub collects",
        intro: "With your written consent, the club may collect and use:",
        items: [
          "Your name as you want it shown in MesaClub.",
          "A device identifier for the phone you enroll, such as the Wi-Fi address your phone presents to the designated MesaClub network.",
          "Current presence status: whether your enrolled phone is currently seen on the designated MesaClub Wi-Fi network.",
          "The time MesaClub last updated the presence page.",
          "Your consent and withdrawal records.",
        ],
      },
      {
        title: "What MesaClub does not do",
        items: [
          "Track GPS location or track you outside the club.",
          "Use cameras, facial recognition, AI scanning, or audio recording to determine presence.",
          "Show alerts when you arrive or leave.",
          "Show a map of where you are inside the club.",
          "Keep an arrival/departure history for display or reporting.",
          "Sell, rent, or share presence information for advertising.",
          "Display people who have not opted in.",
        ],
      },
      {
        title: "Who can see it",
        text: "Only approved MesaClub pilot viewers may see the presence page. Access is private and may be revoked by the club. The club will not make the live presence page public. Approved viewers will see participating members' names and current “Here now” status. They will not see device identifiers.",
      },
      {
        title: "Retention and security",
        text: "MesaClub is designed to show current presence only. The club will minimize technical logs, restrict access to them, and purge routine presence/device logs on a short cycle set by the Technology Director and approved by council. Consent and withdrawal records may be kept while you participate and for a reasonable period afterward to prove consent status. The club will use reasonable safeguards, including limited administrator access, private viewer access, separation from camera credentials/admin access, outbound-only presence collection where feasible, and removal of access when a participant withdraws or a viewer is no longer approved.",
      },
      {
        title: "Limits",
        text: "No system is perfect. A phone left at the club may make it appear that you are present. A phone that is off, not joined to the designated network, or using a changed private Wi-Fi address may make it appear that you are not present.",
      },
      {
        title: "Age verification: 18 and older only",
        text: "MesaClub is for adults 18 years or older only. Before enrollment, a council representative verifies age from the signed form date of birth and by viewing a government-issued ID or other reliable proof of age. The club records only that age was verified, who verified it, and the ID type viewed. The club does not copy the ID and does not record the ID number. If age cannot be verified, the person is not enrolled.",
      },
      {
        title: "Voluntary participation and withdrawal",
        text: "Participation is voluntary and adults-only. Do not enroll a minor's phone. You may withdraw at any time by contacting the MesaClub contact named on the signed form. After withdrawal, the club will remove your enrolled device and stop showing your name in MesaClub. Withdrawal does not affect your club membership, dues, voting rights, or access to club programs.",
      },
      {
        title: "Changes",
        text: "If MesaClub materially changes what it collects, who can see it, or how long information is kept, the club will provide a revised notice and obtain new consent before applying the change to you.",
      },
    ],
  },
  el: {
    title: "Πλήρης συγκατάθεση και ειδοποίηση απορρήτου",
    intro:
      "Πρόχειρο για έλεγχο από το συμβούλιο. Αυτό το πρόχειρο δεν αποτελεί νομική συμβουλή. Ο σύλλογος πρέπει να το ελέγξει με δικηγόρο της Μασαχουσέτης ή με τον ασφαλιστή του πριν ξεκινήσει το πιλοτικό πρόγραμμα.",
    sections: [
      {
        title: "Τι είναι το MesaClub",
        text: "Το MesaClub είναι ένα εθελοντικό πιλοτικό πρόγραμμα για ενήλικα μέλη του συλλόγου. Βοηθά τα συμμετέχοντα μέλη να βλέπουν αν άλλα συμμετέχοντα μέλη βρίσκονται ήδη στον σύλλογο πριν πάνε εκεί. Λειτουργεί μόνο όταν το τηλέφωνο ενός συμμετέχοντος μέλους συνδέεται στο ειδικό δίκτυο Wi-Fi MesaClub στον σύλλογο. Όταν το τηλέφωνο φαίνεται σε αυτό το δίκτυο, το MesaClub μπορεί να δείχνει το όνομα του μέλους ως «Εδώ τώρα» σε εγκεκριμένους χρήστες.",
      },
      {
        title: "Τι συλλέγει το MesaClub",
        intro: "Με τη γραπτή συγκατάθεσή σας, ο σύλλογος μπορεί να συλλέγει και να χρησιμοποιεί:",
        items: [
          "Το όνομά σας όπως θέλετε να εμφανίζεται στο MesaClub.",
          "Ένα αναγνωριστικό συσκευής για το τηλέφωνο που δηλώνετε, όπως τη διεύθυνση Wi-Fi που παρουσιάζει το τηλέφωνό σας στο ειδικό δίκτυο MesaClub.",
          "Τρέχουσα κατάσταση παρουσίας: αν το δηλωμένο τηλέφωνό σας φαίνεται αυτή τη στιγμή στο ειδικό δίκτυο Wi-Fi MesaClub.",
          "Την ώρα που το MesaClub ενημέρωσε τελευταία φορά τη σελίδα παρουσίας.",
          "Τα αρχεία συγκατάθεσης και απόσυρσής σας.",
        ],
      },
      {
        title: "Τι δεν κάνει το MesaClub",
        items: [
          "Δεν παρακολουθεί τοποθεσία GPS και δεν σας παρακολουθεί εκτός συλλόγου.",
          "Δεν χρησιμοποιεί κάμερες, αναγνώριση προσώπου, σάρωση με τεχνητή νοημοσύνη ή ηχογράφηση για να καθορίσει παρουσία.",
          "Δεν στέλνει ειδοποιήσεις όταν φτάνετε ή φεύγετε.",
          "Δεν δείχνει χάρτη με το πού βρίσκεστε μέσα στον σύλλογο.",
          "Δεν κρατά ιστορικό άφιξης/αναχώρησης για εμφάνιση ή αναφορές.",
          "Δεν πουλά, νοικιάζει ή μοιράζεται πληροφορίες παρουσίας για διαφήμιση.",
          "Δεν εμφανίζει άτομα που δεν έχουν δώσει συγκατάθεση.",
        ],
      },
      {
        title: "Ποιος μπορεί να το δει",
        text: "Μόνο εγκεκριμένοι χρήστες του πιλοτικού προγράμματος MesaClub μπορούν να δουν τη σελίδα παρουσίας. Η πρόσβαση είναι ιδιωτική και μπορεί να ανακληθεί από τον σύλλογο. Ο σύλλογος δεν θα κάνει δημόσια τη ζωντανή σελίδα παρουσίας. Οι εγκεκριμένοι χρήστες θα βλέπουν τα ονόματα των συμμετεχόντων μελών και την τρέχουσα κατάσταση «Εδώ τώρα». Δεν θα βλέπουν αναγνωριστικά συσκευών.",
      },
      {
        title: "Διατήρηση και ασφάλεια",
        text: "Το MesaClub είναι σχεδιασμένο να δείχνει μόνο τρέχουσα παρουσία. Ο σύλλογος θα περιορίζει τα τεχνικά αρχεία, θα περιορίζει την πρόσβαση σε αυτά και θα διαγράφει τα συνήθη αρχεία παρουσίας/συσκευών σε σύντομο κύκλο που θα ορίσει ο Διευθυντής Τεχνολογίας και θα εγκρίνει το συμβούλιο. Τα αρχεία συγκατάθεσης και απόσυρσης μπορούν να διατηρούνται όσο συμμετέχετε και για εύλογο διάστημα μετά, για να αποδεικνύεται η κατάσταση συγκατάθεσης. Ο σύλλογος θα χρησιμοποιεί εύλογα μέτρα προστασίας, όπως περιορισμένη πρόσβαση διαχειριστών, ιδιωτική πρόσβαση χρηστών, διαχωρισμό από κωδικούς/πρόσβαση διαχείρισης καμερών, συλλογή παρουσίας μόνο προς τα έξω όπου είναι εφικτό, και αφαίρεση πρόσβασης όταν συμμετέχων αποσύρεται ή χρήστης δεν είναι πλέον εγκεκριμένος.",
      },
      {
        title: "Όρια",
        text: "Κανένα σύστημα δεν είναι τέλειο. Ένα τηλέφωνο που μένει στον σύλλογο μπορεί να κάνει να φαίνεται ότι είστε παρόντες. Ένα τηλέφωνο που είναι κλειστό, δεν έχει συνδεθεί στο ειδικό δίκτυο ή χρησιμοποιεί αλλαγμένη ιδιωτική διεύθυνση Wi-Fi μπορεί να κάνει να φαίνεται ότι δεν είστε παρόντες.",
      },
      {
        title: "Επαλήθευση ηλικίας: μόνο 18 ετών και άνω",
        text: "Το MesaClub είναι μόνο για ενήλικες 18 ετών και άνω. Πριν τη δήλωση, εκπρόσωπος του συμβουλίου επαληθεύει την ηλικία από την ημερομηνία γέννησης στην υπογεγραμμένη φόρμα και βλέποντας κρατική ταυτότητα ή άλλη αξιόπιστη απόδειξη ηλικίας. Ο σύλλογος καταγράφει μόνο ότι επαληθεύτηκε η ηλικία, ποιος την επαλήθευσε και το είδος ταυτότητας που είδαν. Ο σύλλογος δεν αντιγράφει την ταυτότητα και δεν καταγράφει τον αριθμό της. Αν η ηλικία δεν μπορεί να επαληθευτεί, το άτομο δεν δηλώνεται.",
      },
      {
        title: "Εθελοντική συμμετοχή και απόσυρση",
        text: "Η συμμετοχή είναι εθελοντική και μόνο για ενήλικες. Μην δηλώνετε τηλέφωνο ανηλίκου. Μπορείτε να αποσυρθείτε οποτεδήποτε επικοινωνώντας με τον υπεύθυνο MesaClub που αναφέρεται στην υπογεγραμμένη φόρμα. Μετά την απόσυρση, ο σύλλογος θα αφαιρέσει τη δηλωμένη συσκευή σας και θα σταματήσει να δείχνει το όνομά σας στο MesaClub. Η απόσυρση δεν επηρεάζει τη συμμετοχή σας στον σύλλογο, τις συνδρομές, τα δικαιώματα ψήφου ή την πρόσβαση σε προγράμματα του συλλόγου.",
      },
      {
        title: "Αλλαγές",
        text: "Αν το MesaClub αλλάξει ουσιαστικά τι συλλέγει, ποιος μπορεί να το δει ή πόσο διατηρούνται οι πληροφορίες, ο σύλλογος θα δώσει αναθεωρημένη ειδοποίηση και θα ζητήσει νέα συγκατάθεση πριν εφαρμόσει την αλλαγή σε εσάς.",
      },
    ],
  },
} as const;

export function ConsentNotice() {
  const { lang } = useT();
  const notice = copy[lang];

  return (
    <>
      <Section title={notice.title}>
        <p>{notice.intro}</p>
      </Section>
      {notice.sections.map((section) => (
        <Section key={section.title} title={section.title}>
          {"intro" in section && section.intro ? <p>{section.intro}</p> : null}
          {"text" in section && section.text ? <p>{section.text}</p> : null}
          {"items" in section && section.items ? <BulletList items={section.items} /> : null}
        </Section>
      ))}
    </>
  );
}
