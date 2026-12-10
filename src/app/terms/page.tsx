import type { Metadata } from "next";
import { site } from "@/lib/data";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: `Terms — ${site.name}` };

export default function Terms() {
  return (
    <LegalPage
      title={{ en: "Terms of use", ta: "பயன்பாட்டு விதிமுறைகள்" }}
      sections={[
        {
          h: { en: "Bookings", ta: "புக்கிங்" },
          items: [
            { en: "Stations are booked in 1-hour slots between 7 AM and 11 PM.", ta: "ஸ்டேஷன்கள் காலை 7 முதல் இரவு 11 வரை 1 மணி நேர ஸ்லாட்டுகளாக புக் செய்யப்படும்." },
            { en: "Please arrive 10 minutes before your slot. Late arrival does not extend the slot.", ta: "உங்கள் ஸ்லாட்டுக்கு 10 நிமிடம் முன்னதாக வாருங்கள். தாமதமாக வந்தால் நேரம் நீட்டிக்கப்படாது." },
            { en: "Prices are per station per hour unless stated otherwise.", ta: "வேறு குறிப்பிடாவிட்டால், விலை ஒரு ஸ்டேஷனுக்கு ஒரு மணி நேரத்துக்கு." },
          ],
        },
        {
          h: { en: "At the lounge", ta: "லவுஞ்சில்" },
          items: [
            { en: "Handle consoles and controllers with care. Damage caused by misuse may be charged.", ta: "கன்சோல்களையும் கன்ட்ரோலர்களையும் கவனமாகக் கையாளுங்கள். தவறான பயன்பாட்டால் ஏற்படும் சேதத்துக்கு கட்டணம் வசூலிக்கப்படலாம்." },
            { en: "Staff may end a session for abusive behaviour, without refund.", ta: "தவறான நடத்தைக்கு ஊழியர்கள் அமர்வை பணம் திருப்பமின்றி முடிக்கலாம்." },
          ],
        },
        {
          h: { en: "Tournaments", ta: "போட்டிகள்" },
          items: [
            { en: "Each event's rules are published with the event. Staff decisions on disputes are final.", ta: "ஒவ்வொரு போட்டியின் விதிகளும் அதனுடன் வெளியிடப்படும். சர்ச்சைகளில் ஊழியர்களின் முடிவே இறுதி." },
          ],
        },
      ]}
    />
  );
}
