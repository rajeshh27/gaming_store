import type { Metadata } from "next";
import { site } from "@/lib/data";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: `Refunds & cancellation — ${site.name}` };

// Proposed default from the implementation plan (§0, Q5). Must be approved by the owner.
export default function Refunds() {
  return (
    <LegalPage
      title={{ en: "Refunds & cancellation", ta: "பணம் திருப்பம் & ரத்து" }}
      sections={[
        {
          h: { en: "Cancelling a booking", ta: "புக்கிங்கை ரத்து செய்தல்" },
          items: [
            { en: "24 hours or more before your slot: full refund.", ta: "ஸ்லாட்டுக்கு 24 மணி நேரம் அல்லது அதற்கு முன்: முழு பணம் திருப்பம்." },
            { en: "6 to 24 hours before: 50% refund.", ta: "6 முதல் 24 மணி நேரத்துக்கு முன்: 50% பணம் திருப்பம்." },
            { en: "Less than 6 hours before, or no-show: no refund.", ta: "6 மணி நேரத்துக்குக் குறைவாக, அல்லது வராவிட்டால்: பணம் திருப்பம் இல்லை." },
          ],
        },
        {
          h: { en: "If we cancel", ta: "நாங்கள் ரத்து செய்தால்" },
          items: [
            { en: "If a station is unavailable because of a fault or power cut, you get a full refund or a free reschedule.", ta: "பழுது அல்லது மின்தடையால் ஸ்டேஷன் கிடைக்காவிட்டால், முழு பணம் திருப்பம் அல்லது இலவச மறுஅட்டவணை." },
          ],
        },
        {
          h: { en: "How refunds are paid", ta: "பணம் எப்படித் திருப்பப்படும்" },
          items: [
            { en: "Online payments are refunded to the original method within 5–7 working days.", ta: "ஆன்லைன் கட்டணங்கள் 5–7 வேலை நாட்களுக்குள் அதே முறைக்குத் திருப்பப்படும்." },
          ],
        },
      ]}
    />
  );
}
