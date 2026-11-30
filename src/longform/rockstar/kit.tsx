import React from "react";
import { staticFile } from "remotion";
import { springs } from "../../theme";
import { sp } from "../../lib/timing";

/*
 * Drawing kit for the "Rockstar's War on Leakers" long-form (16:9, noir evidence board).
 * Every card is an SVG "photo" of IMG_W x IMG_H. Cards get the current frame `f` and
 * a cue function `k(phrase, nth)` that returns the frame a word starts (inside the card's chapter).
 */

export const FPS = 30;
export const IMG_W = 700;
export const IMG_H = 520;

export const ANTON = `"Anton", "Bebas Neue", sans-serif`;
export const MONO = `"JetBrains Mono", monospace`;
export const SANS = `"Inter Tight", sans-serif`;
export const RED = "#E8283C";
export const SUN = "#FFD60A";
export const PAPER = "#ECE4D2";
export const INK = "#141414";
export const GREEN = "#39FF88";
export const TEAL = "#22E6FF";
export const PINK = "#FF2BD6";
export const DISCORD = "#5865F2";
export const R_YEL = "#FCAF17";

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const ramp = (f: number, a: number, d = 10) => clamp01((f - a) / d);
export const pop = (f: number, at: number, cfg = springs.pop) => (f < at ? 0 : sp(f, FPS, at, cfg));
export const rndAt = (n: number, f: number) => {
  const x = Math.sin(n * 127.1 + f * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const fmt = (n: number, d = 0) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
export const typed = (f: number, at: number, text: string, speed = 1.4) => (f < at ? "" : text.slice(0, Math.floor((f - at) * speed) + 1));

export type K = (phrase: string, nth?: number) => number;
export type CardFn = (f: number, k: K) => React.ReactNode;

export const LOGO = {
  gta: staticFile("longform/rockstar/gta6.png"),
  rockstar: staticFile("longform/rockstar/rockstar.svg"),
  discord: staticFile("longform/rockstar/discord.svg"),
  github: staticFile("longform/rockstar/github.svg"),
  taketwo: staticFile("longform/rockstar/taketwo.svg"),
  metacritic: staticFile("longform/rockstar/metacritic.svg"),
  firetv: staticFile("longform/rockstar/firetv.svg"),
  xbox: staticFile("longform/rockstar/xbox.svg"),
};
export const GTA_AR = 981 / 745;

/* ------------------------------------------------------------------ shared defs */

export const SvgDefs: React.FC = () => (
  <defs>
    <filter id="rk-glow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="8" result="a" />
      <feMerge>
        <feMergeNode in="a" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <filter id="rk-blur">
      <feGaussianBlur stdDeviation="10" />
    </filter>
    <filter id="rk-blur-s">
      <feGaussianBlur stdDeviation="5" />
    </filter>
    <filter id="rk-shadow" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="5" dy="8" stdDeviation="7" floodColor="#000" floodOpacity=".6" />
    </filter>
    <radialGradient id="rk-spot" cx=".5" cy=".42" r=".75">
      <stop offset=".4" stopColor="#000" stopOpacity="0" />
      <stop offset="1" stopColor="#000" stopOpacity=".8" />
    </radialGradient>
    <linearGradient id="rk-vice" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#2a0b3d" />
      <stop offset=".6" stopColor="#c2306b" />
      <stop offset="1" stopColor="#ff9a3c" />
    </linearGradient>
    <linearGradient id="rk-night" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#05060f" />
      <stop offset="1" stopColor="#151b33" />
    </linearGradient>
  </defs>
);

/* ------------------------------------------------------------------ primitives (in card space) */

export const Bg: React.FC<{ c?: string }> = ({ c = "#0b0c12" }) => <rect width={IMG_W} height={IMG_H} fill={c} />;

export const Stamp: React.FC<{ f: number; at: number; x: number; y: number; text: string; color?: string; size?: number; r?: number }> = ({
  f,
  at,
  x,
  y,
  text,
  color = RED,
  size = 80,
  r = -10,
}) => {
  const s = pop(f, at, springs.snappy);
  if (s <= 0) return null;
  const w = text.length * size * 0.56 + 50;
  const h = size * 1.3;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${lerp(2.4, 1, s)})`} opacity={clamp01(s * 2) * 0.95}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="8" fill="rgba(0,0,0,0.5)" stroke={color} strokeWidth={8} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={ANTON} fontSize={size} fill={color} letterSpacing="4">
        {text}
      </text>
    </g>
  );
};

export const Tag: React.FC<{ f: number; at: number; x: number; y: number; text: string; color?: string; size?: number; fill?: boolean }> = ({
  f,
  at,
  x,
  y,
  text,
  color = SUN,
  size = 34,
  fill = false,
}) => {
  const s = pop(f, at, springs.snappy);
  if (s <= 0) return null;
  const w = text.length * size * 0.62 + 36;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.5} rx="6" fill={fill ? color : "#0b0b0f"} stroke={color} strokeWidth="4" />
      <text x={0} y={size * 0.25} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={size} fill={fill ? INK : color}>
        {text}
      </text>
    </g>
  );
};

/** Black-on-yellow (or custom) tilted Anton block. */
export const Block: React.FC<{ f: number; at: number; x: number; y: number; text: string; bg?: string; fg?: string; size?: number; r?: number }> = ({
  f,
  at,
  x,
  y,
  text,
  bg = SUN,
  fg = INK,
  size = 64,
  r = -3,
}) => {
  const s = pop(f, at, springs.snappy);
  if (s <= 0) return null;
  const w = text.length * size * 0.5 + 50;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${lerp(1.8, 1, s)})`} opacity={clamp01(s * 3)}>
      <rect x={-w / 2 + 8} y={-size * 0.72 + 10} width={w} height={size * 1.36} fill="#000" opacity=".5" />
      <rect x={-w / 2} y={-size * 0.72} width={w} height={size * 1.36} fill={bg} />
      <text x={0} y={size * 0.36} textAnchor="middle" fontFamily={ANTON} fontSize={size} fill={fg} letterSpacing="2">
        {text}
      </text>
    </g>
  );
};

export const Img: React.FC<{ href: string; x: number; y: number; h: number; ar?: number; f?: number; at?: number; r?: number }> = ({
  href,
  x,
  y,
  h,
  ar = 1,
  f = 0,
  at = -100,
  r = 0,
}) => {
  const s = at < 0 ? 1 : pop(f, at, springs.snappy);
  if (s <= 0) return null;
  const w = h * ar;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${lerp(2, 1, s)})`} opacity={clamp01(s * 3)}>
      <image href={href} x={-w / 2} y={-h / 2} width={w} height={h} filter="url(#rk-shadow)" />
    </g>
  );
};

export const Cross: React.FC<{ p: number; s?: number; x?: number; y?: number }> = ({ p, s = 40, x = 0, y = 0 }) => {
  if (p <= 0) return null;
  const a = clamp01(p * 2);
  const b = clamp01(p * 2 - 1);
  return (
    <g transform={`translate(${x},${y})`} stroke={RED} strokeWidth={s * 0.24} strokeLinecap="round">
      <line x1={-s} y1={-s} x2={lerp(-s, s, a)} y2={lerp(-s, s, a)} />
      {b > 0 ? <line x1={s} y1={-s} x2={lerp(s, -s, b)} y2={lerp(-s, s, b)} /> : null}
    </g>
  );
};

/** Hand-drawn yellow circle that draws itself. */
export const Circle: React.FC<{ f: number; at: number; x: number; y: number; rx: number; ry: number }> = ({ f, at, x, y, rx, ry }) => {
  const p = ease(ramp(f, at, 12));
  if (p <= 0) return null;
  const len = 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2) * 1.1;
  return (
    <ellipse
      cx={x}
      cy={y}
      rx={rx}
      ry={ry}
      fill="none"
      stroke={SUN}
      strokeWidth="9"
      strokeLinecap="round"
      strokeDasharray={len}
      strokeDashoffset={len * (1 - p)}
      transform={`rotate(-8 ${x} ${y})`}
    />
  );
};

/** Silhouette person (head + body), origin at feet centre. */
export const Person: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#2b2f3a" }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} fill={c}>
    <circle cx="0" cy="-118" r="26" />
    <path d="M-44,0 L-44,-60 Q-44,-88 -16,-88 L16,-88 Q44,-88 44,-60 L44,0 Z" />
  </g>
);

/** Big number that counts up from `at`. */
export const Stat: React.FC<{
  f: number;
  at: number;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sub?: string;
  color?: string;
  size?: number;
}> = ({ f, at, value, decimals = 0, prefix = "", suffix = "", label, sub, color = SUN, size = 170 }) => {
  const p = ease(ramp(f, at, 26));
  const s = pop(f, at, springs.snappy);
  return (
    <g>
      <Bg />
      {Array.from({ length: 14 }, (_, i) => (
        <rect key={i} x={0} y={i * 40} width={IMG_W} height={1} fill="#1d2130" />
      ))}
      <text x={IMG_W / 2} y={120} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={32} fill="#9aa3b5" letterSpacing="4">
        {label}
      </text>
      <g transform={`translate(${IMG_W / 2},${300}) scale(${lerp(1.5, 1, s)})`} opacity={clamp01(s * 3)}>
        <text x={0} y={0} textAnchor="middle" fontFamily={ANTON} fontSize={size} fill={color} filter="url(#rk-glow)" letterSpacing="2">
          {prefix}
          {fmt(value * p, decimals)}
          {suffix}
        </text>
      </g>
      {sub ? (
        <text x={IMG_W / 2} y={420} textAnchor="middle" fontFamily={ANTON} fontSize={46} fill="#fff" opacity={ramp(f, at + 14, 8)} letterSpacing="2">
          {sub}
        </text>
      ) : null}
    </g>
  );
};

/** Paper quote card with typed text. */
export const Quote: React.FC<{ f: number; at: number; lines: string[]; who: string; size?: number; color?: string }> = ({
  f,
  at,
  lines,
  who,
  size = 44,
  color = INK,
}) => {
  let t0 = at;
  return (
    <g>
      <Bg c={PAPER} />
      <text x={40} y={130} fontFamily={ANTON} fontSize={180} fill={RED} opacity=".85">
        “
      </text>
      {lines.map((l, i) => {
        const start = t0;
        t0 += Math.ceil(l.length / 1.6) + 2;
        const y = 150 + i * (size * 1.25) + (4 - lines.length) * size * 0.5;
        return (
          <text key={i} x={70} y={y} fontFamily={SANS} fontWeight={800} fontSize={size} fill={color}>
            {typed(f, start, l, 1.6)}
          </text>
        );
      })}
      <line x1={70} y1={440} x2={300} y2={440} stroke={RED} strokeWidth="5" opacity={ramp(f, t0, 6)} />
      <text x={70} y={485} fontFamily={MONO} fontWeight={700} fontSize={26} fill="#5a5245" opacity={ramp(f, t0, 6)} letterSpacing="2">
        {who}
      </text>
    </g>
  );
};

/** Calendar page. */
export const Cal: React.FC<{ f: number; at: number; day: string; month: string; year: string; note?: string; noteColor?: string; x?: number; y?: number; s?: number }> = ({
  f,
  at,
  day,
  month,
  year,
  note,
  noteColor = RED,
  x = IMG_W / 2,
  y = 250,
  s = 1,
}) => {
  const p = pop(f, at, springs.snappy);
  if (p <= 0) return null;
  return (
    <g transform={`translate(${x},${y}) scale(${s * lerp(1.4, 1, p)}) rotate(${-3 + (1 - p) * 10})`} opacity={clamp01(p * 3)}>
      <rect x={-170} y={-190} width={340} height={380} rx="14" fill="#fff" filter="url(#rk-shadow)" />
      <rect x={-170} y={-190} width={340} height={96} rx="14" fill={RED} />
      <rect x={-170} y={-120} width={340} height={26} fill={RED} />
      <text x={0} y={-124} textAnchor="middle" fontFamily={ANTON} fontSize={60} fill="#fff" letterSpacing="4">
        {month}
      </text>
      <text x={0} y={80} textAnchor="middle" fontFamily={ANTON} fontSize={day.length > 2 ? 120 : 190} fill={INK}>
        {day}
      </text>
      <text x={0} y={160} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={38} fill="#555" letterSpacing="6">
        {year}
      </text>
      {[-110, 110].map((cx) => (
        <circle key={cx} cx={cx} cy={-190} r="12" fill="#333" />
      ))}
      {note ? <Stamp f={f} at={at + 10} x={0} y={30} text={note} color={noteColor} size={54} r={-12} /> : null}
    </g>
  );
};

/** Big Anton lines that pop in at their cues. */
export const Lines: React.FC<{ f: number; items: { at: number; text: string; color?: string; size?: number }[]; bg?: string }> = ({ f, items, bg = "#0b0c12" }) => {
  const total = items.reduce((n, it) => n + (it.size ?? 76) * 1.15, 0);
  let y = IMG_H / 2 - total / 2;
  return (
    <g>
      <Bg c={bg} />
      {items.map((it, i) => {
        const sz = it.size ?? 76;
        y += sz * 1.15;
        const s = pop(f, it.at, springs.snappy);
        return (
          <text
            key={i}
            x={IMG_W / 2}
            y={y - sz * 0.2}
            textAnchor="middle"
            fontFamily={ANTON}
            fontSize={sz}
            fill={it.color ?? "#fff"}
            letterSpacing="2"
            opacity={clamp01(s * 3)}
            transform={`translate(${IMG_W / 2},${y}) scale(${lerp(1.4, 1, s)}) translate(${-IMG_W / 2},${-y})`}
          >
            {it.text}
          </text>
        );
      })}
    </g>
  );
};

/** Discord-like chat window (generic, no real names). */
export const ChatWin: React.FC<{
  f: number;
  msgs: { at: number; who: string; text: string; color?: string; hl?: boolean }[];
  title?: string;
  blurChannels?: boolean;
}> = ({ f, msgs, title = "# general", blurChannels = true }) => (
  <g>
    <Bg c="#313338" />
    <rect width={170} height={IMG_H} fill="#2b2d31" />
    <rect width={170} height={54} fill="#232428" />
    <image href={LOGO.discord} x={14} y={10} width={34} height={34} />
    <text x={58} y={36} fontFamily={SANS} fontWeight={800} fontSize={20} fill="#fff">
      SERVER
    </text>
    {Array.from({ length: 8 }, (_, i) => (
      <rect key={i} x={18} y={80 + i * 46} width={110 - (i % 3) * 18} height={16} rx="8" fill="#4e5058" filter={blurChannels ? "url(#rk-blur-s)" : undefined} />
    ))}
    <rect x={170} width={IMG_W - 170} height={54} fill="#313338" stroke="#26272b" />
    <text x={192} y={36} fontFamily={SANS} fontWeight={800} fontSize={22} fill="#fff">
      {title}
    </text>
    {msgs.map((m, i) => {
      const s = pop(f, m.at, springs.snappy);
      if (s <= 0) return null;
      const y = 100 + i * 92;
      return (
        <g key={i} transform={`translate(0,${(1 - s) * 30})`} opacity={clamp01(s * 3)}>
          {m.hl ? <rect x={172} y={y - 30} width={IMG_W - 174} height={86} fill="#f0b23222" stroke="#f0b232" strokeWidth="2" /> : null}
          <circle cx={210} cy={y} r={22} fill={m.color ?? "#7a7f8a"} />
          <text x={244} y={y - 6} fontFamily={SANS} fontWeight={800} fontSize={20} fill={m.color ?? "#dbdee1"}>
            {m.who}
          </text>
          <text x={244} y={y + 24} fontFamily={SANS} fontWeight={700} fontSize={22} fill="#dbdee1">
            {m.text}
          </text>
        </g>
      );
    })}
  </g>
);

/** Phone group chat. */
export const PhoneChat: React.FC<{ f: number; msgs: { at: number; text: string; me?: boolean; red?: boolean }[]; outsiderAt?: number }> = ({ f, msgs, outsiderAt = 1e9 }) => (
  <g>
    <Bg c="#101218" />
    <g transform={`translate(${IMG_W / 2 - 150},20)`}>
      <rect width={300} height={480} rx="34" fill="#000" stroke="#3a3f4d" strokeWidth="6" />
      <rect x={14} y={60} width={272} height={400} fill="#0e1520" />
      <text x={150} y={42} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={20} fill="#fff">
        WORK CHAT 💬
      </text>
      {msgs.map((m, i) => {
        const s = pop(f, m.at, springs.snappy);
        if (s <= 0) return null;
        const w = Math.min(230, m.text.length * 10.5 + 28);
        const x = m.me ? 272 - w : 26;
        const y = 80 + i * 62;
        return (
          <g key={i} transform={`translate(${x},${y}) scale(${s})`}>
            <rect width={w} height={44} rx="16" fill={m.red ? RED : m.me ? "#2f7cf6" : "#2c3340"} />
            <text x={14} y={29} fontFamily={SANS} fontWeight={700} fontSize={17} fill="#fff">
              {m.text}
            </text>
          </g>
        );
      })}
    </g>
    {f >= outsiderAt ? (
      <g transform={`translate(${IMG_W - 110},${130}) scale(${pop(f, outsiderAt, springs.snappy)})`}>
        <circle r="56" fill="#1a1a22" stroke={RED} strokeWidth="6" />
        <text x={0} y={22} textAnchor="middle" fontFamily={ANTON} fontSize={64} fill={RED}>
          ?
        </text>
        <text x={0} y={92} textAnchor="middle" fontFamily={ANTON} fontSize={26} fill={RED} letterSpacing="2">
          OUTSIDER
        </text>
      </g>
    ) : null}
  </g>
);

/* ------------------------------------------------------------------ drawings */

/** Grid of `n` people that get FIRED stamps from `at` (one every `step` frames). */
export const People: React.FC<{ f: number; n: number; at: number; step?: number; cols?: number; tint?: (i: number) => string }> = ({
  f,
  n,
  at,
  step = 2,
  cols = 9,
  tint,
}) => {
  const rows = Math.ceil(n / cols);
  const cw = (IMG_W - 40) / cols;
  const rh = (IMG_H - 60) / rows;
  return (
    <g>
      <Bg c="#0d0f16" />
      {Array.from({ length: n }, (_, i) => {
        const x = 20 + cw * (i % cols) + cw / 2;
        const y = 50 + rh * Math.floor(i / cols) + rh * 0.92;
        const fired = f >= at + i * step;
        return (
          <g key={i}>
            <Person x={x} y={y} s={rh / 170} c={fired ? "#3a1d22" : tint ? tint(i) : "#c9c2b4"} />
            {fired ? (
              <g transform={`translate(${x},${y - rh * 0.45}) rotate(-14) scale(${pop(f, at + i * step, springs.snappy) * (rh / 150)})`}>
                <rect x={-50} y={-16} width={100} height={32} fill="none" stroke={RED} strokeWidth="5" />
                <text x={0} y={10} textAnchor="middle" fontFamily={ANTON} fontSize={26} fill={RED} letterSpacing="2">
                  FIRED
                </text>
              </g>
            ) : null}
          </g>
        );
      })}
    </g>
  );
};

/** Hotel room at night: bed, TV with Fire Stick, phone. */
export const Hotel: React.FC<{ f: number; phoneAt?: number; wifiAt?: number; stickAt?: number; circleAt?: number }> = ({
  f,
  phoneAt = -1,
  wifiAt = -1,
  stickAt = -1,
  circleAt = 1e9,
}) => {
  const flick = 0.8 + 0.2 * Math.sin(f / 3) * (rndAt(2, Math.floor(f / 5)) > 0.2 ? 1 : 0.4);
  return (
    <g>
      <rect width={IMG_W} height={IMG_H} fill="url(#rk-night)" />
      <rect y={340} width={IMG_W} height={180} fill="#1b1622" />
      {/* window + curtains */}
      <rect x={40} y={50} width={170} height={200} fill="#0d1a33" stroke="#2a3150" strokeWidth="6" />
      <circle cx={160} cy={100} r={18} fill="#e8e3c4" opacity=".8" />
      <rect x={30} y={40} width={50} height={230} fill="#3b2140" />
      <rect x={170} y={40} width={50} height={230} fill="#3b2140" />
      {/* TV */}
      <rect x={380} y={80} width={270} height={170} rx="8" fill="#000" stroke="#333" strokeWidth="6" />
      <rect x={392} y={92} width={246} height={146} fill="#1d3f8a" opacity={flick} />
      <text x={515} y={175} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill="#cfe0ff" opacity={flick}>
        STREAMING...
      </text>
      <rect x={500} y={250} width={30} height={60} fill="#222" />
      <rect x={430} y={300} width={170} height={20} fill="#2a2a2a" />
      {/* fire stick plugged in */}
      {stickAt >= 0 && f >= stickAt ? (
        <g transform={`translate(640,240) scale(${pop(f, stickAt)})`}>
          <rect x={-14} y={-6} width={60} height={22} rx="6" fill="#111" stroke="#FF9900" strokeWidth="3" />
          <image href={LOGO.firetv} x={2} y={-2} width={14} height={14} />
        </g>
      ) : null}
      <Circle f={f} at={circleAt} x={665} y={248} rx={60} ry={40} />
      {/* bed */}
      <rect x={60} y={330} width={330} height={120} rx="14" fill="#e9e2d2" />
      <rect x={60} y={300} width={110} height={50} rx="16" fill="#fff" />
      <rect x={160} y={340} width={230} height={110} rx="10" fill="#6b3a6e" />
      {/* phone */}
      {phoneAt >= 0 && f >= phoneAt ? (
        <g transform={`translate(260,320) rotate(-12) scale(${pop(f, phoneAt)})`}>
          <rect x={-24} y={-44} width={48} height={88} rx="8" fill="#000" stroke="#555" strokeWidth="3" />
          <rect x={-18} y={-36} width={36} height={70} fill={GREEN} opacity=".7" />
        </g>
      ) : null}
      {wifiAt >= 0 && f >= wifiAt ? (
        <g transform={`translate(300,150) scale(${pop(f, wifiAt)})`} fill="none" stroke={TEAL} strokeWidth="9" strokeLinecap="round" filter="url(#rk-glow)">
          <path d="M-50,-10 Q0,-55 50,-10" />
          <path d="M-32,8 Q0,-22 32,8" />
          <circle cx="0" cy="26" r="7" fill={TEAL} />
        </g>
      ) : null}
      <rect x={250} y={470} width={200} height={40} fill="#0b0b0f" stroke={PAPER} strokeWidth="2" />
      <text x={350} y={498} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill={PAPER}>
        ROOM 2022
      </text>
    </g>
  );
};

/** Grid of video clips counting up to 90. */
export const Clips: React.FC<{ f: number; at: number; n?: number }> = ({ f, at, n = 90 }) => {
  const cols = 12;
  const shown = Math.floor(n * ease(ramp(f, at, 50)));
  return (
    <g>
      <Bg c="#08080c" />
      {Array.from({ length: n }, (_, i) => {
        if (i >= shown) return null;
        const x = 14 + (i % cols) * 56;
        const y = 20 + Math.floor(i / cols) * 46;
        return (
          <g key={i}>
            <rect x={x} y={y} width={50} height={38} fill={["#3a2a5c", "#5c2a3e", "#2a4c5c", "#5c4a2a"][i % 4]} />
            <path d={`M${x + 20},${y + 11} l14,8 l-14,8 Z`} fill="#fff" opacity=".8" />
          </g>
        );
      })}
      <g transform={`translate(${IMG_W / 2},${430})`}>
        <rect x={-180} y={-60} width={360} height={110} fill="#000" opacity=".8" />
        <text x={0} y={30} textAnchor="middle" fontFamily={ANTON} fontSize={90} fill={SUN}>
          {shown} CLIPS
        </text>
      </g>
    </g>
  );
};

/** Phishing email with a hook. */
export const Phish: React.FC<{ f: number; at: number; clickAt: number }> = ({ f, at, clickAt }) => {
  const hook = ease(ramp(f, at, 18));
  return (
    <g>
      <Bg c="#12141c" />
      <g transform="translate(70,90)">
        <rect width={560} height={300} rx="12" fill="#f4f4f6" filter="url(#rk-shadow)" />
        <rect width={560} height={56} rx="12" fill="#2b3240" />
        <text x={24} y={37} fontFamily={MONO} fontWeight={700} fontSize={22} fill="#fff">
          ✉ NEW MESSAGE
        </text>
        <text x={24} y={100} fontFamily={SANS} fontWeight={800} fontSize={26} fill={INK}>
          URGENT: confirm your login
        </text>
        {[0, 1, 2].map((i) => (
          <rect key={i} x={24} y={130 + i * 28} width={420 - i * 90} height={12} fill="#c9ccd4" />
        ))}
        <rect x={24} y={226} width={200} height={50} rx="8" fill="#2f7cf6" />
        <text x={124} y={259} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={22} fill="#fff">
          CLICK HERE
        </text>
        {f >= clickAt ? (
          <g transform={`translate(${150},${262}) scale(${pop(f, clickAt)})`}>
            <path d="M0,0 L0,40 L10,30 L18,48 L25,45 L17,27 L31,27 Z" fill="#fff" stroke="#000" strokeWidth="3" />
            <circle r={30 * ramp(f, clickAt, 10)} fill="none" stroke={RED} strokeWidth="4" opacity={1 - ramp(f, clickAt, 10)} />
          </g>
        ) : null}
      </g>
      {/* fishing line + hook */}
      <line x1={600} y1={0} x2={600} y2={lerp(0, 120, hook)} stroke="#ddd" strokeWidth="3" />
      <path d={`M600,${lerp(0, 120, hook)} q0,40 -24,40 q-20,0 -20,-20`} fill="none" stroke="#ddd" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
};

/** Hospital door. */
export const Hospital: React.FC<{ f: number; at: number }> = ({ f, at }) => (
  <g>
    <Bg c="#cfd6d9" />
    <rect y={420} width={IMG_W} height={100} fill="#9aa5ab" />
    <rect x={220} y={80} width={260} height={360} fill="#e9eef0" stroke="#6a767c" strokeWidth="8" />
    <rect x={290} y={120} width={120} height={90} fill="#9cc7d6" stroke="#6a767c" strokeWidth="6" />
    {[0, 1, 2, 3].map((i) => (
      <line key={i} x1={300 + i * 30} y1={120} x2={300 + i * 30} y2={210} stroke="#444" strokeWidth="5" />
    ))}
    <rect x={440} y={260} width={24} height={50} fill="#555" />
    <rect x={230} y={30} width={240} height={44} fill={RED} />
    <text x={350} y={62} textAnchor="middle" fontFamily={ANTON} fontSize={32} fill="#fff" letterSpacing="3">
      SECURE UNIT
    </text>
    <Stamp f={f} at={at} x={350} y={340} text="NO END DATE" size={60} />
  </g>
);

/** Courtroom: bench + judge silhouette + gavel. */
export const Court: React.FC<{ f: number; gavelAt?: number; label?: string }> = ({ f, gavelAt = 1e9, label = "EMPLOYMENT TRIBUNAL" }) => {
  const g = gavelAt < 1e8 ? Math.max(0, 1 - Math.abs(f - gavelAt) / 6) : 0;
  return (
    <g>
      <rect width={IMG_W} height={IMG_H} fill="#1a120c" />
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={i * 90} y={0} width={60} height={300} fill="#24180f" />
      ))}
      <circle cx={350} cy={90} r={50} fill="#c9a24a" opacity=".7" />
      <Person x={350} y={300} s={1.2} c="#0b0b0b" />
      <rect x={60} y={280} width={580} height={240} fill="#5a3a1e" stroke="#2e1d0e" strokeWidth="6" />
      <rect x={60} y={280} width={580} height={30} fill="#7a5028" />
      <text x={350} y={420} textAnchor="middle" fontFamily={ANTON} fontSize={44} fill="#e8d3a8" letterSpacing="4">
        {label}
      </text>
      <g transform={`translate(520,260) rotate(${-30 + 40 * g})`}>
        <rect x={-10} y={-10} width={110} height={18} rx="6" fill="#3b2412" />
        <rect x={80} y={-34} width={44} height={66} rx="8" fill="#2a180a" />
      </g>
    </g>
  );
};

/** Video player with optional blur and "LEAKED". */
export const Trailer: React.FC<{ f: number; blur?: boolean; leakAt?: number; label?: string }> = ({ f, blur = false, leakAt = 1e9, label = "TRAILER 1" }) => (
  <g>
    <Bg c="#000" />
    <g filter={blur ? "url(#rk-blur)" : undefined}>
      <rect x={0} y={0} width={IMG_W} height={440} fill="url(#rk-vice)" />
      <circle cx={420} cy={250} r={90} fill="#ffd36b" />
      {[0.1, 0.85].map((px, i) => (
        <path key={i} d={`M${IMG_W * px},440 C${IMG_W * px + 10},330 ${IMG_W * px - 20},260 ${IMG_W * px},200`} stroke="#140a1c" strokeWidth="16" fill="none" />
      ))}
      <image href={LOGO.gta} x={230} y={130} width={240} height={240 / GTA_AR} />
    </g>
    <rect y={440} width={IMG_W} height={80} fill="#111" />
    <rect x={20} y={470} width={IMG_W - 40} height={8} fill="#444" />
    <rect x={20} y={470} width={(IMG_W - 40) * ((f % 300) / 300)} height={8} fill={RED} />
    <path d="M30,500 l16,10 l-16,10 Z" fill="#fff" />
    <text x={70} y={516} fontFamily={MONO} fontWeight={700} fontSize={20} fill="#fff">
      {label}
    </text>
    <Stamp f={f} at={leakAt} x={350} y={230} text="LEAKED A DAY EARLY" size={52} />
  </g>
);

/** Vault door that closes. */
export const Vault: React.FC<{ f: number; at: number; leakAt?: number }> = ({ f, at, leakAt = 1e9 }) => {
  const p = ease(ramp(f, at, 22));
  return (
    <g>
      <Bg c="#15171d" />
      <image href={LOGO.rockstar} x={230} y={140} width={240} height={240} />
      <g transform={`translate(${lerp(-360, 0, p)},0)`}>
        <rect x={0} y={0} width={350} height={IMG_H} fill="#4a4f5a" stroke="#2b2e35" strokeWidth="8" />
        {[100, 260, 420].map((y) => (
          <rect key={y} x={300} y={y - 20} width={60} height={40} rx="6" fill="#6b717d" />
        ))}
      </g>
      <g transform={`translate(${lerp(IMG_W + 360, IMG_W, p)},0)`}>
        <rect x={-350} y={0} width={350} height={IMG_H} fill="#4a4f5a" stroke="#2b2e35" strokeWidth="8" />
        <circle cx={-350} cy={260} r={90} fill="#5d636f" stroke="#2b2e35" strokeWidth="10" opacity={p > 0.9 ? 1 : 0} />
        {p > 0.9
          ? [0, 60, 120].map((a) => (
              <rect key={a} x={-360} y={180} width={20} height={160} fill="#2b2e35" transform={`rotate(${a + f * 0.5} -350 260)`} />
            ))
          : null}
      </g>
      <Stamp f={f} at={leakAt} x={350} y={260} text="LEAKED ANYWAY" size={70} />
    </g>
  );
};

/** Stack of pre-written letters. */
export const Letters: React.FC<{ f: number; at: number }> = ({ f, at }) => (
  <g>
    <Bg c="#1b1712" />
    {Array.from({ length: 7 }, (_, i) => {
      const s = pop(f, at + i * 4, springs.snappy);
      if (s <= 0) return null;
      return (
        <g key={i} transform={`translate(${200 + i * 50},${120 + i * 26}) rotate(${-8 + i * 3}) scale(${s})`}>
          <rect width={260} height={320} fill="#f3efe6" filter="url(#rk-shadow)" />
          <text x={20} y={46} fontFamily={MONO} fontWeight={700} fontSize={20} fill={INK}>
            NOTICE OF
          </text>
          <text x={20} y={74} fontFamily={MONO} fontWeight={700} fontSize={20} fill={RED}>
            DISMISSAL
          </text>
          {[0, 1, 2, 3, 4].map((k) => (
            <rect key={k} x={20} y={100 + k * 28} width={200 - (k % 2) * 50} height={10} fill="#b8b2a6" />
          ))}
        </g>
      );
    })}
  </g>
);

/** Ballot tally bars. */
export const Tally: React.FC<{ f: number; yesAt: number; noAt: number }> = ({ f, yesAt, noAt }) => {
  const y = ease(ramp(f, yesAt, 24));
  const n = ease(ramp(f, noAt, 30));
  const max = 1163;
  const H = 330;
  return (
    <g>
      <Bg />
      {[
        { x: 190, v: 381 * y, c: GREEN, l: "YES" },
        { x: 510, v: 1163 * n, c: RED, l: "NO" },
      ].map((b) => (
        <g key={b.l}>
          <rect x={b.x - 90} y={440 - (H * b.v) / max} width={180} height={(H * b.v) / max} fill={b.c} />
          <text x={b.x} y={430 - (H * b.v) / max} textAnchor="middle" fontFamily={ANTON} fontSize={64} fill="#fff">
            {fmt(b.v)}
          </text>
          <text x={b.x} y={495} textAnchor="middle" fontFamily={ANTON} fontSize={48} fill={b.c} letterSpacing="4">
            {b.l}
          </text>
        </g>
      ))}
      <line x1={40} y1={442} x2={IMG_W - 40} y2={442} stroke="#555" strokeWidth="4" />
    </g>
  );
};

/** Roman helmet. */
export const Helmet: React.FC<{ f: number; at: number }> = ({ f, at }) => (
  <g>
    <Bg c="#1a1310" />
    <g transform="translate(350,280)">
      <path d="M-130,40 Q-140,-120 0,-130 Q140,-120 130,40 L90,40 L90,120 L40,120 L40,0 L-40,0 L-40,120 L-90,120 L-90,40 Z" fill="#b08a3e" stroke="#5a4316" strokeWidth="8" />
      <path d="M-20,-130 Q0,-260 20,-130" fill={RED} />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={-60 + i * 14} y={-250 + Math.abs(i - 4) * 14} width={12} height={130 - Math.abs(i - 4) * 14} fill={RED} />
      ))}
    </g>
    <Stamp f={f} at={at} x={350} y={455} text="DECIMATION" size={64} r={-4} />
  </g>
);

/** Soda bottle with a padlock (no brand). */
export const Bottle: React.FC<{ f: number; at: number }> = ({ f, at }) => (
  <g>
    <Bg c="#160b0b" />
    <g transform="translate(260,60)">
      <path d="M50,0 L90,0 L90,60 Q140,110 140,170 L140,420 Q140,440 120,440 L20,440 Q0,440 0,420 L0,170 Q0,110 50,60 Z" fill="#5a1414" stroke="#c9302c" strokeWidth="6" />
      <rect x={-6} y={220} width={152} height={90} fill="#c9302c" />
      <text x={70} y={278} textAnchor="middle" fontFamily={ANTON} fontSize={40} fill="#fff" letterSpacing="2">
        FORMULA
      </text>
    </g>
    <g transform={`translate(470,300) scale(${pop(f, at)})`}>
      <path d="M-40,0 L-40,-50 Q-40,-90 0,-90 Q40,-90 40,-50 L40,0" fill="none" stroke="#bbb" strokeWidth="14" />
      <rect x={-64} y={-6} width={128} height={110} rx="12" fill={SUN} />
      <circle cx={0} cy={40} r={14} fill={INK} />
      <rect x={-5} y={40} width={10} height={36} fill={INK} />
    </g>
  </g>
);

/** Download progress bar. */
export const Download: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const p = ease(ramp(f, at, 60));
  return (
    <g>
      <Bg c="#07090d" />
      <image href={LOGO.xbox} x={290} y={40} width={120} height={120} />
      <text x={350} y={215} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill="#9aa3b5">
        gta6_xbox_build.zip
      </text>
      <rect x={60} y={260} width={580} height={50} rx="8" fill="#1a1f2b" stroke="#333b4d" strokeWidth="3" />
      <rect x={66} y={266} width={568 * p} height={38} rx="6" fill={GREEN} />
      <text x={350} y={370} textAnchor="middle" fontFamily={ANTON} fontSize={70} fill="#fff">
        {fmt(209 * p)} GB
      </text>
      <Stamp f={f} at={at + 40} x={350} y={455} text="FULL BUILD LEAKED" size={52} r={-4} />
    </g>
  );
};

/** Forks multiplying then wiped by DMCA. */
export const Forks: React.FC<{ f: number; at: number; wipeAt: number }> = ({ f, at, wipeAt }) => {
  const n = Math.floor(3007 * ease(ramp(f, at, 40)));
  const wiped = ease(ramp(f, wipeAt, 14));
  const dots = Math.min(240, Math.floor(n / 12.5));
  return (
    <g>
      <Bg c="#0d1117" />
      <image href={LOGO.github} x={30} y={24} width={70} height={70} />
      {Array.from({ length: dots }, (_, i) => (
        <rect key={i} x={30 + (i % 20) * 32} y={120 + Math.floor(i / 20) * 24} width={24} height={16} rx="3" fill={wiped > rndAt(i, 1) ? "#3a1d22" : "#2ea043"} />
      ))}
      <text x={IMG_W - 30} y={80} textAnchor="end" fontFamily={ANTON} fontSize={64} fill="#fff">
        {fmt(n)} COPIES
      </text>
      <Stamp f={f} at={wipeAt} x={350} y={300} text="DMCA · TAKEN DOWN" size={60} />
    </g>
  );
};

/** Two-column "says" split. */
export const Split: React.FC<{ f: number; leftAt: number; rightAt: number; left: string[]; right: string[] }> = ({ f, leftAt, rightAt, left, right }) => (
  <g>
    <rect width={IMG_W / 2} height={IMG_H} fill="#1d1a12" />
    <rect x={IMG_W / 2} width={IMG_W / 2} height={IMG_H} fill="#12161d" />
    <image href={LOGO.rockstar} x={125} y={30} width={100} height={100} />
    <text x={525} y={100} textAnchor="middle" fontFamily={ANTON} fontSize={50} fill={GREEN} letterSpacing="2">
      WORKERS
    </text>
    <text x={175} y={180} textAnchor="middle" fontFamily={ANTON} fontSize={36} fill={R_YEL} letterSpacing="3">
      ROCKSTAR SAYS
    </text>
    <text x={525} y={180} textAnchor="middle" fontFamily={ANTON} fontSize={36} fill={GREEN} letterSpacing="3">
      WORKERS SAY
    </text>
    {left.map((l, i) => (
      <text key={i} x={175} y={270 + i * 60} textAnchor="middle" fontFamily={ANTON} fontSize={46} fill="#fff" opacity={ramp(f, leftAt + i * 6, 6)}>
        {l}
      </text>
    ))}
    {right.map((l, i) => (
      <text key={i} x={525} y={270 + i * 60} textAnchor="middle" fontFamily={ANTON} fontSize={46} fill="#fff" opacity={ramp(f, rightAt + i * 6, 6)}>
        {l}
      </text>
    ))}
    <line x1={IMG_W / 2} y1={20} x2={IMG_W / 2} y2={IMG_H - 20} stroke={RED} strokeWidth="6" />
  </g>
);

/** Office building with a spotlight that swings from outside to inside. */
export const Building: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const p = ease(ramp(f, at, 30));
  return (
    <g>
      <rect width={IMG_W} height={IMG_H} fill="url(#rk-night)" />
      <rect x={200} y={90} width={300} height={430} fill="#1a1d29" stroke="#2c3144" strokeWidth="6" />
      {Array.from({ length: 18 }, (_, i) => (
        <rect key={i} x={225 + (i % 3) * 92} y={120 + Math.floor(i / 3) * 62} width={70} height={40} fill={p > 0.6 && i % 4 === 1 ? "#ffe9a8" : "#2a3042"} />
      ))}
      <image href={LOGO.rockstar} x={305} y={30} width={90} height={90} />
      <path d={`M${lerp(40, 350, p)},${IMG_H} L${lerp(-80, 240, p)},${lerp(60, 160, p)} L${lerp(160, 460, p)},${lerp(60, 160, p)} Z`} fill="#fff8d0" opacity=".22" />
      <Block f={f} at={at + 20} x={350} y={470} text="LOOKING INSIDE" size={50} bg={RED} fg="#fff" />
    </g>
  );
};

/** Little magnifier "mole" figure listening at a wall. */
export const Mole: React.FC<{ f: number; at: number }> = ({ f, at }) => (
  <g>
    <Bg c="#0f1016" />
    <rect x={380} width={320} height={IMG_H} fill="#1d212d" />
    {Array.from({ length: 6 }, (_, i) => (
      <rect key={i} x={420} y={60 + i * 70} width={240} height={40} rx="20" fill={["#2c3340", "#2f7cf6"][i % 2]} opacity=".7" />
    ))}
    <g transform="translate(260,440)">
      <circle cx={30} cy={-150} r={36} fill="#000" />
      <path d="M-40,0 L-30,-110 Q0,-130 50,-115 L70,0 Z" fill="#000" />
      <path d="M-10,-188 L80,-188 L66,-170 L-4,-170 Z" fill="#000" />
      <rect x={60} y={-170} width={60} height={14} fill="#000" />
    </g>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${330 + i * 18},230 q14,20 0,40`} stroke={SUN} strokeWidth="5" fill="none" opacity={(Math.sin(f / 5 - i) + 1) / 2} />
    ))}
    <Block f={f} at={at} x={190} y={80} text="THE MOLE" size={58} bg={RED} fg="#fff" />
    <Tag f={f} at={at + 10} x={190} y={160} text="WORKERS CLAIM" size={26} />
  </g>
);

/** Protest placards. */
export const Protest: React.FC<{ f: number; at: number }> = ({ f, at }) => (
  <g>
    <rect width={IMG_W} height={IMG_H} fill="#3a4250" />
    <rect y={380} width={IMG_W} height={140} fill="#272c36" />
    {[
      ["REINSTATE", "THE 34"],
      ["UNION", "BUSTING"],
      ["SHAME ON", "ROCKSTAR"],
    ].map((t, i) => {
      const s = pop(f, at + i * 8, springs.snappy);
      if (s <= 0) return null;
      const x = 120 + i * 230;
      return (
        <g key={i} transform={`translate(${x},${200 + (i % 2) * 30}) rotate(${-6 + i * 6}) scale(${s})`}>
          <rect x={-6} y={60} width={12} height={220} fill="#6b4a2a" />
          <rect x={-100} y={-70} width={200} height={140} fill="#f3efe6" stroke={INK} strokeWidth="4" />
          <text x={0} y={-12} textAnchor="middle" fontFamily={ANTON} fontSize={36} fill={INK}>
            {t[0]}
          </text>
          <text x={0} y={38} textAnchor="middle" fontFamily={ANTON} fontSize={40} fill={RED}>
            {t[1]}
          </text>
        </g>
      );
    })}
  </g>
);

/** Empty desk with lanyard. */
export const Desk: React.FC<{ f: number; at: number }> = ({ f, at }) => (
  <g>
    <rect width={IMG_W} height={IMG_H} fill="#191b22" />
    <rect x={60} y={300} width={580} height={30} fill="#5a4630" />
    <rect x={90} y={330} width={20} height={190} fill="#3b2e20" />
    <rect x={590} y={330} width={20} height={190} fill="#3b2e20" />
    <rect x={240} y={140} width={220} height={150} rx="8" fill="#0b0b0f" stroke="#333" strokeWidth="6" />
    <rect x={330} y={290} width={40} height={14} fill="#333" />
    <path d="M440,300 q-40,-60 -80,0" stroke={R_YEL} strokeWidth="6" fill="none" />
    <rect x={385} y={292} width={60} height={34} rx="4" fill="#fff" transform="rotate(8 415 309)" />
    <Block f={f} at={at} x={350} y={440} text="WHO WOULD DARE?" size={56} />
  </g>
);

/** Ballot box with slips. */
export const Ballot: React.FC<{ f: number; at: number }> = ({ f, at }) => (
  <g>
    <Bg c="#13151c" />
    {Array.from({ length: 6 }, (_, i) => {
      const t = ramp(f, at + i * 7, 16);
      return (
        <g key={i} transform={`translate(${300 + (i % 3) * 40},${lerp(40, 220, ease(t))}) rotate(${(i - 3) * 6})`} opacity={1 - ramp(f, at + i * 7 + 14, 3)}>
          <rect x={-40} y={-26} width={80} height={52} fill="#fff" />
          <rect x={-28} y={-10} width={18} height={18} fill="none" stroke={INK} strokeWidth="3" />
          <rect x={0} y={-6} width={30} height={8} fill="#999" />
        </g>
      );
    })}
    <rect x={190} y={240} width={320} height={230} fill="#2f6fd6" stroke="#1b3f7a" strokeWidth="8" />
    <rect x={270} y={228} width={160} height={20} fill="#0b0b0f" />
    <text x={350} y={380} textAnchor="middle" fontFamily={ANTON} fontSize={60} fill="#fff" letterSpacing="4">
      UNION VOTE
    </text>
  </g>
);

/** Scales: two outcomes. */
export const Scales: React.FC<{ f: number; aAt: number; bAt: number }> = ({ f, aAt, bAt }) => {
  const tilt = f < bAt ? -10 * ramp(f, aAt, 12) : lerp(-10, 10, ease(ramp(f, bAt, 14)));
  return (
    <g>
      <Bg />
      <rect x={340} y={120} width={20} height={330} fill="#c9a24a" />
      <rect x={250} y={440} width={200} height={24} fill="#c9a24a" />
      <g transform={`translate(350,130) rotate(${tilt})`}>
        <rect x={-260} y={-6} width={520} height={12} fill="#c9a24a" />
        {[-240, 240].map((x, i) => (
          <g key={x} transform={`translate(${x},0) rotate(${-tilt})`}>
            <line x1={-60} y1={110} x2={0} y2={0} stroke="#c9a24a" strokeWidth="3" />
            <line x1={60} y1={110} x2={0} y2={0} stroke="#c9a24a" strokeWidth="3" />
            <path d="M-80,110 L80,110 Q60,150 0,150 Q-60,150 -80,110 Z" fill="#c9a24a" />
            <text x={0} y={210} textAnchor="middle" fontFamily={ANTON} fontSize={34} fill={i ? GREEN : R_YEL} opacity={ramp(f, i ? bAt : aAt, 6)}>
              {i ? "WORKERS WIN" : "ROCKSTAR WINS"}
            </text>
            <text x={0} y={252} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={20} fill="#ccc" opacity={ramp(f, (i ? bAt : aAt) + 8, 6)}>
              {i ? "branded union buster" : "one chat = enough"}
            </text>
          </g>
        ))}
      </g>
    </g>
  );
};

/** Ruling document with highlighter sweeps. */
export const Ruling: React.FC<{ f: number; hl: { at: number; text: string }[] }> = ({ f, hl }) => (
  <g>
    <Bg c="#1b1a17" />
    <g transform="translate(110,30) rotate(-2)">
      <rect width={480} height={460} fill="#f6f3ea" filter="url(#rk-shadow)" />
      <text x={240} y={50} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={20} fill={INK} letterSpacing="2">
        EMPLOYMENT TRIBUNAL · JUDGMENT
      </text>
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={30} y={80 + i * 30} width={420 - (i % 3) * 40} height={10} fill="#c9c3b6" />
      ))}
      {hl.map((h, i) => {
        const p = ease(ramp(f, h.at, 10));
        const y = 160 + i * 140;
        return (
          <g key={i}>
            <rect x={24} y={y - 34} width={432 * p} height={48} fill={SUN} opacity=".85" />
            <text x={36} y={y} fontFamily={SANS} fontWeight={800} fontSize={32} fill={INK} opacity={ramp(f, h.at, 4)}>
              “{h.text}”
            </text>
          </g>
        );
      })}
    </g>
  </g>
);

/** Trial length bar: 5 weeks planned vs 2+ months. */
export const Length: React.FC<{ f: number; at: number; overAt: number }> = ({ f, at, overAt }) => {
  const a = ease(ramp(f, at, 20));
  const b = ease(ramp(f, overAt, 30));
  return (
    <g>
      <Bg />
      <text x={60} y={130} fontFamily={MONO} fontWeight={700} fontSize={28} fill="#9aa3b5">
        PLANNED
      </text>
      <rect x={60} y={150} width={280 * a} height={60} fill="#4a5168" />
      <text x={80 + 280 * a} y={196} fontFamily={ANTON} fontSize={44} fill="#fff" opacity={a}>
        ~5 WEEKS
      </text>
      <text x={60} y={300} fontFamily={MONO} fontWeight={700} fontSize={28} fill="#9aa3b5">
        ACTUAL
      </text>
      <rect x={60} y={320} width={280 + 300 * b} height={60} fill={RED} opacity={ramp(f, overAt, 4)} />
      <text x={360 + 300 * b - 260} y={366} fontFamily={ANTON} fontSize={44} fill="#fff" opacity={b}>
        2+ MONTHS
      </text>
      <text x={60} y={460} fontFamily={MONO} fontWeight={700} fontSize={24} fill="#9aa3b5">
        10 SEP → 18 NOV 2026 · GLASGOW
      </text>
    </g>
  );
};

/** Union membership card. */
export const UnionCard: React.FC<{ f: number; at: number; stamp?: string; stampAt?: number }> = ({ f, at, stamp, stampAt = 1e9 }) => {
  const s = pop(f, at, springs.snappy);
  return (
    <g>
      <Bg c="#12141a" />
      <g transform={`translate(350,250) rotate(-4) scale(${lerp(1.4, 1, s)})`} opacity={clamp01(s * 3)}>
        <rect x={-260} y={-150} width={520} height={300} rx="18" fill="#f3efe6" filter="url(#rk-shadow)" />
        <rect x={-260} y={-150} width={520} height={80} rx="18" fill={GREEN} />
        <rect x={-260} y={-90} width={520} height={20} fill={GREEN} />
        <text x={0} y={-96} textAnchor="middle" fontFamily={ANTON} fontSize={44} fill={INK} letterSpacing="3">
          UNION MEMBER
        </text>
        <circle cx={-170} cy={30} r={56} fill="#c9c2b4" />
        <Person x={-170} y={86} s={0.55} c="#6b6458" />
        <text x={-80} y={0} fontFamily={MONO} fontWeight={700} fontSize={24} fill={INK}>
          IWGB
        </text>
        <text x={-80} y={36} fontFamily={MONO} fontSize={20} fill="#555">
          Independent Workers'
        </text>
        <text x={-80} y={64} fontFamily={MONO} fontSize={20} fill="#555">
          Union of Great Britain
        </text>
        <text x={-80} y={110} fontFamily={MONO} fontWeight={700} fontSize={20} fill="#555">
          GAME WORKERS
        </text>
      </g>
      {stamp ? <Stamp f={f} at={stampAt} x={350} y={260} text={stamp} size={70} /> : null}
    </g>
  );
};

/** Door with ROOM C and a crowd counter. */
export const RoomC: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const n = Math.floor(350 * ease(ramp(f, at, 40)));
  return (
    <g>
      <Bg c="#191b25" />
      {Array.from({ length: Math.floor(n / 3) }, (_, i) => (
        <circle key={i} cx={20 + ((i * 53) % 660)} cy={300 + ((i * 37) % 200)} r={12} fill={["#5865F2", "#7a7f8a", "#3ba55d", "#ed4245", "#faa61a"][i % 5]} opacity=".85" />
      ))}
      <rect x={250} y={40} width={200} height={250} fill="#2b2d31" stroke="#4e5058" strokeWidth="6" />
      <circle cx={420} cy={170} r={8} fill={SUN} />
      <rect x={270} y={70} width={160} height={70} fill={PAPER} />
      <text x={350} y={124} textAnchor="middle" fontFamily={ANTON} fontSize={56} fill={INK}>
        ROOM C
      </text>
      <rect x={470} y={60} width={210} height={90} fill="#000" opacity=".7" />
      <text x={575} y={124} textAnchor="middle" fontFamily={ANTON} fontSize={64} fill={SUN}>
        ~{n}
      </text>
    </g>
  );
};

/** Three suspect cards. */
export const Suspects: React.FC<{ f: number; items: { at: number; t: string; icon: string }[] }> = ({ f, items }) => (
  <g>
    <Bg c="#121318" />
    {items.map((it, i) => {
      const s = pop(f, it.at, springs.snappy);
      if (s <= 0) return null;
      const x = 120 + i * 230;
      return (
        <g key={i} transform={`translate(${x},250) rotate(${-5 + i * 5}) scale(${s})`}>
          <rect x={-100} y={-170} width={200} height={300} fill="#f1ece2" filter="url(#rk-shadow)" />
          <rect x={-80} y={-150} width={160} height={180} fill="#2a2d38" />
          <Person x={0} y={30} s={0.9} c="#0b0b0f" />
          <text x={0} y={-50} textAnchor="middle" fontSize={56}>
            {it.icon}
          </text>
          <text x={0} y={90} textAnchor="middle" fontFamily={ANTON} fontSize={it.t.length > 10 ? 26 : 32} fill={INK}>
            {it.t}
          </text>
        </g>
      );
    })}
  </g>
);

/** Controller drawing. */
export const Controller: React.FC<{ f: number; at: number }> = ({ f, at }) => (
  <g>
    <rect width={IMG_W} height={IMG_H} fill="url(#rk-vice)" />
    <g transform={`translate(350,270) scale(${lerp(1.3, 1, pop(f, at))})`}>
      <path d="M-200,-60 Q-120,-110 0,-90 Q120,-110 200,-60 Q260,60 220,130 Q190,170 140,120 L80,60 L-80,60 L-140,120 Q-190,170 -220,130 Q-260,60 -200,-60 Z" fill="#14141c" stroke="#000" strokeWidth="6" />
      <rect x={-150} y={-30} width={22} height={70} fill="#333" />
      <rect x={-174} y={-6} width={70} height={22} fill="#333" />
      {[
        [130, -30, GREEN],
        [160, 0, RED],
        [100, 0, TEAL],
        [130, 30, SUN],
      ].map(([x, y, c], i) => (
        <circle key={i} cx={x as number} cy={y as number} r={16} fill={c as string} />
      ))}
    </g>
    <image href={LOGO.gta} x={250} y={40} width={200} height={200 / GTA_AR} />
  </g>
);
