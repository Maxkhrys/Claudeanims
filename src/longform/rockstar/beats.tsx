import React from "react";
import {
  Ballot, Bg, Block, Bottle, Building, Cal, ChatWin, Circle, Clips, Controller, Court, Cross, Desk, Download, Forks, GREEN, GTA_AR, Helmet, Hospital, Hotel,
  IMG_H, IMG_W, Img, INK, Length, Letters, Lines, LOGO, MONO, Mole, PAPER, People, PhoneChat, Phish, Protest, Quote, R_YEL, RED, Ruling, RoomC, Scales, Split,
  Stamp, Stat, SUN, Suspects, Tag, Tally, Trailer, UnionCard, Vault, ANTON, ramp, ease, lerp, type CardFn, Person, TEAL,
} from "./kit";

/*
 * One beat = one pinned card on the evidence board. The camera moves to it when `cue` is spoken
 * (cue = first words of the sentence, searched inside chapter `b`; `nth` picks a repeat).
 */
export type Beat = { b: number; cue: string; nth?: number; label: string; card: CardFn };

export const CHAPTERS: Record<number, { n: string; title: string; sub: string }> = {
  2: { n: "CHAPTER 1", title: "THE HOTEL ROOM", sub: "SEPTEMBER 2022" },
  3: { n: "CHAPTER 2", title: "WHAT HAPPENED TO THE HACKER", sub: "2022 → 2026" },
  4: { n: "CHAPTER 3", title: "FORTRESS ROCKSTAR", sub: "2023 → 2025" },
  5: { n: "CHAPTER 4", title: "THE MORNING OF THE FIRINGS", sub: "30 OCTOBER 2025" },
  6: { n: "CHAPTER 5", title: "ROOM C", sub: "WHO WAS IN THE DISCORD?" },
  7: { n: "CHAPTER 6", title: "COULD THIS BE YOU?", sub: "YOUR WORK CHAT" },
  8: { n: "CHAPTER 7", title: "ROUND ONE", sub: "JANUARY 2026" },
  9: { n: "CHAPTER 8", title: "THE TRIAL", sub: "GLASGOW · SEP → NOV 2026" },
  10: { n: "CHAPTER 9", title: "THE BIGGEST LAUNCH IN HISTORY", sub: "19 NOVEMBER 2026" },
  11: { n: "CHAPTER 10", title: "THE VOTE", sub: "12 → 26 NOVEMBER 2026" },
  12: { n: "FINAL", title: "WHERE IT STANDS", sub: "VERDICT: PENDING" },
};

/** "But..." twist punches: [chapter, phrase]. */
export const TWISTS: [number, string, string][] = [
  [1, "But here's the thing", "BUT HERE'S THE THING..."],
  [2, "But here's the twist.", "PLOT TWIST"],
  [3, "But then... doctors", "BUT THEN..."],
  [4, "But some of the people", "BUT..."],
  [5, "But Rockstar had", "BUT ROCKSTAR SAYS..."],
  [6, "But the union says", "BUT..."],
  [8, "But read that carefully.", "READ IT AGAIN"],
  [10, "But the very next day... someone", "BUT THE VERY NEXT DAY..."],
  [11, "But the union would", "BUT..."],
];

const People34: CardFn = (f, k) => <People f={f} n={34} at={k("One after another.")} step={3} cols={9} />;

export const BEATS: Beat[] = [
  /* ------------------------------------------------ 1 cold open (after the hook) */
  {
    b: 1,
    cue: "Because this is",
    label: "THE MOST PROTECTED GAME ON EARTH",
    card: (f, k) => (
      <g>
        <Bg c="#0a0b12" />
        <Img href={LOGO.gta} x={350} y={170} h={220} ar={GTA_AR} />
        <Stat f={f} at={k("three point seven")} value={3.79} decimals={2} prefix="$" suffix="B" label="" color={SUN} size={120} />
        {f < k("three point seven") ? (
          <g>
            <rect width={IMG_W} height={IMG_H} fill="#0a0b12" />
            <Img href={LOGO.gta} x={350} y={230} h={300} ar={GTA_AR} />
            <Block f={f} at={k("most protected")} x={350} y={440} text="MOST PROTECTED GAME ON EARTH" size={40} />
          </g>
        ) : (
          <Tag f={f} at={k("single day.")} x={350} y={470} text="IN ONE DAY" size={34} fill />
        )}
      </g>
    ),
  },
  {
    b: 1,
    cue: "And to keep it secret...",
    label: "ROCKSTAR WENT TO WAR",
    card: (f, k) => (
      <Lines
        f={f}
        items={[
          { at: k("went to war."), text: "WAR ON:", color: RED, size: 70 },
          { at: k("With hackers."), text: "HACKERS", size: 80 },
          { at: k("With its fans."), text: "ITS FANS", size: 80 },
          { at: k("own staff."), text: "ITS OWN STAFF?", color: SUN, size: 80 },
        ]}
      />
    ),
  },
  {
    b: 1,
    cue: "Every time Rockstar",
    label: "EVERY TIME...",
    card: (f, k) => <Vault f={f} at={k("tightened")} leakAt={k("leaked anyway.")} />,
  },
  {
    b: 1,
    cue: "This is the story",
    label: "THE STORY",
    card: (f, k) => (
      <g>
        <Bg c="#0e0c08" />
        <Img href={LOGO.rockstar} x={350} y={150} h={180} />
        <text x={350} y={330} textAnchor="middle" fontFamily={ANTON} fontSize={66} fill="#fff" letterSpacing="2">
          ROCKSTAR'S WAR
        </text>
        <text x={350} y={410} textAnchor="middle" fontFamily={ANTON} fontSize={66} fill={RED} letterSpacing="2">
          ON LEAKERS
        </text>
        <Tag f={f} at={k("TV stick.")} x={350} y={480} text="IT STARTS WITH A TV STICK" size={28} />
      </g>
    ),
  },

  /* ------------------------------------------------ 2 the hotel room */
  {
    b: 2,
    cue: "September, twenty twenty-two.",
    label: "SEPTEMBER 2022",
    card: (f, k) => (
      <g>
        <Bg c="#15161c" />
        <Cal f={f} at={k("September,")} day="SEP" month="2022" year="LONDON, UK" x={190} y={260} s={0.9} />
        {f >= k("A teenager") ? (
          <g transform="translate(480,250) rotate(3)">
            <rect x={-170} y={-200} width={340} height={400} fill={PAPER} filter="url(#rk-shadow)" />
            <rect x={-130} y={-170} width={260} height={220} fill="#2a2d38" />
            <Person x={0} y={50} s={1.4} c="#0b0b0f" />
            <rect x={-60} y={-95} width={120} height={26} fill="#000" />
            <text x={0} y={100} textAnchor="middle" fontFamily={ANTON} fontSize={40} fill={INK}>
              ARION KURTAJ
            </text>
            <Stamp f={f} at={k("out on bail.")} x={0} y={160} text="ON BAIL" size={40} r={-6} />
          </g>
        ) : null}
      </g>
    ),
  },
  {
    b: 2,
    cue: "The police have",
    label: "NOWHERE TO GO",
    card: (f, k) => (
      <g>
        <Bg c="#101218" />
        <g transform="translate(200,240) rotate(-6)">
          <rect x={-150} y={-120} width={300} height={240} fill="#c9d4dc" opacity=".35" stroke="#dfe7ec" strokeWidth="4" />
          <rect x={-110} y={-70} width={220} height={130} fill="#222" />
          <rect x={-130} y={60} width={260} height={18} fill="#333" />
          <text x={0} y={-80} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill={RED}>
            POLICE EVIDENCE
          </text>
        </g>
        <Tag f={f} at={k("laptop.")} x={200} y={420} text="LAPTOP: SEIZED" color={RED} size={26} />
        {f >= k("Rival hackers") ? (
          <g>
            {["we know where u are", "pay up", "you're done"].map((t, i) => (
              <g key={i} transform={`translate(${470},${120 + i * 100})`} opacity={ramp(f, k("Rival hackers") + i * 6, 5)}>
                <rect x={-120} y={-34} width={260} height={60} rx="16" fill={RED} />
                <text x={10} y={6} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={22} fill="#fff">
                  {t}
                </text>
              </g>
            ))}
          </g>
        ) : null}
      </g>
    ),
  },
  {
    b: 2,
    cue: "So he's hiding...",
    label: "A TRAVELODGE ROOM",
    card: (f, k) => (
      <Hotel
        f={f}
        phoneAt={k("He's got a phone.")}
        wifiAt={k("hotel Wi-Fi.")}
        stickAt={k("Amazon Fire Stick,")}
        circleAt={k("plugged into")}
      />
    ),
  },
  {
    b: 2,
    cue: "That's it.",
    label: "THE WHOLE SETUP",
    card: (f, k) => (
      <g>
        <Bg c="#0b0c12" />
        {[
          { x: 130, t: "PHONE", e: "📱" },
          { x: 350, t: "HOTEL WI-FI", e: "📶" },
          { x: 570, t: "FIRE STICK", e: "" },
        ].map((it, i) => (
          <g key={i} transform={`translate(${it.x},230)`} opacity={ramp(f, k("That's it.") + i * 6, 6)}>
            <rect x={-95} y={-110} width={190} height={190} rx="16" fill="#171a24" stroke="#2c3144" strokeWidth="4" />
            {it.e ? (
              <text x={0} y={20} textAnchor="middle" fontSize={90}>
                {it.e}
              </text>
            ) : (
              <image href={LOGO.firetv} x={-55} y={-70} width={110} height={110} />
            )}
            <text x={0} y={130} textAnchor="middle" fontFamily={ANTON} fontSize={34} fill="#fff">
              {it.t}
            </text>
          </g>
        ))}
        <Circle f={f} at={k("the whole setup.")} x={570} y={220} rx={120} ry={130} />
        <Block f={f} at={k("the whole setup.")} x={350} y={460} text="THAT'S IT." size={56} />
      </g>
    ),
  },
  {
    b: 2,
    cue: "And from that hotel bed...",
    label: "ROCKSTAR GAMES · BREACHED",
    card: (f, k) => {
      const at = k("breaks into");
      const sh = f >= at && f < at + 10 ? (Math.sin(f) * 10) : 0;
      return (
        <g>
          <Bg c="#08080c" />
          <g transform={`translate(${350 + sh},230)`}>
            <image href={LOGO.rockstar} x={-140} y={-140} width={280} height={280} />
            {f >= at ? <path d="M-60,-140 L-10,-40 L-50,10 L20,140" stroke="#08080c" strokeWidth="14" fill="none" /> : null}
          </g>
          <Stamp f={f} at={at + 4} x={350} y={430} text="BREACHED" size={74} />
        </g>
      );
    },
  },
  {
    b: 2,
    cue: "He gets inside",
    label: "90 CLIPS OF GTA 6",
    card: (f, k) => (
      <g>
        <Clips f={f} at={k("ninety clips")} />
        <Tag f={f} at={k("Years before")} x={350} y={340} text="UNFINISHED · YEARS EARLY" color={RED} size={28} />
      </g>
    ),
  },
  {
    b: 2,
    cue: "Rockstar says that one leak",
    label: "THE COST",
    card: (f, k) => (
      <g>
        <Stat f={f} at={k("five million")} value={5000000} prefix="$" label="ROCKSTAR SAYS" sub="+ THOUSANDS OF STAFF HOURS" color={SUN} size={130} />
      </g>
    ),
  },
  {
    b: 2,
    cue: "Kurtaj didn't beat",
    label: "HOW IT REALLY HAPPENED",
    card: (f, k) => (
      <g>
        <Phish f={f} at={k("phishing.")} clickAt={k("who clicked.")} />
        <Stamp f={f} at={k("phishing.")} x={520} y={440} text="PHISHING" size={58} r={-6} />
      </g>
    ),
  },
  {
    b: 2,
    cue: "Not a computer.",
    label: "THE WEAK POINT",
    card: (f, k) => (
      <g>
        <Bg c="#0d0f16" />
        <g opacity={ramp(f, k("Not a computer."), 5)}>
          <rect x={90} y={150} width={200} height={140} fill="#222" stroke="#444" strokeWidth="6" />
          <rect x={70} y={290} width={240} height={20} fill="#333" />
          <Cross p={ramp(f, k("Not a computer.") + 8, 10)} s={70} x={190} y={220} />
        </g>
        <g opacity={ramp(f, k("A person.", 1), 5)}>
          <Person x={510} y={330} s={1.6} c="#c9c2b4" />
          <Stamp f={f} at={k("A person.", 1) + 4} x={510} y={400} text="A PERSON" size={54} color={SUN} r={-4} />
        </g>
        <Block f={f} at={k("own people.")} x={350} y={470} text="ITS OWN PEOPLE" size={48} bg={RED} fg="#fff" />
      </g>
    ),
  },

  /* ------------------------------------------------ 3 what happened to the hacker */
  { b: 3, cue: "Kurtaj was caught.", label: "UNFIT FOR TRIAL", card: (f, k) => <Hospital f={f} at={k("no end date.")} /> },
  {
    b: 3,
    cue: "For years,",
    label: "THEN...",
    card: (f, k) => (
      <g>
        <Bg c="#d9dfe2" />
        <g transform="translate(350,260) rotate(-3)">
          <rect x={-170} y={-210} width={340} height={420} rx="12" fill="#8a5a2b" />
          <rect x={-140} y={-170} width={280} height={360} fill="#fff" />
          <rect x={-50} y={-200} width={100} height={40} rx="8" fill="#bbb" />
          <text x={0} y={-110} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={INK}>
            FIT FOR TRIAL?
          </text>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={-110} y={-70 + i * 40} width={220 - i * 40} height={12} fill="#ccc" />
          ))}
          <Stamp f={f} at={k("fit after all.")} x={0} y={110} text="FIT ✓" size={80} color={GREEN} r={-8} />
        </g>
      </g>
    ),
  },
  {
    b: 3,
    cue: "So on the sixteenth",
    label: "THE TIMELINE",
    card: (f, k) => (
      <g>
        <Bg c="#15161c" />
        <Cal f={f} at={k("sixteenth")} day="16" month="NOV" year="2026" note="GUILTY" x={130} y={240} s={0.62} />
        <Cal f={f} at={k("Three days later,")} day="19" month="NOV" year="2026" x={350} y={240} s={0.62} />
        {f >= k("GTA 6 came out.") ? <Img href={LOGO.gta} x={350} y={420} h={110} ar={GTA_AR} f={f} at={k("GTA 6 came out.")} /> : null}
        <Cal f={f} at={k("And four days")} day="23" month="NOV" year="2026" x={570} y={240} s={0.62} />
        <Block f={f} at={k("seven years.")} x={570} y={430} text="7 YEARS" size={50} bg={RED} fg="#fff" />
      </g>
    ),
  },
  {
    b: 3,
    cue: "And he walked out",
    label: "WOOLWICH CROWN COURT",
    card: (f, k) => (
      <g>
        <Bg c="#0e1016" />
        <rect x={210} y={60} width={280} height={420} fill="#20242f" stroke="#3a4154" strokeWidth="8" />
        <rect x={230} y={80} width={240} height={400} fill="#f5d98a" opacity={0.5 + 0.5 * ramp(f, k("walked out"), 10)} />
        <Person x={350} y={480} s={1.8} c="#0b0b0f" />
        <Block f={f} at={k("walked out")} x={350} y={120} text="7 YEARS" size={46} bg={PAPER} />
        <Cross p={ramp(f, k("free.") - 4, 8)} s={90} x={350} y={120} />
        <Stamp f={f} at={k("free.")} x={350} y={300} text="WALKED FREE" size={74} color={SUN} />
      </g>
    ),
  },
  {
    b: 3,
    cue: "The judge told him:",
    label: "MR JUSTICE TURNER",
    card: (f, k) => <Quote f={f} at={k("You are")} lines={["You are obviously", "a very talented", "young man."]} who="THE JUDGE · 23 NOV 2026" size={54} />,
  },
  { b: 3, cue: "So the hacker who leaked", label: "SAME WEEK AS EVERYONE", card: (f, k) => <Controller f={f} at={k("play it")} /> },
  { b: 3, cue: "But by then,", label: "A BIGGER FIGHT", card: (f, k) => <Building f={f} at={k("started looking inside.")} /> },

  /* ------------------------------------------------ 4 fortress rockstar */
  { b: 4, cue: "After twenty twenty-two,", label: "LOCKDOWN", card: (f, k) => <Vault f={f} at={k("locked everything down.")} /> },
  {
    b: 4,
    cue: "Then, in December",
    label: "DECEMBER 2023",
    card: (f, k) => (
      <g>
        <Trailer f={f} />
        <Tag f={f} at={k("They picked the date.")} x={170} y={60} text="5 DEC 2023" size={30} fill />
        <Tag f={f} at={k("hyped it")} x={520} y={60} text="HYPE: MAX" color={RED} size={30} />
      </g>
    ),
  },
  { b: 4, cue: "And the day before...", label: "THE DAY BEFORE", card: (f, k) => <Trailer f={f} blur leakAt={k("it leaked.")} label="trailer_leak_lowres.mp4" /> },
  {
    b: 4,
    cue: "So Rockstar had no choice.",
    label: "RELEASED EARLY",
    card: (f, k) => <Stat f={f} at={k("a hundred and one")} value={101} suffix="M" label="VIEWS IN 2 DAYS" sub="BIGGER THAN GTA 5'S REVEAL" color={SUN} size={190} />,
  },
  {
    b: 4,
    cue: "So the leak didn't hurt",
    label: "HYPE vs PRIDE",
    card: (f, k) => (
      <Lines
        f={f}
        items={[
          { at: k("So the leak"), text: "HYPE: ✓", color: GREEN, size: 90 },
          { at: k("hurt Rockstar's pride."), text: "PRIDE: ✗", color: RED, size: 90 },
        ]}
      />
    ),
  },
  {
    b: 4,
    cue: "The game was set",
    label: "DELAYED. DELAYED.",
    card: (f, k) => (
      <g>
        <Bg c="#15161c" />
        <Cal f={f} at={k("The game was set")} day="2025" month="PLAN" year="" note="DELAYED" x={130} y={250} s={0.6} />
        <Cal f={f} at={k("May twenty")} day="26" month="MAY" year="2026" note="DELAYED" x={350} y={250} s={0.6} />
        <Cal f={f} at={k("Then November.")} day="19" month="NOV" year="2026" x={570} y={250} s={0.6} />
      </g>
    ),
  },
  {
    b: 4,
    cue: "The pressure inside",
    label: "EVERY SECRET WATCHED",
    card: (f, k) => (
      <g>
        <Lines
          f={f}
          items={[
            { at: k("Every feature"), text: "EVERY FEATURE: SECRET", size: 58 },
            { at: k("Every screenshot"), text: "EVERY SCREENSHOT: GOLD", color: SUN, size: 58 },
            { at: k("watching"), text: "WHO MIGHT TALK?", color: RED, size: 58 },
          ]}
        />
      </g>
    ),
  },
  {
    b: 4,
    cue: "In a private Discord",
    label: "A PRIVATE DISCORD",
    card: (f, k) => (
      <ChatWin
        f={f}
        title="# union-chat"
        msgs={[
          { at: k("In a private"), who: "dev_01", text: "pay talk tonight?" },
          { at: k("In a private") + 12, who: "dev_02", text: "how many signed up?", color: "#3ba55d" },
          { at: k("organising.") - 4, who: "organiser", text: "we're nearly there 💪", color: "#faa61a", hl: true },
        ]}
      />
    ),
  },

  /* ------------------------------------------------ 5 the morning of the firings */
  { b: 5, cue: "A union.", label: "IWGB", card: (f, k) => <UnionCard f={f} at={k("A union.")} /> },
  {
    b: 5,
    cue: "In October twenty twenty-five,",
    label: "THE MILESTONE",
    card: (f, k) => <Stat f={f} at={k("ten percent")} value={10} suffix="%" label="UK STAFF SIGNED UP (UNION SAYS)" sub="ENOUGH TO START LEGAL RECOGNITION" color={GREEN} size={200} />,
  },
  {
    b: 5,
    cue: "They announced it",
    label: "18 OCTOBER 2025",
    card: (f, k) => (
      <g>
        <ChatWin f={f} title="# announcements" msgs={[{ at: k("They announced"), who: "organiser", text: "WE HIT 10% 🎉", color: "#faa61a", hl: true }]} />
        <Cal f={f} at={k("eighteenth")} day="18" month="OCT" year="2025" x={540} y={340} s={0.5} />
      </g>
    ),
  },
  {
    b: 5,
    cue: "Twelve days later...",
    label: "12 DAYS LATER",
    card: (f, k) => (
      <g>
        <Bg c="#15161c" />
        <Cal f={f} at={k("thirtieth")} day="30" month="OCT" year="2025" x={350} y={250} s={0.9} />
        <Tag f={f} at={k("that morning.")} x={350} y={480} text="THE MORNING" color={RED} size={34} />
      </g>
    ),
  },
  {
    b: 5,
    cue: "One after another.",
    label: "31 UK · 3 CANADA",
    card: (f, k) => (
      <g>
        {People34(f, k)}
        <Tag f={f} at={k("Thirty-one people")} x={150} y={30} text="31 UK" color={RED} size={26} />
        <Tag f={f} at={k("Three in Canada.")} x={340} y={30} text="3 CANADA" color={RED} size={26} />
        <Tag f={f} at={k("Thirty-four in total.")} x={560} y={30} text="34 TOTAL" fill color={SUN} size={26} />
      </g>
    ),
  },
  {
    b: 5,
    cue: "The workers say there was no warning.",
    label: "THE WORKERS SAY",
    card: (f, k) => (
      <g>
        <Letters f={f} at={k("The letters")} />
        <Tag f={f} at={k("no warning.")} x={160} y={60} text="NO WARNING" color={RED} size={28} />
        <Tag f={f} at={k("No meeting.")} x={160} y={120} text="NO MEETING" color={RED} size={28} />
        <Block f={f} at={k("already written.")} x={240} y={470} text="ALREADY WRITTEN" size={44} />
      </g>
    ),
  },
  { b: 5, cue: "And every single one", label: "EVERY ONE IN THE UK", card: (f, k) => <UnionCard f={f} at={k("And every single")} stamp="FIRED" stampAt={k("A union member.")} /> },
  {
    b: 5,
    cue: "The union called it",
    label: "IWGB PRESIDENT ALEX MARSHALL",
    card: (f, k) => <Quote f={f} at={k("one of the most")} lines={["One of the most blatant", "and ruthless acts of", "union busting in the history", "of the games industry."]} who="IWGB" size={38} />,
  },

  /* ------------------------------------------------ 6 room c */
  { b: 6, cue: "Rockstar says the server", label: "ROOM C", card: (f, k) => <RoomC f={f} at={k("Almost three hundred")} /> },
  {
    b: 6,
    cue: "And Rockstar says the fired staff",
    label: "ROCKSTAR'S CLAIM",
    card: (f, k) => <Quote f={f} at={k("Details about")} lines={["specific game", "features from", "upcoming and", "unannounced titles"]} who="ROCKSTAR GAMES" size={46} />,
  },
  {
    b: 6,
    cue: "They said the server included...",
    label: "WHO ELSE WAS THERE?",
    card: (f, k) => (
      <Suspects
        f={f}
        items={[
          { at: k("a game journalist."), t: "JOURNALIST", icon: "📰" },
          { at: k("An employee of a rival"), t: "RIVAL STUDIO", icon: "🎮" },
          { at: k("And anonymous"), t: "ANONYMOUS", icon: "❓" },
        ]}
      />
    ),
  },
  {
    b: 6,
    cue: "But the union says",
    label: "THE UNION'S ANSWER",
    card: (f, k) => (
      <g>
        <Bg c="#121318" />
        <g transform="translate(180,240) rotate(-5)">
          <rect x={-120} y={-170} width={240} height={330} fill="#f1ece2" filter="url(#rk-shadow)" />
          <rect x={-100} y={-150} width={200} height={190} fill="#2a2d38" />
          <Person x={0} y={40} s={1} c="#0b0b0f" />
          <text x={0} y={100} textAnchor="middle" fontFamily={ANTON} fontSize={38} fill={INK}>
            JOURNALIST?
          </text>
          <Cross p={ramp(f, k("one of their own") - 4, 10)} s={60} x={0} y={92} />
        </g>
        <Block f={f} at={k("one of their own")} x={180} y={440} text="UNION REP" size={50} bg={GREEN} />
        <g transform="translate(500,200)" opacity={ramp(f, k("a couple"), 6)}>
          <rect x={-180} y={-90} width={360} height={180} fill={PAPER} />
          <text x={0} y={-20} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={INK}>
            "a couple of articles
          </text>
          <text x={0} y={24} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={INK}>
            for a paper"
          </text>
          <text x={0} y={70} textAnchor="middle" fontFamily={MONO} fontSize={18} fill="#666">
            — IWGB
          </text>
        </g>
        <Tag f={f} at={k("no game journalists")} x={500} y={400} text="0 GAME JOURNALISTS (UNION)" color={GREEN} size={22} />
      </g>
    ),
  },
  {
    b: 6,
    cue: "And it gets darker.",
    label: "SINCE EARLY 2024",
    card: (f, k) => (
      <g>
        <Mole f={f} at={k("a mole.")} />
        <Tag f={f} at={k("HR manager")} x={540} y={470} text="→ HR MANAGER" color={RED} size={26} />
      </g>
    ),
  },
  {
    b: 6,
    cue: "Rockstar says it caught",
    label: "TWO STORIES",
    card: (f, k) => <Split f={f} leftAt={k("Rockstar says it caught")} rightAt={k("The workers say")} left={["LEAKERS", "CAUGHT", "IN THE ACT"]} right={["WATCHED", "FOR A YEAR", "THEN STRUCK"]} />,
  },

  /* ------------------------------------------------ 7 could this be you */
  {
    b: 7,
    cue: "You've got a group chat",
    label: "YOUR WORK CHAT",
    card: (f, k) => (
      <PhoneChat
        f={f}
        outsiderAt={k("Now imagine")}
        msgs={[
          { at: k("moan about the boss."), text: "boss is a nightmare 😤" },
          { at: k("talk about pay."), text: "we're so underpaid", me: true },
          { at: k("shares a screenshot"), text: "🖼 look what I'm making" },
          { at: k("one morning..."), text: "YOU'RE FIRED", red: true },
        ]}
      />
    ),
  },
  {
    b: 7,
    cue: "That's why this case",
    label: "IT BLEW UP",
    card: (f, k) => (
      <g>
        <Stat f={f} at={k("More than two hundred")} value={200} prefix="" suffix="+" label="ROCKSTAR STAFF SIGNED A LETTER" color={SUN} size={170} />
      </g>
    ),
  },
  { b: 7, cue: "People protested", label: "OUTSIDE TAKE-TWO, LONDON", card: (f, k) => <Protest f={f} at={k("People protested")} /> },
  {
    b: 7,
    cue: "Even the Prime Minister,",
    label: "PRIME MINISTER'S QUESTIONS",
    card: (f, k) => <Quote f={f} at={k("deeply concerning.") - 6} lines={["Deeply", "concerning."]} who="KEIR STARMER · UK PRIME MINISTER" size={80} />,
  },
  { b: 7, cue: "Because if Rockstar wins...", label: "WHAT'S AT STAKE", card: (f, k) => <Scales f={f} aAt={k("Because if Rockstar")} bAt={k("And if the workers")} /> },
  {
    b: 7,
    cue: "So here's the quick lesson",
    label: "PROTECT YOURSELF",
    card: (f, k) => (
      <Lines
        f={f}
        bg="#0b1410"
        items={[
          { at: k("Know who's in it."), text: "✓ KNOW WHO'S IN YOUR CHAT", color: GREEN, size: 50 },
          { at: k("Never post"), text: "✓ NEVER POST WORK STUFF", color: GREEN, size: 50 },
          { at: k("read out in court."), text: "YOU WOULDN'T WANT READ IN COURT", color: "#fff", size: 38 },
          { at: k("it was."), text: "FOR THE 34... IT WAS.", color: RED, size: 56 },
        ]}
      />
    ),
  },

  /* ------------------------------------------------ 8 round one */
  {
    b: 8,
    cue: "In January twenty twenty-six,",
    label: "INTERIM RELIEF",
    card: (f, k) => (
      <g>
        <Court f={f} gavelAt={k("They lost.")} label="GLASGOW TRIBUNAL" />
        <Tag f={f} at={k("keep paying us")} x={350} y={60} text="'KEEP PAYING US'" size={30} />
        <Stamp f={f} at={k("They lost.")} x={350} y={200} text="REFUSED" size={90} />
      </g>
    ),
  },
  {
    b: 8,
    cue: "The tribunal said",
    label: "THE RULING · 12 JAN 2026",
    card: (f, k) => <Ruling f={f} hl={[{ at: k("unable to conclude"), text: "unable to conclude" }, { at: k("no evidence"), text: "no evidence" }]} />,
  },
  {
    b: 8,
    cue: "But read that carefully.",
    label: "READ IT AGAIN",
    card: (f, k) => (
      <Lines
        f={f}
        items={[
          { at: k("didn't say Rockstar"), text: "NOT: \"ROCKSTAR IS RIGHT\"", color: "#9aa3b5", size: 50 },
          { at: k("couldn't tell yet."), text: "\"CAN'T TELL YET\"", color: SUN, size: 74 },
        ]}
      />
    ),
  },
  {
    b: 8,
    cue: "Rockstar still took the win.",
    label: "ROCKSTAR GAMES",
    card: (f, k) => <Quote f={f} at={k("We welcome")} lines={["We welcome the decision,", "which is consistent", "with Rockstar's position", "throughout."]} who="ROCKSTAR GAMES" size={40} />,
  },
  {
    b: 8,
    cue: "So the thirty-four",
    label: "NO JOB. NO PAY.",
    card: (f, k) => (
      <g>
        <People f={f} n={34} at={-100} step={0} cols={9} />
        <rect width={IMG_W} height={IMG_H} fill="#000" opacity=".55" />
        <Block f={f} at={k("out of a job")} x={350} y={190} text="NO JOB" size={70} bg={RED} fg="#fff" />
        <Block f={f} at={k("no pay...")} x={350} y={300} text="NO PAY" size={70} bg={RED} fg="#fff" r={2} />
        <Tag f={f} at={k("months away.")} x={350} y={420} text="TRIAL: MONTHS AWAY" size={30} />
      </g>
    ),
  },

  /* ------------------------------------------------ 9 the trial */
  {
    b: 9,
    cue: "The tenth of September,",
    label: "GLASGOW EMPLOYMENT TRIBUNAL",
    card: (f, k) => (
      <g>
        <Court f={f} label="GLASGOW" />
        <Cal f={f} at={k("tenth")} day="10" month="SEP" year="2026" x={130} y={150} s={0.42} />
      </g>
    ),
  },
  { b: 9, cue: "It was meant to last", label: "IT DRAGGED ON", card: (f, k) => <Length f={f} at={k("five weeks.")} overAt={k("more than two months.")} /> },
  {
    b: 9,
    cue: "Rockstar's lawyer said",
    label: "ROCKSTAR'S LAWYER",
    card: (f, k) => (
      <g>
        <Bg c={PAPER} />
        {Array.from({ length: 10 }, (_, i) => (
          <rect key={i} x={50} y={60 + i * 44} width={600 - (i % 3) * 60} height={10} fill="#cfc6b3" />
        ))}
        <g transform="translate(350,260) rotate(-6)" opacity={ramp(f, k("caught red-handed."), 4)}>
          <text x={0} y={0} textAnchor="middle" fontFamily={ANTON} fontSize={96} fill={RED}>
            "CAUGHT
          </text>
          <text x={0} y={100} textAnchor="middle" fontFamily={ANTON} fontSize={96} fill={RED}>
            RED-HANDED"
          </text>
        </g>
      </g>
    ),
  },
  {
    b: 9,
    cue: "Rockstar compared",
    label: "'LIKE COKE PROTECTING ITS FORMULA'",
    card: (f, k) => (
      <g>
        <Bottle f={f} at={k("protecting its formula.")} />
        <Tag f={f} at={k("broken for good.")} x={350} y={480} text="TRUST: BROKEN FOR GOOD" color={RED} size={28} />
      </g>
    ),
  },
  { b: 9, cue: "The workers' side", label: "THE WORKERS' SIDE", card: (f, k) => <Helmet f={f} at={k("decimation.")} /> },
  {
    b: 9,
    cue: "Their point was simple.",
    label: "THE WORKERS' POINT",
    card: (f, k) => (
      <Lines
        f={f}
        items={[
          { at: k("You don't fire"), text: "34 AT ONCE?", color: "#fff", size: 80 },
          { at: k("to stop a leak."), text: "NOT TO STOP A LEAK", color: "#9aa3b5", size: 54 },
          { at: k("send a message."), text: "TO SEND A MESSAGE", color: RED, size: 70 },
        ]}
      />
    ),
  },
  {
    b: 9,
    cue: "On the eighteenth of November,",
    label: "JUDGE LUCY WISEMAN",
    card: (f, k) => (
      <g>
        <Court f={f} label="VERDICT: RESERVED" />
        <Cal f={f} at={k("eighteenth")} day="18" month="NOV" year="2026" x={130} y={150} s={0.42} />
        <g opacity={ramp(f, k("as quickly"), 6)}>
          <rect x={300} y={40} width={380} height={130} fill={PAPER} />
          <text x={490} y={95} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={24} fill={INK}>
            "as quickly as I
          </text>
          <text x={490} y={135} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={24} fill={INK}>
            possibly can"
          </text>
        </g>
      </g>
    ),
  },
  {
    b: 9,
    cue: "And the very next day...",
    label: "19 NOVEMBER 2026",
    card: (f, k) => (
      <g>
        <rect width={IMG_W} height={IMG_H} fill="url(#rk-vice)" />
        <Img href={LOGO.gta} x={350} y={240} h={330} ar={GTA_AR} f={f} at={k("GTA 6 came out.")} />
        <Block f={f} at={k("GTA 6 came out.") + 6} x={350} y={460} text="OUT NOW" size={50} />
      </g>
    ),
  },

  /* ------------------------------------------------ 10 biggest launch */
  { b: 10, cue: "Thirty-two and a half", label: "PRE-ORDERS", card: (f, k) => <Stat f={f} at={k("Thirty-two")} value={32.5} decimals={1} suffix="M" label="PRE-ORDERS" sub="MOST PRE-ORDERED GAME EVER" color={SUN} size={190} /> },
  { b: 10, cue: "Three point seven nine", label: "DAY ONE", card: (f, k) => <Stat f={f} at={k("Three point")} value={3.79} decimals={2} prefix="$" suffix="B" label="DAY ONE" sub="BIGGEST ENTERTAINMENT LAUNCH EVER" color={GREEN} size={190} /> },
  {
    b: 10,
    cue: "A ninety-nine",
    label: "METACRITIC",
    card: (f, k) => (
      <g>
        <Stat f={f} at={k("A ninety-nine")} value={99} label="METASCORE" color={GREEN} size={230} />
        <Block f={f} at={k("was a monster.")} x={350} y={470} text="SECRET PROTECTED. GAME = MONSTER" size={34} />
      </g>
    ),
  },
  { b: 10, cue: "But the very next day... someone", label: "ONE DAY AFTER LAUNCH", card: (f, k) => <Download f={f} at={k("full build")} /> },
  {
    b: 10,
    cue: "Within days,",
    label: "THE PC PROJECT",
    card: (f, k) => (
      <g>
        <Stat f={f} at={k("a hundred and eighty")} value={180000} label="DISCORD MEMBERS" color="#8e98ff" size={130} />
        <Tag f={f} at={k("running on PC.")} x={350} y={460} text="GTA 6 ON PC?" color={TEAL} size={30} />
      </g>
    ),
  },
  { b: 10, cue: "Take-Two hit it", label: "TAKE-TWO STRIKES BACK", card: (f, k) => <Forks f={f} at={k("Take-Two hit it")} wipeAt={k("wiped out")} /> },
  {
    b: 10,
    cue: "So after the hacker...",
    label: "AND STILL...",
    card: (f, k) => (
      <g>
        <Lines
          f={f}
          items={[
            { at: k("So after the hacker..."), text: "THE HACKER ✓", color: "#9aa3b5", size: 52 },
            { at: k("after the lockdown..."), text: "THE LOCKDOWN ✓", color: "#9aa3b5", size: 52 },
            { at: k("after firing"), text: "FIRING 34 ✓", color: "#9aa3b5", size: 52 },
            { at: k("still leaked."), text: "STILL LEAKED.", color: RED, size: 84 },
          ]}
        />
      </g>
    ),
  },

  /* ------------------------------------------------ 11 the vote */
  {
    b: 11,
    cue: "While the judge",
    label: "UK RECOGNITION BALLOT",
    card: (f, k) => (
      <g>
        <Ballot f={f} at={k("voted on whether")} />
        <Tag f={f} at={k("One thousand five hundred")} x={350} y={60} text="1,544 BALLOTS · 93% TURNOUT" size={26} fill />
      </g>
    ),
  },
  {
    b: 11,
    cue: "Three hundred and eighty-one",
    label: "THE RESULT · 26 NOV 2026",
    card: (f, k) => (
      <g>
        <Tally f={f} yesAt={k("Three hundred")} noAt={k("One thousand one hundred")} />
        <Stamp f={f} at={k("Seventy-five percent...")} x={350} y={160} text="75% NO" size={100} />
      </g>
    ),
  },
  {
    b: 11,
    cue: "Rockstar said the result",
    label: "ROCKSTAR GAMES",
    card: (f, k) => <Quote f={f} at={k("Rockstar said the result")} lines={["The result reflects", "our team's", "strong support..."]} who="ROCKSTAR · JENNIFER KOLBE" size={50} />,
  },
  { b: 11, cue: "But the union would", label: "THE UNION'S QUESTION", card: (f, k) => <Desk f={f} at={k("dare to vote yes?")} /> },

  /* ------------------------------------------------ 12 ending */
  {
    b: 12,
    cue: "So here's where it stands.",
    label: "THE HACKER",
    card: (f, k) => (
      <g>
        <Hotel f={f} stickAt={-100} phoneAt={-100} circleAt={-100} />
        <Stamp f={f} at={k("is free.")} x={350} y={260} text="FREE" size={100} color={SUN} />
      </g>
    ),
  },
  {
    b: 12,
    cue: "The game is out.",
    label: "THE GAME",
    card: (f, k) => (
      <g>
        <rect width={IMG_W} height={IMG_H} fill="url(#rk-vice)" />
        <Img href={LOGO.gta} x={350} y={220} h={300} ar={GTA_AR} />
        <Stamp f={f} at={k("The leaks didn't stop.")} x={350} y={430} text="STILL LEAKING" size={60} />
      </g>
    ),
  },
  {
    b: 12,
    cue: "And thirty-four people",
    label: "THE 34",
    card: (f, k) => (
      <g>
        <People f={f} n={34} at={-100} step={0} cols={9} />
        <rect width={IMG_W} height={IMG_H} fill="#000" opacity=".5" />
        <Block f={f} at={k("leakers...")} x={350} y={190} text="LEAKERS?" size={70} bg={R_YEL} />
        <Block f={f} at={k("victims")} x={350} y={320} text="OR UNION BUSTING?" size={60} bg={GREEN} r={2} />
      </g>
    ),
  },
];

export { ANTON, INK, lerp, ease };
