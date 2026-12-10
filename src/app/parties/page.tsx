import type { Metadata } from "next";
import { site } from "@/lib/data";
import { Cake, Gamepad2, Trophy, Users } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Page, PageHeader, SectionHead } from "@/components/Page";
import { T } from "@/components/ui";

export const metadata: Metadata = {
  title: `Birthday parties & group bookings | ${site.name} ${site.city}`,
  description: `Host a gaming birthday party or group session at ${site.name}, ${site.city}: multiple PS5 stations, snacks and your own mini-tournament.`,
  alternates: { canonical: "/parties" },
};

const why = [
  { icon: Users, t: { en: "Stations for the whole squad", ta: "முழுக் குழுவுக்கும் ஸ்டேஷன்கள்" }, b: { en: "Reserve several stations side by side.", ta: "அருகருகே பல ஸ்டேஷன்களை ஒதுக்குங்கள்." } },
  { icon: Trophy, t: { en: "Your own mini-tournament", ta: "உங்கள் சொந்த மினி-போட்டி" }, b: { en: "We set up a FIFA or WWE bracket for the group.", ta: "குழுவுக்கு FIFA அல்லது WWE போட்டி அமைத்துத் தருவோம்." } },
  { icon: Cake, t: { en: "Snacks & cake space", ta: "ஸ்நாக்ஸ் & கேக்" }, b: { en: "Add snacks, bring the cake, we'll make room.", ta: "ஸ்நாக்ஸ் சேர்க்கலாம், கேக் கொண்டு வரலாம்." } },
  { icon: Gamepad2, t: { en: "Any game in the library", ta: "தொகுப்பின் எந்த கேமும்" }, b: { en: "Pick from 460+ titles across four consoles.", ta: "நான்கு கன்சோல்களில் 460+ கேம்கள்." } },
];

export default function PartiesPage() {
  return (
    <Page>
      <PageHeader
        eyebrow={{ en: "Parties & groups", ta: "பார்ட்டிகள் & குழுக்கள்" }}
        title={{ en: <>Level up your <em>birthday.</em></>, ta: <>உங்கள் <em>பிறந்தநாளை</em> லெவல் அப் செய்யுங்கள்.</> }}
        lead={{ en: "Tell us the date and group size — we'll plan the stations, the bracket and the rest.", ta: "தேதியும் குழு அளவும் சொல்லுங்கள் — ஸ்டேஷன்கள், போட்டி, மற்றவை எல்லாம் நாங்கள் திட்டமிடுவோம்." }}
      />
      <section className="section page-body" aria-labelledby="why-title">
        <div className="container">
          <h2 id="why-title" className="sr-only">What you get</h2>
          <div className="quad-grid">
            {why.map(({ icon: Icon, t, b }, i) => (
              <div key={i} className="card info-card reveal" style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
                <Icon size={26} color="var(--yellow)" aria-hidden />
                <h3 className="display"><T {...t} /></h3>
                <p><T {...b} /></p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section page-body" aria-labelledby="party-form-title">
        <div className="container narrow">
          <SectionHead id="party-form-title" title={{ en: "Plan your party", ta: "பார்ட்டியைத் திட்டமிடுங்கள்" }} lead={{ en: "We'll reply on WhatsApp with availability and a quote.", ta: "இருப்பு மற்றும் விலையுடன் வாட்ஸ்அப்பில் பதிலளிப்போம்." }} />
          <EnquiryForm
            subject="Party / group booking enquiry"
            submit={{ en: "Send on WhatsApp", ta: "வாட்ஸ்அப்பில் அனுப்பு" }}
            fields={[
              { name: "name", type: "text", label: { en: "Your name", ta: "உங்கள் பெயர்" }, required: true },
              { name: "phone", type: "tel", label: { en: "Phone", ta: "தொலைபேசி" }, required: true },
              { name: "date", type: "date", label: { en: "Date", ta: "தேதி" }, required: true },
              { name: "size", type: "number", label: { en: "Group size", ta: "குழு அளவு" }, min: 2, max: 40, required: true },
              { name: "occasion", type: "select", label: { en: "Occasion", ta: "நிகழ்வு" }, options: [{ en: "Birthday", ta: "பிறந்தநாள்" }, { en: "Friends' meet-up", ta: "நண்பர்கள் சந்திப்பு" }, { en: "Office / college group", ta: "அலுவலகம் / கல்லூரி குழு" }, { en: "Other", ta: "மற்றவை" }] },
              { name: "notes", type: "textarea", label: { en: "Anything else?", ta: "வேறு ஏதாவது?" }, placeholder: { en: "Preferred games, time, snacks…", ta: "விருப்பமான கேம்கள், நேரம், ஸ்நாக்ஸ்…" } },
            ]}
          />
        </div>
      </section>
    </Page>
  );
}
