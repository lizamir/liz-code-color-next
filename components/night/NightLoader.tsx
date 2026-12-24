/** The branded loader: the logo's slot lights up while the first paint settles. Pure CSS (motion/night.css). */
export default function NightLoader() {
  return (
    <div
      className="night-loader pointer-events-none fixed inset-0 z-500 grid place-items-center bg-dusk"
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40" width="96" height="96">
        <rect width="40" height="40" rx="11" fill="#f3f1ea" />
        <path
          d="M13 9v22h12"
          fill="none"
          stroke="#0e1124"
          strokeWidth="4.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="27" y="26.4" width="6.4" height="9.2" rx="1.6" />
      </svg>
    </div>
  );
}
