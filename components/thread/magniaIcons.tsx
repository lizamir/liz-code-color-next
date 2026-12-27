const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export const MailIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" {...line}>
    <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
  </svg>
);

export const CheckIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" {...line}>
    <path d="M4 12.5 10 18 20 6.5" />
  </svg>
);
