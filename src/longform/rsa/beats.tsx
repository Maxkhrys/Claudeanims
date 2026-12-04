import React from "react";
import {
  ANTON, Bg, Block, Cal, Circle, Cross, GREEN, IMG_H, IMG_W, INK, Lines, MONO, PAPER, Person, Quote, RED, SANS, Stamp, Stat, SUN, Tag, TEAL,
  ease, lerp, pop, ramp, clamp01, type CardFn,
} from "../rockstar/kit";
import { springs } from "../../theme";
import {
  AIHead, BankPage, Cabinet, CaseFile, Checklist, ClosedDoor, Clipping, Columns, DigitScroll, EIGHT, LogoGrid, Maths, Padlock, PriceDrop, Quantum, Records,
  RL, Shot, Stick, UpdatePhone, VsSplit, Wall, Wallet, YouWeb,
} from "./rkit";

/*
 * RSA-2048 long-form: one beat = one pinned card. Camera moves to it when `cue` is spoken
 * (cue = words searched inside chapter `b`; `nth` picks a repeat).
 */
export type Beat = { b: number; cue: string; nth?: number; label: string; card: CardFn };

export const CHAPTERS: Record<number, { n: string; title: string; sub: string }> = {
  2: { n: "CHAPTER 1", title: "WHAT RSA ACTUALLY IS", sub: "THE LOCK ON EVERYTHING" },
  3: { n: "CHAPTER 2", title: "THE SECRET HISTORY", sub: "1973 → 1994" },
  4: { n: "CHAPTER 3", title: "EVERY LOCK BREAKS", sub: "ENIGMA → SNOWDEN" },
  5: { n: "CHAPTER 4", title: "THE RECORD KEEPS FALLING", sub: "2020 → 2026" },
  6: { n: "CHAPTER 5", title: "THREE WAYS IT COULD BREAK", sub: "SHORTCUT · QUANTUM · HARVEST" },
  7: { n: "CHAPTER 6", title: "THE RUMOUR", sub: "NOVEMBER 2026" },
  8: { n: "CHAPTER 7", title: "DECEMBER SECOND", sub: "THE NSA SPEAKS" },
  9: { n: "CHAPTER 8", title: "THE TWIST", sub: "3 DECEMBER 2026" },
  10: { n: "CHAPTER 9", title: "WHAT HAPPENS IF IT BREAKS", sub: "FOUR THINGS" },
  11: { n: "CHAPTER 10", title: "COULD THIS BE YOU?", sub: "WHAT TO DO TONIGHT" },
  12: { n: "FINAL", title: "WHERE IT STANDS", sub: "CONFIRMED · NOT · MYSTERY" },
};

/** Twist punches: [chapter, phrase, text]. */
export const TWISTS: [number, string, string][] = [
  [1, "But here's the part", "BUT HERE'S THE PART..."],
  [2, "But now go backwards.", "BUT NOW..."],
  [3, "But here's the twist.", "PLOT TWIST"],
  [4, "But RSA has survived", "BUT..."],
  [5, "But here's the honest part.", "THE HONEST PART"],
  [6, "Three. And this", "IT'S ALREADY HAPPENING"],
  [7, "But then the government", "BUT THEN..."],
  [8, "But here's what the same", "BUT..."],
  [9, "Not so fast.", "NOT SO FAST"],
  [11, "But if someone", "BUT..."],
];

const dark = "#0b0c12";

/** Generic big-text card with an optional sub tag. */
const Big = (lines: { cue: string; text: string; color?: string; size?: number }[]): CardFn => (f, k) => (
  <Lines f={f} items={lines.map((l) => ({ at: k(l.cue), text: l.text, color: l.color, size: l.size }))} />
);

/** A padlock card with labels. */
const LockCard = (cue: string, label: string, opts: { crack?: string; open?: string; title?: string; color?: string } = {}): CardFn => (f, k) => (
  <g>
    <Bg c="#0c0d12" />
    <Padlock x={IMG_W / 2} y={280} s={1.25} f={f} crackAt={opts.crack ? k(opts.crack) : 1e9} openAt={opts.open ? k(opts.open) : 1e9} label={label} color={opts.color} glow />
    {opts.title ? (
      <text x={IMG_W / 2} y={80} textAnchor="middle" fontFamily={ANTON} fontSize={50} fill="#fff" letterSpacing="3" opacity={ramp(f, k(cue), 6)}>
        {opts.title}
      </text>
    ) : null}
  </g>
);

const Pol = (x: number, y: number, name: string, r: number, f: number, at: number, hide = false) => {
  const s = pop(f, at, springs.snappy);
  if (s <= 0) return null;
  return (
    <g transform={`translate(${x},${y}) rotate(${r}) scale(${s})`}>
      <rect x={-95} y={-130} width={190} height={250} fill={PAPER} />
      <rect x={-80} y={-115} width={160} height={170} fill={hide ? "#111" : "#2a2d38"} />
      {hide ? (
        <text x={0} y={-10} textAnchor="middle" fontFamily={ANTON} fontSize={80} fill={RED}>
          ?
        </text>
      ) : (
        <Person x={0} y={55} s={0.9} c="#0b0b0f" />
      )}
      <text x={0} y={95} textAnchor="middle" fontFamily={ANTON} fontSize={30} fill={INK}>
        {name}
      </text>
    </g>
  );
};

export const BEATS: Beat[] = [
  /* ------------------------------------------------ 1 cold open (after the hook) */
  {
    b: 1,
    cue: "The same night,",
    label: "8 TECH GIANTS SIGNED IT",
    card: (f, k) => <LogoGrid f={f} items={EIGHT.map((e, i) => ({ ...e, at: i === 0 ? k("Amazon.") : k(["Amazon.", "Apple.", "Google.", "Microsoft.", "OpenAI.", "Anthropic.", "Oracle.", "Cloudflare."][i]) }))} />,
  },
  {
    b: 1,
    cue: "Elon Musk told",
    label: "ELON MUSK · 3 DEC",
    card: (f, k) => <Shot f={f} href={RL.musk} ar={596 / 430} hl={[{ at: k("Older protocols"), x: 0.03, y: 0.25, w: 0.94, h: 0.22 }]} />,
  },
  {
    b: 1,
    cue: "And when the boss",
    label: "CLOUDFLARE'S CEO",
    card: (f, k) => (
      <g>
        <Bg c={dark} />
        <image href={RL.cloudflare} x={250} y={60} width={200} height={200} />
        <Block f={f} at={k("a fifth")} x={IMG_W / 2} y={320} text="PROTECTS ~1/5 OF THE INTERNET" size={38} />
        <Tag f={f} at={k("most famous lock")} x={IMG_W / 2} y={440} text="WAS RSA CRACKED?" size={36} color={RED} />
      </g>
    ),
  },
  {
    b: 1,
    cue: "There are things",
    label: "HIS ANSWER",
    card: (f, k) => <Quote f={f} at={k("There are things")} lines={["There are things", "worse than that."]} who="MATTHEW PRINCE, CLOUDFLARE CEO, ON X" size={58} />,
  },
  {
    b: 1,
    cue: "Officially? Nobody",
    label: "OFFICIALLY...",
    card: (f, k) => (
      <g>
        <Bg c="#101015" />
        <rect x={110} y={90} width={480} height={340} fill={PAPER} />
        {Array.from({ length: 7 }, (_, i) => (
          <rect key={i} x={140} y={130 + i * 40} width={420 - (i % 3) * 60} height={22} fill="#000" opacity={ramp(f, k("Nobody") + i * 2, 4)} />
        ))}
        <Stamp f={f} at={k("what was found.")} x={IMG_W / 2} y={270} text="REDACTED" size={72} r={-10} />
      </g>
    ),
  },
  {
    b: 1,
    cue: "That lock...",
    label: "THE LOCK IS ON...",
    card: (f, k) => (
      <Lines
        f={f}
        items={[
          { at: k("your bank."), text: "YOUR BANK", size: 72 },
          { at: k("Your passwords."), text: "YOUR PASSWORDS", size: 72 },
          { at: k("Your phone updates."), text: "YOUR PHONE UPDATES", size: 72 },
          { at: k("Almost everything"), text: "ALMOST EVERYTHING", color: SUN, size: 72 },
        ]}
      />
    ),
  },
  {
    b: 1,
    cue: "It's called RSA.",
    label: "RSA",
    card: LockCard("It's called RSA.", "RSA-2048", { title: "THE LOCK ON EVERYTHING", crack: "if it breaks." }),
  },

  /* ------------------------------------------------ 2 what RSA is */
  {
    b: 2,
    cue: "Imagine a padlock",
    label: "ANYONE CAN LOCK IT",
    card: (f, k) => (
      <g>
        <Bg c="#0c0d12" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} opacity={ramp(f, k("anyone in the world") + i * 4, 6)}>
            <Stick x={90 + i * 130} y={460} s={0.9} c="#e9e3d6" pose="point" />
            <g transform={`translate(${130 + i * 130},330) scale(.28)`}>
              <Padlock x={0} y={0} f={f} openAt={i % 2 ? 0 : 1e9} />
            </g>
          </g>
        ))}
        <Tag f={f} at={k("snap shut...")} x={IMG_W / 2} y={80} text="ANYONE CAN SNAP IT SHUT" size={34} />
        <Tag f={f} at={k("only one person")} x={IMG_W / 2} y={150} text="ONLY ONE CAN OPEN IT" size={34} color={RED} />
      </g>
    ),
  },
  {
    b: 2,
    cue: "You don't need",
    label: "THE PUBLIC PADLOCK",
    card: (f, k) => (
      <g>
        <Bg c="#0c0d12" />
        <g transform="translate(190,300) scale(.9)">
          <Padlock x={0} y={0} f={f} openAt={0} label="PUBLIC" />
        </g>
        <Tag f={f} at={k("for free.")} x={190} y={480} text="FREE FOR ALL" size={30} color={GREEN} />
        {f >= k("But the key") ? (
          <g transform={`translate(500,280) scale(${pop(f, k("But the key"), springs.snappy)})`}>
            <rect x={-130} y={-150} width={260} height={300} rx="16" fill="#3c4050" stroke="#9aa3b5" strokeWidth="6" />
            <circle cx={0} cy={-20} r={60} fill="none" stroke={SUN} strokeWidth="16" />
            <rect x={-8} y={40} width={16} height={80} fill={SUN} />
            <text x={0} y={190} textAnchor="middle" fontFamily={ANTON} fontSize={36} fill={SUN}>
              PRIVATE KEY
            </text>
          </g>
        ) : null}
      </g>
    ),
  },
  {
    b: 2,
    cue: "That's how your bank",
    label: "YOU → YOUR BANK",
    card: (f, k) => {
      const t = ease(ramp(f, k("Your phone locks"), 40));
      return (
        <g>
          <Bg c="#0c0d12" />
          <Stick x={110} y={420} s={1.2} c={SUN} pose="type" f={f} />
          <text x={110} y={470} textAnchor="middle" fontFamily={ANTON} fontSize={32} fill={SUN}>
            YOU
          </text>
          <rect x={470} y={180} width={180} height={240} fill="#1b3b8a" />
          <path d="M450,190 L560,120 L670,190 Z" fill="#244aa8" />
          <text x={560} y={460} textAnchor="middle" fontFamily={ANTON} fontSize={32} fill="#7fa6ff">
            BANK
          </text>
          <g transform={`translate(${lerp(170, 520, t)},${300 - Math.sin(t * Math.PI) * 120})`}>
            <rect x={-40} y={-28} width={80} height={56} fill={PAPER} />
            <g transform="translate(0,-20) scale(.22)">
              <Padlock x={0} y={0} f={f} />
            </g>
          </g>
          <Tag f={f} at={k("only the bank can open")} x={IMG_W / 2} y={80} text="ONLY THE BANK CAN OPEN IT" size={30} color={GREEN} />
        </g>
      );
    },
  },
  {
    b: 2,
    cue: "And the maths",
    label: "THE MATHS",
    card: (f, k) => <Maths f={f} easyAt={k("Multiply them")} hardAt={k("Take the answer...")} hardLabelAt={k("Insanely hard.")} />,
  },
  {
    b: 2,
    cue: "RSA-2048 uses",
    label: "RSA-2048",
    card: (f, k) => <DigitScroll f={f} at={k("six hundred")} />,
  },
  {
    b: 2,
    cue: "With every computer",
    label: "HOW LONG TO CRACK?",
    card: (f, k) => (
      <g>
        <Bg c="#07080d" />
        {Array.from({ length: 60 }, (_, i) => (
          <circle key={i} cx={(i * 97) % IMG_W} cy={(i * 53) % IMG_H} r={i % 5 ? 1.5 : 3} fill="#fff" opacity=".6" />
        ))}
        <Block f={f} at={k("longer than the universe")} x={IMG_W / 2} y={220} text="LONGER THAN" size={60} />
        <Block f={f} at={k("has existed.")} x={IMG_W / 2} y={330} text="THE UNIVERSE HAS EXISTED" size={52} bg={RED} fg="#fff" r={2} />
      </g>
    ),
  },
  {
    b: 2,
    cue: "That's the whole wall.",
    label: "THE WALL",
    card: (f, k) => <Wall f={f} doorAt={k("finding a door.")} label="ONE MATHS PROBLEM" />,
  },

  /* ------------------------------------------------ 3 secret history */
  {
    b: 3,
    cue: "RSA is named",
    label: "R · S · A · 1977",
    card: (f, k) => (
      <g>
        <Bg c="#16130f" />
        {Pol(130, 270, "RIVEST", -5, f, k("Rivest."))}
        {Pol(350, 260, "SHAMIR", 3, f, k("Shamir."))}
        {Pol(570, 270, "ADLEMAN", -2, f, k("Adleman."))}
        <Tag f={f} at={k("Nineteen seventy-seven.")} x={IMG_W / 2} y={470} text="1977" size={40} fill />
      </g>
    ),
  },
  {
    b: 3,
    cue: "They weren't first.",
    label: "THEY WEREN'T FIRST",
    card: (f, k) => (
      <g>
        <Bg c="#16130f" />
        <rect x={60} y={80} width={360} height={380} fill="#c9a15a" transform="rotate(-4 240 270)" />
        <text x={240} y={160} textAnchor="middle" fontFamily={ANTON} fontSize={50} fill={RED} transform="rotate(-4 240 270)">
          TOP SECRET
        </text>
        <text x={240} y={220} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={36} fill={INK} transform="rotate(-4 240 270)">
          GCHQ · UK
        </text>
        {Pol(510, 270, "CLIFFORD COCKS", 4, f, k("Clifford Cocks..."))}
        <Tag f={f} at={k("Four years earlier,")} x={240} y={330} text="1973" size={46} fill />
        <Tag f={f} at={k("half an hour.")} x={510} y={470} text="~30 MINUTES" size={30} color={SUN} />
      </g>
    ),
  },
  {
    b: 3,
    cue: "And it was locked",
    label: "CLASSIFIED",
    card: (f, k) => (
      <g>
        <Bg c="#0f0f12" />
        <rect x={150} y={90} width={400} height={340} fill={PAPER} />
        {Array.from({ length: 6 }, (_, i) => (
          <rect key={i} x={180} y={140 + i * 44} width={340 - (i % 2) * 70} height={24} fill="#000" />
        ))}
        <Stamp f={f} at={k("Classified.")} x={IMG_W / 2} y={250} text="CLASSIFIED" size={70} r={-12} />
        <Tag f={f} at={k("more than twenty")} x={IMG_W / 2} y={480} text="FOR 20+ YEARS" size={34} color={SUN} />
      </g>
    ),
  },
  {
    b: 3,
    cue: "So the lock",
    label: "A SPY SECRET",
    card: LockCard("So the lock", "SPY SECRET", { title: "THE INTERNET'S LOCK STARTED AS...", color: "#c9a15a" }),
  },
  {
    b: 3,
    cue: "And in nineteen seventy-seven,",
    label: "THE BET · 1977",
    card: (f, k) => (
      <g>
        <Bg c="#16130f" />
        <g transform="rotate(-3 350 260)">
          <rect x={120} y={50} width={460} height={420} fill="#efe8d8" />
          <text x={350} y={110} textAnchor="middle" fontFamily="serif" fontWeight={700} fontSize={40} fill={INK}>
            MATHEMATICAL GAMES
          </text>
          <line x1={140} y1={128} x2={560} y2={128} stroke={INK} strokeWidth="3" />
          <text x={350} y={180} textAnchor="middle" fontFamily={MONO} fontSize={22} fill="#333">
            A coded message. Break it.
          </text>
          {Array.from({ length: 5 }, (_, i) => (
            <text key={i} x={350} y={230 + i * 30} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill="#555">
              {"9686 9613 7546 2206 1477 1409 2225 4355 8829 0575".slice(i * 4, i * 4 + 30)}
            </text>
          ))}
        </g>
        <Block f={f} at={k("millions of years")} x={IMG_W / 2} y={440} text="“MILLIONS OF YEARS”" size={50} />
      </g>
    ),
  },
  {
    b: 3,
    cue: "It took seventeen",
    label: "17 YEARS",
    card: (f, k) => (
      <g>
        <Bg c="#0d0f16" />
        {Array.from({ length: 12 }, (_, i) => (
          <g key={i} opacity={ramp(f, k("hundreds of volunteers") + i * 2, 4)}>
            <rect x={40 + (i % 6) * 108} y={110 + Math.floor(i / 6) * 150} width={80} height={60} fill="#cfc6ae" />
            <rect x={50 + (i % 6) * 108} y={118 + Math.floor(i / 6) * 150} width={60} height={40} fill="#1d3b2a" />
          </g>
        ))}
        <Stamp f={f} at={k("It took seventeen")} x={IMG_W / 2} y={440} text="17 YEARS" size={70} r={-6} />
        <Tag f={f} at={k("In nineteen ninety-four,")} x={IMG_W / 2} y={60} text="1994 · CRACKED" size={32} color={GREEN} />
      </g>
    ),
  },
  {
    b: 3,
    cue: "The secret message?",
    label: "THE SECRET MESSAGE",
    card: (f, k) => (
      <g>
        <Bg c={PAPER} />
        <text x={IMG_W / 2} y={230} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={40} fill={INK}>
          {f >= k("The magic words") ? "THE MAGIC WORDS ARE".slice(0, Math.floor((f - k("The magic words")) * 0.9) + 1) : ""}
        </text>
        <text x={IMG_W / 2} y={300} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={40} fill={RED}>
          {f >= k("squeamish") ? "SQUEAMISH OSSIFRAGE".slice(0, Math.floor((f - k("squeamish")) * 0.9) + 1) : ""}
        </text>
      </g>
    ),
  },
  {
    b: 3,
    cue: "Remember that.",
    label: "UNBREAKABLE?",
    card: (f, k) => (
      <g>
        <Bg c="#0c0d12" />
        <Block f={f} at={k("unbreakable\"...")} x={IMG_W / 2} y={220} text="“UNBREAKABLE”" size={80} bg="#fff" />
        <Cross p={ramp(f, k("until it wasn't.") , 10)} s={150} x={IMG_W / 2} y={220} />
        <Tag f={f} at={k("until it wasn't.")} x={IMG_W / 2} y={420} text="UNTIL IT WASN'T" size={40} color={RED} />
      </g>
    ),
  },

  /* ------------------------------------------------ 4 every lock breaks */
  {
    b: 4,
    cue: "World War Two.",
    label: "ENIGMA · 1940s",
    card: (f, k) => (
      <CaseFile f={f} at={k("World War Two.")} title="ENIGMA" year="1940s" stampAt={k("broke it anyway...")}>
        <g transform="translate(200,330)">
          <rect x={-120} y={-110} width={240} height={200} rx="10" fill="#3a2a1a" />
          {Array.from({ length: 3 }, (_, i) => (
            <rect key={i} x={-90 + i * 66} y={-96} width={44} height={70} rx="8" fill="#888" />
          ))}
          {Array.from({ length: 18 }, (_, i) => (
            <circle key={i} cx={-96 + (i % 9) * 24} cy={10 + Math.floor(i / 9) * 30} r={9} fill="#ddd" />
          ))}
        </g>
      </CaseFile>
    ),
  },
  {
    b: 4,
    cue: "Nineteen ninety-eight.",
    label: "DES · 1998",
    card: (f, k) => (
      <CaseFile f={f} at={k("Nineteen ninety-eight.")} title="DES" year="1998" stampAt={k("under three days.")}>
        <text x={90} y={250} fontFamily={MONO} fontWeight={700} fontSize={28} fill={INK}>
          US GOVT STANDARD LOCK
        </text>
        <text x={90} y={320} fontFamily={ANTON} fontSize={60} fill="#1a5c2e" opacity={ramp(f, k("two hundred and fifty"), 6)}>
          $250,000 MACHINE
        </text>
        <text x={90} y={390} fontFamily={ANTON} fontSize={60} fill={RED} opacity={ramp(f, k("under three days."), 6)}>
          {"< 3 DAYS"}
        </text>
      </CaseFile>
    ),
  },
  {
    b: 4,
    cue: "Twenty twelve.",
    label: "FLAME · 2012",
    card: (f, k) => (
      <CaseFile f={f} at={k("Twenty twelve.")} title="FLAME" year="2012" stamp="FORGED" stampAt={k("forge a Microsoft")}>
        <g transform="translate(110,200)">
          <rect width={320} height={180} rx="8" fill="#fff" stroke="#888" strokeWidth="3" />
          <rect width={320} height={34} rx="8" fill="#0067b8" />
          <image href={RL.microsoft} x={10} y={6} width={22} height={22} />
          <text x={42} y={25} fontFamily={SANS} fontWeight={800} fontSize={18} fill="#fff">
            Windows Update
          </text>
          <text x={20} y={90} fontFamily={SANS} fontWeight={700} fontSize={22} fill="#222">
            Genuine update ✓
          </text>
          <rect x={20} y={120} width={130} height={40} rx="6" fill="#0067b8" />
          <text x={85} y={147} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={18} fill="#fff">
            INSTALL
          </text>
        </g>
        <Tag f={f} at={k("let it in.")} x={540} y={250} text="LET IN" size={32} color={RED} />
      </CaseFile>
    ),
  },
  {
    b: 4,
    cue: "And twenty thirteen.",
    label: "SNOWDEN · 2013",
    card: (f, k) => (
      <CaseFile f={f} at={k("And twenty thirteen.")} title="DUAL_EC" year="2013" stamp="BACKDOOR?" stampAt={k("planted a weakness")}>
        {Array.from({ length: 5 }, (_, i) => (
          <rect key={i} x={90} y={210 + i * 46} width={480 - (i % 2) * 120} height={22} fill={i === 2 ? RED : "#000"} opacity={ramp(f, k("Snowden's leaks.") + i * 3, 4)} />
        ))}
        <text x={90} y={200} fontFamily={MONO} fontWeight={700} fontSize={22} fill={INK}>
          RANDOM NUMBER GENERATOR · OFFICIAL STANDARD
        </text>
      </CaseFile>
    ),
  },
  {
    b: 4,
    cue: "So every time",
    label: "GIVE IT TIME",
    card: (f, k) => (
      <g>
        <Bg c="#0c0d12" />
        {["ENIGMA", "DES", "FLAME", "DUAL_EC"].map((t, i) => (
          <g key={t} transform={`translate(${100 + i * 166},200)`}>
            <rect x={-70} y={-60} width={140} height={120} fill="#d8b46a" />
            <text x={0} y={10} textAnchor="middle" fontFamily={ANTON} fontSize={32} fill={INK}>
              {t}
            </text>
            <Stamp f={f} at={k("History says:") + i * 5} x={0} y={0} text="BROKEN" size={30} r={-14} />
          </g>
        ))}
        <Block f={f} at={k("give it time.")} x={IMG_W / 2} y={400} text="HISTORY SAYS: GIVE IT TIME" size={46} />
      </g>
    ),
  },
  {
    b: 4,
    cue: "But RSA has survived",
    label: "SO WHAT'S DIFFERENT?",
    card: (f, k) => (
      <g>
        <Bg c="#05060a" />
        <Stat f={f} at={k("almost fifty years.")} value={49} suffix=" YEARS" label="RSA HAS SURVIVED" size={110} />
        {f >= k("Two words.") ? (
          <g>
            <rect width={IMG_W} height={IMG_H} fill="#05060a" />
            <text x={IMG_W / 2} y={230} textAnchor="middle" fontFamily={ANTON} fontSize={80} fill="#fff" opacity={ramp(f, k("Two words."), 6)}>
              TWO WORDS
            </text>
            <text x={IMG_W / 2} y={360} textAnchor="middle" fontFamily={ANTON} fontSize={92} fill={TEAL} filter="url(#rk-glow)" opacity={ramp(f, k("Artificial intelligence."), 6)}>
              ARTIFICIAL INTELLIGENCE
            </text>
          </g>
        ) : null}
      </g>
    ),
  },

  /* ------------------------------------------------ 5 the record keeps falling */
  {
    b: 5,
    cue: "In twenty twenty,",
    label: "THE PUBLIC RECORD",
    card: (f, k) => <Records f={f} ats={[k("eight hundred and twenty-nine"), 1e9, 1e9]} />,
  },
  {
    b: 5,
    cue: "Then, this year...",
    label: "THINGS STARTED MOVING",
    card: (f, k) => <Cal f={f} at={k("this year...")} day="SEP" month="2026" year="THINGS START MOVING" note="AI" noteColor={TEAL} />,
  },
  {
    b: 5,
    cue: "September, twenty twenty-six.",
    label: "COGNITION · DEVIN",
    card: (f, k) => (
      <g>
        <Bg c="#0a0c12" />
        <rect x={40} y={60} width={360} height={300} rx="10" fill="#0e1520" stroke="#2c3142" strokeWidth="4" />
        {Array.from({ length: 10 }, (_, i) => (
          <rect key={i} x={60 + (i % 3) * 20} y={90 + i * 26} width={160 + ((i * 53) % 150)} height={12} rx="6" fill={i % 4 ? TEAL : GREEN} opacity={ramp(f, k("write new code") + i * 3, 3) * 0.8} />
        ))}
        <text x={220} y={400} textAnchor="middle" fontFamily={ANTON} fontSize={34} fill="#fff">
          AI CODING AGENT "DEVIN"
        </text>
        <g transform="translate(540,200)">
          <rect x={-110} y={-80} width={220} height={160} rx="10" fill="#1d2330" stroke="#5b647a" strokeWidth="4" />
          {Array.from({ length: 6 }, (_, i) => (
            <rect key={i} x={-120} y={-70 + i * 26} width={10} height={12} fill="#c7a046" />
          ))}
          <text x={0} y={10} textAnchor="middle" fontFamily={ANTON} fontSize={34} fill={GREEN}>
            GPU
          </text>
        </g>
        <Tag f={f} at={k("nine hours.")} x={540} y={350} text="BUILT IN ~9 HOURS" size={26} color={SUN} />
      </g>
    ),
  },
  {
    b: 5,
    cue: "Eight hundred and sixty-two",
    label: "862 BITS · $400K",
    card: (f, k) => (
      <g>
        <Records f={f} ats={[0, k("Eight hundred and sixty-two"), 1e9]} />
        <Block f={f} at={k("four hundred thousand")} x={500} y={120} text="~$400,000" size={50} bg={GREEN} r={4} />
      </g>
    ),
  },
  {
    b: 5,
    cue: "Sixteen days later...",
    label: "896 BITS · WITH CLAUDE",
    card: (f, k) => (
      <g>
        <Records f={f} ats={[0, 0, k("eight hundred and ninety-six")]} />
        <image href={RL.anthropic} x={560} y={70} width={80} height={80} opacity={ramp(f, k("Anthropic's Claude"), 6)} />
        <Tag f={f} at={k("Sixteen days later...")} x={500} y={190} text="16 DAYS LATER" size={28} color={SUN} />
      </g>
    ),
  },
  {
    b: 5,
    cue: "Two records.",
    label: "TWO RECORDS",
    card: Big([
      { cue: "Two records.", text: "2 RECORDS", size: 100 },
      { cue: "In sixteen days.", text: "16 DAYS", size: 100, color: SUN },
      { cue: "With AI help.", text: "WITH AI HELP", size: 80, color: TEAL },
    ]),
  },
  {
    b: 5,
    cue: "Both researchers said",
    label: "WHAT THE RESEARCHERS SAID",
    card: (f, k) => <Quote f={f} at={k("This does not")} lines={["Does not impact", "the security of", "deployed RSA-2048 keys."]} who="STEPHEN WEIS, RSA-896 RESEARCHER" size={46} />,
  },
  {
    b: 5,
    cue: "The jump from",
    label: "896 → 2048",
    card: (f, k) => (
      <g>
        <Records f={f} ats={[0, 0, 0]} offAt={k("two thousand and forty-eight")} />
      </g>
    ),
  },
  {
    b: 5,
    cue: "They used AI",
    label: "OLD METHODS, FASTER",
    card: (f, k) => (
      <VsSplit f={f} leftAt={k("old methods faster.")} rightAt={k("Not to find")} lt="WHAT AI DID" rt="WHAT IT DIDN'T" left={["OLD METHOD", "RUN FASTER", "✓"]} right={["NEW SHORTCUT", "FOUND", "✗"]} />
    ),
  },
  {
    b: 5,
    cue: "So for now...",
    label: "STILL STANDING",
    card: (f, k) => (
      <g>
        <Wall f={f} doorAt={k("finds the door.")} />
        <Stamp f={f} at={k("still standing.")} x={IMG_W / 2} y={110} text="STILL STANDING... FOR NOW" size={44} color={GREEN} r={-4} />
      </g>
    ),
  },

  /* ------------------------------------------------ 6 three ways */
  {
    b: 6,
    cue: "So how would",
    label: "3 WAYS IT COULD BREAK",
    card: Big([
      { cue: "three ways.", text: "3 WAYS", size: 130, color: RED },
      { cue: "One. A maths", text: "1. A SHORTCUT", size: 60 },
    ]),
  },
  {
    b: 6,
    cue: "Remember the wall?",
    label: "1 · THE SHORTCUT",
    card: (f, k) => <AIHead f={f} at={k("What if an AI")} keyAt={k("found a faster way")} />,
  },
  {
    b: 6,
    cue: "No new hardware.",
    label: "JUST A BETTER IDEA",
    card: (f, k) => (
      <g>
        <Bg c="#0c0d12" />
        <rect x={190} y={200} width={320} height={190} rx="10" fill="#c9ccd4" />
        <rect x={210} y={220} width={280} height={150} fill="#1b2433" />
        <rect x={150} y={390} width={400} height={26} rx="6" fill="#9aa0ad" />
        <text x={350} y={310} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={GREEN} opacity={ramp(f, k("on a normal computer."), 6)}>
          NORMAL LAPTOP
        </text>
        <Tag f={f} at={k("whispering about.")} x={IMG_W / 2} y={90} text="THE SCENARIO PEOPLE WHISPER ABOUT" size={26} color={SUN} />
        <Stamp f={f} at={k("scariest one,")} x={IMG_W / 2} y={470} text="THE SCARIEST ONE" size={46} r={-3} />
      </g>
    ),
  },
  {
    b: 6,
    cue: "Two. Quantum computers.",
    label: "2 · QUANTUM",
    card: (f, k) => (
      <g>
        <Quantum f={f} at={k("Quantum computers.")} />
        <Tag f={f} at={k("Peter Shor")} x={540} y={420} text="SHOR · 1994" size={30} color={TEAL} />
        <Tag f={f} at={k("building problem.")} x={170} y={420} text="A BUILDING PROBLEM" size={26} color={SUN} />
      </g>
    ),
  },
  {
    b: 6,
    cue: "And last year,",
    label: "GOOGLE ESTIMATE · 2025",
    card: (f, k) => (
      <g>
        <Bg c="#07080d" />
        <image href={RL.google} x={300} y={40} width={100} height={100} />
        <Block f={f} at={k("less than a million")} x={IMG_W / 2} y={230} text="< 1,000,000 QUBITS" size={64} />
        <Block f={f} at={k("less than a week.")} x={IMG_W / 2} y={340} text="< 1 WEEK" size={64} bg={RED} fg="#fff" r={3} />
        <Tag f={f} at={k("doesn't exist yet.")} x={IMG_W / 2} y={460} text="MACHINE DOESN'T EXIST... YET" size={28} color={GREEN} />
      </g>
    ),
  },
  {
    b: 6,
    cue: "Three. And this",
    label: "3 · HARVEST NOW",
    card: (f, k) => (
      <g>
        <Cabinet f={f} at={k("harvest now,")} />
        <Block f={f} at={k("harvest now,")} x={IMG_W / 2} y={60} text="HARVEST NOW, DECRYPT LATER" size={40} />
      </g>
    ),
  },
  {
    b: 6,
    cue: "Spies don't need",
    label: "COPY. STORE. WAIT.",
    card: (f, k) => (
      <g>
        <Cabinet f={f} at={k("Spies don't need") - 60} />
        <Tag f={f} at={k("copy them.")} x={170} y={80} text="COPY" size={36} color={SUN} />
        <Tag f={f} at={k("Store them.")} x={350} y={80} text="STORE" size={36} color={SUN} />
        <Tag f={f} at={k("And wait.")} x={530} y={80} text="WAIT" size={36} color={RED} />
      </g>
    ),
  },
  {
    b: 6,
    cue: "The US actually",
    label: "VENONA · 1940s",
    card: (f, k) => (
      <CaseFile f={f} at={k("The US actually")} title="VENONA" year="1940s" stamp="DECRYPTED LATER" stampAt={k("cracked years later...")}>
        <text x={90} y={240} fontFamily={MONO} fontWeight={700} fontSize={26} fill={INK}>
          SOVIET CODED MESSAGES, COLLECTED
        </text>
        {Array.from({ length: 6 }, (_, i) => (
          <rect key={i} x={90 + i * 80} y={270} width={64} height={44} fill={PAPER} stroke="#999" />
        ))}
        <Tag f={f} at={k("exposed real spies.")} x={250} y={370} text="EXPOSED REAL SPIES" size={28} color={RED} />
      </CaseFile>
    ),
  },
  {
    b: 6,
    cue: "So the question",
    label: "IN TEN YEARS?",
    card: Big([
      { cue: "read it now?", text: "CAN THEY READ IT NOW?", size: 60 },
      { cue: "read it in ten", text: "...IN 10 YEARS?", size: 90, color: RED },
    ]),
  },

  /* ------------------------------------------------ 7 the rumour */
  {
    b: 7,
    cue: "A rumour starts",
    label: "THE RUMOUR",
    card: (f, k) => (
      <g>
        <Bg c="#0c0d12" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${130 + i * 220},${260 + (i % 2) * 30}) rotate(${-6 + i * 6}) scale(${pop(f, k("A rumour starts") + i * 8, springs.snappy)})`}>
            <rect x={-95} y={-160} width={190} height={320} rx="22" fill="#000" stroke="#3a3f4d" strokeWidth="5" />
            <rect x={-80} y={-130} width={160} height={250} fill="#15171f" />
            {Array.from({ length: 6 }, (_, j) => (
              <rect key={j} x={-66} y={-110 + j * 38} width={130 - (j % 3) * 30} height={14} rx="7" fill="#4e5058" filter="url(#rk-blur-s)" />
            ))}
          </g>
        ))}
        <Block f={f} at={k("A shortcut.")} x={IMG_W / 2} y={470} text="“A SHORTCUT”" size={44} />
      </g>
    ),
  },
  {
    b: 7,
    cue: "Scott Aaronson,",
    label: "SCOTT AARONSON · BLOG",
    card: (f, k) => <Quote f={f} at={k("virtually certain\"")} lines={["“Virtually certain”", "the AI labs are sitting", "on “one or more", "bombshells”"]} who="SCOTT AARONSON, 25 NOV 2026" size={42} />,
  },
  {
    b: 7,
    cue: "A few days later,",
    label: "...THEN",
    card: (f, k) => <Quote f={f} at={k("will not lead")} lines={["“Will not lead to", "imminent danger”"]} who="SCOTT AARONSON, 27 NOV 2026" size={54} />,
  },
  {
    b: 7,
    cue: "Then Elon Musk",
    label: "MUSK REPLIES",
    card: (f, k) => (
      <g>
        <Bg c="#000" />
        <image href={RL.x} x={30} y={30} width={60} height={60} />
        <text x={IMG_W / 2} y={230} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={48} fill="#fff" opacity={ramp(f, k("I've heard"), 6)}>
          “I've heard this
        </text>
        <text x={IMG_W / 2} y={300} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={48} fill="#fff" opacity={ramp(f, k("a few people.\""), 6)}>
          from a few people.”
        </text>
        <text x={IMG_W / 2} y={400} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={24} fill="#8b98a5">
          ELON MUSK · 29 NOV 2026
        </text>
      </g>
    ),
  },
  {
    b: 7,
    cue: "Prediction markets",
    label: "PEOPLE PLACED BETS",
    card: (f, k) => (
      <g>
        <Bg c="#101318" />
        <g transform="rotate(-4 350 260)">
          <rect x={150} y={80} width={400} height={360} fill="#fff" />
          <text x={350} y={140} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={INK}>
            BET SLIP
          </text>
          <line x1={170} y1={160} x2={530} y2={160} stroke="#999" strokeDasharray="6 6" strokeWidth="3" />
          <text x={350} y={230} textAnchor="middle" fontFamily={ANTON} fontSize={44} fill={INK}>
            RSA-2048 CRACKED
          </text>
          <text x={350} y={290} textAnchor="middle" fontFamily={ANTON} fontSize={44} fill={INK}>
            BEFORE NEW YEAR?
          </text>
          <rect x={210} y={330} width={120} height={60} fill={GREEN} />
          <text x={270} y={372} textAnchor="middle" fontFamily={ANTON} fontSize={36} fill={INK}>
            YES
          </text>
          <rect x={370} y={330} width={120} height={60} fill={RED} />
          <text x={430} y={372} textAnchor="middle" fontFamily={ANTON} fontSize={36} fill="#fff">
            NO
          </text>
        </g>
      </g>
    ),
  },
  {
    b: 7,
    cue: "And experts pushed",
    label: "EXPERTS PUSH BACK",
    card: (f, k) => (
      <g>
        <Bg c="#0c0d12" />
        <Stamp f={f} at={k("irresponsible.")} x={IMG_W / 2} y={130} text="IRRESPONSIBLE" size={60} r={-6} />
        <Stamp f={f} at={k("blown up...")} x={IMG_W / 2} y={260} text="BLOWN UP" size={60} color={SUN} r={4} />
        <Stamp f={f} at={k("flat out wrong.")} x={IMG_W / 2} y={390} text="FLAT OUT WRONG" size={60} r={-3} />
      </g>
    ),
  },
  {
    b: 7,
    cue: "So for a moment...",
    label: "JUST AN INTERNET PANIC?",
    card: (f, k) => (
      <g>
        <Bg c="#0c0d12" />
        <Block f={f} at={k("internet panic.")} x={IMG_W / 2} y={200} text="JUST AN INTERNET PANIC?" size={54} bg="#fff" />
        <g transform="translate(350,380) scale(.6)" opacity={ramp(f, k("the government spoke."), 6)}>
          <image href={RL.nsa} x={-150} y={-150} width={300} height={300} />
        </g>
      </g>
    ),
  },

  /* ------------------------------------------------ 8 december second */
  {
    b: 8,
    cue: "December second.",
    label: "NSA · 2 DEC 2026",
    card: (f, k) => <Shot f={f} href={RL.banner} ar={1341 / 676} hl={[{ at: k("The NSA puts out"), x: 0, y: 0.63, w: 0.62, h: 0.24 }]} />,
  },
  {
    b: 8,
    cue: "AI companies have",
    label: "\"CURRENTLY IN USE\"",
    card: (f, k) => <Quote f={f} at={k("recent discoveries")} lines={["“Recent discoveries that", "impact the security of", "some cryptographic systems", "currently in use”"]} who="NSA NOTICE, 2 DEC 2026" size={40} />,
  },
  {
    b: 8,
    cue: "Its advice:",
    label: "IMMEDIATELY",
    card: (f, k) => (
      <g>
        <Bg c="#0c0d12" />
        <image href={RL.nsa} x={40} y={40} width={130} height={130} />
        <text x={430} y={120} textAnchor="middle" fontFamily={ANTON} fontSize={38} fill="#fff" opacity={ramp(f, k("national security systems"), 6)}>
          MOVE TO QUANTUM-RESISTANT LOCKS
        </text>
        <Block f={f} at={k("Immediately.")} x={IMG_W / 2} y={300} text="IMMEDIATELY" size={100} bg={RED} fg="#fff" />
        <Circle f={f} at={k("Immediately.") + 8} x={IMG_W / 2} y={300} rx={320} ry={110} />
      </g>
    ),
  },
  {
    b: 8,
    cue: "The same day,",
    label: "WHITE HOUSE · NSA · CISA",
    card: (f, k) => (
      <g>
        <Bg c="#0c0d12" />
        {["WHITE HOUSE CYBER", "NSA", "CISA"].map((t, i) => (
          <g key={t} transform={`translate(${120 + i * 230},170) scale(${pop(f, k(["White House", "the NSA and", "CISA"][i]), springs.snappy)})`}>
            <circle r="78" fill="#14213d" stroke={SUN} strokeWidth="6" />
            <text x={0} y={12} textAnchor="middle" fontFamily={ANTON} fontSize={t.length > 6 ? 22 : 40} fill="#fff">
              {t}
            </text>
          </g>
        ))}
        <Tag f={f} at={k("joint statement.")} x={IMG_W / 2} y={320} text="JOINT STATEMENT" size={36} />
        <Block f={f} at={k("Eight tech giants")} x={IMG_W / 2} y={430} text="+ 8 TECH GIANTS BACK IT" size={46} />
      </g>
    ),
  },
  {
    b: 8,
    cue: "And Cloudflare's boss,",
    label: "MATTHEW PRINCE ON X",
    card: (f, k) => (
      <Lines
        f={f}
        items={[
          { at: k("Do not ignore"), text: "“DO NOT IGNORE THIS.", size: 52 },
          { at: k("Do not underestimate"), text: "DO NOT UNDERESTIMATE IT.", size: 52 },
          { at: k("we were briefed"), text: "WE WERE BRIEFED ON SOMETHING.", size: 46, color: SUN },
          { at: k("it's a big deal.\""), text: "IT'S A BIG DEAL.”", size: 60, color: RED },
        ]}
      />
    ),
  },
  {
    b: 8,
    cue: "Someone asks him...",
    label: "\"DID YOU CRACK RSA?\"",
    card: (f, k) => (
      <g>
        <Shot f={f} href={RL.prince} ar={1572 / 989} hl={[{ at: k("There are things"), x: 0.13, y: 0.57, w: 0.75, h: 0.18 }]} />
      </g>
    ),
  },
  {
    b: 8,
    cue: "But here's what the same",
    label: "THE SAME STATEMENT",
    card: (f, k) => <Quote f={f} at={k("do not present")} lines={["“Do not present an", "immediate and", "widespread threat”"]} who="ONCD · NSA · CISA, 2 DEC 2026" size={52} />,
  },
  {
    b: 8,
    cue: "So which is it?",
    label: "SO WHICH IS IT?",
    card: (f, k) => (
      <g>
        <Bg c="#0c0d12" />
        <Block f={f} at={k("An immediate switch...")} x={190} y={220} text="IMMEDIATELY" size={50} bg={RED} fg="#fff" r={-4} />
        <Block f={f} at={k("isn't an immediate threat?")} x={510} y={220} text="NO IMMEDIATE THREAT" size={36} bg={GREEN} r={4} />
        <text x={IMG_W / 2} y={440} textAnchor="middle" fontFamily={ANTON} fontSize={160} fill={SUN} opacity={ramp(f, k("isn't an immediate threat?") + 10, 6)}>
          ?
        </text>
      </g>
    ),
  },

  /* ------------------------------------------------ 9 the twist */
  {
    b: 9,
    cue: "The Financial Times",
    label: "REPORT · 3 DEC",
    card: (f, k) => (
      <Clipping
        f={f}
        at={k("The Financial Times")}
        paper="LONDON · 3 DECEMBER"
        head={["REPORT: OPENAI AND", "ANTHROPIC FOUND IT"]}
        sub="Citing two people familiar with it"
        stamp="DID NOT BREAK RSA"
        stampAt={k("did not break RSA.")}
      />
    ),
  },
  {
    b: 9,
    cue: "So RSA is safe?",
    label: "RSA IS SAFE?",
    card: (f, k) => (
      <g>
        <Bg c="#0c0d12" />
        <Padlock x={IMG_W / 2} y={280} s={1.1} f={f} color={GREEN} label="RSA" />
        <Cross p={ramp(f, k("Not so fast."), 10)} s={160} x={IMG_W / 2} y={290} />
      </g>
    ),
  },
  {
    b: 9,
    cue: "Britain's cyber",
    label: "UK CYBER CHIEF",
    card: (f, k) => (
      <g>
        <Lines
          f={f}
          items={[
            { at: k("has been a discovery"), text: "“THERE HAS BEEN A DISCOVERY”", size: 44 },
            { at: k("it's \"new\"..."), text: "NEW.", size: 90, color: SUN },
            { at: k("it's \"valid.\""), text: "VALID.", size: 90, color: RED },
          ]}
        />
        <Tag f={f} at={k("Which ones?")} x={IMG_W / 2} y={480} text="WHICH ALGORITHMS? NOT SAID" size={28} color={TEAL} />
      </g>
    ),
  },
  {
    b: 9,
    cue: "And then The New York",
    label: "\"PAUSE YOUR RESEARCH\"",
    card: (f, k) => (
      <g>
        <Clipping f={f} at={k("And then The New York")} paper="NEW YORK · 3 DECEMBER" head={["REPORT: NSA ASKED", "AI LABS TO PAUSE"]} sub="Anonymous sources · not confirmed" />
        {f >= k("pause their") ? (
          <g transform={`translate(560,400) scale(${pop(f, k("pause their"), springs.slam)})`}>
            <circle r="70" fill={RED} stroke="#fff" strokeWidth="6" />
            <rect x={-26} y={-34} width={18} height={68} fill="#fff" />
            <rect x={8} y={-34} width={18} height={68} fill="#fff" />
          </g>
        ) : null}
      </g>
    ),
  },
  {
    b: 9,
    cue: "To keep any",
    label: "A SMALL TEAM",
    card: (f, k) => (
      <g>
        <Bg c="#0c0d12" />
        <rect x={180} y={100} width={340} height={300} rx="14" fill="none" stroke={RED} strokeWidth="6" strokeDasharray="20 12" />
        {[0, 1, 2].map((i) => (
          <Stick key={i} x={260 + i * 90} y={340} s={0.9} c="#e9e3d6" pose="type" f={f + i * 5} />
        ))}
        <image href={RL.nsa} x={470} y={60} width={110} height={110} opacity={ramp(f, k("the spy agency."), 6)} />
        <Tag f={f} at={k("small team...")} x={IMG_W / 2} y={460} text="SMALL TEAM · CLOSE TO THE NSA" size={28} color={SUN} />
      </g>
    ),
  },
  {
    b: 9,
    cue: "None of them",
    label: "NO COMMENT",
    card: (f, k) => (
      <g>
        <PriceDrop f={f} at={k("Bitcoin dropped")} label="< $51,000" icon={RL.bitcoin} />
        {f < k("Bitcoin dropped") ? (
          <g>
            <rect width={IMG_W} height={IMG_H} fill="#0c0d12" />
            {[RL.nsa, RL.openai, RL.anthropic].map((h, i) => (
              <g key={i} transform={`translate(${130 + i * 220},250)`}>
                <image href={h} x={-60} y={-60} width={120} height={120} />
                <rect x={-100} y={-12} width={200} height={34} fill={SUN} transform="rotate(-12)" opacity={ramp(f, k("None of them") + i * 4, 4)} />
                <text x={0} y={12} textAnchor="middle" fontFamily={ANTON} fontSize={24} fill={INK} transform="rotate(-12)" opacity={ramp(f, k("None of them") + i * 4, 4)}>
                  NO COMMENT
                </text>
              </g>
            ))}
          </g>
        ) : null}
      </g>
    ),
  },
  {
    b: 9,
    cue: "Think about that.",
    label: "WHY STOP LOOKING?",
    card: (f, k) => (
      <g>
        <Bg c="#050507" />
        <circle cx={IMG_W / 2} cy={260} r={lerp(320, 120, ease(ramp(f, k("scared of what"), 40)))} fill="url(#rk-spot)" opacity=".0" />
        <Stick x={IMG_W / 2} y={380} s={1.4} c="#cfd3dc" hood pose="stand" />
        <Block f={f} at={k("stop looking")} x={IMG_W / 2} y={110} text="WHY STOP LOOKING?" size={56} bg="#fff" />
        <Tag f={f} at={k("find next.")} x={IMG_W / 2} y={470} text="SCARED OF WHAT'S NEXT?" size={32} color={RED} />
      </g>
    ),
  },

  /* ------------------------------------------------ 10 what happens */
  {
    b: 10,
    cue: "So let's say",
    label: "IF IT FALLS...",
    card: (f, k) => (
      <g>
        <Bg c="#0c0d12" />
        <Padlock x={250} y={290} s={1} f={f} crackAt={k("falls...")} label="RSA" />
        <g transform="translate(520,300) scale(.7)">
          <Padlock x={0} y={0} f={f} crackAt={k("its cousins...") + 6} label="CURVES" color="#d9d2c0" />
        </g>
        <Stamp f={f} at={k("What actually happens?")} x={IMG_W / 2} y={80} text="WHAT HAPPENS?" size={50} r={-3} />
      </g>
    ),
  },
  {
    b: 10,
    cue: "One. Your bank's",
    label: "1 · YOUR BANK'S PADLOCK",
    card: (f, k) => <BankPage f={f} fakeAt={k("If it can be faked,")} typeAt={k("You log in...")} stealAt={k("hand them everything.")} />,
  },
  {
    b: 10,
    cue: "Two. Fake updates.",
    label: "2 · FAKE UPDATES",
    card: (f, k) => (
      <g>
        <UpdatePhone f={f} at={k("Fake updates.")} devilAt={k("a virus can arrive")} />
        <g opacity={ramp(f, k("signed by"), 6)}>
          {[RL.apple, RL.google, RL.microsoft].map((h, i) => (
            <image key={i} href={h} x={30} y={80 + i * 110} width={70} height={70} />
          ))}
        </g>
      </g>
    ),
  },
  {
    b: 10,
    cue: "Remember Flame?",
    label: "ON EVERY PHONE",
    card: (f, k) => (
      <g>
        <Bg c="#0d0f16" />
        {Array.from({ length: 21 }, (_, i) => {
          const at = k("every phone on Earth.") + i * 1.5;
          return (
            <g key={i} transform={`translate(${70 + (i % 7) * 94},${100 + Math.floor(i / 7) * 150})`}>
              <rect x={-30} y={-55} width={60} height={110} rx="10" fill="#000" stroke="#3a3f4d" strokeWidth="3" />
              <rect x={-24} y={-44} width={48} height={86} fill={f >= at ? RED : "#14243a"} />
            </g>
          );
        })}
        <Tag f={f} at={k("Remember Flame?")} x={IMG_W / 2} y={490} text="FLAME... ON EVERY PHONE" size={30} color={RED} />
      </g>
    ),
  },
  {
    b: 10,
    cue: "Three. Crypto.",
    label: "3 · CRYPTO",
    card: (f, k) => (
      <g>
        <Wallet f={f} at={k("Crypto.")} drainAt={k("If that lock breaks,")} />
        <Tag f={f} at={k("doesn't actually use RSA.")} x={IMG_W / 2} y={60} text="BITCOIN ≠ RSA · USES ELLIPTIC CURVES" size={24} color={SUN} />
      </g>
    ),
  },
  {
    b: 10,
    cue: "But Cloudflare's boss",
    label: "\"ASSUME ANYTHING...\"",
    card: (f, k) => <Quote f={f} at={k("to assume anything")} lines={["“Assume anything that", "uses RSA or Elliptic", "Curve cryptography.”"]} who="MATTHEW PRINCE ON X, 3 DEC 2026" size={46} />,
  },
  {
    b: 10,
    cue: "Four. Secrets.",
    label: "4 · SECRETS",
    card: (f, k) => (
      <g>
        <Cabinet f={f} at={k("Four. Secrets.") - 100} burstAt={k("suddenly be opened.")} spy={false} />
        <Tag f={f} at={k("Embassies.")} x={150} y={80} text="EMBASSIES" size={28} color={SUN} />
        <Tag f={f} at={k("Military plans.")} x={150} y={150} text="MILITARY PLANS" size={28} color={SUN} />
        <Tag f={f} at={k("Old leaks")} x={150} y={220} text="OLD LEAKS" size={28} color={SUN} />
      </g>
    ),
  },
  {
    b: 10,
    cue: "Not one day",
    label: "YEARS OF SECRETS",
    card: Big([
      { cue: "Not one day", text: "NOT ONE DAY OF CHAOS", size: 56 },
      { cue: "Years of secrets...", text: "YEARS OF SECRETS", size: 76, color: SUN },
      { cue: "all at once.", text: "ALL AT ONCE", size: 96, color: RED },
    ]),
  },

  /* ------------------------------------------------ 11 could this be you */
  {
    b: 11,
    cue: "So... could this",
    label: "COULD THIS BE YOU?",
    card: (f, k) => <YouWeb f={f} at={k("Bank details.")} items={["BANK DETAILS", "PASSWORDS", "PRIVATE PHOTOS", "MESSAGES"]} />,
  },
  {
    b: 11,
    cue: "You thought they",
    label: "THEY'RE WAITING",
    card: (f, k) => (
      <g>
        <Cabinet f={f} at={k("You thought they") - 90} />
        <Block f={f} at={k("They're waiting.")} x={IMG_W / 2} y={70} text="NOT GONE. WAITING." size={52} bg={RED} fg="#fff" />
      </g>
    ),
  },
  {
    b: 11,
    cue: "And here's what",
    label: "WHAT YOU CAN DO",
    card: (f, k) => (
      <Checklist
        f={f}
        items={[
          { at: k("Update your phone,"), text: "UPDATE PHONE + LAPTOP + BROWSER" },
          { at: k("Use a password manager"), text: "PASSWORD MANAGER + PASSKEYS" },
          { at: k("If you hold crypto,"), text: "CRYPTO: DON'T REUSE ADDRESSES" },
          { at: k("be suspicious"), text: "URGENT POP-UP? STOP." },
        ]}
      />
    ),
  },
  {
    b: 11,
    cue: "The fixes for",
    label: "THE FIX = AN UPDATE",
    card: (f, k) => (
      <g>
        <Bg c="#0c0d12" />
        <text x={IMG_W / 2} y={120} textAnchor="middle" fontFamily={ANTON} fontSize={48} fill="#fff">
          NEW QUANTUM-RESISTANT LOCKS
        </text>
        {[RL.google, RL.apple, RL.cloudflare].map((h, i) => (
          <image key={i} href={h} x={150 + i * 160} y={170} width={100} height={100} opacity={ramp(f, k(["Google,", "Apple and", "Cloudflare are"][i]), 6)} />
        ))}
        <rect x={150} y={340} width={400} height={40} rx="20" fill="#222" />
        <rect x={150} y={340} width={400 * ease(ramp(f, k("up to date."), 30))} height={40} rx="20" fill={GREEN} />
        <Tag f={f} at={k("only on devices")} x={IMG_W / 2} y={450} text="ONLY IF YOU'RE UP TO DATE" size={30} color={SUN} />
      </g>
    ),
  },
  {
    b: 11,
    cue: "Use a password",
    label: "PASSKEYS + 2FA",
    card: (f, k) => (
      <g>
        <Bg c="#0c0d12" />
        <rect x={210} y={120} width={280} height={200} rx="16" fill="#1c2030" stroke={TEAL} strokeWidth="5" />
        <text x={IMG_W / 2} y={200} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill="#fff">
          ENTER CODE
        </text>
        <text x={IMG_W / 2} y={270} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={54} fill={GREEN} letterSpacing="10">
          {f >= k("two-factor") ? "482 913" : "--- ---"}
        </text>
        <Tag f={f} at={k("isn't enough.")} x={IMG_W / 2} y={420} text="1 STOLEN PASSWORD ≠ ENOUGH" size={30} color={SUN} />
      </g>
    ),
  },
  {
    b: 11,
    cue: "And be suspicious",
    label: "DON'T RUSH",
    card: (f, k) => (
      <g>
        <Bg c="#0c0d12" />
        <g transform="translate(350,200)">
          <rect x={-220} y={-110} width={440} height={200} rx="14" fill="#fff" />
          <rect x={-220} y={-110} width={440} height={50} rx="14" fill={RED} />
          <text x={0} y={-76} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={24} fill="#fff">
            ⚠ URGENT: ACT NOW
          </text>
          <text x={0} y={0} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={26} fill="#111">
            Your bank needs you to log in
          </text>
          <text x={0} y={50} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={26} fill="#111">
            within 10 minutes
          </text>
        </g>
        <Stamp f={f} at={k("stop.")} x={350} y={200} text="STOP" size={100} r={-10} />
        <Tag f={f} at={k("Go to the app")} x={IMG_W / 2} y={440} text="OPEN THE APP YOURSELF" size={32} color={GREEN} />
      </g>
    ),
  },
  {
    b: 11,
    cue: "The lock might",
    label: "YOUR HABITS",
    card: Big([
      { cue: "The lock might change.", text: "THE LOCK MIGHT CHANGE.", size: 56 },
      { cue: "Your habits", text: "YOUR HABITS", size: 96, color: SUN },
      { cue: "they can't crack.", text: "THEY CAN'T CRACK", size: 76, color: GREEN },
    ]),
  },

  /* ------------------------------------------------ 12 where it stands */
  {
    b: 12,
    cue: "Here's what's confirmed.",
    label: "CONFIRMED · NOT · MYSTERY",
    card: (f, k) => (
      <Columns
        f={f}
        cols={[
          { title: "CONFIRMED", color: GREEN, at: k("Here's what's confirmed."), items: ["AI FOUND", "SOMETHING", "NSA: SWITCH", "8 GIANTS AGREE"] },
          { title: "NOT CONFIRMED", color: "#9aa3b5", at: k("Here's what's not"), items: ["RSA-2048", "CRACKED", "NO PROOF", "1 REPORT: NO"] },
          { title: "MYSTERY", color: RED, at: k("still a mystery."), items: ["WHAT WAS", "FOUND?", "WHY PAUSE", "THE RESEARCH?"] },
        ]}
      />
    ),
  },
  {
    b: 12,
    cue: "Prince says",
    label: "\"WE HAVE TIME\"",
    card: (f, k) => <Quote f={f} at={k("we have time\"")} lines={["“We have time before", "any potential techniques", "are released.”"]} who="MATTHEW PRINCE, CLOUDFLARE CEO" size={44} />,
  },
];
