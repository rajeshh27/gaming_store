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

export const site = {
  name: "KarthiPlayZone",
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
