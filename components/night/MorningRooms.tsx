/* The rooms behind the windows at 08:00: one appointment business in each, drawn on a 200×220 board.
   Floors, tables and walls run past the board, so a wider window never shows an empty edge. */

const SKIN = { a: "#e9b690", b: "#a9694a", c: "#f1c8a5" };
const HAIR = { dark: "#33211c", red: "#7a3f22", black: "#17161c" };
const WHITE = "#fffdf7";
const YELLOW = "#ffc83d";
const COBALT = "#2b3fd6";
const CLAY = "#d9663f";
const GREEN = "#4f7a5a";
const INK = "#1c1a22";
const WOOD = "#8a5a3a";
const WOOD_LIGHT = "#a9734d";
const WOOD_RED = "#b9774c";

const Box = ({ x, y, w, h, c, r = 0 }: { x: number; y: number; w: number; h: number; c: string; r?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill={c} />
);
const Wall = ({ c }: { c: string }) => <Box x={-100} y={-60} w={400} h={300} c={c} />;
const Floor = ({ y, c }: { y: number; c: string }) => <Box x={-100} y={y} w={400} h={240 - y} c={c} />;
const Dot = ({ x, y, r, c }: { x: number; y: number; r: number; c: string }) => <circle cx={x} cy={y} r={r} fill={c} />;
const Shape = ({ d, c }: { d: string; c: string }) => <path d={d} fill={c} />;
const Line = ({ d, c, w = 13 }: { d: string; c: string; w?: number }) => (
  <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
);

type Cut = "bun" | "long" | "short";
const hairPath = (cut: Cut, x: number, y: number) =>
  ({
    bun: `M${x - 17} ${y + 1}a17 18 0 0 1 34 0c-4-7-9-10-17-10s-13 3-17 10z`,
    long: `M${x - 18} ${y + 26}V${y - 1}a18 19 0 0 1 36 0v27h-7V${y - 2}q-12-1-17-7-2 6-5 7v28z`,
    short: `M${x - 17} ${y + 2}a17 18 0 0 1 34 0l-4 1-3-7q-12 1-18-4l-5 10z`,
  })[cut];

/** A head with a face that looks at the work: `look` moves the eyes. */
function Head({
  x,
  y,
  cut,
  hair,
  skin,
  look = 0,
}: {
  x: number;
  y: number;
  cut: Cut;
  hair: string;
  skin: string;
  look?: number;
}) {
  const f = x + look;
  return (
    <>
      <Dot x={x} y={y} r={15} c={skin} />
      <Dot x={f - 4.5} y={y + 1} r={1.5} c={INK} />
      <Dot x={f + 5} y={y + 1} r={1.5} c={INK} />
      <Line d={`M${f - 3} ${y + 7}q3 3 6 0`} c={INK} w={1.6} />
      {cut === "bun" && <Dot x={x + 3} y={y - 21} r={8} c={hair} />}
      <Shape d={hairPath(cut, x, y)} c={hair} />
    </>
  );
}

function Person({
  x,
  y,
  cut,
  hair,
  skin,
  shirt,
  apron,
  look,
}: {
  x: number;
  y: number;
  cut: Cut;
  hair: string;
  skin: string;
  shirt: string;
  apron?: string;
  look?: number;
}) {
  return (
    <>
      {cut === "long" && <Shape d={`M${x - 18} ${y}h36v32h-36z`} c={hair} />}
      <Box x={x - 6} y={y + 8} w={12} h={20} c={skin} r={5} />
      <Shape d={`M${x - 28} ${y + 170}V${y + 48}q0-24 24-24h8q24 0 24 24v122z`} c={shirt} />
      {apron && (
        <>
          <Shape d={`M${x - 17} ${y + 130}V${y + 50}h34v80z`} c={apron} />
          <Line d={`M${x - 15} ${y + 50}V${y + 27}M${x + 15} ${y + 50}V${y + 27}`} c={apron} w={4} />
        </>
      )}
      <Head x={x} y={y} cut={cut} hair={hair} skin={skin} look={look} />
    </>
  );
}

/** An arm and its hand. `busy` arms move a little, as if working. */
const Arm = ({
  d,
  c,
  x,
  y,
  skin,
  busy,
}: {
  d: string;
  c: string;
  x: number;
  y: number;
  skin: string;
  busy?: boolean;
}) => (
  <g className={busy ? "busy" : undefined}>
    <Line d={d} c={c} />
    <Dot x={x} y={y} r={6.5} c={skin} />
  </g>
);

const Plant = ({ x, y }: { x: number; y: number }) => (
  <>
    <Shape
      d={`M${x} ${y}c-3-18-16-20-19-34 13 2 18 12 20 22 0-18 1-28 9-37 6 14-1 27-6 38 4-9 10-14 18-13-2 12-11 16-19 24z`}
      c={GREEN}
    />
    <Shape d={`M${x - 13} ${y - 2}h28l-4 22h-20z`} c={CLAY} />
  </>
);

export const ROOMS = {
  salon: (
    <>
      <Wall c="#f6d9bd" />
      <Box x={18} y={40} w={54} h={92} c={WHITE} r={27} />
      <Box x={23} y={45} w={44} h={82} c="#dfe6ea" r={22} />
      <Floor y={186} c="#d9a679" />
      <Person x={146} y={62} cut="bun" hair={HAIR.dark} skin={SKIN.a} shirt={INK} look={-4} />

      <Person x={84} y={106} cut="long" hair={HAIR.red} skin={SKIN.c} shirt={WHITE} look={-1} />
      <Shape d="M46 240v-74q0-30 38-30t38 30v74z" c={YELLOW} />
      <g className="busy">
        <Line d="M126 102L112 110" c={INK} />
        <Dot x={110} y={110} r={6.5} c={SKIN.a} />
        <Line d="M107 106L97 98M107 112L96 114" c="#6d7080" w={3} />
      </g>
    </>
  ),
  phone: (
    <>
      <Wall c="#f3e7d3" />
      <Box x={18} y={36} w={84} h={66} c={WHITE} r={5} />
      <Box x={18} y={36} w={84} h={14} c={COBALT} r={5} />
      {Array.from({ length: 8 }, (_, i) => (
        <Box
          key={i}
          x={26 + (i % 4) * 18}
          y={58 + Math.floor(i / 4) * 18}
          w={13}
          h={12}
          c={i % 3 === 1 ? YELLOW : "#cfd5f5"}
          r={3}
        />
      ))}
      <Person x={138} y={88} cut="short" hair={HAIR.black} skin={SKIN.b} shirt={CLAY} look={-3} />
      <g className="busy">
        <Line d="M162 130L176 152L158 108" c={CLAY} />
        <Dot x={157} y={103} r={6.5} c={SKIN.b} />
        <Box x={151} y={84} w={7} h={22} c={INK} r={3} />
      </g>
      <Floor y={182} c={WOOD_RED} />
      <Plant x={40} y={164} />
    </>
  ),
  cafe: (
    <>
      <Wall c="#dfe5d6" />
      <Box x={14} y={58} w={86} h={6} c={WOOD} />
      {[WHITE, CLAY, YELLOW, WHITE].map((c, i) => (
        <Box key={i} x={20 + i * 20} y={42} w={13} h={16} c={c} r={3} />
      ))}
      <Line d="M156 -60V34" c={INK} w={2.5} />
      <Shape d="M136 50a20 18 0 0 1 40 0z" c={YELLOW} />
      <Person x={122} y={94} cut="short" hair={HAIR.red} skin={SKIN.a} shirt={WHITE} apron={GREEN} look={-3} />
      <Arm d="M100 136L86 152L78 158" c={WHITE} x={76} y={158} skin={SKIN.a} busy />
      <Floor y={176} c={WOOD} />
      <Box x={-100} y={170} w={400} h={9} c={WOOD_LIGHT} />
      <Box x={56} y={150} w={20} h={20} c={WHITE} r={4} />
      <Line d="M76 156q9 0 0 9" c={WHITE} w={3} />
      <g className="steam">
        <Line d="M62 142q-5-6 0-12t0-12M71 142q-5-6 0-12t0-12" c="#ffffffcc" w={3} />
      </g>
    </>
  ),
  pilates: (
    <>
      <Wall c="#f4d2c4" />
      <Dot x={148} y={52} r={24} c="#fbeee4" />
      <Floor y={184} c="#cf8f78" />
      <Box x={24} y={180} w={152} h={8} c={COBALT} r={4} />
      <Line d="M66 174L58 128" c={CLAY} w={22} />
      <Line d="M66 176H118" c={INK} w={17} />
      <Line d="M118 176L160 140L172 92" c={INK} />
      <g className="busy">
        <Line d="M56 118L96 88" c={CLAY} w={11} />
        <Dot x={100} y={85} r={6.5} c={SKIN.c} />
      </g>
      <Head x={54} y={94} cut="bun" hair={HAIR.dark} skin={SKIN.c} look={4} />
    </>
  ),
  hands: (
    <>
      <Wall c="#efe3dc" />
      <Box x={24} y={30} w={44} h={34} c={WHITE} r={4} />
      <Dot x={46} y={47} r={10} c={CLAY} />
      <Person x={46} y={94} cut="long" hair={HAIR.black} skin={SKIN.c} shirt={YELLOW} look={4} />
      <Person x={152} y={96} cut="bun" hair={HAIR.red} skin={SKIN.b} shirt={WHITE} look={-4} />
      <Line d="M98 170V112L116 96" c={INK} w={3.5} />
      <Shape d="M106 104l18-16 9 14z" c={INK} />
      <Arm d="M70 142L82 160L94 164" c={YELLOW} x={96} y={164} skin={SKIN.c} />
      <Arm d="M130 142L118 160L108 164" c={WHITE} x={106} y={164} skin={SKIN.b} busy />
      <Floor y={170} c={WOOD_RED} />
      <Box x={-100} y={170} w={400} h={10} c="#c98f68" />
    </>
  ),
  groomer: (
    <>
      <Wall c="#dbe7ea" />
      <Box x={20} y={50} w={60} h={6} c={WOOD} />
      {[CLAY, YELLOW, WHITE].map((c, i) => (
        <Box key={i} x={26 + i * 17} y={34} w={11} h={16} c={c} r={3} />
      ))}
      <Person x={142} y={74} cut="long" hair={HAIR.dark} skin={SKIN.b} shirt={WHITE} apron={CLAY} look={-4} />
      <Box x={-100} y={176} w={400} h={10} c={WOOD_LIGHT} />
      <Box x={18} y={186} w={12} h={54} c={WOOD} />
      <Box x={170} y={186} w={12} h={54} c={WOOD} />
      <Shape d="M44 176v-30q0-22 26-22h26q14 0 14 20v32h-12v-20h-38v20z" c="#f7efe2" />
      <Dot x={52} y={112} r={17} c="#f7efe2" />
      <Shape d="M62 102q14 0 12 22-11 2-15-12z" c="#d9b48c" />
      <Dot x={48} y={109} r={2.4} c={INK} />
      <Dot x={36} y={114} r={3.4} c={INK} />
      <g className="tail">
        <Line d="M108 134q14-6 12-18" c="#f7efe2" w={8} />
      </g>
      <Arm d="M118 118L104 128L94 124" c={WHITE} x={92} y={122} skin={SKIN.b} busy />
      <Box x={80} y={116} w={12} h={8} c={COBALT} r={2} />
    </>
  ),
  florist: (
    <>
      <Wall c="#f7d7cf" />
      <Line d="M-80 44H280" c={WOOD} w={5} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Line d={`M${40 + i * 40} 44v${14 + (i % 2) * 8}`} c={GREEN} w={3} />
          <Dot x={40 + i * 40} y={64 + (i % 2) * 8} r={9} c={[YELLOW, WHITE, CLAY, YELLOW][i]} />
        </g>
      ))}
      <Person x={70} y={104} cut="bun" hair={HAIR.red} skin={SKIN.c} shirt={GREEN} look={4} />
      <Floor y={178} c={WOOD_RED} />
      <Shape d="M128 178l8-34h28l8 34z" c={COBALT} />
      {(
        [
          [-18, -26, CLAY],
          [0, -40, YELLOW],
          [18, -26, WHITE],
          [-9, -10, YELLOW],
          [11, -8, CLAY],
        ] as const
      ).map(([a, b, c]) => (
        <g key={a}>
          <Line d={`M150 146L${150 + a} ${136 + b}`} c={GREEN} w={3} />
          <Dot x={150 + a} y={132 + b} r={10} c={c} />
        </g>
      ))}
      <Arm d="M94 146L110 158L122 144" c={GREEN} x={124} y={140} skin={SKIN.c} busy />
    </>
  ),
  laptop: (
    <>
      <Wall c="#f8e3b6" />
      <Box x={22} y={38} w={46} h={58} c={WHITE} r={4} />
      <Shape d="M28 90l14-22 10 12 6-8 6 18z" c={CLAY} />
      <Person x={112} y={94} cut="long" hair={HAIR.red} skin={SKIN.a} shirt={COBALT} />
      <Floor y={176} c={WOOD} />
      <Box x={-100} y={176} w={400} h={10} c={WOOD_LIGHT} />
      <Arm d="M88 136L78 158L92 170" c={COBALT} x={95} y={169} skin={SKIN.a} />
      <Arm d="M136 136L146 158L134 170" c={COBALT} x={130} y={169} skin={SKIN.a} busy />
      <Shape d="M82 176l-6-40h64l6 40z" c="#d8d5d2" />
      <Dot x={111} y={156} r={4} c={WHITE} />
      <Plant x={178} y={156} />
    </>
  ),
  photographer: (
    <>
      <Wall c="#e8dcd2" />
      <Shape d="M-100 -60H92V176H-100z" c="#e58a58" />
      <Floor y={186} c="#cbb39c" />
      <Shape d="M34 100q24-14 48 0l6 140H28z" c={WHITE} />
      <Person x={58} y={92} cut="long" hair={HAIR.black} skin={SKIN.b} shirt={YELLOW} look={4} />
      <Person x={164} y={90} cut="short" hair={HAIR.dark} skin={SKIN.a} shirt={INK} look={-4} />
      <Line d="M126 132L108 220M126 132L144 220M126 132V220" c="#4a454d" w={4} />
      <Box x={110} y={106} w={34} h={24} c={INK} r={4} />
      <Dot x={109} y={118} r={9} c="#4a454d" />
      <Arm d="M144 138L152 130L148 124" c={INK} x={146} y={121} skin={SKIN.a} busy />
    </>
  ),
  piano: (
    <>
      <Wall c="#dfe5d6" />
      <Box x={120} y={34} w={50} h={36} c={WHITE} r={4} />
      <Line d="M134 60V46l18-4v14" c={INK} w={3} />
      <Dot x={130} y={60} r={4.5} c={INK} />
      <Dot x={148} y={56} r={4.5} c={INK} />
      <Person x={132} y={98} cut="bun" hair={HAIR.black} skin={SKIN.a} shirt={CLAY} look={-4} />
      <Person x={78} y={122} cut="short" hair={HAIR.red} skin={SKIN.c} shirt={YELLOW} look={-4} />
      <Box x={-100} y={120} w={128} h={120} c={INK} />
      <Box x={-100} y={164} w={148} h={8} c={WHITE} />
      <Box x={-100} y={172} w={150} h={14} c={INK} />
      <Arm d="M66 160L54 168L46 162" c={YELLOW} x={42} y={160} skin={SKIN.c} busy />
    </>
  ),
  curtains: (
    <>
      <Wall c="#fbe3bd" />
      <Shape d="M-100 -60H66Q58 110 14 240H-100zM300 -60H134q8 170 52 300h114z" c="#fff6e6" />
      <Floor y={206} c={WOOD_LIGHT} />
      <Plant x={100} y={188} />
    </>
  ),
  drapes: (
    <>
      <Wall c="#dfe5d6" />
      <Line d="M100 -60V52" c={INK} w={3} />
      <Shape d="M70 78q4-28 30-28t30 28z" c={YELLOW} />
      <Shape d="M-100 -60H52Q48 110 26 240H-100zM300 -60H148q4 170 26 300h126z" c={CLAY} />
      <Line d="M30 -60Q28 90 6 240M172 -60Q174 90 196 240" c="#b9532f" w={3} />
      <Floor y={206} c={WOOD_LIGHT} />
      <Box x={78} y={186} w={44} h={8} c={WHITE} r={2} />
      <Box x={82} y={194} w={38} h={12} c={GREEN} r={2} />
    </>
  ),
  optician: (
    <>
      <Wall c="#f3dcc0" />
      <Box x={22} y={34} w={66} h={92} c={WHITE} r={4} />
      <Box x={43} y={46} w={24} h={16} c={INK} />
      <Box x={38} y={72} w={13} h={10} c={INK} />
      <Box x={59} y={72} w={13} h={10} c={INK} />
      <Box x={35} y={92} w={9} h={7} c={INK} />
      <Box x={51} y={92} w={9} h={7} c={INK} />
      <Box x={67} y={92} w={9} h={7} c={INK} />
      <Box x={34} y={109} w={42} h={4} c={CLAY} />
      <Person x={138} y={92} cut="short" hair={HAIR.dark} skin={SKIN.b} shirt={WHITE} look={-4} />
      <g fill="none" stroke={INK} strokeWidth={2.4}>
        <circle cx={129.5} cy={93} r={5.6} />
        <circle cx={141.5} cy={93} r={5.6} />
        <path d="M147 92l6-2" />
      </g>
      <Arm d="M118 138L100 134L88 116" c="#efe6d6" x={84} y={110} skin={SKIN.b} busy />
      <Floor y={190} c={WOOD_RED} />
    </>
  ),
  // the cat that sat in a lit window all night is still there
  cat: (
    <>
      <Wall c="#fbe3bd" />
      <Shape d="M-100 -60H56Q46 100 4 240H-100zM300 -60H144q10 160 52 300h104z" c="#fff6e6" />
      <Floor y={196} c={WOOD_LIGHT} />
      <g className="tail">
        <Line d="M128 188q26-4 18-32" c={INK} w={9} />
      </g>
      <Shape d="M66 197c-5-42 6-56 18-64-6-8-8-20-6-35l13 11h16l13-11c2 17 0 28-7 36 13 12 17 33 15 63z" c={INK} />
      <Dot x={93} y={120} r={2.6} c={YELLOW} />
      <Dot x={106} y={120} r={2.6} c={YELLOW} />
    </>
  ),
  blinds: (
    <>
      <Wall c="#f9d9a8" />
      {Array.from({ length: 9 }, (_, j) => (
        <Box key={j} x={-100} y={-14 + j * 17} w={400} h={12} c="#fff6e6" />
      ))}
      <Line d="M168 -20V160" c="#d9b48c" w={2.5} />
    </>
  ),
};
export type RoomName = keyof typeof ROOMS;
