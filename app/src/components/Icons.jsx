const Ico = ({ d, size = 18, fill = 'none', stroke = 'currentColor', sw = 1.6, style, children }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill={fill} stroke={stroke}
       strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={{ flex: '0 0 auto', ...style }}>
    {d ? <path d={d} /> : children}
  </svg>
);

export const I = {
  home:    (p) => <Ico {...p}><path d="M3 9l7-5 7 5v7a1 1 0 0 1-1 1h-3v-5h-6v5H4a1 1 0 0 1-1-1V9z"/></Ico>,
  book:    (p) => <Ico {...p}><path d="M4 4h8a3 3 0 0 1 3 3v9H7a3 3 0 0 1-3-3V4z"/><path d="M15 7v9"/><path d="M4 14a2 2 0 0 1 2-2h9"/></Ico>,
  grid:    (p) => <Ico {...p}><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="11" y="3" width="6" height="6" rx="1"/><rect x="3" y="11" width="6" height="6" rx="1"/><rect x="11" y="11" width="6" height="6" rx="1"/></Ico>,
  cal:     (p) => <Ico {...p}><rect x="3" y="4" width="14" height="13" rx="2"/><path d="M3 8h14"/><path d="M7 2v4M13 2v4"/></Ico>,
  check:   (p) => <Ico {...p}><path d="M4 10l4 4 8-8"/></Ico>,
  checkc:  (p) => <Ico {...p}><circle cx="10" cy="10" r="7"/><path d="M7 10l2 2 4-4"/></Ico>,
  x:       (p) => <Ico {...p}><path d="M5 5l10 10M15 5L5 15"/></Ico>,
  clock:   (p) => <Ico {...p}><circle cx="10" cy="10" r="7"/><path d="M10 6v4l3 2"/></Ico>,
  bell:    (p) => <Ico {...p}><path d="M5 14h10l-1.5-2v-3a3.5 3.5 0 0 0-7 0v3L5 14z"/><path d="M8.5 16.5a1.5 1.5 0 0 0 3 0"/></Ico>,
  user:    (p) => <Ico {...p}><circle cx="10" cy="7" r="3"/><path d="M4 17a6 6 0 0 1 12 0"/></Ico>,
  users:   (p) => <Ico {...p}><circle cx="8" cy="7" r="3"/><path d="M2 17a6 6 0 0 1 12 0"/><path d="M14 4.5a3 3 0 0 1 0 5.5"/><path d="M14.5 11a6 6 0 0 1 4.5 6"/></Ico>,
  search:  (p) => <Ico {...p}><circle cx="9" cy="9" r="5"/><path d="M13 13l4 4"/></Ico>,
  plus:    (p) => <Ico {...p}><path d="M10 4v12M4 10h12"/></Ico>,
  filter:  (p) => <Ico {...p}><path d="M3 5h14M5 10h10M8 15h4"/></Ico>,
  arr:     (p) => <Ico {...p}><path d="M5 10h10M11 6l4 4-4 4"/></Ico>,
  arrL:    (p) => <Ico {...p}><path d="M15 10H5M9 6l-4 4 4 4"/></Ico>,
  chev:    (p) => <Ico {...p}><path d="M6 8l4 4 4-4"/></Ico>,
  chevR:   (p) => <Ico {...p}><path d="M8 6l4 4-4 4"/></Ico>,
  doc:     (p) => <Ico {...p}><path d="M5 3h7l4 4v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M12 3v4h4"/></Ico>,
  award:   (p) => <Ico {...p}><circle cx="10" cy="8" r="5"/><path d="M7 12l-2 5 5-2 5 2-2-5"/></Ico>,
  set:     (p) => <Ico {...p}><circle cx="10" cy="10" r="2.5"/><path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.5 4.5l1.5 1.5M14 14l1.5 1.5M4.5 15.5L6 14M14 6l1.5-1.5"/></Ico>,
  star:    (p) => <Ico {...p}><path d="M10 3l2.2 4.6 5 .7-3.6 3.5.9 5L10 14.4 5.5 16.8l.9-5L2.8 8.3l5-.7L10 3z"/></Ico>,
  hash:    (p) => <Ico {...p}><path d="M7 3l-2 14M15 3l-2 14M3 8h14M3 13h14"/></Ico>,
  msg:     (p) => <Ico {...p}><path d="M3 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H8l-4 3v-3a2 2 0 0 1-1-2V5z"/></Ico>,
  eye:     (p) => <Ico {...p}><path d="M2 10s3-5 8-5 8 5 8 5-3 5-8 5-8-5-8-5z"/><circle cx="10" cy="10" r="2.5"/></Ico>,
  upload:  (p) => <Ico {...p}><path d="M10 14V4M6 8l4-4 4 4"/><path d="M3 14v2a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2"/></Ico>,
  alert:   (p) => <Ico {...p}><path d="M10 3l8 14H2L10 3z"/><path d="M10 8v4M10 14.5v.5"/></Ico>,
  more:    (p) => <Ico {...p}><circle cx="5" cy="10" r="1"/><circle cx="10" cy="10" r="1"/><circle cx="15" cy="10" r="1"/></Ico>,
  logout:  (p) => <Ico {...p}><path d="M9 4H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h4"/><path d="M13 7l3 3-3 3M16 10H8"/></Ico>,
  loc:     (p) => <Ico {...p}><path d="M10 17s5-5 5-9a5 5 0 0 0-10 0c0 4 5 9 5 9z"/><circle cx="10" cy="8" r="2"/></Ico>,
  link:    (p) => <Ico {...p}><path d="M8 12a3 3 0 0 0 4 0l3-3a3 3 0 0 0-4-4l-1 1"/><path d="M12 8a3 3 0 0 0-4 0l-3 3a3 3 0 0 0 4 4l1-1"/></Ico>,
  download:(p) => <Ico {...p}><path d="M10 4v10M6 10l4 4 4-4"/><path d="M3 14v2a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2"/></Ico>,
  play:    (p) => <Ico {...p}><path d="M6 4l10 6-10 6V4z"/></Ico>,
  trend:   (p) => <Ico {...p}><path d="M3 14l4-4 3 3 7-7"/><path d="M13 6h4v4"/></Ico>,
  burger:  (p) => <Ico {...p}><path d="M3 6h14M3 10h14M3 14h14"/></Ico>,
  sun:     (p) => <Ico {...p}><circle cx="10" cy="10" r="3.5"/><path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.5 4.5L6 6M14 14l1.5 1.5M4.5 15.5L6 14M14 6l1.5-1.5"/></Ico>,
  inbox:   (p) => <Ico {...p}><path d="M3 13l2-8a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1l2 8"/><path d="M3 13v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3"/><path d="M3 13h4l1 2h4l1-2h4"/></Ico>,
};

export const ARKULogo = ({ size = 22 }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <svg width={size} height={size} viewBox="0 0 32 32" style={{ flex: '0 0 auto' }}>
      <circle cx="16" cy="16" r="15" fill="none" stroke="currentColor" strokeWidth="1"/>
      <path d="M10 22 L16 8 L22 22 M12.5 17 H19.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span className="serif" style={{ fontSize: size * 0.95, fontWeight: 600, letterSpacing: '-0.01em', fontStyle: 'italic' }}>
      <span style={{ color: 'var(--terra)' }}>AR</span><span>KU</span>
    </span>
  </div>
);
