import Link from "next/link";
import type { Metadata } from "next";
import { Medal, Trophy } from "lucide-react";
import { Page, PageHeader } from "@/components/Page";
import { T } from "@/components/ui";
import { teams, site } from "@/lib/data";

export const metadata: Metadata = {
  title: `Team rankings & Wall of Fame | ${site.name} ${site.city}`,
  description: `${site.name} tournament leaderboard: teams ranked by total tournament wins, plus the Wall of Fame.`,
  alternates: { canonical: "/ranks" },
};

// Ranked by wins (desc), then name; equal wins share a rank (plan Task 3.5).
const ranked = [...teams]
  .sort((a, b) => b.wins - a.wins || a.name.localeCompare(b.name))
  .map((t, i, arr) => ({ ...t, rank: arr.findIndex((x) => x.wins === t.wins) + 1, i }));
const top = ranked[0].wins;

export default function RanksPage() {
  const podium = [ranked[1], ranked[0], ranked[2]].filter(Boolean);
  return (
    <Page>
      <PageHeader
        eyebrow={{ en: "Leaderboard", ta: "தரவரிசை" }}
        title={{ en: <>The <em>Wall</em> of Fame.</>, ta: <><em>புகழ்</em> சுவர்.</> }}
        lead={{ en: "Teams ranked by total tournament wins. Win an event to get your name up here.", ta: "மொத்த போட்டி வெற்றிகளின் அடிப்படையில் அணிகள். போட்டியை வென்று உங்கள் பெயரை இங்கே பதியுங்கள்." }}
      />
      <section className="section page-body" aria-labelledby="podium-title">
        <div className="container">
          <h2 id="podium-title" className="sr-only">Top three</h2>
          <ol className="podium big reveal" aria-label="Top three teams">
            {podium.map((t) => (
              <li key={t.name} className={`step p${t.rank}`} value={t.rank}>
                {t.rank === 1 ? <Trophy size={30} color="var(--yellow)" aria-hidden /> : <Medal size={24} color="var(--text-secondary)" aria-hidden />}
                <div className="rank" style={{ color: t.rank === 1 ? "var(--yellow)" : "var(--text-primary)" }}>#{t.rank}</div>
                <div style={{ fontWeight: 700, fontSize: 17, marginTop: 4 }}>{t.name}</div>
                <div style={{ color: "var(--text-secondary)", fontSize: 14 }}><T en={`${t.wins} wins`} ta={`${t.wins} வெற்றிகள்`} /></div>
              </li>
            ))}
          </ol>

          <div className="card rank-table-wrap reveal">
            <table className="rank-table">
              <caption className="sr-only">All teams by tournament wins</caption>
              <thead>
                <tr><th scope="col">#</th><th scope="col"><T en="Team" ta="அணி" /></th><th scope="col"><T en="Wins" ta="வெற்றிகள்" /></th><th scope="col" className="bar-col"><span className="sr-only">Share of leader&apos;s wins</span></th></tr>
              </thead>
              <tbody>
                {ranked.map((t) => (
                  <tr key={t.name}>
                    <td className="rk">{t.rank}</td>
                    <th scope="row">{t.name}</th>
                    <td className="num">{t.wins}</td>
                    <td className="bar-col" aria-hidden><span className="bar" style={{ width: `${(t.wins / top) * 100}%` }} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p style={{ color: "var(--text-muted)", fontSize: 14, marginTop: 16 }}>
            <T en={`Updated after each event by ${site.short} staff. Player rankings arrive with online accounts.`} ta={`ஒவ்வொரு போட்டிக்குப் பின் ${site.short} ஊழியர்கள் புதுப்பிப்பார்கள். வீரர் தரவரிசை ஆன்லைன் கணக்குகளுடன் வரும்.`} />
          </p>
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <Link href="/tournaments" className="btn btn-cta btn-lg"><Trophy size={18} aria-hidden /> <T en="Enter a tournament" ta="போட்டியில் பங்கேற்கவும்" /></Link>
          </div>
        </div>
      </section>
    </Page>
  );
}
