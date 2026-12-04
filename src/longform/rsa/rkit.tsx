import React from "react";
import { staticFile } from "remotion";
import { springs } from "../../theme";
import {
  ANTON, Bg, clamp01, ease, GREEN, IMG_H, IMG_W, INK, lerp, MONO, PAPER, pop, ramp, RED, rndAt, SANS, Stamp, SUN, TEAL, typed,
} from "../rockstar/kit";

/*
 * RSA-2048 long-form drawing kit (cards are IMG_W x IMG_H SVG "photos" pinned on the evidence board).
 * Reuses the Rockstar kit primitives; everything here is RSA-specific.
 */

const A = (n: string) => staticFile(`longform/rsa/${n}`);
export const RL = {
  nsa: A("nsa-seal.png"),
  banner: A("nsa-advisory-banner.png"),
  musk: A("musk-upgrade-tweet.png"),
  prince: A("prince-thread-full.png"),
  princeAssume: A("prince-assume-tweet.png"),
  cloudflare: A("cloudflare.svg"),
  google: A("google.svg"),
  apple: A("apple.svg"),
  amazon: A("amazon.svg"),
  anthropic: A("anthropic.svg"),
  openai: A("openai.svg"),
  oracle: A("oracle.svg"),
  microsoft: A("microsoft.svg"),
  x: A("x.svg"),
  bitcoin: A("bitcoin.svg"),
};
export const EIGHT: { href: string; name: string }[] = [
  { href: RL.amazon, name: "AMAZON" },
  { href: RL.apple, name: "APPLE" },
  { href: RL.google, name: "GOOGLE" },
  { href: RL.microsoft, name: "MICROSOFT" },
  { href: RL.openai, name: "OPENAI" },
  { href: RL.anthropic, name: "ANTHROPIC" },
  { href: RL.oracle, name: "ORACLE" },
  { href: RL.cloudflare, name: "CLOUDFLARE" },
];

/* ------------------------------------------------------------------ stick figure */

/** Line stick figure, origin at feet. pose: stand | type | point | panic | spy */
export const Stick: React.FC<{ x: number; y: number; s?: number; c?: string; pose?: string; f?: number; hood?: boolean }> = ({
  x,
  y,
  s = 1,
  c = "#f2ece0",
  pose = "stand",
  f = 0,
  hood = false,
}) => {
  const w = Math.sin(f / 4) * 6;
  const arms: Record<string, string> = {
    stand: "M0,-78 L-26,-40 M0,-78 L26,-40",
    type: `M0,-78 L30,-58 L52,${-60 + w} M0,-78 L26,-56 L46,${-54 - w}`,
    point: "M0,-78 L-24,-40 M0,-78 L46,-96",
    panic: `M0,-78 L-34,${-118 + w} M0,-78 L34,${-118 - w}`,
    spy: "M0,-78 L28,-64 L40,-80 M0,-78 L-20,-46",
  };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`} stroke={c} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <circle cx="0" cy="-104" r="18" fill={hood ? "#111" : "none"} />
      {hood ? <path d="M-24,-96 Q-24,-132 0,-132 Q24,-132 24,-96" stroke={RED} /> : null}
      <path d="M0,-86 L0,-36 M0,-36 L-20,0 M0,-36 L20,0" />
      <path d={arms[pose] ?? arms.stand} />
    </g>
  );
};

/* ------------------------------------------------------------------ padlock */

export const Padlock: React.FC<{
  x: number;
  y: number;
  s?: number;
  f: number;
  openAt?: number;
  crackAt?: number;
  label?: string;
  color?: string;
  glow?: boolean;
}> = ({ x, y, s = 1, f, openAt = 1e9, crackAt = 1e9, label, color = SUN, glow = false }) => {
  const o = ease(ramp(f, openAt, 10));
  const c = ease(ramp(f, crackAt, 8));
  const shake = f >= crackAt && f < crackAt + 10 ? (rndAt(3, f) - 0.5) * 14 : 0;
  return (
    <g transform={`translate(${x + shake},${y}) scale(${s})`}>
      <path
        d="M-62,-20 L-62,-80 Q-62,-142 0,-142 Q62,-142 62,-80 L62,-20"
        fill="none"
        stroke="#c9ccd4"
        strokeWidth="22"
        transform={`translate(0,${-36 * o}) rotate(${-14 * o} 62 -20)`}
      />
      <rect x={-100} y={-30} width={200} height={170} rx="22" fill={color} stroke="#000" strokeWidth="6" filter={glow ? "url(#rk-glow)" : undefined} />
      <circle cx="0" cy="38" r="22" fill={INK} />
      <rect x={-9} y={44} width={18} height={50} rx="6" fill={INK} />
      {label ? (
        <text x={0} y={128} textAnchor="middle" fontFamily={ANTON} fontSize={label.length > 6 ? 30 : 38} fill={INK} letterSpacing="2">
          {label}
        </text>
      ) : null}
      {c > 0 ? (
        <path
          d="M-60,-30 L-44,10 L-78,50 L-44,96 L-62,140 M-44,10 L-20,28 M58,-30 L42,8 L74,46"
          fill="none"
          stroke="#000"
          strokeWidth="7"
          strokeDasharray="400"
          strokeDashoffset={400 * (1 - c)}
        />
      ) : null}
    </g>
  );
};

/* ------------------------------------------------------------------ generic cards */

/** Full-card screenshot / image with optional highlight boxes (in image-fraction coords). */
export const Shot: React.FC<{ f: number; href: string; ar: number; at?: number; hl?: { at: number; x: number; y: number; w: number; h: number }[]; bg?: string; pad?: number }> = ({
  f,
  href,
  ar,
  at = -100,
  hl = [],
  bg = "#0b0c12",
  pad = 24,
}) => {
  let w = IMG_W - pad * 2;
  let h = w / ar;
  if (h > IMG_H - pad * 2) {
    h = IMG_H - pad * 2;
    w = h * ar;
  }
  const x0 = (IMG_W - w) / 2;
  const y0 = (IMG_H - h) / 2;
  const s = at < 0 ? 1 : pop(f, at, springs.snappy);
  return (
    <g>
      <Bg c={bg} />
      <g opacity={clamp01(s * 3)} transform={`translate(${IMG_W / 2},${IMG_H / 2}) scale(${lerp(1.2, 1, s)}) translate(${-IMG_W / 2},${-IMG_H / 2})`}>
        <image href={href} x={x0} y={y0} width={w} height={h} filter="url(#rk-shadow)" preserveAspectRatio="xMidYMid meet" />
        {hl.map((b, i) => {
          const p = ease(ramp(f, b.at, 8));
          if (p <= 0) return null;
          return (
            <rect key={i} x={x0 + b.x * w - 6} y={y0 + b.y * h - 6} width={(b.w * w + 12) * p} height={b.h * h + 12} fill={SUN} opacity=".28" stroke={SUN} strokeWidth="5" />
          );
        })}
      </g>
    </g>
  );
};

/** Logo grid that pops in one by one. */
export const LogoGrid: React.FC<{ f: number; items: { href: string; name: string; at: number }[]; cols?: number; bg?: string }> = ({ f, items, cols = 4, bg = "#0b0c12" }) => {
  const rows = Math.ceil(items.length / cols);
  const cw = (IMG_W - 40) / cols;
  const rh = (IMG_H - 60) / rows;
  return (
    <g>
      <Bg c={bg} />
      {items.map((it, i) => {
        const s = pop(f, it.at, springs.snappy);
        if (s <= 0) return null;
        const cx = 20 + cw * (i % cols) + cw / 2;
        const cy = 30 + rh * Math.floor(i / cols) + rh / 2;
        return (
          <g key={i} transform={`translate(${cx},${cy}) scale(${lerp(1.6, 1, s)})`} opacity={clamp01(s * 3)}>
            <rect x={-cw / 2 + 10} y={-rh / 2 + 10} width={cw - 20} height={rh - 20} rx="12" fill="#171a24" stroke="#2c3142" strokeWidth="3" />
            <image href={it.href} x={-40} y={-rh / 2 + 34} width={80} height={80} />
            <text x={0} y={rh / 2 - 34} textAnchor="middle" fontFamily={ANTON} fontSize={26} fill="#fff" letterSpacing="2">
              {it.name}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/** Brick wall with a chalk door outline drawing itself at `doorAt`. */
export const Wall: React.FC<{ f: number; doorAt?: number; openAt?: number; label?: string }> = ({ f, doorAt = 1e9, openAt = 1e9, label }) => {
  const d = ease(ramp(f, doorAt, 18));
  const o = ease(ramp(f, openAt, 12));
  return (
    <g>
      <Bg c="#1a0f0b" />
      {Array.from({ length: 12 }, (_, r) =>
        Array.from({ length: 9 }, (_, c) => (
          <rect key={`${r}-${c}`} x={c * 84 - (r % 2) * 42} y={r * 44} width={80} height={40} fill={r % 3 ? "#6e3424" : "#5e2b1e"} stroke="#2a140d" strokeWidth="3" />
        )),
      )}
      <rect width={IMG_W} height={IMG_H} fill="url(#rk-spot)" />
      {d > 0 ? (
        <g>
          {o > 0 ? <rect x={270} y={150} width={160 * o} height={300} fill="#000" /> : null}
          <path
            d="M270,450 L270,150 L430,150 L430,450"
            fill="none"
            stroke="#f4f1e8"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray="800"
            strokeDashoffset={800 * (1 - d)}
          />
          <circle cx={405} cy={310} r={8} fill="#f4f1e8" opacity={d} />
        </g>
      ) : null}
      {label ? (
        <text x={IMG_W / 2} y={100} textAnchor="middle" fontFamily={ANTON} fontSize={54} fill="#fff" letterSpacing="3">
          {label}
        </text>
      ) : null}
    </g>
  );
};

/** Two-line maths card: a × b = n, then n = ? × ?. */
export const Maths: React.FC<{ f: number; easyAt: number; hardAt: number; hardLabelAt?: number }> = ({ f, easyAt, hardAt, hardLabelAt = 1e9 }) => (
  <g>
    <Bg c="#101a14" />
    <rect x={20} y={20} width={IMG_W - 40} height={IMG_H - 40} fill="#18291f" stroke="#5b4630" strokeWidth="14" />
    <text x={IMG_W / 2} y={90} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill="#9fbfa5" letterSpacing="4">
      TWO HUGE PRIME NUMBERS
    </text>
    <text x={IMG_W / 2} y={190} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={70} fill="#e9f2e9" opacity={ramp(f, easyAt, 6)}>
      {typed(f, easyAt, "7 × 13 = 91", 0.8)}
    </text>
    {f >= easyAt + 20 && f < hardAt ? <Stamp f={f} at={easyAt + 20} x={560} y={110} text="EASY" color={GREEN} size={46} r={8} /> : null}
    <text x={IMG_W / 2} y={340} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={70} fill="#e9f2e9" opacity={ramp(f, hardAt, 6)}>
      {typed(f, hardAt, "91 = ? × ?", 0.8)}
    </text>
    <Stamp f={f} at={hardLabelAt} x={IMG_W / 2} y={440} text="INSANELY HARD" size={54} r={-5} />
  </g>
);

/** A giant number scrolling like a receipt. */
export const DigitScroll: React.FC<{ f: number; at: number; label?: string }> = ({ f, at, label = "617 DIGITS" }) => {
  const rows = Array.from({ length: 30 }, (_, r) => Array.from({ length: 22 }, (_, c) => Math.floor(rndAt(r * 31 + c, 7) * 10)).join(""));
  const off = Math.max(0, f - at) * 3;
  return (
    <g>
      <Bg c="#0a0c10" />
      <g transform={`translate(0,${-off % 600})`}>
        {[...rows, ...rows].map((r, i) => (
          <text key={i} x={IMG_W / 2} y={40 + i * 40} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={34} fill={GREEN} opacity=".75">
            {r}
          </text>
        ))}
      </g>
      <rect width={IMG_W} height={IMG_H} fill="url(#rk-spot)" />
      <g transform={`translate(${IMG_W / 2},${IMG_H / 2}) scale(${pop(f, at + 6, springs.snappy)})`}>
        <rect x={-230} y={-60} width={460} height={120} fill={SUN} />
        <text x={0} y={38} textAnchor="middle" fontFamily={ANTON} fontSize={96} fill={INK} letterSpacing="3">
          {label}
        </text>
      </g>
    </g>
  );
};

/** Manila case file with a title, year and a stamp. */
export const CaseFile: React.FC<{ f: number; at: number; title: string; year: string; stamp?: string; stampAt?: number; children?: React.ReactNode }> = ({
  f,
  at,
  title,
  year,
  stamp = "BROKEN",
  stampAt = 1e9,
  children,
}) => {
  const s = pop(f, at, springs.snappy);
  return (
    <g>
      <Bg c="#15120d" />
      <g transform={`translate(0,${(1 - s) * 60})`} opacity={clamp01(s * 3)}>
        <path d="M40,70 L250,70 L280,40 L660,40 L660,490 L40,490 Z" fill="#d8b46a" stroke="#8a6c2f" strokeWidth="4" />
        <rect x={60} y={90} width={580} height={380} fill="#e9d29a" />
        <text x={80} y={150} fontFamily={ANTON} fontSize={62} fill={INK} letterSpacing="3">
          {title}
        </text>
        <text x={620} y={150} textAnchor="end" fontFamily={MONO} fontWeight={700} fontSize={40} fill="#6b5320">
          {year}
        </text>
        <line x1={80} y1={172} x2={620} y2={172} stroke="#6b5320" strokeWidth="3" />
        <g transform="translate(0,0)">{children}</g>
      </g>
      <Stamp f={f} at={stampAt} x={460} y={400} text={stamp} size={70} r={-12} />
    </g>
  );
};

/** Bar chart of public RSA records. */
export const Records: React.FC<{ f: number; ats: number[]; offAt?: number }> = ({ f, ats, offAt = 1e9 }) => {
  const bars = [
    { v: 829, y: "2020" },
    { v: 862, y: "SEP 3" },
    { v: 896, y: "SEP 19" },
  ];
  const base = 450;
  const sc = 0.33;
  return (
    <g>
      <Bg c="#0d1016" />
      {Array.from({ length: 10 }, (_, i) => (
        <line key={i} x1={40} y1={base - i * 44} x2={IMG_W - 30} y2={base - i * 44} stroke="#1f2533" strokeWidth="2" />
      ))}
      {bars.map((b, i) => {
        const p = ease(ramp(f, ats[i] ?? 1e9, 14));
        const h = b.v * sc * p;
        const x = 70 + i * 140;
        return (
          <g key={i} opacity={p > 0 ? 1 : 0}>
            <rect x={x} y={base - h} width={100} height={h} fill={i === 0 ? "#8b93a7" : TEAL} />
            <text x={x + 50} y={base - h - 14} textAnchor="middle" fontFamily={ANTON} fontSize={38} fill="#fff">
              {b.v}
            </text>
            <text x={x + 50} y={base + 40} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill="#9aa3b5">
              {b.y}
            </text>
          </g>
        );
      })}
      {f >= offAt ? (
        <g>
          <rect x={500} y={base - 600 * ease(ramp(f, offAt, 20))} width={110} height={600 * ease(ramp(f, offAt, 20))} fill="none" stroke={RED} strokeWidth="6" strokeDasharray="16 10" />
          <text x={555} y={base + 40} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill={RED}>
            RSA-2048
          </text>
          <text x={555} y={120} textAnchor="middle" fontFamily={ANTON} fontSize={34} fill={RED} opacity={ramp(f, offAt + 16, 6)} transform="rotate(-90 555 120) translate(-60,0)">
            BILLIONS × HARDER
          </text>
        </g>
      ) : null}
      <text x={40} y={50} fontFamily={MONO} fontWeight={700} fontSize={24} fill="#9aa3b5" letterSpacing="2">
        BIGGEST RSA KEY CRACKED IN PUBLIC (BITS)
      </text>
    </g>
  );
};

/** Newspaper clipping (generic masthead, no real logos). */
export const Clipping: React.FC<{ f: number; at: number; paper: string; head: string[]; sub?: string; tearAt?: number; stamp?: string; stampAt?: number }> = ({
  f,
  at,
  paper,
  head,
  sub,
  tearAt = 1e9,
  stamp,
  stampAt = 1e9,
}) => {
  const s = pop(f, at, springs.snappy);
  const t = ease(ramp(f, tearAt, 10));
  return (
    <g>
      <Bg c="#16130f" />
      <g transform={`translate(${IMG_W / 2},${IMG_H / 2}) rotate(${-2 + t * 8}) scale(${lerp(1.3, 1, s)}) translate(${-IMG_W / 2},${-IMG_H / 2})`} opacity={clamp01(s * 3)}>
        <rect x={50} y={40} width={600} height={440} fill="#efe8d8" filter="url(#rk-shadow)" />
        <text x={IMG_W / 2} y={92} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={36} fill="#222" letterSpacing="2">
          {paper}
        </text>
        <line x1={70} y1={108} x2={630} y2={108} stroke="#222" strokeWidth="3" />
        {head.map((h, i) => (
          <text key={i} x={IMG_W / 2} y={175 + i * 64} textAnchor="middle" fontFamily={ANTON} fontSize={56} fill={INK}>
            {h}
          </text>
        ))}
        {sub ? (
          <text x={IMG_W / 2} y={190 + head.length * 64} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={24} fill="#444">
            {sub}
          </text>
        ) : null}
        {Array.from({ length: 4 }, (_, i) => (
          <rect key={i} x={80} y={360 + i * 26} width={540 - (i % 2) * 90} height={10} fill="#c9c1ae" />
        ))}
        {t > 0 ? <path d={`M50,${300} L150,290 L240,316 L330,288 L420,310 L520,292 L650,305 L650,480 L50,480 Z`} fill="#16130f" opacity={t} /> : null}
      </g>
      {stamp ? <Stamp f={f} at={stampAt} x={IMG_W / 2} y={420} text={stamp} size={58} r={-6} /> : null}
    </g>
  );
};

/** Price chart that slides down. */
export const PriceDrop: React.FC<{ f: number; at: number; label: string; icon?: string }> = ({ f, at, label, icon }) => {
  const p = ease(ramp(f, at, 30));
  const pts = Array.from({ length: 24 }, (_, i) => {
    const x = 50 + i * 26;
    const y = 160 + i * 9 * p + Math.sin(i * 1.7) * 18 + (i > 18 ? (i - 18) * 26 * p : 0);
    return `${x},${y}`;
  });
  return (
    <g>
      <Bg c="#0c0f14" />
      {Array.from({ length: 8 }, (_, i) => (
        <line key={i} x1={40} y1={80 + i * 55} x2={IMG_W - 30} y2={80 + i * 55} stroke="#1c2230" strokeWidth="2" />
      ))}
      <polyline points={pts.join(" ")} fill="none" stroke={RED} strokeWidth="8" strokeLinejoin="round" />
      {icon ? <image href={icon} x={40} y={30} width={70} height={70} /> : null}
      <g transform={`translate(470,${420}) scale(${pop(f, at + 20, springs.snappy)})`}>
        <rect x={-190} y={-50} width={380} height={100} fill={RED} />
        <text x={0} y={30} textAnchor="middle" fontFamily={ANTON} fontSize={66} fill="#fff">
          {label}
        </text>
      </g>
    </g>
  );
};

/** Fake browser with a padlock + bank page. */
export const BankPage: React.FC<{ f: number; fakeAt?: number; typeAt?: number; stealAt?: number }> = ({ f, fakeAt = 1e9, typeAt = 1e9, stealAt = 1e9 }) => {
  const fake = f >= fakeAt;
  const pw = typed(f, typeAt, "••••••••••", 0.5);
  const st = ease(ramp(f, stealAt, 20));
  return (
    <g>
      <Bg c="#0f1218" />
      <rect x={40} y={40} width={620} height={440} rx="14" fill="#f4f6fa" />
      <rect x={40} y={40} width={620} height={58} rx="14" fill="#dfe3ea" />
      <rect x={70} y={56} width={480} height={28} rx="14" fill="#fff" />
      <g transform="translate(90,70) scale(.16)">
        <Padlock x={0} y={0} f={f} color={fake ? RED : GREEN} />
      </g>
      <text x={112} y={77} fontFamily={MONO} fontWeight={700} fontSize={18} fill="#333">
        {fake ? "https://yourbank.com" : "https://yourbank.com"}
      </text>
      <text x={IMG_W / 2} y={170} textAnchor="middle" fontFamily={ANTON} fontSize={54} fill="#1b3b8a">
        YOUR BANK
      </text>
      <rect x={180} y={210} width={340} height={46} rx="6" fill="#fff" stroke="#bbb" strokeWidth="2" />
      <text x={196} y={242} fontFamily={MONO} fontSize={22} fill="#333">
        user: you
      </text>
      <rect x={180} y={272} width={340} height={46} rx="6" fill="#fff" stroke="#bbb" strokeWidth="2" />
      <text x={196} y={304} fontFamily={MONO} fontSize={26} fill="#333">
        {pw}
      </text>
      <rect x={250} y={340} width={200} height={50} rx="8" fill="#1b3b8a" />
      <text x={350} y={374} textAnchor="middle" fontFamily={ANTON} fontSize={30} fill="#fff">
        LOG IN
      </text>
      {st > 0
        ? Array.from({ length: 8 }, (_, i) => (
            <text key={i} x={lerp(300, 640, st) + i * 10} y={lerp(300, 120, st) + i * 18} fontFamily={MONO} fontWeight={700} fontSize={26} fill={RED} opacity={1 - st * 0.4}>
              {"PASSWORD"[i]}
            </text>
          ))
        : null}
      {st > 0 ? <Stick x={630} y={470} s={0.9} c={RED} hood pose="point" /> : null}
      {fake ? <Stamp f={f} at={fakeAt} x={560} y={160} text="FAKE" size={60} r={10} /> : null}
    </g>
  );
};

/** Phone with an "update available" dialog; a devil hides inside. */
export const UpdatePhone: React.FC<{ f: number; at: number; devilAt?: number }> = ({ f, at, devilAt = 1e9 }) => {
  const s = pop(f, at, springs.snappy);
  const d = pop(f, devilAt, springs.slam);
  return (
    <g>
      <Bg c="#0d0f16" />
      <g transform={`translate(${IMG_W / 2 - 140},30)`}>
        <rect width={280} height={460} rx="36" fill="#000" stroke="#3a3f4d" strokeWidth="6" />
        <rect x={14} y={40} width={252} height={380} rx="10" fill="#14243a" />
        <g transform={`translate(140,230) scale(${s})`}>
          <rect x={-110} y={-90} width={220} height={180} rx="18" fill="#f4f6fa" />
          <text x={0} y={-40} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={24} fill="#111">
            Update available
          </text>
          <text x={0} y={-6} textAnchor="middle" fontFamily={SANS} fontWeight={700} fontSize={18} fill="#555">
            Signed ✓ Verified
          </text>
          <rect x={-80} y={24} width={160} height={44} rx="22" fill="#2f7cf6" />
          <text x={0} y={54} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={20} fill="#fff">
            INSTALL
          </text>
        </g>
      </g>
      {d > 0 ? (
        <g transform={`translate(560,200) scale(${d})`}>
          <circle r="62" fill={RED} />
          <path d="M-40,-40 L-56,-86 L-18,-58 Z M40,-40 L56,-86 L18,-58 Z" fill={RED} />
          <circle cx="-20" cy="-8" r="9" fill="#000" />
          <circle cx="20" cy="-8" r="9" fill="#000" />
          <path d="M-26,22 Q0,44 26,22" stroke="#000" strokeWidth="7" fill="none" />
          <text x={0} y={110} textAnchor="middle" fontFamily={ANTON} fontSize={34} fill={RED}>
            VIRUS
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** Wallet with coins draining through a cracked lock. */
export const Wallet: React.FC<{ f: number; at: number; drainAt?: number }> = ({ f, at, drainAt = 1e9 }) => {
  const s = pop(f, at, springs.snappy);
  const dr = Math.max(0, f - drainAt);
  return (
    <g>
      <Bg c="#0e0d0a" />
      <g transform={`translate(260,270) scale(${s})`}>
        <rect x={-170} y={-120} width={340} height={240} rx="26" fill="#6b4220" stroke="#3a220e" strokeWidth="6" />
        <rect x={60} y={-50} width={130} height={100} rx="18" fill="#4a2c12" />
        <image href={RL.bitcoin} x={-70} y={-70} width={140} height={140} />
      </g>
      <g transform="translate(560,160) scale(.55)">
        <Padlock x={0} y={0} f={f} crackAt={drainAt} label="CURVES" />
      </g>
      {dr > 0
        ? Array.from({ length: 10 }, (_, i) => {
            const t = (dr - i * 4) / 30;
            if (t <= 0) return null;
            return <circle key={i} cx={420 + i * 9 + t * 60} cy={300 + t * 260 * t} r="22" fill="#F7931A" stroke="#9a5a0a" strokeWidth="4" opacity={1 - clamp01(t - 0.8)} />;
          })
        : null}
    </g>
  );
};

/** Filing cabinet of stored envelopes (harvest now, decrypt later). */
export const Cabinet: React.FC<{ f: number; at: number; burstAt?: number; spy?: boolean }> = ({ f, at, burstAt = 1e9, spy = true }) => {
  const n = Math.min(24, Math.max(0, Math.floor((f - at) / 4)));
  const b = Math.max(0, f - burstAt);
  return (
    <g>
      <Bg c="#0d0e12" />
      <rect x={300} y={60} width={300} height={420} fill="#4b5161" stroke="#2a2e38" strokeWidth="6" />
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <rect x={316} y={76 + r * 100} width={268} height={88} fill="#5c6375" stroke="#2a2e38" strokeWidth="4" />
          <rect x={420} y={110 + r * 100} width={60} height={14} rx="7" fill="#c7ccd6" />
        </g>
      ))}
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(${330 + (i % 6) * 42},${84 + Math.floor(i / 6) * 100})`}>
          <rect width={36} height={24} fill={PAPER} stroke="#999" />
          <path d="M0,0 L18,14 L36,0" stroke="#999" fill="none" strokeWidth="2" />
          <rect x={14} y={14} width={8} height={8} fill={RED} />
        </g>
      ))}
      {spy ? <Stick x={170} y={470} s={1.3} c="#cfd3dc" hood pose="spy" f={f} /> : null}
      {b > 0
        ? Array.from({ length: 16 }, (_, i) => {
            const t = (b - i) / 24;
            if (t <= 0) return null;
            const ang = rndAt(i, 3) * Math.PI * 2;
            return (
              <rect
                key={`b${i}`}
                x={450 + Math.cos(ang) * 300 * t}
                y={260 + Math.sin(ang) * 220 * t}
                width={46}
                height={30}
                fill={PAPER}
                stroke={RED}
                strokeWidth="3"
                transform={`rotate(${t * 200 * (i % 2 ? 1 : -1)} ${450 + Math.cos(ang) * 300 * t} ${260 + Math.sin(ang) * 220 * t})`}
              />
            );
          })
        : null}
    </g>
  );
};

/** Quantum computer "chandelier" sketch. */
export const Quantum: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const s = pop(f, at, springs.snappy);
  const g = 0.5 + 0.5 * Math.sin(f / 6);
  return (
    <g>
      <Bg c="#07080d" />
      <g transform={`translate(${IMG_W / 2},40) scale(${s})`}>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x={-150 + i * 20} y={i * 100} width={300 - i * 40} height={22} rx="6" fill="#d9a441" />
            {[-1, 0, 1].map((j) => (
              <rect key={j} x={j * (90 - i * 15) - 4} y={i * 100 + 22} width={8} height={78} fill="#c9893a" />
            ))}
          </g>
        ))}
        <circle cx={0} cy={420} r={26} fill={TEAL} opacity={g} filter="url(#rk-glow)" />
      </g>
    </g>
  );
};

/** A robot/AI head holding a glowing key. */
export const AIHead: React.FC<{ f: number; at: number; keyAt?: number }> = ({ f, at, keyAt = 1e9 }) => {
  const s = pop(f, at, springs.snappy);
  const k = pop(f, keyAt, springs.slam);
  return (
    <g>
      <Bg c="#08090f" />
      {Array.from({ length: 12 }, (_, r) => (
        <text key={r} x={IMG_W / 2} y={40 + r * 44} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={GREEN} opacity=".18">
          {Array.from({ length: 24 }, (_, c) => Math.floor(rndAt(r * 17 + c, 3) * 10)).join("")}
        </text>
      ))}
      <g transform={`translate(240,280) scale(${s})`}>
        <rect x={-120} y={-130} width={240} height={220} rx="30" fill="#2a2f40" stroke={TEAL} strokeWidth="6" />
        <circle cx={-50} cy={-40} r={24} fill={TEAL} filter="url(#rk-glow)" />
        <circle cx={50} cy={-40} r={24} fill={TEAL} filter="url(#rk-glow)" />
        <rect x={-60} y={30} width={120} height={14} rx="7" fill={TEAL} />
        <line x1={0} y1={-130} x2={0} y2={-180} stroke={TEAL} strokeWidth="6" />
        <circle cx={0} cy={-188} r={12} fill={RED} />
        <text x={0} y={150} textAnchor="middle" fontFamily={ANTON} fontSize={44} fill="#fff" letterSpacing="3">
          AI
        </text>
      </g>
      {k > 0 ? (
        <g transform={`translate(520,260) rotate(-25) scale(${k})`} filter="url(#rk-glow)">
          <circle cx={-70} cy={0} r={46} fill="none" stroke={SUN} strokeWidth="18" />
          <rect x={-26} y={-10} width={150} height={20} fill={SUN} />
          <rect x={90} y={10} width={16} height={34} fill={SUN} />
          <rect x={60} y={10} width={16} height={24} fill={SUN} />
        </g>
      ) : null}
    </g>
  );
};

/** Checklist card that ticks items off. */
export const Checklist: React.FC<{ f: number; items: { at: number; text: string }[]; title?: string }> = ({ f, items, title = "DO THIS TONIGHT" }) => (
  <g>
    <Bg c={PAPER} />
    <text x={IMG_W / 2} y={80} textAnchor="middle" fontFamily={ANTON} fontSize={58} fill={RED} letterSpacing="3">
      {title}
    </text>
    {items.map((it, i) => {
      const s = pop(f, it.at, springs.snappy);
      const y = 150 + i * (360 / items.length);
      return (
        <g key={i} opacity={clamp01(s * 3 + 0.25)}>
          <rect x={60} y={y - 4} width={56} height={56} rx="8" fill="#fff" stroke={INK} strokeWidth="5" />
          {s > 0 ? <path d="M70,24 L86,42 L112,6" transform={`translate(0,${y})`} stroke={GREEN === "#39FF88" ? "#12a150" : GREEN} strokeWidth="10" fill="none" strokeLinecap="round" /> : null}
          <text x={140} y={y + 42} fontFamily={ANTON} fontSize={items.length > 4 ? 38 : 44} fill={INK} letterSpacing="1">
            {it.text}
          </text>
        </g>
      );
    })}
  </g>
);

/** Three-column verdict card. */
export const Columns: React.FC<{ f: number; cols: { title: string; color: string; at: number; items: string[] }[] }> = ({ f, cols }) => (
  <g>
    <Bg c="#0d0e12" />
    {cols.map((c, i) => {
      const x = 20 + i * 223;
      const s = ramp(f, c.at, 8);
      return (
        <g key={i} opacity={0.25 + 0.75 * s}>
          <rect x={x} y={20} width={213} height={480} fill="#161922" stroke={c.color} strokeWidth="4" />
          <rect x={x} y={20} width={213} height={70} fill={c.color} />
          <text x={x + 106} y={68} textAnchor="middle" fontFamily={ANTON} fontSize={c.title.length > 10 ? 26 : 32} fill={INK}>
            {c.title}
          </text>
          {c.items.map((t, j) => (
            <text key={j} x={x + 106} y={150 + j * 80} textAnchor="middle" fontFamily={ANTON} fontSize={28} fill="#fff" opacity={ramp(f, c.at + 6 + j * 8, 6)}>
              {t}
            </text>
          ))}
        </g>
      );
    })}
  </g>
);

/** "You" in the middle, red strings to what you've sent. */
export const YouWeb: React.FC<{ f: number; at: number; items: string[] }> = ({ f, at, items }) => (
  <g>
    <Bg c="#120e0b" />
    {items.map((t, i) => {
      const ang = (i / items.length) * Math.PI * 2 - Math.PI / 2;
      const x = IMG_W / 2 + Math.cos(ang) * 250;
      const y = IMG_H / 2 + Math.sin(ang) * 190;
      const p = ease(ramp(f, at + i * 8, 10));
      return (
        <g key={i}>
          <line x1={IMG_W / 2} y1={IMG_H / 2 - 40} x2={lerp(IMG_W / 2, x, p)} y2={lerp(IMG_H / 2 - 40, y, p)} stroke={RED} strokeWidth="5" />
          {p >= 1 ? (
            <g transform={`translate(${x},${y})`}>
              <rect x={-t.length * 11 - 18} y={-26} width={t.length * 22 + 36} height={52} fill={PAPER} />
              <text x={0} y={14} textAnchor="middle" fontFamily={ANTON} fontSize={34} fill={INK}>
                {t}
              </text>
            </g>
          ) : null}
        </g>
      );
    })}
    <Stick x={IMG_W / 2} y={IMG_H / 2 + 70} s={1.1} c={SUN} />
    <text x={IMG_W / 2} y={IMG_H / 2 + 110} textAnchor="middle" fontFamily={ANTON} fontSize={36} fill={SUN}>
      YOU
    </text>
  </g>
);

/** Closed door with AI bots walking in. */
export const ClosedDoor: React.FC<{ f: number; at: number; slamAt: number }> = ({ f, at, slamAt }) => {
  const walk = clamp01((f - at) / 50);
  const shut = ease(ramp(f, slamAt, 6));
  return (
    <g>
      <Bg c="#0b0c10" />
      <rect x={380} y={80} width={220} height={400} fill="#1a1208" />
      {[0, 1, 2].map((i) => {
        const x = lerp(60 + i * 90, 420 + i * 70, clamp01(walk * 1.2 - i * 0.15));
        return (
          <g key={i} transform={`translate(${x},440)`}>
            <rect x={-26} y={-110} width={52} height={46} rx="10" fill="#2a2f40" stroke={TEAL} strokeWidth="4" />
            <circle cx={-10} cy={-88} r={6} fill={TEAL} />
            <circle cx={10} cy={-88} r={6} fill={TEAL} />
            <path d="M0,-64 L0,-26 M0,-26 L-16,0 M0,-26 L16,0 M0,-56 L-20,-36 M0,-56 L20,-36" stroke={TEAL} strokeWidth="6" fill="none" strokeLinecap="round" />
          </g>
        );
      })}
      <rect x={380} y={80} width={220 * shut} height={400} fill="#5a3d1e" stroke="#2c1d0d" strokeWidth="6" />
      {shut > 0.9 ? <circle cx={570} cy={290} r={10} fill="#d9b25a" /> : null}
      <text x={490} y={60} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill="#9aa3b5" letterSpacing="3">
        NSA · BRIEFING ROOM
      </text>
      <Stamp f={f} at={slamAt + 4} x={200} y={150} text="CLASSIFIED" size={52} r={-8} />
    </g>
  );
};

/** Two-column versus card (generic, no logos). */
export const VsSplit: React.FC<{ f: number; leftAt: number; rightAt: number; lt: string; rt: string; left: string[]; right: string[] }> = ({ f, leftAt, rightAt, lt, rt, left, right }) => (
  <g>
    <rect width={IMG_W / 2} height={IMG_H} fill="#122018" />
    <rect x={IMG_W / 2} width={IMG_W / 2} height={IMG_H} fill="#201214" />
    <text x={175} y={110} textAnchor="middle" fontFamily={ANTON} fontSize={44} fill={GREEN} letterSpacing="2">
      {lt}
    </text>
    <text x={525} y={110} textAnchor="middle" fontFamily={ANTON} fontSize={44} fill={RED} letterSpacing="2">
      {rt}
    </text>
    {left.map((l, i) => (
      <text key={i} x={175} y={230 + i * 70} textAnchor="middle" fontFamily={ANTON} fontSize={52} fill="#fff" opacity={ramp(f, leftAt + i * 6, 6)}>
        {l}
      </text>
    ))}
    {right.map((l, i) => (
      <text key={i} x={525} y={230 + i * 70} textAnchor="middle" fontFamily={ANTON} fontSize={52} fill="#fff" opacity={ramp(f, rightAt + i * 6, 6)}>
        {l}
      </text>
    ))}
    <line x1={IMG_W / 2} y1={20} x2={IMG_W / 2} y2={IMG_H - 20} stroke={SUN} strokeWidth="6" />
  </g>
);
