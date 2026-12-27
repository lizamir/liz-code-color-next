/** Where a shop is in its construction: talked about, drawn on paper, built, open. */
export type ShopStage = 0 | 1 | 2 | 3;

const WINDOWS = [110, 200, 290, 380, 470];

/** Roughly how wide the text is, in Hebrew letters: M, W and emoji are much wider than the rest. */
const wide = (s: string) =>
  Array.from(s).reduce(
    (sum, c) => sum + (/\p{Extended_Pictographic}/u.test(c) ? 2.4 : /[MWmw]/.test(c) ? 1.8 : /[A-Z]/.test(c) ? 1.3 : 1),
    0,
  );

/** Any business name fits the sign: it gets smaller as it gets longer, and a long one takes two lines. */
function Sign({ text }: { text: string }) {
  const all = Array.from(text);
  const words = all.length > 40 ? `${all.slice(0, 39).join("")}…` : text;
  // the space nearest the middle
  const spaces = Array.from(words.matchAll(/ /g), (m) => m.index);
  const cut =
    words.length > 16 && spaces.sort((a, b) => Math.abs(a - words.length / 2) - Math.abs(b - words.length / 2))[0];
  const lines = cut ? [words.slice(0, cut), words.slice(cut + 1)] : [words];
  const size = Math.min(cut ? 25 : 34, 500 / Math.max(...lines.map(wide), 1));
  return (
    <text className="shop-name" textAnchor="middle" fontSize={size}>
      {lines.map((l, i) => (
        <tspan key={i} x="320" y={cut ? 270 + i * 26 : 287}>
          {l}
        </tspan>
      ))}
    </text>
  );
}

/**
 * A small business, drawn in the three colors of the story. It is built in front of the visitor as `stage` grows,
 * and in the closing the visitor's own business is written on its sign.
 */
export default function Shop({ stage, sign, className }: { stage: ShopStage; sign: string; className?: string }) {
  return (
    <svg className={`shop ${className ?? ""}`} data-stage={stage} viewBox="0 0 640 470" aria-hidden="true">
      {/* the talk: a question and an answer over an empty plot, where only a blank sign stands */}
      <g className="shop-talk">
        <path className="roof" d="M236 400h8v52h-8z M396 400h8v52h-8z" />
        <rect className="board" x="200" y="350" width="240" height="62" rx="8" />
        <g transform="matrix(1.35 0 0 1.35 -106 -152)">
          <path
            className="line"
            d="M352 120h150a22 22 0 0 1 22 22v44a22 22 0 0 1-22 22h-4l2 26-34-26H352a22 22 0 0 1-22-22v-44a22 22 0 0 1 22-22z"
          />
          <path className="ink" d="M362 146h126v9H362z M402 170h86v9h-86z" />
          <path
            className="lit"
            d="M130 232h142a22 22 0 0 1 22 22v44a22 22 0 0 1-22 22H176l-34 26 2-26h-14a22 22 0 0 1-22-22v-44a22 22 0 0 1 22-22z"
          />
          <path className="dark" d="M142 258h118v9H142z M142 282h72v9h-72z" />
        </g>
      </g>
      {/* the plan: the same shop in a dashed line, with its measures */}
      <g className="shop-plan">
        <path d="M70 70h500v380H70z M70 220h500 M50 250h540v60H50z" />
        {WINDOWS.map((x) => (
          <path key={x} d={`M${x - 10} 100h70v90h-70z`} />
        ))}
        <path d="M100 330h270v90H100z M430 330h96v120h-96z M70 44h500 M70 34v20 M570 34v20 M30 70v380 M20 70h20 M20 450h20" />
      </g>
      {/* the building goes up from the ground */}
      <g className="shop-built">
        <path className="wall" d="M70 70h500v380H70z" />
        <path
          className="roof"
          d="M58 58h524v14H58z M130 18h74a11 11 0 0 1 0 22h-74a11 11 0 0 1 0-22z M140 38h5v22h-5z M188 38h5v22h-5z M212 60l30-34 5 4-26 30z M480 0h4v60h-4z M460 10h44v3h-44z M466 20h32v3h-32z"
        />
        {WINDOWS.map((x, i) => (
          <rect
            key={x}
            className="pane"
            style={{ ["--i" as string]: i }}
            x={x - 10}
            y="100"
            width="70"
            height="90"
            rx="5"
          />
        ))}
        <rect className="pane" style={{ ["--i" as string]: 5 }} x="100" y="334" width="270" height="90" rx="5" />
        <rect className="pane" style={{ ["--i" as string]: 6 }} x="430" y="334" width="96" height="116" rx="5" />
        <circle className="roof" cx="446" cy="396" r="5" />
        {/* what stands in the shop window */}
        <path
          className="dark"
          d="M130 424v-26h50v26z M206 424v-44h30v44z M212 380v-14h18v14z M268 398h66l-8 26h-50z M299 398c-3-22-13-30-26-34 0 18 8 28 26 34z M303 398c-2-26 2-38 12-46 6 18 3 34-12 46z"
        />
        <rect className="board" x="150" y="244" width="340" height="62" rx="10" />
        <Sign text={sign} />
        <g className="awning">
          {Array.from({ length: 18 }, (_, i) => (
            <path key={i} data-odd={i % 2 ? "" : undefined} d={`M${50 + i * 30} 310h30v14a15 13 0 0 1-30 0z`} />
          ))}
        </g>
      </g>
      <path className="ground" d="M0 450h640v5H0z" />
    </svg>
  );
}
