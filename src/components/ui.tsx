import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { Game } from "@/lib/data";

/**
 * Renders both languages; CSS shows the active one (html[data-lang]). Works in server components.
 * Use with an entry from lib/messages: <T {...m.nav.home} />
 */
export function T({ en, ta }: { en: ReactNode; ta: ReactNode }) {
  return (
    <>
      <span className="t" lang="en">{en}</span>
      <span className="t" lang="ta">{ta}</span>
    </>
  );
}

/**
 * EnlightTechz Game Zone logo: "ET" monogram with a glowing spark, wordmark, and a small "GAME ZONE" line.
 * On the white nav the red is darkened (#C8102E, 5.0:1) to pass contrast.
 */
export function Logo({ dark = false }: { dark?: boolean }) {
  const red = dark ? "#c8102e" : "var(--red)";
  return (
    <span className="logo" style={{ color: dark ? "#0a0a0b" : "var(--text-primary)" }}>
      <span className="logo-mark" aria-hidden style={dark ? undefined : { background: "var(--frost)", color: "#0a0a0b" }}>ET</span>
      <span className="logo-text">
        <span className="logo-name">Enlight<span style={{ color: red }}>Techz</span></span>
        <span className="logo-sub" style={{ color: dark ? "#4a4a52" : "var(--text-secondary)" }}>Game Zone</span>
      </span>
    </span>
  );
}

/**
 * Game cover. Shows the real box art when the game has one (next/image: resized, lazy-loaded);
 * otherwise falls back to generated art. `sizes` should match the rendered width.
 */
export function Cover({ game, fs = 15, showConsole = true, sizes = "160px", priority = false }: { game: Game; fs?: number; showConsole?: boolean; sizes?: string; priority?: boolean }) {
  const style = { "--c1": game.c1, "--c2": game.c2, "--fs": `${fs}px` } as CSSProperties;
  if (game.cover) {
    return (
      <div className="cover has-img" style={style}>
        <Image src={game.cover} alt={`${game.title} cover`} fill sizes={sizes} priority={priority} style={{ objectFit: "cover" }} />
      </div>
    );
  }
  return (
    <div className="cover" style={style} role="img" aria-label={`${game.title} cover`}>
      {showConsole && <span className="cc" aria-hidden>{game.console}</span>}
      <span className="ct" aria-hidden>{game.title}</span>
    </div>
  );
}

/** Full-bleed art behind a game: the cover blown up and blurred into ambient colour, plus a large tilted poster. */
export function KeyArt({ game, poster = true }: { game: Game; poster?: boolean }) {
  const style = { "--c1": game.c1, "--c2": game.c2 } as CSSProperties;
  const word = game.title.replace(/^(Marvel's|EA Sports|The)\s/i, "").split(/[\s:]/)[0];
  return (
    <div className="keyart" style={style} aria-hidden>
      {game.cover && <Image className="keyart-blur" src={game.cover} alt="" fill sizes="40vw" style={{ objectFit: "cover" }} />}
      {!game.cover && <div className="orb" />}
      <div className="streak" />
      <div className="ghost">{word}</div>
      {poster && game.cover && (
        <div className="keyart-poster">
          <Image src={game.cover} alt="" fill sizes="(max-width: 760px) 40vw, 360px" style={{ objectFit: "cover" }} />
        </div>
      )}
    </div>
  );
}

/** Original gamepad illustration. */
export function Controller({ glow = true }: { glow?: boolean }) {
  return (
    <svg viewBox="0 0 640 400" role="img" aria-label="Game controller">
      <defs>
        <linearGradient id="shell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#e9e9ee" />
          <stop offset="1" stopColor="#bdbdc6" />
        </linearGradient>
        <linearGradient id="core" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#26262c" />
          <stop offset="1" stopColor="#0c0c0f" />
        </linearGradient>
        <linearGradient id="touch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f4f7" />
          <stop offset="1" stopColor="#d4d4db" />
        </linearGradient>
        <radialGradient id="stick" cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#4a4a52" />
          <stop offset="1" stopColor="#141417" />
        </radialGradient>
        <filter id="lightglow" x="-50%" y="-200%" width="200%" height="500%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      {/* shell */}
      <path
        d="M186 62C232 44 408 44 454 62C520 70 566 112 592 214C618 318 598 380 548 382C506 384 486 336 452 300C432 280 410 274 384 274L256 274C230 274 208 280 188 300C154 336 134 384 92 382C42 380 22 318 48 214C74 112 120 70 186 62Z"
        fill="url(#shell)"
      />
      {/* dark core */}
      <path d="M206 150C252 132 388 132 434 150L452 262C426 272 404 274 384 274L256 274C236 274 214 272 188 262Z" fill="url(#core)" />
      {/* touch surface */}
      <rect x="232" y="64" width="176" height="92" rx="22" fill="url(#touch)" stroke="#c9c9d1" />
      {/* light bar */}
      {glow && <rect x="244" y="160" width="152" height="6" rx="3" fill="#ff3b5c" filter="url(#lightglow)" />}
      <rect x="244" y="160" width="152" height="4" rx="2" fill="#ff6b84" />
      {/* small pills */}
      <rect x="204" y="80" width="11" height="26" rx="5.5" fill="#2a2a30" />
      <rect x="425" y="80" width="11" height="26" rx="5.5" fill="#2a2a30" />
      {/* d-pad */}
      <g fill="#2a2a30">
        <rect x="139" y="128" width="24" height="32" rx="7" />
        <rect x="139" y="182" width="24" height="32" rx="7" />
        <rect x="108" y="159" width="32" height="24" rx="7" />
        <rect x="162" y="159" width="32" height="24" rx="7" />
      </g>
      {/* face buttons */}
      <g strokeWidth="3" fill="#1d1d22">
        <circle cx="492" cy="134" r="16" stroke="#3d8bff" />
        <circle cx="492" cy="206" r="16" stroke="#ff3b5c" />
        <circle cx="456" cy="170" r="16" stroke="#ffc233" />
        <circle cx="528" cy="170" r="16" stroke="#2fd07a" />
      </g>
      {/* sticks */}
      <circle cx="252" cy="232" r="38" fill="#08080a" />
      <circle cx="252" cy="232" r="28" fill="url(#stick)" />
      <circle cx="252" cy="232" r="18" fill="none" stroke="#55555e" strokeWidth="2" />
      <circle cx="388" cy="232" r="38" fill="#08080a" />
      <circle cx="388" cy="232" r="28" fill="url(#stick)" />
      <circle cx="388" cy="232" r="18" fill="none" stroke="#55555e" strokeWidth="2" />
      {/* home button */}
      <circle cx="320" cy="250" r="11" fill="#2a2a30" />
      <circle cx="320" cy="250" r="4" fill="#ff3b5c" />
      {/* sheen */}
      <path d="M190 76C240 60 400 60 450 76" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity="0.7" fill="none" />
    </svg>
  );
}
