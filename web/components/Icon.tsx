const paths = {
  arrow: "M4 12h16m-7-7 7 7-7 7",
  down: "m6 9 6 6 6-6",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-5 5-5 15 0 20 5-5 5-15 0-20Z",
  check: "m5 12 4 4L19 6",
  shield: "M12 2c3 2 6 3 9 3v6q0 7-9 11-9-4-9-11V5q4 0 9-3Zm-4 10 3 3 5-6",
  offline:
    "M2 2l20 20M9 5a17 17 0 0 1 13 3M2 8q1-1 3-1.6M5 12a11 11 0 0 1 4-2m5 0q3 .5 5 2M8.5 16q3.5-3 7 0M12 20h.01",
  export:
    "M14 2H5a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-2M8 8h4m-4 4h5m-5 4h3M14 2v6h6ZM15 13h7m-3-3 3 3-3 3",
  languages: "M2 5h12M8 2v3m3 0q-1 8-9 12m3-9q2 5 6 7m0 6 5-12h1l5 12m-9-4h7",
  mic: "M9 5a3 3 0 1 1 6 0v6a3 3 0 1 1-6 0ZM5 10v1a7 7 0 0 0 14 0v-1m-7 8v4m-4 0h8",
  scan: "M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3M3 16v3q0 2 2 2h3m8 0h3q2 0 2-2v-3M2 12h20M8 8h8m-8 8h5",
  chat: "M21 14a4 4 0 0 1-4 4H9l-6 4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4ZM8 9h8m-8 4h4",
  store: "M4 11v10h16V11M2 8l2-5h16l2 5q0 6-5 2-3 3-5 0-2 3-5 0-5 4-5-2Zm7 13v-6h6v6",
  calendar: "M3 6q0-2 2-2h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2ZM7 2v4m10-4v4M3 10h18m-13 5 3 3 5-5",
};

export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      className="shrink-0"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
