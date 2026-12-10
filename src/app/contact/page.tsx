import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";
import { Page, PageHeader, SectionHead } from "@/components/Page";
import { Visit } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Contact & directions | KarthiPlayZone, Bharathiyar Rd, Karaikal",
  description: "Find KarthiPlayZone on the 2nd floor, 8/9 Bharathiyar Rd, Karaikal. Open daily 9 AM–11 PM. Call, WhatsApp or get directions.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Page>
      <PageHeader
        eyebrow={{ en: "Contact", ta: "தொடர்பு" }}
        title={{ en: <>Come <em>play.</em></>, ta: <>விளையாட <em>வாருங்கள்.</em></> }}
        lead={{ en: "2nd floor, Bharathiyar Road, Karaikal. Open every day.", ta: "2வது மாடி, பாரதியார் சாலை, காரைக்கால். தினமும் திறந்திருக்கும்." }}
      />
      <div className="page-body">
        <Visit />
      </div>
      <section className="section page-body" style={{ paddingTop: 0 }} aria-labelledby="msg-title">
        <div className="container narrow">
          <SectionHead id="msg-title" title={{ en: "Send us a message", ta: "எங்களுக்கு செய்தி அனுப்புங்கள்" }} />
          <EnquiryForm
            subject="Website enquiry"
            submit={{ en: "Send on WhatsApp", ta: "வாட்ஸ்அப்பில் அனுப்பு" }}
            fields={[
              { name: "name", type: "text", label: { en: "Your name", ta: "உங்கள் பெயர்" }, required: true },
              { name: "phone", type: "tel", label: { en: "Phone", ta: "தொலைபேசி" } },
              { name: "message", type: "textarea", label: { en: "Message", ta: "செய்தி" }, required: true },
            ]}
          />
        </div>
      </section>
    </Page>
  );
}
