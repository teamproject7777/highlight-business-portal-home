const base = { fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' };

const paths = {
  home: <><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /><path d="M10 21v-6h4v6" /></>,
  grid: <><rect x="3" y="3" width="7.5" height="7.5" rx="2.5" /><rect x="13.5" y="3" width="7.5" height="7.5" rx="2.5" /><rect x="3" y="13.5" width="7.5" height="7.5" rx="2.5" /><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2.5" /></>,
  ticket: <path d="M4 6h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4z" />,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="3" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 12h18" /></>,
  news: <><rect x="3" y="4" width="18" height="17" rx="3" /><path d="M3 9h18M8 2v4M16 2v4M8 14h5M8 17h3" /></>,
  people: <><circle cx="12" cy="8" r="3" /><circle cx="5" cy="10" r="2.2" /><circle cx="19" cy="10" r="2.2" /><path d="M7 20c0-3 2.2-5 5-5s5 2 5 5" /></>,
  report: <><path d="M6 3h9l4 4v14H6z" /><path d="M9 12h7M9 16h5" /></>,
  candidate: <><circle cx="10" cy="8" r="4" /><path d="M3 21c0-4 3-6.5 7-6.5" /><circle cx="17" cy="17" r="3" /><path d="m19.2 19.2 2 2" /></>,
  chat: <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M8 10h8M8 14h5" /></>,
  star: <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />,
  user: <><circle cx="12" cy="8" r="4" /><path d="M5 21c0-4 3-6.5 7-6.5s7 2.5 7 6.5" /></>,
  key: <><circle cx="15" cy="9" r="5" /><path d="m11.5 12.5-8 8M6 18l2 2M8.5 15.5l2 2" /></>,
  power: <><path d="M12 3v8" /><path d="M6.3 6.3a8 8 0 1 0 11.4 0" /></>,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  chevronLeft: <path d="m15 6-6 6 6 6" />,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  image: <><rect x="3" y="4" width="18" height="16" rx="3" /><circle cx="9" cy="10" r="2" /><path d="m21 16-5-5-9 9" /></>,
  comment: <path d="M4 4h16v12H9l-5 4z" />,
  share: <path d="M14 5l7 7-7 7v-4c-6 0-9 2-11 5 1-6 4-10 11-11z" />,
  plus: <path d="M12 5v14M5 12h14" />,
};

export default function Icon({ name, size = 24, width = 1.5, color, fill }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} stroke={color || 'currentColor'} strokeWidth={width} fill={fill || 'none'} aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export const Heart = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#b4441f" aria-hidden="true">
    <path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z" />
  </svg>
);

export const Bubble = ({ size = 10 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#2f5d9e" aria-hidden="true">
    <path d="M4 4h16v12H9l-5 4z" />
  </svg>
);

export const LogoMark = () => (
  <svg width="28" height="56" viewBox="0 0 34 44" aria-hidden="true">
    <g stroke="#1f1f1f" strokeWidth="2.2">
      <line x1="6" y1="2" x2="6" y2="42" /><line x1="13" y1="2" x2="13" y2="42" />
      <line x1="21" y1="8" x2="21" y2="42" /><line x1="28" y1="2" x2="28" y2="42" />
    </g>
  </svg>
);

export const WinWinLogo = () => (
  <span className="logo ww">
    <svg width="30" height="30" viewBox="0 0 30 30" stroke="#1f1f1f" strokeWidth="1.6" aria-hidden="true">
      <path d="M15 3v24M3 15h24M6.5 6.5l17 17M23.5 6.5l-17 17" />
    </svg>
  </span>
);
