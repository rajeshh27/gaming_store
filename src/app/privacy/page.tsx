import type { Metadata } from "next";
import { site } from "@/lib/data";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: `Privacy — ${site.name}` };

export default function Privacy() {
  return (
    <LegalPage
      title={{ en: "Privacy policy", ta: "தனியுரிமைக் கொள்கை" }}
      sections={[
        {
          h: { en: "What we collect", ta: "நாங்கள் சேகரிப்பவை" },
          items: [
            { en: "Your name, phone (WhatsApp) number and email when you book or register for a tournament.", ta: "நீங்கள் புக் செய்யும்போது அல்லது போட்டிக்குப் பதிவு செய்யும்போது உங்கள் பெயர், தொலைபேசி (வாட்ஸ்அப்) எண் மற்றும் மின்னஞ்சல்." },
            { en: "Booking details: game, station, date, time and amount paid.", ta: "புக்கிங் விவரங்கள்: கேம், ஸ்டேஷன், தேதி, நேரம் மற்றும் செலுத்திய தொகை." },
          ],
        },
        {
          h: { en: "How we use it", ta: "எப்படிப் பயன்படுத்துகிறோம்" },
          items: [
            { en: "To confirm bookings, send tickets and reminders, and run tournaments and leaderboards.", ta: "புக்கிங்கை உறுதிசெய்ய, டிக்கெட் மற்றும் நினைவூட்டல்கள் அனுப்ப, போட்டிகள் மற்றும் தரவரிசைகளை நடத்த." },
            { en: "Leaderboards show only your display name and stats — never your phone or email.", ta: "தரவரிசையில் உங்கள் பெயரும் புள்ளிவிவரங்களும் மட்டுமே காட்டப்படும் — தொலைபேசி அல்லது மின்னஞ்சல் ஒருபோதும் இல்லை." },
            { en: "We do not sell your data. Online payments are processed by Razorpay; we never see your card details.", ta: "உங்கள் தரவை நாங்கள் விற்பதில்லை. ஆன்லைன் கட்டணங்களை Razorpay கையாளுகிறது; உங்கள் கார்டு விவரங்களை நாங்கள் பார்ப்பதில்லை." },
          ],
        },
        {
          h: { en: "Your choices", ta: "உங்கள் விருப்பங்கள்" },
          items: [
            { en: "Ask us on WhatsApp or by email to see or delete your data.", ta: "உங்கள் தரவைப் பார்க்க அல்லது நீக்க வாட்ஸ்அப் அல்லது மின்னஞ்சலில் கேளுங்கள்." },
          ],
        },
      ]}
    />
  );
}
