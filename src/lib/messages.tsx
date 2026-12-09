// Every user-facing string, in English and Tamil, in one place.
// Game titles, genres, station names and the postal address stay in English on purpose.
// Tamil copy must be reviewed by a native speaker before launch.
import type { ReactNode } from "react";
import { totalGames } from "./data";

export type Msg = { en: ReactNode; ta: ReactNode };

/** Tamil time-of-day label for an hour 0–23, e.g. 21 → "இரவு 9". */
export function hourTa(h: number) {
  const n = ((h + 11) % 12) + 1;
  const part = h < 12 ? "காலை" : h < 16 ? "மதியம்" : h < 19 ? "மாலை" : "இரவு";
  return `${part} ${n}`;
}
export function hourEn(h: number) {
  return `${((h + 11) % 12) + 1} ${h < 12 || h === 24 ? "AM" : "PM"}`;
}

export const m = {
  nav: {
    home: { en: "Home", ta: "முகப்பு" },
    games: { en: "Games", ta: "கேம்கள்" },
    pricing: { en: "Pricing", ta: "கட்டணம்" },
    tournaments: { en: "Tournaments", ta: "போட்டிகள்" },
    ranks: { en: "Ranks", ta: "தரவரிசை" },
    about: { en: "About", ta: "எங்களைப் பற்றி" },
    events: { en: "Events", ta: "போட்டி" },
    book: { en: "Book", ta: "புக்" },
  },
  cta: {
    bookSlot: { en: "Book a slot", ta: "ஸ்லாட் புக் செய்" },
    exploreGames: { en: "Explore games", ta: "கேம்களைப் பாருங்கள்" },
    whatsapp: { en: "WhatsApp", ta: "வாட்ஸ்அப்" },
    call: { en: "Call us", ta: "அழைக்கவும்" },
    directions: { en: "Directions", ta: "வழி காட்டு" },
  },
  ticker: [
    { b: { en: "GTA VI is live", ta: "GTA VI வந்துவிட்டது" }, t: { en: "₹100/hr streak offer on 10 PS5 stations", ta: "10 PS5 ஸ்டேஷன்களில் ₹100/மணி சலுகை" } },
    { b: { en: "Tournaments", ta: "போட்டிகள்" }, t: { en: "WWE & FIFA leagues — trophy + Wall of Fame", ta: "WWE & FIFA லீக் — கோப்பை + புகழ் சுவர்" } },
    { b: { en: `${totalGames}+ games`, ta: `${totalGames}+ கேம்கள்` }, t: { en: "PS2 to PS5, one roof in Karaikal", ta: "PS2 முதல் PS5 வரை, காரைக்காலில் ஒரே இடத்தில்" } },
    { b: { en: "Parties", ta: "பார்ட்டிகள்" }, t: { en: "Birthday & group bookings — ask on WhatsApp", ta: "பிறந்தநாள் & குழு புக்கிங் — வாட்ஸ்அப்பில் கேளுங்கள்" } },
  ],
  hero: {
    eyebrow: { en: "The next level of play", ta: "விளையாட்டின் அடுத்த நிலை" },
    title: { en: "Feel the Game", ta: "கேமை உணருங்கள்" },
    capL: { en: "Since 2003", ta: "2003 முதல்" },
    capR: { en: "10 PS5 stations", ta: "10 PS5 ஸ்டேஷன்கள்" },
    offerChip: { en: "Live offer", ta: "நேரடி சலுகை" },
    offerTitle: { en: "GTA VI at ₹100/hr", ta: "GTA VI ₹100/மணி" },
    offerBody: { en: "Play in a row, save ₹100 every hour", ta: "தொடர்ந்து விளையாடினால் மணிக்கு ₹100 சேமிப்பு" },
    tourChip: { en: "Tournaments", ta: "போட்டிகள்" },
    tourTitle: { en: "WWE · FIFA leagues", ta: "WWE · FIFA லீக்" },
    tourBody: { en: "Win the trophy + Wall of Fame", ta: "கோப்பை + புகழ் சுவர் வெல்லுங்கள்" },
    footL: { en: "Play without limits · Karaikal", ta: "எல்லையில்லா விளையாட்டு · காரைக்கால்" },
    footR: { en: `Snacks · Comfy seats · ${totalGames}+ games`, ta: `ஸ்நாக்ஸ் · வசதியான இருக்கைகள் · ${totalGames}+ கேம்கள்` },
  },
  live: {
    free: (n: number): Msg => ({ en: `of ${n} stations free right now`, ta: `${n} ஸ்டேஷன்களில் இப்போது காலி` }),
    sample: { en: "Sample data", ta: "மாதிரி தரவு" },
    sampleNote: { en: "Preview only — live availability connects with online booking.", ta: "முன்னோட்டம் மட்டும் — ஆன்லைன் புக்கிங்குடன் நேரடி நிலை இணைக்கப்படும்." },
    seeStations: { en: "See stations", ta: "ஸ்டேஷன்கள்" },
    openNow: (close: number): Msg => ({ en: `Open now · closes ${hourEn(close)}`, ta: `இப்போது திறந்துள்ளது · ${hourTa(close)} மணிக்கு மூடப்படும்` }),
    closed: (open: number): Msg => ({ en: `Closed · opens ${hourEn(open)}`, ta: `மூடப்பட்டுள்ளது · ${hourTa(open)} மணிக்கு திறக்கும்` }),
  },
  stage: {
    eyebrow: { en: "Pick your game", ta: "உங்கள் கேமைத் தேர்ந்தெடுங்கள்" },
    sub: (n: number): Msg => ({ en: `${n} games · PS2 → PS5`, ta: `${n} கேம்கள் · PS2 → PS5` }),
    all: { en: "All", ta: "எல்லாம்" },
    premium: { en: "Premium", ta: "பிரீமியம்" },
    newArrival: { en: "New arrival", ta: "புதிய வரவு" },
    popular: { en: "Popular at KPZ", ta: "KPZ-ல் பிரபலம்" },
    perHour: (p: number): Msg => ({ en: `₹${p}/hr`, ta: `₹${p}/மணி` }),
    players: (p: string): Msg => ({ en: `${p} ${p === "1" ? "player" : "players"}`, ta: `${p} வீரர்` }),
    slots: { en: "1-hour slots", ta: "1 மணி நேர ஸ்லாட்" },
    pause: { en: "Pause", ta: "நிறுத்து" },
    play: { en: "Play", ta: "இயக்கு" },
  },
  offers: {
    eyebrow: { en: "Power-up offers", ta: "பவர்-அப் சலுகைகள்" },
    title: { en: <>Simple prices.<br /><em>Serious</em> savings.</>, ta: <>எளிய விலை.<br /><em>பெரிய</em> சேமிப்பு.</> },
    lead: {
      en: "No hidden charges. Book your hours, pay at the counter or online, and play.",
      ta: "மறைமுகக் கட்டணம் இல்லை. நேரத்தை புக் செய்து, கவுண்டரில் அல்லது ஆன்லைனில் செலுத்தி விளையாடுங்கள்.",
    },
    cards: [
      { chip: { en: "Everyday", ta: "தினமும்" }, title: { en: "₹100 / hour", ta: "₹100 / மணி" }, body: { en: "Standard rate on almost every game, on every console.", ta: "எல்லா கன்சோல்களிலும் பெரும்பாலான கேம்களுக்கு நிலையான கட்டணம்." } },
      { chip: { en: "PS5", ta: "PS5" }, title: { en: "Premium PS5 titles", ta: "பிரீமியம் PS5 கேம்கள்" }, body: { en: "GTA VI and Forza Horizon 5 at ₹200/hr. Streak discounts apply.", ta: "GTA VI, Forza Horizon 5 — ₹200/மணி. தொடர் தள்ளுபடி உண்டு." } },
      { chip: { en: "Compete", ta: "போட்டியிடுங்கள்" }, title: { en: "Tournament entry from ₹140", ta: "போட்டி நுழைவு ₹140 முதல்" }, body: { en: "Per team, plus a small per-match fee. Trophy for the winner.", ta: "ஒரு அணிக்கு, கூடவே சிறிய போட்டிக் கட்டணம். வெற்றியாளருக்கு கோப்பை." } },
    ],
  },
  calc: {
    chip: { en: "Streak bonus · GTA VI", ta: "தொடர் போனஸ் · GTA VI" },
    title: { en: "Play longer, pay less.", ta: "அதிகம் விளையாடுங்கள், குறைவாக செலுத்துங்கள்." },
    lead: { en: "Pick hours in a row. Every consecutive hour gets ₹100 off.", ta: "தொடர்ச்சியான ஒவ்வொரு மணி நேரத்துக்கும் ₹100 தள்ளுபடி." },
    hoursLabel: { en: "Hours in a row", ta: "தொடர் மணி நேரங்கள்" },
    regular: { en: "Regular", ta: "வழக்கமான விலை" },
    save: { en: "You save", ta: "சேமிப்பு" },
    pay: { en: "You pay", ta: "செலுத்துவது" },
    book: (h: number, pay: number): Msg => ({ en: `Book ${h} hour${h > 1 ? "s" : ""} · ₹${pay}`, ta: `${h} மணி நேரம் புக் செய் · ₹${pay}` }),
  },
  arc: {
    eyebrow: { en: "Now playing at KPZ", ta: "KPZ-ல் இப்போது விளையாடப்படுபவை" },
    title: (n: ReactNode): Msg => ({ en: <>{n}+ games.<br /><em>One</em> controller.</>, ta: <>{n}+ கேம்கள்.<br /><em>ஒரே</em> கன்ட்ரோலர்.</> }),
    lead: { en: "From PS2 classics to day-one PS5 releases. New titles land every month.", ta: "PS2 கிளாசிக்ஸ் முதல் புதிய PS5 வெளியீடுகள் வரை. ஒவ்வொரு மாதமும் புதிய கேம்கள்." },
  },
  stations: {
    eyebrow: { en: "Our stations", ta: "எங்கள் ஸ்டேஷன்கள்" },
    title: { en: <>Pick your <em>zone.</em></>, ta: <>உங்கள் <em>ஜோனைத்</em> தேர்ந்தெடுங்கள்.</> },
    lead: { en: "Ten themed PS5 stations, each with its own name and vibe.", ta: "பத்து தீம் PS5 ஸ்டேஷன்கள், ஒவ்வொன்றுக்கும் தனிப் பெயர், தனி ஸ்டைல்." },
    free: { en: "Free now", ta: "இப்போது காலி" },
    playing: (h: number): Msg => ({ en: `Playing · free at ${hourEn(h)}`, ta: `விளையாட்டில் · ${hourTa(h)} மணிக்கு காலி` }),
    booked: (h: number): Msg => ({ en: `Booked from ${hourEn(h)}`, ta: `${hourTa(h)} முதல் புக் ஆகியுள்ளது` }),
  },
  stats: {
    since: { en: "serving gamers since", ta: "முதல் கேமர்களுக்கு சேவை" },
    games: { en: "games in the library", ta: "கேம்கள் எங்களிடம்" },
    stations: { en: "PS5 stations", ta: "PS5 ஸ்டேஷன்கள்" },
    gens: { en: "console generations", ta: "கன்சோல் தலைமுறைகள்" },
  },
  tour: {
    eyebrow: { en: "Tournaments", ta: "போட்டிகள்" },
    title: { en: <>Enter the <em>arena.</em></>, ta: <><em>களத்தில்</em> இறங்குங்கள்.</> },
    lead: {
      en: "FIFA 1v1 leagues and WWE SmackDown tag-team battles. Register, play home and away, climb to the grand final.",
      ta: "FIFA 1v1 லீக் மற்றும் WWE SmackDown டேக்-டீம் மோதல்கள். பதிவு செய்து, ஹோம் & அவே விளையாடி, இறுதிப் போட்டிக்கு முன்னேறுங்கள்.",
    },
    entry: { en: "₹260 entry", ta: "₹260 நுழைவு" },
    players: { en: "14 players", ta: "14 வீரர்கள்" },
    next: { en: "Next season opens soon", ta: "அடுத்த சீசன் விரைவில்" },
    body: {
      en: "Home-and-away league, top 4 go to the semi-finals and grand final. Winner takes the trophy and a permanent spot on the Wall of Fame.",
      ta: "ஹோம் & அவே லீக்; முதல் 4 பேர் அரையிறுதிக்கு, பின் இறுதிப் போட்டி. வெற்றியாளருக்கு கோப்பையும் புகழ் சுவரில் நிரந்தர இடமும்.",
    },
    seed: (n: number): Msg => ({ en: `Seed ${n}`, ta: `சீட் ${n}` }),
    semi: { en: "Semi-final", ta: "அரையிறுதி" },
    final: { en: "🏆 Grand final", ta: "🏆 இறுதிப் போட்டி" },
    notify: { en: "Notify me on WhatsApp", ta: "வாட்ஸ்அப்பில் தெரிவியுங்கள்" },
    ranks: { en: "Team ranks", ta: "அணி தரவரிசை" },
    wins: (n: number): Msg => ({ en: `${n} wins`, ta: `${n} வெற்றிகள்` }),
    rankedBy: { en: "Ranked by total tournament wins", ta: "மொத்த போட்டி வெற்றிகளின் அடிப்படையில்" },
  },
  party: {
    chip: { en: "Parties & groups", ta: "பார்ட்டிகள் & குழுக்கள்" },
    title: { en: "Level up your birthday.", ta: "உங்கள் பிறந்தநாளை லெவல் அப் செய்யுங்கள்." },
    lead: {
      en: "Book multiple stations for your squad, add snacks, and run your own mini-tournament. Tell us the date and group size — we'll plan the rest.",
      ta: "உங்கள் குழுவுக்குப் பல ஸ்டேஷன்கள் புக் செய்து, ஸ்நாக்ஸ் சேர்த்து, உங்கள் சொந்த மினி-போட்டி நடத்துங்கள். தேதியும் குழு அளவும் சொல்லுங்கள் — மீதியை நாங்கள் பார்த்துக்கொள்கிறோம்.",
    },
    plan: { en: "Plan on WhatsApp", ta: "வாட்ஸ்அப்பில் திட்டமிடுங்கள்" },
  },
  gallery: {
    eyebrow: { en: "Inside KPZ", ta: "KPZ உள்ளே" },
    title: { en: <>Real lounge. <em>Real</em> squads.</>, ta: <>உண்மையான அரங்கம். <em>உண்மையான</em> குழுக்கள்.</> },
    lead: { en: "No stock photos — this is the floor in Karaikal on a busy night.", ta: "ஸ்டாக் புகைப்படங்கள் இல்லை — இது காரைக்காலில் ஒரு பரபரப்பான இரவு." },
  },
  visit: {
    storefront: { en: "Look for this building — we're on the 2nd floor.", ta: "இந்தக் கட்டடத்தைத் தேடுங்கள் — நாங்கள் 2வது மாடியில்." },
    eyebrow: { en: "Visit us", ta: "எங்களை சந்திக்க" },
    title: { en: <>Karaikal&apos;s home of <em>play</em>, since 2003.</>, ta: <>2003 முதல் காரைக்காலின் <em>விளையாட்டு</em> இல்லம்.</> },
    hours: { en: "Mon–Sun · 9:00 AM – 11:00 PM", ta: "திங்கள்–ஞாயிறு · காலை 9 – இரவு 11" },
    slots: { en: "Bookable slots 7 AM – 11 PM", ta: "புக் செய்யக்கூடிய நேரம் காலை 7 – இரவு 11" },
    map: { en: "Map to KarthiPlayZone", ta: "KarthiPlayZone வரைபடம்" },
  },
  footer: {
    blurb: {
      en: "Console gaming lounge in Karaikal since 2003. PS5 stations, tournaments, parties — plus all game consoles sales & service.",
      ta: "2003 முதல் காரைக்காலில் கன்சோல் கேமிங் லவுஞ்ச். PS5 ஸ்டேஷன்கள், போட்டிகள், பார்ட்டிகள் — கூடவே அனைத்து கேம் கன்சோல் விற்பனை & சர்வீஸ்.",
    },
    play: { en: "Play", ta: "விளையாடு" },
    community: { en: "Community", ta: "சமூகம்" },
    help: { en: "Help", ta: "உதவி" },
    pricing: { en: "Pricing & offers", ta: "கட்டணம் & சலுகைகள்" },
    stations: { en: "Stations", ta: "ஸ்டேஷன்கள்" },
    contact: { en: "Contact", ta: "தொடர்பு" },
    terms: { en: "Terms", ta: "விதிமுறைகள்" },
    privacy: { en: "Privacy", ta: "தனியுரிமை" },
    refunds: { en: "Refunds & cancellation", ta: "பணம் திருப்பம் & ரத்து" },
    tm: { en: "Game titles are trademarks of their respective owners.", ta: "கேம் பெயர்கள் அவற்றின் உரிமையாளர்களின் வர்த்தக முத்திரைகள்." },
  },
  book: {
    eyebrow: { en: "Book a slot", ta: "ஸ்லாட் புக் செய்" },
    title: { en: <>Your session, <em>locked in.</em></>, ta: <>உங்கள் நேரம், <em>உறுதி.</em></> },
    lead: {
      en: "Online booking with instant payment is being rebuilt. Until it goes live, send us your choice on WhatsApp and we'll confirm your station and time.",
      ta: "உடனடி கட்டணத்துடன் ஆன்லைன் புக்கிங் புதுப்பிக்கப்படுகிறது. அதுவரை உங்கள் தேர்வை வாட்ஸ்அப்பில் அனுப்புங்கள் — ஸ்டேஷனும் நேரமும் உறுதிசெய்கிறோம்.",
    },
    game: { en: "Game", ta: "கேம்" },
    hours: { en: "Hours", ta: "மணி நேரம்" },
    station: { en: "Station", ta: "ஸ்டேஷன்" },
    any: { en: "Any free station", ta: "காலியான எந்த ஸ்டேஷனும்" },
    est: { en: "Estimated price", ta: "தோராய விலை" },
    send: { en: "Send on WhatsApp", ta: "வாட்ஸ்அப்பில் அனுப்பு" },
    change: { en: "Change game", ta: "கேமை மாற்று" },
    arrive: { en: "Please arrive 10 minutes early. Final price is confirmed by staff.", ta: "10 நிமிடம் முன்னதாக வாருங்கள். இறுதி விலையை ஊழியர்கள் உறுதிசெய்வார்கள்." },
  },
  legal: {
    draft: {
      en: "Draft — awaiting the owner's approval. Not yet in force.",
      ta: "வரைவு — உரிமையாளரின் ஒப்புதலுக்காக காத்திருக்கிறது. இன்னும் நடைமுறையில் இல்லை.",
    },
  },
} as const;
