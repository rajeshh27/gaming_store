import Link from "next/link";
import { Gamepad2, House } from "lucide-react";
import { Page } from "@/components/Page";
import { T } from "@/components/ui";

export default function NotFound() {
  return (
    <Page className="section page-top">
      <div className="container nf">
        <p className="nf-code" aria-hidden>404</p>
        <h1 className="display section-title"><T en={<>Game <em>over.</em></>} ta={<>கேம் <em>முடிந்தது.</em></>} /></h1>
        <p className="lead" style={{ margin: "16px auto 0" }}><T en="This page doesn't exist — but 460+ games do." ta="இந்தப் பக்கம் இல்லை — ஆனால் 460+ கேம்கள் உள்ளன." /></p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 28 }}>
          <Link href="/" className="btn btn-frost btn-lg"><House size={18} aria-hidden /> <T en="Home" ta="முகப்பு" /></Link>
          <Link href="/games" className="btn btn-cta btn-lg"><Gamepad2 size={18} aria-hidden /> <T en="Browse games" ta="கேம்களைப் பாருங்கள்" /></Link>
        </div>
      </div>
    </Page>
  );
}
