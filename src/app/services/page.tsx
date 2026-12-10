import type { Metadata } from "next";
import { site } from "@/lib/data";
import { Gamepad2, ShoppingBag, Wrench } from "lucide-react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Page, PageHeader, SectionHead } from "@/components/Page";
import { T } from "@/components/ui";

export const metadata: Metadata = {
  title: `Console sales & service in ${site.city} | ${site.store}`,
  description: `Buy and repair PlayStation and other game consoles and controllers in ${site.city} at ${site.store}, part of ${site.name}.`,
  alternates: { canonical: "/services" },
};

const offers = [
  { icon: ShoppingBag, t: { en: "Sales", ta: "விற்பனை" }, b: { en: "Consoles, controllers, games and accessories.", ta: "கன்சோல்கள், கன்ட்ரோலர்கள், கேம்கள், உதிரிபாகங்கள்." } },
  { icon: Wrench, t: { en: "Service & repair", ta: "சர்வீஸ் & பழுது நீக்கம்" }, b: { en: "Diagnosis and repair for all game consoles.", ta: "அனைத்து கேம் கன்சோல்களுக்கும் சோதனை, பழுது நீக்கம்." } },
  { icon: Gamepad2, t: { en: "Controllers", ta: "கன்ட்ரோலர்கள்" }, b: { en: "Controller repairs and replacements.", ta: "கன்ட்ரோலர் பழுது நீக்கம், மாற்று." } },
];

export default function ServicesPage() {
  return (
    <Page>
      <PageHeader
        eyebrow={{ en: site.store, ta: site.store }}
        title={{ en: <>Sales & <em>service.</em></>, ta: <>விற்பனை & <em>சர்வீஸ்.</em></> }}
        lead={{ en: "All game consoles — sold and serviced by the same people who run the lounge.", ta: "அனைத்து கேம் கன்சோல்களும் — லவுஞ்ச் நடத்தும் அதே குழுவால் விற்பனை, சர்வீஸ்." }}
      />
      <section className="section page-body" aria-labelledby="svc-title">
        <div className="container">
          <h2 id="svc-title" className="sr-only">What we do</h2>
          <div className="tri-grid">
            {offers.map(({ icon: Icon, t, b }, i) => (
              <div key={i} className="card info-card reveal" style={{ "--d": `${i * 80}ms` } as React.CSSProperties}>
                <Icon size={26} color="var(--blue)" aria-hidden />
                <h3 className="display"><T {...t} /></h3>
                <p><T {...b} /></p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section page-body" aria-labelledby="svc-form-title">
        <div className="container narrow">
          <SectionHead id="svc-form-title" title={{ en: "Get a quote", ta: "விலை அறியுங்கள்" }} lead={{ en: "Describe the console and the problem — we'll reply on WhatsApp.", ta: "கன்சோலையும் பிரச்சினையையும் சொல்லுங்கள் — வாட்ஸ்அப்பில் பதிலளிப்போம்." }} />
          <EnquiryForm
            subject="Sales & service enquiry"
            submit={{ en: "Send on WhatsApp", ta: "வாட்ஸ்அப்பில் அனுப்பு" }}
            fields={[
              { name: "name", type: "text", label: { en: "Your name", ta: "உங்கள் பெயர்" }, required: true },
              { name: "phone", type: "tel", label: { en: "Phone", ta: "தொலைபேசி" }, required: true },
              { name: "type", type: "select", label: { en: "I want to", ta: "எனக்கு வேண்டியது" }, required: true, options: [{ en: "Repair a console", ta: "கன்சோல் பழுது நீக்க" }, { en: "Repair a controller", ta: "கன்ட்ரோலர் பழுது நீக்க" }, { en: "Buy", ta: "வாங்க" }, { en: "Something else", ta: "வேறு ஏதாவது" }] },
              { name: "device", type: "text", label: { en: "Console / device", ta: "கன்சோல் / சாதனம்" }, placeholder: { en: "e.g. PS4 Slim, DualSense", ta: "உ.தா. PS4 Slim, DualSense" } },
              { name: "issue", type: "textarea", label: { en: "Details", ta: "விவரங்கள்" }, placeholder: { en: "What's wrong, or what you're looking for", ta: "என்ன பிரச்சினை, அல்லது என்ன தேவை" } },
            ]}
          />
        </div>
      </section>
    </Page>
  );
}
