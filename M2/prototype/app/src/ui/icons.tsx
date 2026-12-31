// Inline SVG icons from the approved preview. Decorative: meaning always comes with visible text.
const paths = {
  book: <><rect x="4" y="5" width="16" height="15" rx="3" /><path d="M4 10h16M8 3v4M16 3v4M12 13v4M10 15h4" /></>,
  calendar: <><rect x="4" y="5" width="16" height="15" rx="3" /><path d="M4 10h16M8 3v4M16 3v4" /></>,
  mark: <><rect x="4" y="5" width="16" height="15" rx="3" /><path d="M4 10h16M9 14.5l2 2 4-4" /></>,
  list: <path d="M9 7h11M9 12h11M9 17h11M4.5 7h.01M4.5 12h.01M4.5 17h.01" />,
  bell: <path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4" />,
  help: <><circle cx="12" cy="12" r="8.5" /><path d="M9.8 9.6a2.3 2.3 0 1 1 3.4 2c-.8.5-1.2 1-1.2 1.9M12 16.6h.01" /></>,
  user: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c0-4 3-6.5 7-6.5s7 2.5 7 6.5" /></>,
  users: <><circle cx="9" cy="8.5" r="3" /><path d="M3.5 19c0-3.4 2.4-5.5 5.5-5.5s5.5 2.1 5.5 5.5M15.5 5.8a3 3 0 0 1 0 5.4M17.5 14c2 .7 3 2.4 3 5" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3.5 2" /></>,
  heart: <path d="M12 20s-7-4.4-7-9.6a4 4 0 0 1 7-2.6 4 4 0 0 1 7 2.6C19 15.6 12 20 12 20z" />,
  stethoscope: <path d="M6 4v5a4 4 0 0 0 8 0V4M10 13v2a4 4 0 0 0 8 0v-1.5M18 11.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM5 4h2M13 4h2" />,
  syringe: <path d="M15 4l5 5M17.5 6.5l-9 9M10 6l8 8M8.5 15.5L5 19M6 11l7 7" />,
  chat: <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5z" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  print: <path d="M7 9V4h10v5M7 17H5a1.5 1.5 0 0 1-1.5-1.5v-5A1.5 1.5 0 0 1 5 9h14a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 19 17h-2M7 14h10v6H7z" />,
  logout: <path d="M10 5H6.5A1.5 1.5 0 0 0 5 6.5v11A1.5 1.5 0 0 0 6.5 19H10M14 8l4 4-4 4M18 12H9" />,
  globe: <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.4 2.4 3.4 5.2 3.4 8.5s-1 6.1-3.4 8.5c-2.4-2.4-3.4-5.2-3.4-8.5s1-6.1 3.4-8.5z" /></>,
  warning: <path d="M12 4l8.5 15h-17zM12 10v4M12 16.6h.01" />,
  phone: <path d="M7 4h3l1.5 4-2 1.5a10 10 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A14 14 0 0 1 5 6a2 2 0 0 1 2-2z" />,
  undo: <path d="M9 7L4.5 11.5 9 16M5 11.5h9a5 5 0 0 1 0 10h-2" />,
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name }: { name: IconName }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>;
}

/** The drag handle on the visit tile. */
export function Grip() {
  return (
    <svg className="grip" viewBox="0 0 12 16" aria-hidden="true">
      <circle cx="3" cy="2.5" r="1.6" /><circle cx="9" cy="2.5" r="1.6" />
      <circle cx="3" cy="8" r="1.6" /><circle cx="9" cy="8" r="1.6" />
      <circle cx="3" cy="13.5" r="1.6" /><circle cx="9" cy="13.5" r="1.6" />
    </svg>
  );
}
