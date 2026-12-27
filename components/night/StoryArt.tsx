/** The drawn things of the story. Three colors: ink, cream and yellow (app/styles/motion/story.css sets them). */

/** What stands in each room, and it belongs to its conversation: a bedside, a parked car, a bathroom shelf. */
const ROOMS = [
  <g key="bed">
    <path d="M34 118h44l-6-7H40z M53 62h6v50h-6z" />
    <path className="lit" d="M36 20h40l16 44H20z" />
    <circle cx="124" cy="90" r="25" />
    <circle className="pale" cx="124" cy="90" r="18" />
    <path d="M122 78h4v14h-4z M112 89h14v4h-14z M108 112l-7 6h9z M140 112l7 6h-9z M103 66l10-8 5 7-9 7z M145 66l-10-8-5 7 9 7z" />
    <path d="M168 104h62v14h-62z" />
    <path className="lit" d="M174 92h50v12h-50z" />
  </g>,
  <g key="car">
    <path d="M20 96c0-14 8-19 26-21l24-26c4-4 8-6 14-6h42c8 0 13 3 18 9l18 22c14 2 20 8 20 22v8H20z" />
    <path className="pale" d="M70 73l17-19h16v19z M111 54h15c4 0 7 1 9 4l12 15h-36z" />
    <path className="lit" d="M20 84h13v9H20z" />
    <circle cx="56" cy="103" r="15" />
    <circle cx="142" cy="103" r="15" />
    <circle className="pale" cx="56" cy="103" r="6" />
    <circle className="pale" cx="142" cy="103" r="6" />
    <path d="M209 44h5v74h-5z M190 6h43v40h-43z" />
    <text className="lit" x="211.500" y="33" textAnchor="middle" fontSize="22" fontWeight="900">
      P
    </text>
  </g>,
  <g key="shelf">
    <path d="M22 74h50v44H22z" />
    <path className="lit" d="M18 58h58v16H18z" />
    <path d="M96 62h38v56H96z M111 44h8v18h-8z M100 38h26v7h-26z" />
    <path className="pale" d="M102 78h26v22h-26z" />
    <path className="lit" d="M168 88h46l-7 30h-32z" />
    <path d="M189 88c-3-26-14-38-31-44 0 22 9 38 31 44z M192 88c-4-34 0-54 12-70 9 24 6 50-12 70z M194 88c2-18 12-30 32-33-1 19-11 31-32 33z" />
  </g>,
];

export function RoomArt({ n }: { n: number }) {
  return (
    <svg className="story-art" viewBox="0 0 240 120" aria-hidden="true">
      {ROOMS[n]}
      <path d="M0 116h240v4H0z" />
    </svg>
  );
}

/** Water heaters and an aerial, as on any roof here. */
export function Roof() {
  return (
    <svg className="story-roof" viewBox="0 0 600 70" aria-hidden="true">
      <path d="M0 60h600v10H0z" />
      <path d="M70 18h74a11 11 0 0 1 0 22H70a11 11 0 0 1 0-22z M80 40h5v20h-5z M128 40h5v20h-5z M150 60l34-34 5 4-28 30z" />
      <path d="M250 18h74a11 11 0 0 1 0 22h-74a11 11 0 0 1 0-22z M260 40h5v20h-5z M308 40h5v20h-5z M330 60l34-34 5 4-28 30z" />
      <path d="M500 0h4v60h-4z M478 10h48v3h-48z M484 20h36v3h-36z M490 30h24v3h-24z" />
    </svg>
  );
}
