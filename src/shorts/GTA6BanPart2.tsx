import React from "react";
import { AbsoluteFill, Audio, Loop, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/fonts";
import { z } from "zod";
import { springs } from "../theme";
import { createCues, sp, type Word } from "../lib/timing";
import { Sfx } from "../components";
import transcript from "../../public/shorts/banpart2/words.json";
import { ShortCaptions, SHORT_H, SHORT_W } from "./kit3d";

/*
 * "GTA 6 Ban Part 2": "First it was PlayStation... Now YouTube is punishing people for playing GTA 6." (about 31 s).
 * Facts (launch day, 19 Nov 2026), from 2 outlets (Notebookcheck 19 Nov; Game*Spark via GameBusiness.jp 19 Nov):
 *  - S8UL's Aman self-censored scantily-clad characters and still got a YouTube strike; broadcast went offline
 *    (restored after appeal). FragDempsey's stream was shut down (likely a warning). Archives deleted, warnings issued.
 *  - TeamYouTube on X: "Some GTA 6 gameplay may not be suitable for YouTube", removal / strikes / channel deletion
 *    possible. TeamYouTube deleted that reply the same day (GameBusiness.jp update, 19:02 JST).
 *  - No channel is confirmed deleted, so it is "could be deleted" everywhere. Twitch hit 3.31M peak viewers (Notebookcheck).
 * Never show nudity: the club is a drawn neon sign and the figures sit behind a CENSORED bar.
 * Same noir evidence board as GTA6PhotoBan (Part 1). Real logos: GTA VI, PlayStation, YouTube, Twitch (simple-icons@13).
 * Narration: public/shorts/banpart2/vo.mp3 (Max's Gemini take, pauses capped at 0.3 s, loudnorm), words.json
 * (sherpa zipformer + script align).
 * Safe zone for key text: x 60..918, y 192..1536; captions small at about 65% down.
 */

loadFont({ family: "Anton", weight: "400", url: staticFile("fonts/Anton-400.woff2") });

export const banPart2Schema = z.object({ showCaptions: z.boolean() });
export const BAN_PART2_FRAMES = 940;

const WORDS = transcript.words as Word[];
const FPS = 30;
const CUE = createCues(WORDS, FPS);
const c = (w: string, n = 0, o = 0) => CUE.at(w, n, o);

const LOGO = {
  gta: staticFile("shorts/banpart2/gta6.png"),
  psw: staticFile("shorts/banpart2/ps-white.svg"),
  ytr: staticFile("shorts/banpart2/yt-red.svg"),
  ytw: staticFile("shorts/banpart2/yt-white.svg"),
  tw: staticFile("shorts/banpart2/twitch.svg"),
};
const AR = { gta: 981 / 745, ps: 1, yt: 1 };
const YTRED = "#FF0000";
const PSBLUE = "#0070D1";
const TWITCH = "#9146FF";

const ANTON = `"Anton", "Bebas Neue", sans-serif`;
const MONO = `"JetBrains Mono", monospace`;
const PINK = "#FF2BD6";
const TEAL = "#22E6FF";
const SUN = "#FFD23F";
const RED = "#E8283C";
const PAPER = "#ECE4D2";
const INK = "#141414";
const GREEN = "#39FF88";
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const ramp = (f: number, a: number, d = 10) => clamp01((f - a) / d);
const usePop = (at: number, cfg = springs.pop) => {
  const f = useCurrentFrame();
  return f < at ? 0 : sp(f, FPS, at, cfg);
};
const rndAt = (n: number, f: number) => {
  const x = Math.sin(n * 127.1 + f * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

/* ------------------------------------------------------------------ board pieces */

const SvgDefs: React.FC = () => (
  <defs>
    <filter id="b2-cork" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency=".45" numOctaves="4" seed="21" />
      <feColorMatrix values="0 0 0 0 .2 0 0 0 0 .13 0 0 0 0 .08 0 0 0 .85 0" />
      <feComposite in2="SourceGraphic" operator="in" />
    </filter>
    <filter id="b2-glow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="10" result="a" />
      <feMerge>
        <feMergeNode in="a" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <filter id="b2-blur">
      <feGaussianBlur stdDeviation="10" />
    </filter>
    <filter id="b2-shadow" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="6" dy="10" stdDeviation="8" floodColor="#000" floodOpacity=".6" />
    </filter>
    <radialGradient id="b2-spot" cx=".5" cy=".42" r=".7">
      <stop offset=".35" stopColor="#000" stopOpacity="0" />
      <stop offset="1" stopColor="#000" stopOpacity=".85" />
    </radialGradient>
    <linearGradient id="b2-vice" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#2a0b3d" />
      <stop offset=".6" stopColor="#c2306b" />
      <stop offset="1" stopColor="#ff9a3c" />
    </linearGradient>
    <linearGradient id="b2-night" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#05060f" />
      <stop offset="1" stopColor="#141a33" />
    </linearGradient>
  </defs>
);

const Pin: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx="6" cy="10" rx="16" ry="8" fill="#000" opacity=".45" />
    <circle r="17" fill="#C4161C" />
    <circle cx="-5" cy="-5" r="6" fill="#ff8a8a" />
  </g>
);

const BW = 2600;
const BH = 5900;
const PW = 900;
const PH = 1010;
const IMG_W = 820;
const IMG_H = 780;

type P = { x: number; y: number; r: number; label: string };

const Polaroid: React.FC<{ p: P; at?: number; children: React.ReactNode }> = ({ p, at = -100, children }) => {
  const s = usePop(at, springs.snappy);
  const shown = at < 0 ? 1 : s;
  return (
    <g transform={`translate(${p.x},${p.y}) rotate(${p.r}) scale(${0.85 + 0.15 * shown})`} opacity={clamp01(shown * 2)}>
      <rect x={-PW / 2 + 14} y={-PH / 2 + 22} width={PW} height={PH} fill="#000" opacity=".5" filter="url(#b2-blur)" />
      <rect x={-PW / 2} y={-PH / 2} width={PW} height={PH} fill="#F1ECE2" />
      <svg x={-PW / 2 + 40} y={-PH / 2 + 40} width={IMG_W} height={IMG_H} viewBox={`0 0 ${IMG_W} ${IMG_H}`} overflow="hidden">
        {children}
        <rect width={IMG_W} height={IMG_H} fill="url(#b2-spot)" opacity=".7" />
      </svg>
      <text x={0} y={PH / 2 - 62} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={38} fill="#2a2a2a" letterSpacing="3">
        {p.label}
      </text>
      <Pin x={0} y={-PH / 2 + 14} s={1.3} />
    </g>
  );
};

const Note: React.FC<{ x: number; y: number; r?: number; w: number; h: number; at: number; color?: string; children: React.ReactNode }> = ({
  x,
  y,
  r = 0,
  w,
  h,
  at,
  color = PAPER,
  children,
}) => {
  const s = usePop(at);
  if (s <= 0) return null;
  return (
    <g transform={`translate(${x},${y}) rotate(${r + (1 - s) * 14}) scale(${lerp(1.6, 1, s)})`} opacity={clamp01(s * 3)}>
      <rect x={-w / 2 + 10} y={-h / 2 + 16} width={w} height={h} fill="#000" opacity=".45" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={color} />
      {children}
      <Pin x={0} y={-h / 2 + 4} />
    </g>
  );
};

const Stamp: React.FC<{ x: number; y: number; at: number; text: string; color?: string; size?: number; r?: number }> = ({
  x,
  y,
  at,
  text,
  color = RED,
  size = 92,
  r = -10,
}) => {
  const s = usePop(at, springs.snappy);
  if (s <= 0) return null;
  const w = text.length * size * 0.56 + 60;
  const h = size * 1.3;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${lerp(2.4, 1, s)})`} opacity={clamp01(s * 2) * 0.95}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="10" fill="rgba(0,0,0,0.45)" stroke={color} strokeWidth={10} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={ANTON} fontSize={size} fill={color} letterSpacing="5">
        {text}
      </text>
    </g>
  );
};

const Tag: React.FC<{ x: number; y: number; at: number; text: string; color?: string; size?: number }> = ({ x, y, at, text, color = SUN, size = 40 }) => {
  const s = usePop(at, springs.snappy);
  if (s <= 0) return null;
  const w = text.length * size * 0.62 + 40;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.5} rx="8" fill="#0b0b0f" stroke={color} strokeWidth="4" />
      <text x={0} y={size * 0.25} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={size} fill={color}>
        {text}
      </text>
    </g>
  );
};

/** Real logo image centred on (x,y) with height h; slams in at `at`. */
const Logo: React.FC<{ href: string; ar: number; x: number; y: number; h: number; at?: number; r?: number; shadow?: boolean }> = ({
  href,
  ar,
  x,
  y,
  h,
  at = -100,
  r = 0,
  shadow = true,
}) => {
  const s = usePop(Math.max(0, at), springs.slam);
  const shown = at < 0 ? 1 : s;
  if (shown <= 0) return null;
  const w = h * ar;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${lerp(2.2, 1, shown)})`} opacity={clamp01(shown * 3)}>
      <image href={href} x={-w / 2} y={-h / 2} width={w} height={h} filter={shadow ? "url(#b2-shadow)" : undefined} />
    </g>
  );
};

const RedString: React.FC<{ pts: { x: number; y: number }[]; at: number[] }> = ({ pts, at }) => {
  const f = useCurrentFrame();
  return (
    <g>
      {pts.slice(1).map((b, i) => {
        const a = pts[i];
        const p = ease(ramp(f, at[i], 14));
        if (p <= 0) return null;
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2 + 90;
        const len = Math.hypot(b.x - a.x, b.y - a.y) * 1.15;
        return (
          <path
            key={i}
            d={`M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`}
            fill="none"
            stroke="#C4161C"
            strokeWidth="7"
            strokeDasharray={len}
            strokeDashoffset={len * (1 - p)}
            opacity=".95"
          />
        );
      })}
    </g>
  );
};

const Grain: React.FC<{ f: number }> = ({ f }) => (
  <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
    <filter id={`b2-grain-${f % 3}`}>
      <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed={7 + (f % 3)} />
      <feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .08 0" />
    </filter>
    <rect width="100%" height="100%" filter={`url(#b2-grain-${f % 3})`} />
  </svg>
);

/** Typed text from frame `at`. */
const typed = (f: number, at: number, text: string, speed = 1.4) => (f < at ? "" : text.slice(0, Math.floor((f - at) * speed) + 1));

/* ------------------------------------------------------------------ drawings */

/** Drawn Vice-City beach at sunset, w x h, origin top-left. `censor` 0..1 slides the CENSORED bar in. */
const Beach: React.FC<{ w: number; h: number; f: number; censor?: number; tint?: number }> = ({ w, h, f, censor = 0, tint = 0 }) => {
  const horizon = h * 0.5;
  const sand = h * 0.68;
  return (
    <g>
      <rect width={w} height={horizon} fill="url(#b2-vice)" />
      <circle cx={w * 0.62} cy={horizon - h * 0.02} r={h * 0.16} fill="#ffd36b" opacity=".95" />
      {Array.from({ length: 5 }, (_, i) => (
        <rect key={i} x={0} y={horizon - h * 0.02 - h * 0.12 + i * h * 0.035} width={w} height={h * 0.012} fill="#c2306b" opacity=".55" />
      ))}
      <rect y={horizon} width={w} height={sand - horizon} fill="#1d5e8c" />
      {Array.from({ length: 6 }, (_, i) => (
        <rect
          key={`w${i}`}
          x={((i * 173 + f * 2) % (w + 200)) - 200}
          y={horizon + 10 + i * ((sand - horizon) / 6)}
          width={160}
          height={5}
          fill="#9fd6ff"
          opacity=".5"
        />
      ))}
      <rect y={sand} width={w} height={h - sand} fill="#e7b77a" />
      {/* palms */}
      {[0.1, 0.9].map((px, i) => (
        <g key={`p${i}`} transform={`translate(${w * px},${h}) scale(${h / 780})`}>
          <path d={`M0,0 C${i ? -20 : 20},-160 ${i ? -50 : 50},-300 ${i ? -30 : 30},-440`} stroke="#140a1c" strokeWidth="22" fill="none" />
          {[-150, -100, -40, 20, 80, 140].map((a, k) => (
            <path
              key={k}
              d={`M${i ? -30 : 30},-440 q${Math.cos((a * Math.PI) / 180) * 90},${-60 + Math.abs(a) * 0.4} ${Math.cos((a * Math.PI) / 180) * 180},${40 + Math.abs(a) * 0.5}`}
              stroke="#140a1c"
              strokeWidth="18"
              fill="none"
              strokeLinecap="round"
            />
          ))}
        </g>
      ))}
      {/* two vague figures on the sand (silhouettes only) */}
      <g transform={`translate(${w * 0.42},${h * 0.9}) scale(${h / 780})`} fill="#3b2216">
        <circle cx="-60" cy="-190" r="26" />
        <rect x="-86" y="-162" width="52" height="150" rx="22" />
        <circle cx="60" cy="-200" r="26" />
        <rect x="34" y="-172" width="52" height="160" rx="22" />
      </g>
      {censor > 0 ? (
        <g transform={`translate(${w * 0.42},${h * 0.8}) scale(${lerp(1.6, 1, censor)})`} opacity={clamp01(censor * 3)}>
          <rect x={-w * 0.3} y={-h * 0.09} width={w * 0.6} height={h * 0.18} fill="#000" />
          <text x="0" y={h * 0.035} textAnchor="middle" fontFamily={ANTON} fontSize={h * 0.11} fill="#fff" letterSpacing="6">
            CENSORED
          </text>
        </g>
      ) : null}
      {tint > 0 ? <rect width={w} height={h} fill={RED} opacity={0.35 * tint} /> : null}
    </g>
  );
};

/** Big red X drawn over (0,0), size s. */
const Cross: React.FC<{ p: number; s?: number }> = ({ p, s = 40 }) => {
  if (p <= 0) return null;
  const a = clamp01(p * 2);
  const b = clamp01(p * 2 - 1);
  return (
    <g stroke={RED} strokeWidth={s * 0.28} strokeLinecap="round">
      <line x1={-s} y1={-s} x2={lerp(-s, s, a)} y2={lerp(-s, s, a)} />
      {b > 0 ? <line x1={s} y1={-s} x2={lerp(s, -s, b)} y2={lerp(-s, s, b)} /> : null}
    </g>
  );
};

/* ------------------------------------------------------------------ extra drawings */

/** Drawn neon club front (no people visible except silhouettes behind a CENSORED bar). */
const Club: React.FC<{ w: number; h: number; f: number; censor?: number }> = ({ w, h, f, censor = 1 }) => {
  const flick = 0.75 + 0.25 * Math.sin(f / 2.3) * (rndAt(3, Math.floor(f / 4)) > 0.15 ? 1 : 0.2);
  return (
    <g>
      <rect width={w} height={h} fill="url(#b2-night)" />
      <rect y={h * 0.78} width={w} height={h * 0.22} fill="#0d0a14" />
      {Array.from({ length: 7 }, (_, i) => (
        <rect key={i} x={i * (w / 7) + 8} y={h * 0.12} width={w / 7 - 16} height={h * 0.66} fill="#120d1f" />
      ))}
      <g filter="url(#b2-glow)" opacity={flick}>
        <rect x={w * 0.18} y={h * 0.14} width={w * 0.64} height={h * 0.2} rx="18" fill="none" stroke={PINK} strokeWidth="9" />
        <text x={w / 2} y={h * 0.29} textAnchor="middle" fontFamily={ANTON} fontSize={h * 0.13} fill={PINK} letterSpacing="10">
          CLUB
        </text>
      </g>
      <g filter="url(#b2-glow)">
        <text x={w / 2} y={h * 0.43} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={h * 0.045} fill={TEAL} letterSpacing="6">
          ★ OPEN 24/7 ★
        </text>
      </g>
      <g transform={`translate(${w / 2},${h * 0.86}) scale(${h / 780})`} fill="#2a1830">
        {[-140, -40, 60, 160].map((x, i) => (
          <g key={i}>
            <circle cx={x} cy={-200} r="24" />
            <rect x={x - 24} y={-174} width="48" height="150" rx="22" />
          </g>
        ))}
      </g>
      {censor > 0 ? (
        <g transform={`translate(${w / 2},${h * 0.72}) scale(${lerp(1.6, 1, censor)})`} opacity={clamp01(censor * 3)}>
          <rect x={-w * 0.36} y={-h * 0.08} width={w * 0.72} height={h * 0.16} fill="#000" />
          <text x="0" y={h * 0.035} textAnchor="middle" fontFamily={ANTON} fontSize={h * 0.1} fill="#fff" letterSpacing="6">
            CENSORED
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** Little stream window chrome: red LIVE badge + viewer count. */
const LiveChrome: React.FC<{ w: number; f: number; live: boolean; viewers: number }> = ({ w, f, live, viewers }) => (
  <g>
    <g transform="translate(26,26)">
      <rect width="120" height="48" rx="6" fill={live ? YTRED : "#444"} />
      <text x="60" y="34" textAnchor="middle" fontFamily={ANTON} fontSize="32" fill="#fff" letterSpacing="3" opacity={live ? (Math.floor(f / 10) % 2 ? 1 : 0.7) : 1}>
        {live ? "LIVE" : "OFF"}
      </text>
    </g>
    <g transform={`translate(${w - 26},26)`}>
      <rect x="-200" width="200" height="48" rx="6" fill="rgba(0,0,0,.65)" />
      <text x="-100" y="34" textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize="24" fill="#fff">
        👁 {fmt(viewers)}
      </text>
    </g>
  </g>
);

/* ------------------------------------------------------------------ scenes (820x780 photos) */

/** "On launch day, one streamer covered up the half-naked characters himself... and still got a strike." */
const StreamScene: React.FC<{ f: number }> = ({ f }) => {
  const cov = c("covered");
  const strike = c("strike.");
  const censor = f < cov ? 0 : sp(f, FPS, cov, springs.slam);
  const struck = ramp(f, strike, 5);
  return (
    <g>
      <Club w={IMG_W} h={IMG_H} f={f} censor={censor} />
      <rect width={IMG_W} height={IMG_H} fill={RED} opacity={0.3 * struck} />
      <LiveChrome w={IMG_W} f={f} live={struck < 1} viewers={41800 + (f % 97) * 13} />
      <Tag x={IMG_W / 2} y={440} at={c("himself...")} text="HE CENSORED IT HIMSELF" color={GREEN} size={30} />
      {f >= strike ? (
        <g transform={`translate(${IMG_W / 2},${IMG_H / 2 - 40}) scale(${sp(f, FPS, strike, springs.slam)})`}>
          <rect x="-330" y="-90" width="660" height="180" rx="12" fill="#fff" filter="url(#b2-shadow)" />
          <rect x="-330" y="-90" width="16" height="180" fill={YTRED} />
          <image href={LOGO.ytr} x="-290" y="-55" width="110" height="110" />
          <text x="-160" y="-18" fontFamily={ANTON} fontSize="46" fill={INK} letterSpacing="1">
            COMMUNITY GUIDELINES
          </text>
          <text x="-160" y="50" fontFamily={ANTON} fontSize="58" fill={YTRED} letterSpacing="3">
            STRIKE
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** "His stream went dark. Others had their streams shut down. Videos deleted." */
const DarkScene: React.FC<{ f: number }> = ({ f }) => {
  const offs = [c("dark."), c("shut") - 6, c("shut"), c("down.")];
  const del = c("deleted.");
  const tw = 400;
  const th = 300;
  return (
    <g>
      <rect width={IMG_W} height={IMG_H} fill="#08080c" />
      {offs.map((at, i) => {
        const x = 10 + (i % 2) * (tw + 0);
        const y = 30 + Math.floor(i / 2) * (th + 20);
        const off = f >= at;
        const g = f >= at && f < at + 5 ? 1 : 0;
        return (
          <g key={i} transform={`translate(${x + (g ? (rndAt(i, f) - 0.5) * 30 : 0)},${y})`}>
            <rect width={tw - 10} height={th} fill="#000" stroke="#2a2a35" strokeWidth="4" />
            {!off ? (
              <svg width={tw - 10} height={th} viewBox={`0 0 ${IMG_W} ${IMG_H}`} preserveAspectRatio="xMidYMid slice">
                <Club w={IMG_W} h={IMG_H} f={f + i * 20} censor={1} />
              </svg>
            ) : (
              <g>
                {g ? <rect width={tw - 10} height={th} fill="#fff" opacity=".6" /> : null}
                <text x={(tw - 10) / 2} y={th / 2 - 4} textAnchor="middle" fontFamily={ANTON} fontSize="40" fill="#666" letterSpacing="3">
                  STREAM OFFLINE
                </text>
                <text x={(tw - 10) / 2} y={th / 2 + 40} textAnchor="middle" fontFamily={MONO} fontSize="20" fill="#555">
                  removed by YouTube
                </text>
              </g>
            )}
            <rect x="12" y="12" width="70" height="30" rx="4" fill={off ? "#444" : YTRED} />
            <text x="47" y="34" textAnchor="middle" fontFamily={ANTON} fontSize="20" fill="#fff">
              {off ? "OFF" : "LIVE"}
            </text>
          </g>
        );
      })}
      {f >= c("Videos") ? (
        <g transform={`translate(${IMG_W / 2},${IMG_H - 70}) rotate(-2) scale(${sp(f, FPS, c("Videos"), springs.snappy)})`}>
          <rect x="-300" y="-46" width="600" height="92" fill={PAPER} />
          <text x="0" y="18" textAnchor="middle" fontFamily={ANTON} fontSize="52" fill={INK} letterSpacing="2">
            🗑 VIDEOS {f >= del ? "DELETED" : "..."}
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** Post card used for TeamYouTube's reply. */
const PostCard: React.FC<{ f: number; typeAt: number; deleted?: number }> = ({ f, typeAt, deleted = 0 }) => {
  const line1 = typed(f, typeAt, "Some GTA 6 gameplay may not", 1.3);
  const line2 = typed(f, typeAt + 22, "be suitable for YouTube.", 1.3);
  return (
    <g>
      <rect x="-360" y="-200" width="720" height="400" rx="22" fill="#15181e" stroke="#2f3540" strokeWidth="3" filter="url(#b2-shadow)" />
      <g opacity={1 - 0.85 * deleted}>
        <circle cx="-290" cy="-130" r="44" fill={YTRED} />
        <image href={LOGO.ytw} x="-318" y="-158" width="56" height="56" />
        <text x="-226" y="-138" fontFamily={MONO} fontWeight={700} fontSize="30" fill="#fff">
          TeamYouTube
        </text>
        <text x="-226" y="-102" fontFamily={MONO} fontSize="22" fill="#8a93a3">
          @TeamYouTube · 19 Nov
        </text>
        <text x="-320" y="-20" fontFamily={MONO} fontWeight={700} fontSize="30" fill="#fff">
          "{line1}
        </text>
        <text x="-320" y="28" fontFamily={MONO} fontWeight={700} fontSize="30" fill="#fff">
          {line2}
          {line2.length >= 24 ? '"' : ""}
        </text>
        <text x="-320" y="92" fontFamily={MONO} fontSize="22" fill="#8a93a3">
          {typed(f, typeAt + 42, "...may lead to strikes or channel deletion.", 1.6)}
        </text>
      </g>
      {deleted > 0 ? (
        <g opacity={clamp01(deleted * 2)}>
          <rect x="-360" y="-200" width="720" height="400" rx="22" fill="#0d0f13" opacity=".75" />
          <text x="0" y="14" textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize="34" fill="#9aa3b5">
            This post was deleted.
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** "Then YouTube posted this: '...' Channels could be deleted." */
const PostScene: React.FC<{ f: number }> = ({ f }) => {
  const ch = c("Channels");
  const alarm = f >= ch ? 0.5 + 0.5 * Math.sin(f / 2.2) : 0;
  return (
    <g>
      <rect width={IMG_W} height={IMG_H} fill="#0a0b10" />
      <rect width={IMG_W} height={IMG_H} fill={RED} opacity={0.12 * alarm} />
      <g transform="translate(410,330)">
        <PostCard f={f} typeAt={c("Some")} />
      </g>
      {f >= ch ? (
        <g transform={`translate(410,650) rotate(-3) scale(${sp(f, FPS, ch, springs.slam)})`}>
          <rect x="-330" y="-62" width="660" height="124" fill={RED} />
          <text x="0" y="26" textAnchor="middle" fontFamily={ANTON} fontSize="70" fill="#fff" letterSpacing="3">
            CHANNEL DELETION?
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** "...they deleted the post." */
const GoneScene: React.FC<{ f: number }> = ({ f }) => {
  const del = c("deleted", 2);
  return (
    <g>
      <rect width={IMG_W} height={IMG_H} fill="#0a0b10" />
      <g transform="translate(410,360)">
        <PostCard f={f} typeAt={-200} deleted={ease(ramp(f, del, 8))} />
      </g>
      <Stamp x={430} y={360} at={del + 4} text="DELETED" size={110} r={-9} />
      <Tag x={410} y={690} at={c("post.")} text="SAME DAY" color={SUN} size={40} />
    </g>
  );
};

/** "So if you upload GTA 6, mark it eighteen-plus... and skip the strip club." */
const FixScene: React.FC<{ f: number }> = ({ f }) => {
  const on = ramp(f, c("mark"), 6);
  const skip = c("skip");
  return (
    <g>
      <rect width={IMG_W} height={IMG_H} fill="#0b0c12" />
      <Logo href={LOGO.gta} ar={AR.gta} x={170} y={100} h={120} at={c("GTA", 2)} />
      <Logo href={LOGO.ytr} ar={AR.yt} x={360} y={100} h={110} at={c("upload")} />
      <g transform="translate(410,320)">
        <rect x="-360" y="-90" width="720" height="190" rx="14" fill="#1b1e2a" stroke="#30364a" strokeWidth="3" />
        <text x="-330" y="-40" fontFamily={MONO} fontSize="22" fill="#9aa3b5">
          UPLOAD › AUDIENCE
        </text>
        <text x="-330" y="30" fontFamily={ANTON} fontSize="46" fill="#fff" letterSpacing="1">
          AGE RESTRICT 18+
        </text>
        <g transform="translate(240,14)">
          <rect x="-80" y="-40" width="160" height="80" rx="40" fill={on > 0.5 ? GREEN : "#4a4f60"} />
          <circle cx={lerp(-40, 40, ease(on))} cy="0" r="32" fill="#fff" />
          <text x="0" y="78" textAnchor="middle" fontFamily={ANTON} fontSize="30" fill={on > 0.5 ? GREEN : "#9aa3b5"}>
            {on > 0.5 ? "ON" : "OFF"}
          </text>
        </g>
      </g>
      {f >= skip - 3 ? (
        <g transform={`translate(410,600) scale(${sp(f, FPS, skip - 3, springs.slam)})`}>
          <svg x={-250} y={-120} width="500" height="240" viewBox={`0 0 ${IMG_W} ${IMG_H}`} preserveAspectRatio="xMidYMid slice">
            <Club w={IMG_W} h={IMG_H} f={f} censor={1} />
          </svg>
          <rect x="-250" y="-120" width="500" height="240" fill="none" stroke="#fff" strokeWidth="5" />
          <Cross p={ramp(f, c("strip"), 8)} s={90} />
        </g>
      ) : null}
      <Stamp x={600} y={110} at={c("So")} text="DO THIS" size={58} r={6} color={GREEN} />
    </g>
  );
};

type Key = "stream" | "dark" | "post" | "gone" | "fix";
const POL: Record<Key, P> = {
  stream: { x: 700, y: 950, r: -2, label: "19 NOV · LAUNCH DAY" },
  dark: { x: 1850, y: 1630, r: 3, label: "STREAMS SHUT DOWN" },
  post: { x: 700, y: 2310, r: -3, label: "TEAMYOUTUBE · ON X" },
  gone: { x: 1850, y: 2990, r: 2, label: "THEN... GONE" },
  fix: { x: 700, y: 3670, r: -2, label: "HOW NOT TO GET STRUCK" },
};
const ORDER: Key[] = ["stream", "dark", "post", "gone", "fix"];
const SCENES: Record<Key, React.FC<{ f: number }>> = {
  stream: StreamScene,
  dark: DarkScene,
  post: PostScene,
  gone: GoneScene,
  fix: FixScene,
};
const pinOf = (p: P) => ({ x: p.x, y: p.y - PH / 2 + 14 });

/* ------------------------------------------------------------------ camera */

type K = { at: number; x: number; y: number; z: number };
const MOVE = 16;
const Z = 0.85;
const camKeys = (): K[] => {
  const v = (p: P, dy = 230) => ({ x: p.x + 70, y: p.y + dy });
  return [
    { at: 0, ...v(POL.stream), z: Z },
    { at: c("His") - 6, ...v(POL.dark), z: Z },
    { at: c("Then") - 5, ...v(POL.post), z: Z },
    { at: c("they") - 6, ...v(POL.gone), z: Z },
    { at: c("So") - 5, ...v(POL.fix), z: Z },
    { at: c("Fair") - 4, x: 1300, y: 2400, z: 0.28 },
  ];
};

const useCamera = () => {
  const f = useCurrentFrame();
  const keys = React.useMemo(camKeys, []);
  let i = 0;
  for (let k = 0; k < keys.length; k++) if (f >= keys[k].at) i = k;
  const cur = keys[i];
  const prev = i > 0 ? keys[i - 1] : cur;
  const t = i > 0 ? clamp01((f - cur.at) / MOVE) : 1;
  const e = ease(t);
  const next = keys[i + 1]?.at ?? BAN_PART2_FRAMES;
  const hold = clamp01((f - cur.at - MOVE) / Math.max(1, next - cur.at - MOVE));
  const dip = i > 0 ? 1 - 0.2 * Math.sin(Math.PI * t) : 1;
  return { x: lerp(prev.x, cur.x, e), y: lerp(prev.y, cur.y, e), z: lerp(prev.z, cur.z, e) * dip * (1 + 0.06 * hold), rot: Math.sin(f / 70) * 0.4 };
};

/* ------------------------------------------------------------------ glitch wrapper */
const Glitch: React.FC<{ f: number; g: number; id: string; children: React.ReactNode }> = ({ f, g, id, children }) => {
  if (g <= 0.02) return <>{children}</>;
  const rnd = (n: number) => rndAt(n, f);
  return (
    <g>
      <defs>
        <filter id={`${id}-r`}>
          <feColorMatrix values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" />
        </filter>
        <filter id={`${id}-c`}>
          <feColorMatrix values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" />
        </filter>
      </defs>
      {children}
      <g filter={`url(#${id}-r)`} transform={`translate(${-46 * g},0)`} style={{ mixBlendMode: "screen" }} opacity=".9">
        {children}
      </g>
      <g filter={`url(#${id}-c)`} transform={`translate(${46 * g},0)`} style={{ mixBlendMode: "screen" }} opacity=".9">
        {children}
      </g>
      {Array.from({ length: 8 }, (_, i) => {
        const y = rnd(i + 10) * SHORT_H;
        const h = 20 + rnd(i + 30) * 150;
        const dx = (rnd(i + 50) - 0.5) * 420 * g;
        return (
          <g key={i} clipPath={`inset(${y}px 0 ${Math.max(0, SHORT_H - y - h)}px 0)`} transform={`translate(${dx},0)`}>
            {children}
          </g>
        );
      })}
      {Array.from({ length: 5 }, (_, i) => (
        <rect key={`b${i}`} x="0" y={rnd(i + 80) * SHORT_H} width={SHORT_W} height={6 + rnd(i + 90) * 26} fill={[PINK, TEAL, "#fff", GREEN, RED][i]} opacity={0.75 * g} />
      ))}
    </g>
  );
};

/* ------------------------------------------------------------------ full-screen hook (0 .. "On launch day") */

const Hook: React.FC<{ f: number }> = ({ f }) => {
  const outAt = c("On") - 3;
  if (f > outAt + 10) return null;
  const out = ease(ramp(f, outAt, 9));
  const logo = usePop(0, springs.slam);
  const psAt = c("PlayStation...");
  const ytAt = c("YouTube");
  const punAt = c("punishing");
  const burst = (at: number, len: number) => (f >= at && f < at + len ? 1 - (f - at) / len : 0);
  const g = Math.max(burst(0, 18), burst(psAt, 8) * 0.6, burst(ytAt - 2, 12) * 0.9, burst(punAt - 2, 16));
  const flash = Math.max(0, 0.6 - f / 6) + burst(punAt, 6) * 0.9 + burst(ytAt, 3) * 0.4;
  const shake = g * 38;
  const sx = (rndAt(1, f) - 0.5) * shake;
  const sy = (rndAt(2, f) - 0.5) * shake;
  const struck = ramp(f, punAt, 6);
  const ps = f < psAt ? 0 : sp(f, FPS, psAt, springs.slam);
  const yt = f < ytAt ? 0 : sp(f, FPS, ytAt, springs.slam);
  const psDim = ramp(f, ytAt, 6);
  const blink = Math.floor(f / 6) % 2 ? 1 : 0.45;
  const scene = (
    <g>
      <rect width={SHORT_W} height={SHORT_H} fill="#07070c" />
      <rect width={SHORT_W} height={SHORT_H} fill={RED} opacity={0.18 * struck + 0.07 * struck * Math.sin(f / 2)} />
      {Array.from({ length: 24 }, (_, i) => (
        <rect key={`sl${i}`} x="0" y={(i * 80 + f * 6) % SHORT_H} width={SHORT_W} height="2" fill={struck > 0 ? RED : "#2a2f45"} opacity=".35" />
      ))}
      {/* frame-0 shock: PART 2 banner + strike warning */}
      <g transform="translate(490,250)">
        <rect x="-430" y="-48" width="860" height="92" fill={RED} />
        <text x="0" y="22" textAnchor="middle" fontFamily={ANTON} fontSize="62" fill="#fff" letterSpacing="5" opacity={blink}>
          ⚠ GTA 6 BAN · PART 2
        </text>
      </g>
      <g transform={`translate(490,470) scale(${lerp(2.6, 1, logo)}) rotate(${-3 + (struck > 0 ? (rndAt(5, f) - 0.5) * 4 : 0)})`}>
        <image href={LOGO.gta} x={-200} y={-200 / AR.gta} width={400} height={400 / AR.gta} filter="url(#b2-shadow)" />
      </g>
      {/* the live stream */}
      <g transform="translate(490,1000) rotate(-2)">
        <rect x="-400" y="-300" width="800" height="600" fill="#F1ECE2" filter="url(#b2-shadow)" />
        <svg x={-370} y={-270} width="740" height="500" viewBox={`0 0 ${IMG_W} ${IMG_H}`} preserveAspectRatio="xMidYMid slice">
          <Club w={IMG_W} h={IMG_H} f={f} censor={1} />
          <LiveChrome w={IMG_W} f={f} live={struck < 1} viewers={41800 + (f % 97) * 13} />
          {struck > 0 ? <rect width={IMG_W} height={IMG_H} fill={RED} opacity={0.35 * struck} /> : null}
        </svg>
        <text x="0" y="276" textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize="30" fill="#2a2a2a" letterSpacing="3">
          GTA 6 · LIVESTREAM
        </text>
      </g>
      {/* PlayStation (part 1) gets crossed out, then YouTube slams in */}
      {ps > 0 ? (
        <g transform={`translate(230,730) rotate(-8) scale(${lerp(2.4, 1, ps) * (1 - 0.25 * psDim)})`} opacity={1 - 0.5 * psDim}>
          <circle r="100" fill={PSBLUE} stroke="#fff" strokeWidth="8" />
          <image href={LOGO.psw} x={-68} y={-68} width={136} height={136} />
          <text x="0" y="150" textAnchor="middle" fontFamily={ANTON} fontSize="40" fill="#fff" letterSpacing="2">
            PART 1
          </text>
          <Cross p={ramp(f, ytAt - 4, 8)} s={80} />
        </g>
      ) : null}
      {yt > 0 ? (
        <g transform={`translate(760,730) rotate(8) scale(${lerp(2.6, 1, yt)})`}>
          <circle r="120" fill="#fff" stroke={YTRED} strokeWidth="10" />
          <image href={LOGO.ytr} x={-85} y={-85} width={170} height={170} />
        </g>
      ) : null}
      {f >= punAt ? (
        <g transform="translate(490,1000)">
          <Stamp x={0} y={0} at={punAt} text="STRIKE" size={170} r={-9} />
        </g>
      ) : null}
      {f >= c("GTA") ? (
        <g transform={`translate(490,1400) rotate(-3) scale(${sp(f, FPS, c("GTA"), springs.slam)})`}>
          <rect x="-380" y="-66" width="760" height="122" fill={SUN} />
          <text x="0" y="34" textAnchor="middle" fontFamily={ANTON} fontSize="80" fill={INK} letterSpacing="3">
            FOR PLAYING GTA 6
          </text>
        </g>
      ) : null}
    </g>
  );
  return (
    <AbsoluteFill style={{ opacity: 1 - out, transform: `scale(${lerp(1, 0.42, out)}) rotate(${-6 * out}deg)` }}>
      <svg width={SHORT_W} height={SHORT_H} viewBox={`0 0 ${SHORT_W} ${SHORT_H}`} style={{ position: "absolute", inset: 0 }}>
        <SvgDefs />
        <g transform={`translate(${sx},${sy})`}>
          <Glitch f={f} g={g} id="b2-hk">
            {scene}
          </Glitch>
        </g>
      </svg>
      <AbsoluteFill style={{ background: "#fff", opacity: Math.min(1, flash) }} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ "but then..." twist punch */

const TwistPunch: React.FC<{ f: number }> = ({ f }) => {
  const at = c("But");
  const end = c("they") - 1;
  if (f < at - 2 || f > end + 6) return null;
  const inn = ease(ramp(f, at - 2, 5));
  const out = ease(ramp(f, end - 3, 4));
  const g = f < at + 6 ? 1 - (f - at + 2) / 8 : 0;
  const s = sp(f, FPS, at, springs.slam);
  const scene = (
    <g>
      <rect width={SHORT_W} height={SHORT_H} fill="#050509" opacity={0.9} />
      <g transform={`translate(490,560) scale(${lerp(2.2, 1, s)})`}>
        <circle r="140" fill="#fff" stroke={YTRED} strokeWidth="10" />
        <image href={LOGO.ytr} x={-100} y={-100} width={200} height={200} />
      </g>
      <g transform={`translate(490,900) rotate(-4) scale(${lerp(2.2, 1, s)})`}>
        <rect x="-400" y="-110" width="800" height="220" fill={SUN} />
        <text x="0" y="-10" textAnchor="middle" fontFamily={ANTON} fontSize="96" fill={INK} letterSpacing="4">
          BUT THEN...
        </text>
        <text x="0" y="86" textAnchor="middle" fontFamily={ANTON} fontSize="80" fill={RED} letterSpacing="3">
          PLOT TWIST
        </text>
      </g>
    </g>
  );
  return (
    <AbsoluteFill style={{ opacity: inn * (1 - out) }}>
      <svg width={SHORT_W} height={SHORT_H} viewBox={`0 0 ${SHORT_W} ${SHORT_H}`} style={{ position: "absolute", inset: 0 }}>
        <Glitch f={f} g={g} id="b2-tp">
          {scene}
        </Glitch>
      </svg>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ the board */

const Board: React.FC<{ f: number }> = ({ f }) => {
  const keys = camKeys();
  return (
    <svg width={BW} height={BH} viewBox={`0 0 ${BW} ${BH}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <SvgDefs />
      <rect x="-1200" y="-1200" width={BW + 2400} height={BH + 2400} fill="#1a120c" />
      <rect x="-1200" y="-1200" width={BW + 2400} height={BH + 2400} fill="#fff" filter="url(#b2-cork)" />
      {Array.from({ length: 30 }, (_, i) => {
        const x = (i * 613) % BW;
        const y = (i * 1031) % BH;
        return (
          <g key={i} transform={`translate(${x},${y}) rotate(${((i * 37) % 30) - 15})`} opacity=".55">
            <rect x="-110" y="-70" width="220" height="140" fill="#d8cfbb" />
            {[0, 1, 2].map((k) => (
              <rect key={k} x="-90" y={-44 + k * 30} width={160 - k * 30} height="12" fill="#8a8170" />
            ))}
          </g>
        );
      })}
      <RedString pts={ORDER.map((k) => pinOf(POL[k]))} at={keys.slice(1, 5).map((k) => k.at)} />

      {/* title card */}
      <g transform={`translate(${POL.stream.x},${POL.stream.y - PH / 2 - 200}) rotate(-3)`}>
        <rect x="-360" y="-150" width="720" height="290" fill="#000" opacity=".45" transform="translate(10,14)" />
        <rect x="-360" y="-150" width="720" height="290" fill={PAPER} />
        <image href={LOGO.gta} x="-340" y="-130" width={250 * AR.gta} height={250} />
        <text x="140" y="-30" textAnchor="middle" fontFamily={ANTON} fontSize="70" fill={INK} letterSpacing="3">
          BAN
        </text>
        <text x="140" y="60" textAnchor="middle" fontFamily={ANTON} fontSize="70" fill={RED} letterSpacing="3">
          PART 2
        </text>
        <Pin x={320} y={-140} />
      </g>

      {ORDER.map((k, i) => {
        const S = SCENES[k];
        return (
          <Polaroid key={k} p={POL[k]} at={i === 0 ? -100 : keys[i].at - 6}>
            <S f={f} />
          </Polaroid>
        );
      })}

      {/* side evidence */}
      <g transform={`translate(${POL.stream.x + 560},${POL.stream.y + 380}) rotate(6)`}>
        <rect x="-150" y="-150" width="300" height="300" fill={PAPER} />
        <image href={LOGO.ytr} x="-110" y="-110" width="220" height="220" />
        <Pin x={0} y={-140} />
      </g>
      <g transform={`translate(${POL.post.x + 560},${POL.post.y - 380}) rotate(-5)`}>
        <rect x="-170" y="-170" width="340" height="340" fill={PAPER} />
        <image href={LOGO.tw} x="-80" y="-140" width="160" height="160" />
        <text x="0" y="70" textAnchor="middle" fontFamily={ANTON} fontSize="40" fill={INK}>
          STREAMERS FLED
        </text>
        <text x="0" y="130" textAnchor="middle" fontFamily={ANTON} fontSize="46" fill={TWITCH}>
          3.31M ON TWITCH
        </text>
        <Pin x={0} y={-160} />
      </g>
      <Note x={POL.dark.x - 300} y={POL.dark.y + 480} r={-6} w={420} h={130} at={c("Others")} color="#f2c230">
        <text x="0" y="24" textAnchor="middle" fontFamily={ANTON} fontSize="58" fill={INK}>
          NOT JUST HIM
        </text>
      </Note>
      <Note x={POL.gone.x - 300} y={POL.gone.y + 480} r={5} w={420} h={130} at={c("post.")} color="#f2c230">
        <text x="0" y="24" textAnchor="middle" fontFamily={ANTON} fontSize="58" fill={INK}>
          NO EXPLANATION
        </text>
      </Note>
    </svg>
  );
};

/* ------------------------------------------------------------------ main */

const EndCard: React.FC = () => {
  const s = usePop(c("Fair") - 2);
  const s2 = usePop(c("ridiculous?") - 2);
  const s3 = usePop(c("ridiculous?") + 14);
  const s4 = usePop(c("ridiculous?") + 26);
  if (s <= 0) return null;
  const box: React.CSSProperties = { padding: "18px 40px", boxShadow: "10px 14px 0 rgba(0,0,0,0.5)", fontFamily: ANTON, whiteSpace: "nowrap", letterSpacing: 3 };
  return (
    <div style={{ position: "absolute", left: 60, width: 840, top: 230, display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 40, transform: `scale(${lerp(1.5, 1, s)})`, opacity: clamp01(s * 3) }}>
        <img src={LOGO.ytr} style={{ width: 140, filter: "drop-shadow(5px 8px 0 rgba(0,0,0,.5))" }} />
        <img src={LOGO.gta} style={{ width: 280, filter: "drop-shadow(6px 10px 0 rgba(0,0,0,.5))" }} />
      </div>
      <div style={{ ...box, transform: `scale(${lerp(1.6, 1, s)}) rotate(-3deg)`, opacity: clamp01(s * 3), background: PAPER, color: INK, fontSize: 96 }}>
        FAIR
      </div>
      {s2 > 0 ? (
        <div style={{ ...box, transform: `scale(${lerp(1.6, 1, s2)}) rotate(2deg)`, opacity: clamp01(s2 * 3), background: RED, color: "#fff", fontSize: 96 }}>
          OR RIDICULOUS?
        </div>
      ) : null}
      {s3 > 0 ? (
        <div style={{ transform: `scale(${s3}) rotate(-2deg)`, background: SUN, padding: "12px 30px", fontFamily: ANTON, fontSize: 52, color: INK, letterSpacing: 2 }}>COMMENT FAIR OR RIDICULOUS ↓</div>
      ) : null}
      {s4 > 0 ? (
        <div style={{ transform: `scale(${s4}) rotate(2deg)`, background: "#0b0b0f", border: `5px solid ${GREEN}`, padding: "12px 30px", fontFamily: ANTON, fontSize: 52, color: GREEN, letterSpacing: 2 }}>
          FOLLOW FOR PART 3 →
        </div>
      ) : null}
    </div>
  );
};

export const GTA6BanPart2: React.FC<z.infer<typeof banPart2Schema>> = ({ showCaptions }) => {
  const f = useCurrentFrame();
  const cam = useCamera();
  const keys = camKeys();
  const dark = ease(ramp(f, c("Fair") - 4, 10));
  return (
    <AbsoluteFill style={{ background: "#120c08", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: BW,
          height: BH,
          transformOrigin: "0 0",
          transform: `translate(540px,900px) rotate(${cam.rot}deg) scale(${cam.z}) translate(${-cam.x}px,${-cam.y}px)`,
        }}
      >
        <Board f={f} />
      </div>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 45% 42%, rgba(255,179,92,0.12) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.78) 100%)" }} />
      <AbsoluteFill style={{ background: "#000", opacity: 0.6 * dark }} />
      <Grain f={f} />
      <TwistPunch f={f} />
      <Hook f={f} />
      <EndCard />
      <ShortCaptions
        words={WORDS}
        enabled={showCaptions}
        hide={[
          [0, c("On") - 2],
          [c("But") - 2, c("they") + 1],
          [c("Fair") - 2, BAN_PART2_FRAMES],
        ]}
        centerY={1250}
        fontSize={60}
        maxWords={4}
        maxChars={22}
        left={170}
        right={170}
        hot={["gta", "6", "youtube", "playstation", "strike", "dark", "deleted", "censored", "half-naked", "suitable", "channels", "eighteen-plus", "strip", "club", "but", "himself"]}
      />
      <Audio src={staticFile("shorts/banpart2/vo.mp3")} />
      <Loop durationInFrames={Math.round(62 * FPS)}>
        <Audio src={staticFile("shorts/cyberleak/bed.mp3")} volume={0.16} />
      </Loop>
      {/* hook */}
      <Sfx name="slam" at={0} volume={1} />
      <Sfx name="glitch" at={0} volume={0.95} />
      <Sfx name="error" at={1} volume={0.7} />
      <Sfx name="slam" at={c("PlayStation...")} volume={0.7} />
      <Sfx name="glitch" at={c("YouTube") - 2} volume={0.8} />
      <Sfx name="slam" at={c("YouTube")} volume={0.9} />
      <Sfx name="glitch" at={c("punishing") - 2} volume={0.95} />
      <Sfx name="crash" at={c("punishing")} volume={0.8} />
      <Sfx name="stamp" at={c("punishing")} volume={1} />
      <Sfx name="pop" at={c("GTA")} volume={0.6} />
      <Sfx name="whoosh" at={c("On") - 4} volume={0.8} />
      {keys.slice(1, 5).map((k, i) => (
        <Sfx key={i} name="whoosh" at={k.at - 2} volume={0.7} />
      ))}
      {/* stream */}
      <Sfx name="stamp" at={c("covered")} volume={0.7} />
      <Sfx name="pop" at={c("himself...")} volume={0.5} />
      <Sfx name="error" at={c("strike.")} volume={0.9} />
      <Sfx name="slam" at={c("strike.")} volume={0.8} />
      {/* dark */}
      <Sfx name="click" at={c("dark.")} volume={0.9} />
      <Sfx name="click" at={c("shut") - 6} volume={0.7} />
      <Sfx name="click" at={c("shut")} volume={0.7} />
      <Sfx name="click" at={c("down.")} volume={0.7} />
      <Sfx name="stamp" at={c("deleted.")} volume={0.8} />
      {/* post */}
      <Sfx name="notify" at={c("posted")} volume={0.7} />
      <Sfx name="type" at={c("Some")} durationInFrames={50} volume={0.35} />
      <Sfx name="rumble" at={c("Channels")} volume={0.6} />
      <Sfx name="slam" at={c("Channels")} volume={0.8} />
      {/* twist */}
      <Sfx name="glitch" at={c("But") - 2} volume={0.9} />
      <Sfx name="slam" at={c("But")} volume={0.9} />
      <Sfx name="error" at={c("deleted", 2)} volume={0.7} />
      <Sfx name="stamp" at={c("deleted", 2) + 4} volume={1} />
      {/* fix */}
      <Sfx name="stamp" at={c("So")} volume={0.7} />
      <Sfx name="pop" at={c("upload")} volume={0.5} />
      <Sfx name="click" at={c("mark")} volume={0.9} />
      <Sfx name="slam" at={c("skip") - 3} volume={0.7} />
      <Sfx name="error" at={c("strip")} volume={0.6} />
      {/* end card */}
      <Sfx name="whoosh" at={c("Fair") - 4} volume={0.8} />
      <Sfx name="slam" at={c("Fair") - 2} volume={0.8} />
      <Sfx name="slam" at={c("ridiculous?") - 2} volume={0.8} />
      <Sfx name="pop" at={c("ridiculous?") + 14} volume={0.5} />
      <Sfx name="pop" at={c("ridiculous?") + 26} volume={0.5} />
    </AbsoluteFill>
  );
};
