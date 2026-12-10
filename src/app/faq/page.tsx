import Link from "next/link";
import type { Metadata } from "next";
import { ChevronDown, MessageCircle } from "lucide-react";
import { Page, PageHeader } from "@/components/Page";
import { T } from "@/components/ui";
import { faq, site } from "@/lib/data";

export const metadata: Metadata = {
  title: `FAQ — prices, booking, tournaments | ${site.name} ${site.city}`,
  description: `Answers about prices, booking, opening hours, multiplayer, tournaments, parties, console repair and cancellations at ${site.name}, ${site.city}.`,
  alternates: { canonical: "/faq" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q.en, acceptedAnswer: { "@type": "Answer", text: f.a.en } })),
};

export default function FaqPage() {
  return (
    <Page>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader
        eyebrow={{ en: "Help", ta: "உதவி" }}
        title={{ en: <>Questions, <em>answered.</em></>, ta: <>கேள்விகளுக்கு <em>பதில்கள்.</em></> }}
      />
      <section className="section page-body" aria-label="Frequently asked questions">
        <div className="container narrow">
          <div className="faq">
            {faq.map((f, i) => (
              <details key={i} className="card faq-item reveal" open={i === 0}>
                <summary>
                  <span><T {...f.q} /></span>
                  <ChevronDown size={20} aria-hidden className="faq-chev" />
                </summary>
                <p><T {...f.a} /></p>
              </details>
            ))}
          </div>
          <div className="card faq-more reveal">
            <p><T en="Still have a question?" ta="இன்னும் கேள்வி உள்ளதா?" /></p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a href={site.whatsapp} className="btn btn-cta"><MessageCircle size={17} aria-hidden /> <T en="Ask on WhatsApp" ta="வாட்ஸ்அப்பில் கேளுங்கள்" /></a>
              <Link href="/contact" className="btn btn-ghost"><T en="Contact" ta="தொடர்பு" /></Link>
            </div>
          </div>
        </div>
      </section>
    </Page>
  );
}
