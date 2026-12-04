import React from "react";
import { AbsoluteFill, Audio, Loop, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/fonts";
import { z } from "zod";
import { springs } from "../../theme";
import { sp, type Word } from "../../lib/timing";
import { Sfx } from "../../components";
import { ShortCaptions } from "../../shorts/kit3d";
import transcript from "../../../public/longform/rsa/words.json";
import {
  ANTON, clamp01, ease, FPS, GREEN, IMG_H, IMG_W, INK, lerp, MONO, PAPER, pop, RED, ramp, rndAt, Stamp, SUN, SvgDefs, TEAL,
  type K,
} from "../rockstar/kit";
import { ClosedDoor, Padlock, RL } from "./rkit";
import { BEATS, CHAPTERS, TWISTS } from "./beats";

/*
 * "The Lock on Everything: the RSA-2048 story" — 16:9 long-form (about 12:30), noir evidence board.
 * Engine forked from the Rockstar long-form (src/longform/rockstar/RockstarLeakers.tsx).
 * Narration: public/longform/rsa/vo.mp3 (Max's Gemini take, voice Achird, one block).
 * words.json = sherpa zipformer ASR aligned to the script (each word carries its chapter `block`).
 * Script + sources: /mnt/project-files/rsa-longform/rsa-longform_gemini-tts.txt
 */

loadFont({ family: "Anton", weight: "400", url: staticFile("fonts/Anton-400.woff2") });

export const rsaLongformSchema = z.object({ showCaptions: z.boolean() });

type BW = Word & { block: number };
const WORDS = transcript.words as BW[];
const AUDIO_END = WORDS[WORDS.length - 1].end;
export const RSA_LONGFORM_FRAMES = Math.ceil((AUDIO_END + 2.6) * FPS);

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, "").replace(/'/g, "");
const TOK = WORDS.map((w) => norm(w.text));

/** Cue finder inside one chapter. Throws if the phrase isn't there (so script/audio drift fails loudly). */
const kFor =
  (b: number): K =>
  (phrase, nth = 0) => {
    const q = phrase.split(/\s+/).map(norm).filter(Boolean);
    let seen = 0;
    for (let i = 0; i <= TOK.length - q.length; i++) {
      if (WORDS[i].block !== b) continue;
      if (q.every((t, j) => TOK[i + j] === t)) {
        if (seen === nth) return Math.round(WORDS[i].start * FPS);
        seen++;
      }
    }
    throw new Error(`Cue "${phrase}" (${nth}) not found in chapter ${b}`);
  };
const KB: Record<number, K> = {};
for (let b = 1; b <= 12; b++) KB[b] = kFor(b);
const blockStart = (b: number) => Math.round(WORDS.find((w) => w.block === b)!.start * FPS);

/* ------------------------------------------------------------------ layout */

const PW = IMG_W + 80;
const PH = IMG_H + 150;
const DX = 1020;
const DY = 1120;
const X0 = 1250;

type Placed = { i: number; b: number; at: number; x: number; y: number; r: number; label: string };
const rowCount: Record<number, number> = {};
const PLACED: Placed[] = BEATS.map((bt, i) => {
  const n = rowCount[bt.b] ?? 0;
  rowCount[bt.b] = n + 1;
  return {
    i,
    b: bt.b,
    at: KB[bt.b](bt.cue, bt.nth ?? 0),
    x: X0 + n * DX,
    y: 700 + (bt.b - 1) * DY + (n % 2 ? 50 : -30),
    r: ((i * 37) % 7) - 3,
    label: bt.label,
  };
});
const titlePos = (b: number) => ({ x: X0 - 820, y: 700 + (b - 1) * DY });
const BOARD_W = X0 + Math.max(...Object.values(rowCount)) * DX + 600;
const BOARD_H = 700 + 12 * DY;

const HOOK_END = KB[1]("The same night,");
const VERDICT_AT = KB[12]("So... are they protecting");
const END_AT = KB[12]("Or are they hiding");

/* ------------------------------------------------------------------ camera */

type CK = { at: number; x: number; y: number; z: number; move: number };
const Z = 1.12;
const CAM: CK[] = (() => {
  const keys: CK[] = [{ at: 0, x: PLACED[0].x, y: PLACED[0].y, z: Z, move: 1 }];
  let lastB = 1;
  PLACED.forEach((p) => {
    if (p.b !== lastB && CHAPTERS[p.b]) {
      const t = titlePos(p.b);
      keys.push({ at: blockStart(p.b) - 6, x: t.x + 300, y: t.y, z: 0.62, move: 22 });
      lastB = p.b;
    }
    keys.push({ at: p.at - 8, x: p.x, y: p.y, z: Z, move: 16 });
  });
  keys.push({ at: VERDICT_AT - 6, x: BOARD_W / 2, y: BOARD_H / 2, z: 0.085, move: 50 });
  return keys.sort((a, b) => a.at - b.at);
})();

const useCamera = (f: number) => {
  let i = 0;
  for (let k = 0; k < CAM.length; k++) if (f >= CAM[k].at) i = k;
  const cur = CAM[i];
  const prev = i > 0 ? CAM[i - 1] : cur;
  const t = i > 0 ? clamp01((f - cur.at) / cur.move) : 1;
  const e = ease(t);
  const dist = Math.hypot(cur.x - prev.x, cur.y - prev.y);
  const dip = i > 0 ? 1 - Math.min(0.45, dist / 6000) * Math.sin(Math.PI * t) : 1;
  const next = CAM[i + 1]?.at ?? RSA_LONGFORM_FRAMES;
  const hold = clamp01((f - cur.at - cur.move) / Math.max(1, next - cur.at - cur.move));
  // log-space zoom so big zoom changes feel even
  const z = Math.exp(lerp(Math.log(prev.z), Math.log(cur.z), e)) * dip * (1 + 0.035 * hold);
  return { x: lerp(prev.x, cur.x, e), y: lerp(prev.y, cur.y, e), z, rot: Math.sin(f / 90) * 0.35, idx: i };
};

/* ------------------------------------------------------------------ board pieces */

const Pin: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cx="6" cy="10" rx="16" ry="8" fill="#000" opacity=".45" />
    <circle r="17" fill="#C4161C" />
    <circle cx="-5" cy="-5" r="6" fill="#ff8a8a" />
  </g>
);

const Polaroid: React.FC<{ p: Placed; f: number; children: React.ReactNode }> = ({ p, f, children }) => {
  const s = pop(f, p.at - 10, springs.snappy);
  return (
    <g transform={`translate(${p.x},${p.y}) rotate(${p.r}) scale(${0.8 + 0.2 * s})`} opacity={clamp01(s * 2.5)}>
      <rect x={-PW / 2 + 14} y={-PH / 2 + 22} width={PW} height={PH} fill="#000" opacity=".5" filter="url(#rk-blur)" />
      <rect x={-PW / 2} y={-PH / 2} width={PW} height={PH} fill="#F1ECE2" />
      <svg x={-PW / 2 + 40} y={-PH / 2 + 40} width={IMG_W} height={IMG_H} viewBox={`0 0 ${IMG_W} ${IMG_H}`} overflow="hidden">
        {children}
        <rect width={IMG_W} height={IMG_H} fill="url(#rk-spot)" opacity=".55" />
      </svg>
      <text x={0} y={PH / 2 - 42} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={p.label.length > 30 ? 26 : 32} fill="#2a2a2a" letterSpacing="2">
        {p.label}
      </text>
      <Pin x={0} y={-PH / 2 + 14} s={1.3} />
    </g>
  );
};

const ChapterCard: React.FC<{ b: number }> = ({ b }) => {
  const c = CHAPTERS[b];
  const t = titlePos(b);
  return (
    <g transform={`translate(${t.x},${t.y}) rotate(-3)`}>
      <rect x={-330} y={-260} width={660} height={520} fill="#000" opacity=".45" transform="translate(12,16)" />
      <rect x={-330} y={-260} width={660} height={520} fill={PAPER} />
      <rect x={-330} y={-260} width={660} height={90} fill={INK} />
      <text x={0} y={-198} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={38} fill={SUN} letterSpacing="6">
        {c.n}
      </text>
      {wrap(c.title, 16).map((l, i, a) => (
        <text key={i} x={0} y={-30 + i * 96 - (a.length - 1) * 30} textAnchor="middle" fontFamily={ANTON} fontSize={88} fill={INK} letterSpacing="2">
          {l}
        </text>
      ))}
      <text x={0} y={210} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill={RED} letterSpacing="3">
        {c.sub}
      </text>
      <Pin x={-280} y={-250} />
      <Pin x={280} y={-250} />
    </g>
  );
};

const wrap = (s: string, n: number) => {
  const out: string[] = [];
  let cur = "";
  s.split(" ").forEach((w) => {
    if ((cur + " " + w).trim().length > n && cur) {
      out.push(cur);
      cur = w;
    } else cur = (cur + " " + w).trim();
  });
  if (cur) out.push(cur);
  return out;
};

const RedStrings: React.FC<{ f: number; lo: number; hi: number }> = ({ f, lo, hi }) => (
  <g>
    {PLACED.slice(Math.max(1, lo), hi).map((p) => {
      const a = PLACED[p.i - 1];
      if (a.b !== p.b) return null;
      const pr = ease(ramp(f, p.at - 10, 14));
      if (pr <= 0) return null;
      const ax = a.x;
      const ay = a.y - PH / 2 + 14;
      const bx = p.x;
      const by = p.y - PH / 2 + 14;
      const len = Math.hypot(bx - ax, by - ay) * 1.15;
      return (
        <path
          key={p.i}
          d={`M${ax},${ay} Q${(ax + bx) / 2},${(ay + by) / 2 + 110} ${bx},${by}`}
          fill="none"
          stroke="#C4161C"
          strokeWidth="7"
          strokeDasharray={len}
          strokeDashoffset={len * (1 - pr)}
          opacity=".95"
        />
      );
    })}
  </g>
);

const Board: React.FC<{ f: number; idx: number; wide: number }> = ({ f, idx, wide }) => {
  // find the beat index the camera is on (keys include chapter cards; map by time)
  let cur = 0;
  for (let i = 0; i < PLACED.length; i++) if (f >= PLACED[i].at - 10) cur = i;
  const lo = wide > 0 ? 0 : Math.max(0, cur - 2);
  const hi = wide > 0 ? PLACED.length : Math.min(PLACED.length, cur + 3);
  const curB = PLACED[cur].b;
  return (
    <svg width={BOARD_W} height={BOARD_H} viewBox={`0 0 ${BOARD_W} ${BOARD_H}`} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <SvgDefs />
      {Object.keys(CHAPTERS)
        .map(Number)
        .filter((b) => wide > 0 || Math.abs(b - curB) <= 1)
        .map((b) => (
          <ChapterCard key={b} b={b} />
        ))}
      <RedStrings f={f} lo={lo} hi={hi} />
      {PLACED.slice(lo, hi).map((p) => (
        <Polaroid key={p.i} p={p} f={wide > 0 ? Math.max(f, p.at + 60) : f}>
          {BEATS[p.i].card(wide > 0 ? Math.max(f, p.at + 200) : f, KB[p.b])}
        </Polaroid>
      ))}
    </svg>
  );
};

/* ------------------------------------------------------------------ full-screen overlays */

const W = 1920;
const H = 1080;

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
      <g filter={`url(#${id}-r)`} transform={`translate(${-40 * g},0)`} style={{ mixBlendMode: "screen" }} opacity=".9">
        {children}
      </g>
      <g filter={`url(#${id}-c)`} transform={`translate(${40 * g},0)`} style={{ mixBlendMode: "screen" }} opacity=".9">
        {children}
      </g>
      {Array.from({ length: 5 }, (_, i) => (
        <rect key={`b${i}`} x="0" y={rnd(i + 80) * H} width={W} height={6 + rnd(i + 90) * 24} fill={["#FF2BD6", TEAL, "#fff", GREEN, RED][i]} opacity={0.7 * g} />
      ))}
    </g>
  );
};

/** Frame-0 shock + cold open, until "The same night,". */
const Hook: React.FC<{ f: number }> = ({ f }) => {
  if (f > HOOK_END + 12) return null;
  const k = KB[1];
  const out = ease(ramp(f, HOOK_END - 2, 12));
  const locksAt = k("change their locks.");
  const im1 = k("Immediately.", 0);
  const nyAt = k("Not next year.");
  const nsAt = k("Not soon.");
  const im2 = k("Immediately.", 1);
  const aiAt = k("Because AI companies");
  const doorAt = k("behind closed doors...");
  const showAt = k("shown them something.");
  const burst = (at: number, len: number) => (f >= at && f < at + len ? 1 - (f - at) / len : 0);
  const g = Math.max(burst(0, 22), burst(im1, 10) * 0.8, burst(im2, 12), burst(showAt, 12) * 0.7);
  const flash = Math.max(0, 0.7 - f / 6) + burst(im2, 5) * 0.8;
  const sh = g * 30;
  const door = f >= aiAt - 4;
  const scene = (
    <g>
      <rect width={W} height={H} fill="#07070c" />
      {Array.from({ length: 18 }, (_, i) => (
        <rect key={i} x="0" y={(i * 64 + f * 4) % H} width={W} height="2" fill="#2a2f45" opacity=".35" />
      ))}
      {!door ? (
        <g>
          {/* NSA seal + giant padlock that cracks on frame 0 */}
          <g transform={`translate(${W / 2},150) scale(${lerp(2.2, 1, pop(f, 0, springs.slam))})`}>
            <image href={RL.nsa} x={-560} y={-105} width={210} height={210} filter="url(#rk-shadow)" />
            <rect x={-320} y={-70} width={880} height={140} fill={RED} />
            <text x={120} y={45} textAnchor="middle" fontFamily={ANTON} fontSize={100} fill="#fff" letterSpacing="4">
              NSA WARNING · DEC 2
            </text>
          </g>
          <Padlock x={W / 2} y={560} s={2.1} f={f} crackAt={2} label="RSA-2048" glow />
          {f >= locksAt ? (
            <g transform={`translate(${W / 2},940) rotate(-3) scale(${lerp(1.8, 1, pop(f, locksAt, springs.slam))})`}>
              <rect x={-520} y={-75} width={1040} height={150} fill={SUN} />
              <text x={0} y={45} textAnchor="middle" fontFamily={ANTON} fontSize={110} fill={INK} letterSpacing="4">
                CHANGE YOUR LOCKS
              </text>
            </g>
          ) : null}
          <Stamp f={f} at={im1} x={330} y={560} text="IMMEDIATELY" size={70} r={-10} />
          <Stamp f={f} at={nyAt} x={1600} y={420} text="NOT NEXT YEAR" size={56} color={SUN} r={6} />
          <Stamp f={f} at={nsAt} x={1600} y={620} text="NOT SOON" size={56} color={SUN} r={-4} />
          {f >= im2 ? (
            <g>
              <rect width={W} height={H} fill="#07070c" opacity={0.85} />
              <g transform={`translate(${W / 2},${H / 2}) rotate(-4) scale(${lerp(2.4, 1, pop(f, im2, springs.slam))})`}>
                <rect x={-640} y={-120} width={1280} height={240} fill={RED} />
                <text x={0} y={75} textAnchor="middle" fontFamily={ANTON} fontSize={200} fill="#fff" letterSpacing="8">
                  IMMEDIATELY
                </text>
              </g>
            </g>
          ) : null}
        </g>
      ) : (
        <g transform={`translate(${W / 2 - IMG_W},${H / 2 - IMG_H}) scale(2)`}>
          <ClosedDoor f={f} at={aiAt} slamAt={doorAt + 18} />
          {f >= showAt ? (
            <g transform={`translate(${IMG_W / 2},${IMG_H - 60}) scale(${pop(f, showAt, springs.slam)})`}>
              <rect x={-320} y={-36} width={640} height={72} fill={SUN} />
              <text x={0} y={20} textAnchor="middle" fontFamily={ANTON} fontSize={48} fill={INK} letterSpacing="2">
                THEY SHOWED THEM SOMETHING
              </text>
            </g>
          ) : null}
        </g>
      )}
    </g>
  );
  return (
    <AbsoluteFill style={{ opacity: 1 - out, transform: `scale(${lerp(1, 0.4, out)}) rotate(${-5 * out}deg)` }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        <SvgDefs />
        <g transform={`translate(${(rndAt(1, f) - 0.5) * sh},${(rndAt(2, f) - 0.5) * sh})`}>
          <Glitch f={f} g={g} id="rk-hook">
            {scene}
          </Glitch>
        </g>
      </svg>
      <AbsoluteFill style={{ background: "#fff", opacity: Math.min(1, flash) }} />
    </AbsoluteFill>
  );
};

const TWIST_AT = TWISTS.map(([b, ph, text]) => ({ at: KB[b](ph), text }));

const TwistPunch: React.FC<{ f: number }> = ({ f }) => {
  const t = TWIST_AT.find((x) => f >= x.at - 3 && f < x.at + 26);
  if (!t) return null;
  const inn = ease(ramp(f, t.at - 3, 4));
  const out = ease(ramp(f, t.at + 20, 6));
  const g = f < t.at + 6 ? 1 - (f - t.at + 3) / 9 : 0;
  const s = sp(f, FPS, t.at, springs.slam);
  return (
    <AbsoluteFill style={{ opacity: inn * (1 - out) }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        <Glitch f={f} g={Math.max(0, g)} id="rk-tw">
          <rect width={W} height={H} fill="#050509" opacity=".82" />
          <g transform={`translate(${W / 2},${H / 2 - 40}) rotate(-4) scale(${lerp(2.2, 1, s)})`}>
            <rect x={-(t.text.length * 34 + 80)} y={-100} width={t.text.length * 68 + 160} height={200} fill={SUN} />
            <text x={0} y={50} textAnchor="middle" fontFamily={ANTON} fontSize={140} fill={INK} letterSpacing="4">
              {t.text}
            </text>
          </g>
        </Glitch>
      </svg>
    </AbsoluteFill>
  );
};

const ChapterFlash: React.FC<{ f: number }> = ({ f }) => {
  const b = Object.keys(CHAPTERS)
    .map(Number)
    .find((x) => f >= blockStart(x) - 6 && f < blockStart(x) + 44);
  if (!b) return null;
  const at = blockStart(b) - 6;
  const inn = ease(ramp(f, at, 6));
  const out = ease(ramp(f, at + 40, 8));
  const s = sp(f, FPS, at, springs.slam);
  const c = CHAPTERS[b];
  return (
    <AbsoluteFill style={{ opacity: inn * (1 - out), pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${lerp(1.5, 1, s)})` }}>
        <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 40, color: SUN, letterSpacing: 10, background: "#000", padding: "8px 26px" }}>{c.n}</div>
        <div style={{ fontFamily: ANTON, fontSize: 120, color: "#fff", letterSpacing: 4, textShadow: "8px 10px 0 rgba(0,0,0,.8)", marginTop: 10 }}>{c.title}</div>
      </div>
    </AbsoluteFill>
  );
};

const Hud: React.FC<{ f: number }> = ({ f }) => {
  if (f < HOOK_END) return null;
  let b = 1;
  for (let x = 2; x <= 12; x++) if (f >= blockStart(x)) b = x;
  const c = CHAPTERS[b];
  return (
    <div style={{ position: "absolute", left: 44, top: 36, display: "flex", gap: 14, alignItems: "center", opacity: 0.92 }}>
      <div style={{ fontFamily: ANTON, fontSize: 30, background: SUN, color: INK, padding: "4px 14px", letterSpacing: 2 }}>{c ? c.n : "COLD OPEN"}</div>
      <div style={{ fontFamily: MONO, fontWeight: 700, fontSize: 24, color: "#fff", background: "rgba(0,0,0,.6)", padding: "6px 14px", letterSpacing: 2 }}>
        {c ? c.title : "THE LOCK ON EVERYTHING"}
      </div>
    </div>
  );
};

const EndCard: React.FC<{ f: number }> = ({ f }) => {
  const k = KB[12];
  const vAt = VERDICT_AT;
  const qAt = END_AT;
  if (f < vAt) return null;
  const s1 = pop(f, vAt, springs.slam);
  const s2 = pop(f, qAt, springs.slam);
  const s3 = pop(f, k("Tell me"), springs.snappy);
  const s4 = pop(f, k("that's Part Two."), springs.slam);
  const box: React.CSSProperties = { padding: "14px 40px", boxShadow: "10px 14px 0 rgba(0,0,0,0.55)", fontFamily: ANTON, whiteSpace: "nowrap", letterSpacing: 3 };
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "#000", opacity: 0.6 * ramp(f, vAt - 6, 10) }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 110, display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
        <div style={{ display: "flex", gap: 40, alignItems: "center", transform: `scale(${s1})` }}>
          <img src={RL.nsa} style={{ height: 140 }} />
          <img src={RL.openai} style={{ height: 100 }} />
          <img src={RL.anthropic} style={{ height: 100 }} />
        </div>
        <div style={{ ...box, background: GREEN, color: INK, fontSize: 104, transform: `scale(${lerp(1.5, 1, s1)}) rotate(-3deg)`, opacity: clamp01(s1 * 3) }}>PROTECTING US...</div>
        {s2 > 0 ? (
          <div style={{ ...box, background: RED, color: "#fff", fontSize: 96, transform: `scale(${lerp(1.5, 1, s2)}) rotate(2deg)`, opacity: clamp01(s2 * 3) }}>
            OR HIDING SOMETHING?
          </div>
        ) : null}
        {s3 > 0 ? (
          <div style={{ display: "flex", gap: 30 }}>
            <div style={{ ...box, background: SUN, color: INK, fontSize: 44, transform: `scale(${s3})` }}>COMMENT ↓</div>
            {s4 > 0 ? (
              <div style={{ ...box, background: "#0b0b0f", color: GREEN, border: `5px solid ${GREEN}`, fontSize: 44, transform: `scale(${s4})` }}>FOLLOW FOR PART 2: WHAT THEY FOUND →</div>
            ) : null}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ main */

export const RsaLongform: React.FC<z.infer<typeof rsaLongformSchema>> = ({ showCaptions }) => {
  const f = useCurrentFrame();
  const cam = useCamera(f);
  const wide = ramp(f, VERDICT_AT - 6, 10);
  return (
    <AbsoluteFill style={{ background: "#120c08", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: BOARD_W,
          height: BOARD_H,
          transformOrigin: "0 0",
          transform: `translate(${W / 2}px,${H / 2 - 50}px) rotate(${cam.rot}deg) scale(${cam.z}) translate(${-cam.x}px,${-cam.y}px)`,
          backgroundColor: "#2b1d12",
          backgroundImage:
            "radial-gradient(rgba(0,0,0,.35) 2px, transparent 2.5px), radial-gradient(rgba(255,220,170,.06) 1.5px, transparent 2px)",
          backgroundSize: "22px 22px, 31px 31px",
          backgroundPosition: "0 0, 11px 7px",
          boxShadow: "0 0 0 4000px #1a120c",
        }}
      >
        <Board f={f} idx={cam.idx} wide={wide} />
      </div>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(255,179,92,0.10) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.72) 100%)" }} />
      <Hud f={f} />
      <ChapterFlash f={f} />
      <TwistPunch f={f} />
      <Hook f={f} />
      <EndCard f={f} />
      <ShortCaptions
        words={WORDS}
        enabled={showCaptions}
        hide={[
          [0, HOOK_END],
          [END_AT - 2, RSA_LONGFORM_FRAMES],
        ]}
        centerY={985}
        fontSize={46}
        maxWords={6}
        maxChars={34}
        left={300}
        right={300}
        hot={["rsa", "rsa-2048", "nsa", "immediately.", "immediately", "cracked", "crack", "broken", "but", "ai", "quantum", "secret", "spy", "bank", "fake", "pause", "padlock", "lock", "locks.", "valid.", "new"]}
      />
      <Audio src={staticFile("longform/rsa/vo.mp3")} />
      <Loop durationInFrames={Math.round(62 * FPS)}>
        <Audio src={staticFile("shorts/cyberleak/bed.mp3")} volume={0.1} />
      </Loop>
      {/* hook */}
      <Sfx name="slam" at={0} volume={1} />
      <Sfx name="glitch" at={0} volume={0.9} />
      <Sfx name="crash" at={2} volume={0.6} />
      <Sfx name="slam" at={KB[1]("change their locks.")} volume={0.8} />
      <Sfx name="stamp" at={KB[1]("Immediately.", 0)} volume={0.9} />
      <Sfx name="stamp" at={KB[1]("Not next year.")} volume={0.7} />
      <Sfx name="stamp" at={KB[1]("Not soon.")} volume={0.7} />
      <Sfx name="glitch" at={KB[1]("Immediately.", 1) - 2} volume={0.8} />
      <Sfx name="slam" at={KB[1]("Immediately.", 1)} volume={1} />
      <Sfx name="whoosh" at={KB[1]("Because AI companies") - 4} volume={0.7} />
      <Sfx name="door" at={KB[1]("behind closed doors...") + 18} volume={0.9} />
      <Sfx name="slam" at={KB[1]("shown them something.")} volume={0.8} />
      <Sfx name="whoosh" at={HOOK_END - 4} volume={0.8} />
      {/* every card */}
      {PLACED.slice(1).map((p) => (
        <Sfx key={p.i} name="whoosh" at={p.at - 10} volume={0.4} />
      ))}
      {PLACED.map((p) => (
        <Sfx key={`pin${p.i}`} name="pop" at={p.at - 4} volume={0.25} />
      ))}
      {/* chapters */}
      {Object.keys(CHAPTERS).map((b) => (
        <React.Fragment key={b}>
          <Sfx name="riser" at={blockStart(Number(b)) - 30} volume={0.35} />
          <Sfx name="slam" at={blockStart(Number(b)) - 6} volume={0.7} />
        </React.Fragment>
      ))}
      {/* twists */}
      {TWIST_AT.map((t, i) => (
        <React.Fragment key={i}>
          <Sfx name="glitch" at={t.at - 3} volume={0.75} />
          <Sfx name="slam" at={t.at} volume={0.8} />
        </React.Fragment>
      ))}
      {/* end */}
      <Sfx name="rumble" at={VERDICT_AT} volume={0.5} />
      <Sfx name="slam" at={VERDICT_AT} volume={0.9} />
      <Sfx name="slam" at={END_AT} volume={0.9} />
      <Sfx name="pop" at={KB[12]("Tell me")} volume={0.6} />
      <Sfx name="slam" at={KB[12]("that's Part Two.")} volume={0.8} />
    </AbsoluteFill>
  );
};

