// Seed data for the home page prototype. Facts come from the redesign brief (9 Dec 2026).
// Cover/key art is generated from each game's colour pair until licensed artwork is available.

export type ConsoleId = "PS5" | "PS4" | "PS3" | "PS2";

export type Game = {
  id: string;
  title: string;
  console: ConsoleId;
  pricePerHour: number; // rupees
  genre: string;
  players: string;
  c1: string; // primary art colour
  c2: string; // secondary art colour
  tag?: "premium" | "new" | "popular";
  /** Box art in /public/covers (taken from the current site's catalogue; see public/covers/SOURCES.md). */
  cover?: string;
};

const baseGames: Omit<Game, "cover">[] = [
  { id: "gta6", title: "Grand Theft Auto VI", console: "PS5", pricePerHour: 200, genre: "Open world", players: "1", c1: "#ff3d7f", c2: "#ffb347", tag: "premium" },
  { id: "spiderman2", title: "Marvel's Spider-Man 2", console: "PS5", pricePerHour: 100, genre: "Action", players: "1", c1: "#e0202e", c2: "#1b1b3a", tag: "popular" },
  { id: "yotei", title: "Ghost of Yōtei", console: "PS5", pricePerHour: 100, genre: "Action adventure", players: "1", c1: "#efe6cf", c2: "#9b1b1b", tag: "new" },
  { id: "wukong", title: "Black Myth: Wukong", console: "PS5", pricePerHour: 100, genre: "Action RPG", players: "1", c1: "#d1a82b", c2: "#3b2a14" },
  { id: "forza5", title: "Forza Horizon 5", console: "PS5", pricePerHour: 200, genre: "Racing", players: "1", c1: "#ff6a00", c2: "#00b3ff", tag: "premium" },
  { id: "fc26", title: "EA Sports FC 26", console: "PS5", pricePerHour: 100, genre: "Football", players: "1–4", c1: "#00e28a", c2: "#0a3d2a", tag: "popular" },
  { id: "wwe2k26", title: "WWE 2K26", console: "PS5", pricePerHour: 100, genre: "Wrestling", players: "1–4", c1: "#ffd400", c2: "#7a0000", tag: "new" },
  { id: "mk1", title: "Mortal Kombat 1", console: "PS5", pricePerHour: 100, genre: "Fighting", players: "1–2", c1: "#ffb000", c2: "#2a0a00" },
  { id: "splitfiction", title: "Split Fiction", console: "PS5", pricePerHour: 100, genre: "Co-op adventure", players: "2", c1: "#a46bff", c2: "#00d4c8" },
  { id: "re9", title: "Resident Evil Requiem", console: "PS5", pricePerHour: 100, genre: "Survival horror", players: "1", c1: "#a31515", c2: "#120808", tag: "new" },
  { id: "cricket26", title: "Cricket 26", console: "PS5", pricePerHour: 100, genre: "Cricket", players: "1–4", c1: "#2ecc71", c2: "#0b3d91" },
  { id: "gowr", title: "God of War Ragnarök", console: "PS4", pricePerHour: 100, genre: "Action", players: "1", c1: "#6ec6ff", c2: "#2b1d0e", tag: "popular" },
  { id: "rdr2", title: "Red Dead Redemption 2", console: "PS4", pricePerHour: 100, genre: "Open world", players: "1", c1: "#c0392b", c2: "#2b1a0e" },
  { id: "tlou2", title: "The Last of Us Part II", console: "PS4", pricePerHour: 100, genre: "Action adventure", players: "1", c1: "#8fb36b", c2: "#1d2b1a" },
  { id: "tekken7", title: "Tekken 7", console: "PS4", pricePerHour: 100, genre: "Fighting", players: "1–2", c1: "#ff2d55", c2: "#1a0a2e" },
  { id: "ittakestwo", title: "It Takes Two", console: "PS4", pricePerHour: 100, genre: "Co-op", players: "2", c1: "#ff8fb1", c2: "#4a90e2" },
  { id: "hogwarts", title: "Hogwarts Legacy", console: "PS4", pricePerHour: 100, genre: "Action RPG", players: "1", c1: "#d4af37", c2: "#1b2a4a" },
  { id: "rocketleague", title: "Rocket League", console: "PS4", pricePerHour: 100, genre: "Sports", players: "1–4", c1: "#00a2ff", c2: "#ff7a00" },
  { id: "demonssouls", title: "Demon's Souls", console: "PS3", pricePerHour: 100, genre: "Action RPG", players: "1", c1: "#9aa0a6", c2: "#1a1a1a" },
  { id: "lbp", title: "LittleBigPlanet", console: "PS3", pricePerHour: 100, genre: "Platformer", players: "1–4", c1: "#ffcc4d", c2: "#6b3fa0" },
  { id: "tekken6", title: "Tekken 6", console: "PS3", pricePerHour: 100, genre: "Fighting", players: "1–2", c1: "#ff5e3a", c2: "#1d1d3a" },
  { id: "twistedmetal", title: "Twisted Metal", console: "PS3", pricePerHour: 100, genre: "Vehicle combat", players: "1–4", c1: "#ff3b3b", c2: "#222" },
  { id: "smackdown", title: "WWE SmackDown! Here Comes the Pain", console: "PS2", pricePerHour: 100, genre: "Wrestling", players: "1–4", c1: "#ff3b5c", c2: "#1b1b1b", tag: "popular" },
];

// Cover files that are not .jpg
const coverExt: Record<string, string> = { gta6: "png", fc26: "png", ittakestwo: "png", rdr2: "webp", spiderman2: "webp", twistedmetal: "webp" };
export const games: Game[] = baseGames.map((g) => ({ ...g, cover: `/covers/${g.id}.${coverExt[g.id] ?? "jpg"}` }));

export const consoleCounts: Record<ConsoleId, number> = { PS5: 17, PS4: 194, PS3: 248, PS2: 1 };
/** Library size, derived from the per-console counts (never typed by hand). */
export const totalGames = Object.values(consoleCounts).reduce((a, b) => a + b, 0);

/** gameId: the game the station is themed on; its cover is the card art until real station photos exist. */
export type Station = { code: string; name: string; c1: string; c2: string; gameId: string };

export const stations: Station[] = [
  { code: "02", name: "SmackDown Zone", c1: "#ff3b5c", c2: "#2a0a12", gameId: "wwe2k26" },
  { code: "03", name: "Scorpion", c1: "#ffb000", c2: "#2a1600", gameId: "mk1" },
  { code: "04", name: "Sixer Zone", c1: "#2ecc71", c2: "#06291a", gameId: "cricket26" },
  { code: "05", name: "Vice City", c1: "#ff3d7f", c2: "#ffb347", gameId: "gta6" },
  { code: "06", name: "Wukong Arena", c1: "#d1a82b", c2: "#2a1d08", gameId: "wukong" },
  { code: "07", name: "FIFA Arena", c1: "#00e28a", c2: "#05251a", gameId: "fc26" },
  { code: "08", name: "Spider-Man", c1: "#e0202e", c2: "#14142a", gameId: "spiderman2" },
  { code: "09", name: "Ragnarok", c1: "#6ec6ff", c2: "#0d1a26", gameId: "gowr" },
  { code: "10", name: "Ghost of Yōtei", c1: "#efe6cf", c2: "#4a0d0d", gameId: "yotei" },
  { code: "11", name: "Resident Evil", c1: "#a31515", c2: "#100606", gameId: "re9" },
];

export const teams = [
  { name: "Erode Gamers", wins: 16 },
  { name: "404 Gang", wins: 15 },
  { name: "Guru M", wins: 13 },
  { name: "Ultra Warriors", wins: 12 },
];

/**
 * Every shop detail lives here: change it once and the whole site (pages, titles, logo text, SEO data) follows.
 * TODO(owner): contact details below are still the previous shop's until the new ones are provided.
 */
export const site = {
  name: "EnlightTechz Game Zone",
  /** Short name for tight spots (chips, WhatsApp greeting). */
  short: "EnlightTechz",
  /** The console sales & service counter. */
  store: "EnlightTechz Store",
  city: "Karaikal",
  cityTa: "காரைக்கால்",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.karthiplayzone.in",
  founded: "6 July 2003",
  foundedYear: 2003,
  address: "2nd Floor, 8/9, Bharathiyar Rd, Karaikal, Puducherry 609602",
  phones: ["+91 90800 54747", "+91 94435 73517"],
  email: "kkl.karthi@gmail.com",
  whatsapp: "https://wa.me/919080054747",
  maps: "https://www.google.com/maps/search/?api=1&query=10.9254,79.8380",
  mapEmbed: "https://maps.google.com/maps?q=10.9254,79.8380&z=16&output=embed",
  facebook: "https://facebook.com/karthiplayzone",
  instagram: "https://instagram.com/karthi_kkl",
  // Hours still to be confirmed with the owner (brief §2); plan default is used here.
  openHour: 9,
  closeHour: 23,
};

// Streak offer from the brief: GTA VI ₹200/hr, ₹100 off per consecutive hour (07:00–23:00).
export const streakOffer = { gameId: "gta6", rate: 200, offPerHour: 100, maxHours: 16 };

/** The business's own photos, from the gallery on the current website's About page. */
export const lounge = [
  { src: "/lounge/full-house.jpg", w: 1600, h: 738, en: "A full house on a weekend evening", ta: "வார இறுதி மாலையில் நிரம்பிய அரங்கம்" },
  { src: "/lounge/match-night.jpg", w: 680, h: 510, en: "FIFA and WWE on the big screens", ta: "பெரிய திரைகளில் FIFA, WWE" },
  { src: "/lounge/floor-tall-2.jpg", w: 738, h: 1600, en: "Rows of stations, controllers ready", ta: "தயாராக இருக்கும் ஸ்டேஷன் வரிசைகள்" },
  { src: "/lounge/stations-night.jpg", w: 680, h: 382, en: "The PS3 corner after dark", ta: "இரவில் PS3 பகுதி" },
  { src: "/lounge/floor-tall-1.jpg", w: 738, h: 1600, en: "Squads playing side by side", ta: "அருகருகே விளையாடும் குழுக்கள்" },
];
export const storefront = { src: "/lounge/storefront.jpg", w: 382, h: 510 };

/* ───────── content for the inner pages ───────── */
export const genres = [...new Set(games.map((g) => g.genre))].sort();
export const gameById = (id: string) => games.find((g) => g.id === id);

/** Hourly rates per console. Premium titles override the console rate (see `pricePerHour` on each game). */
export const rates: { console: ConsoleId; rate: number; note: { en: string; ta: string } }[] = [
  { console: "PS5", rate: 100, note: { en: "10 themed stations · premium titles ₹200", ta: "10 தீம் ஸ்டேஷன்கள் · பிரீமியம் கேம்கள் ₹200" } },
  { console: "PS4", rate: 100, note: { en: "The biggest library: 194 games", ta: "மிகப் பெரிய தொகுப்பு: 194 கேம்கள்" } },
  { console: "PS3", rate: 100, note: { en: "248 classics, couch co-op favourites", ta: "248 கிளாசிக் கேம்கள்" } },
  { console: "PS2", rate: 100, note: { en: "Retro corner: SmackDown! Here Comes the Pain", ta: "ரெட்ரோ பகுதி: SmackDown! Here Comes the Pain" } },
];

export type TourEvent = {
  id: string;
  title: string;
  game: string;
  format: { en: string; ta: string };
  entry: number;
  slots: number;
  status: "open" | "soon" | "done";
};
/** Tournament formats from the brief. Dates are announced on WhatsApp/Instagram; none are invented here. */
export const events: TourEvent[] = [
  { id: "fifa-league", title: "FC 26 Pro League", game: "fc26", format: { en: "1v1 · home-and-away league → semis → final", ta: "1v1 · ஹோம் & அவே லீக் → அரையிறுதி → இறுதி" }, entry: 260, slots: 14, status: "soon" },
  { id: "wwe-tag", title: "SmackDown Tag Team Battle", game: "wwe2k26", format: { en: "2v2 tag teams · knockout bracket", ta: "2v2 டேக் அணிகள் · நாக்அவுட்" }, entry: 140, slots: 8, status: "soon" },
];

export const faq: { q: { en: string; ta: string }; a: { en: string; ta: string } }[] = [
  { q: { en: "How much does it cost to play?", ta: "விளையாட எவ்வளவு கட்டணம்?" }, a: { en: "₹100 per hour on almost every game and console. Premium PS5 titles (GTA VI, Forza Horizon 5) are ₹200 per hour, with a streak discount when you book hours in a row.", ta: "பெரும்பாலான கேம்களுக்கு மணிக்கு ₹100. பிரீமியம் PS5 கேம்கள் (GTA VI, Forza Horizon 5) மணிக்கு ₹200; தொடர்ந்து புக் செய்தால் தள்ளுபடி." } },
  { q: { en: "Do I need to book in advance?", ta: "முன்பதிவு அவசியமா?" }, a: { en: "Walk-ins are welcome when a station is free, but evenings and weekends fill up. Booking ahead guarantees your station.", ta: "ஸ்டேஷன் காலியாக இருந்தால் நேரடியாக வரலாம். மாலை, வார இறுதி நாட்களில் கூட்டம் அதிகம் — முன்பதிவு செய்தால் ஸ்டேஷன் உறுதி." } },
  { q: { en: "What are your opening hours?", ta: "உங்கள் நேரம் என்ன?" }, a: { en: "Every day, 9 AM to 11 PM. Bookable slots run in 1-hour blocks.", ta: "தினமும் காலை 9 முதல் இரவு 11 வரை. 1 மணி நேர ஸ்லாட்டுகள்." } },
  { q: { en: "Can I play with friends on one station?", ta: "ஒரே ஸ்டேஷனில் நண்பர்களுடன் விளையாடலாமா?" }, a: { en: "Yes. Multiplayer games like FC 26, WWE 2K26 and Cricket 26 support up to 4 players on one station.", ta: "ஆம். FC 26, WWE 2K26, Cricket 26 போன்ற கேம்களில் ஒரே ஸ்டேஷனில் 4 பேர் வரை விளையாடலாம்." } },
  { q: { en: "How do tournaments work?", ta: "போட்டிகள் எப்படி நடக்கும்?" }, a: { en: "Register with the entry fee, play a home-and-away league, and the top 4 go to the semi-finals and grand final. The winner gets the trophy and a place on the Wall of Fame.", ta: "நுழைவுக் கட்டணத்துடன் பதிவு செய்து, ஹோம் & அவே லீக் விளையாடுங்கள். முதல் 4 பேர் அரையிறுதி, பின் இறுதிப் போட்டி. வெற்றியாளருக்கு கோப்பையும் புகழ் சுவரில் இடமும்." } },
  { q: { en: "Can you host a birthday party?", ta: "பிறந்தநாள் பார்ட்டி நடத்த முடியுமா?" }, a: { en: "Yes. Tell us the date and group size on the Parties page or WhatsApp and we'll reserve stations and plan a mini-tournament.", ta: "ஆம். பார்ட்டி பக்கத்தில் அல்லது வாட்ஸ்அப்பில் தேதி, குழு அளவு சொல்லுங்கள் — ஸ்டேஷன்களை ஒதுக்கி மினி-போட்டி திட்டமிடுவோம்." } },
  { q: { en: "Do you repair or sell consoles?", ta: "கன்சோல் விற்பனை, பழுது நீக்கம் உண்டா?" }, a: { en: "Yes — EnlightTechz Store sells and services all game consoles and controllers. See Sales & Service.", ta: "ஆம் — EnlightTechz Store அனைத்து கேம் கன்சோல்கள், கன்ட்ரோலர்களை விற்கிறது, சர்வீஸ் செய்கிறது." } },
  { q: { en: "What is the cancellation policy?", ta: "ரத்து செய்யும் விதி என்ன?" }, a: { en: "Full refund 24 hours or more before your slot, 50% between 6 and 24 hours, none under 6 hours. (Draft, awaiting owner approval.)", ta: "24 மணி நேரத்துக்கு முன் ரத்து செய்தால் முழுப் பணம், 6–24 மணி நேரத்துக்குள் 50%, 6 மணி நேரத்துக்குள் இல்லை. (வரைவு)" } },
];
