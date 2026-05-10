// components.jsx — shared UI atoms and chrome for ARKU LMS

const { useState, useEffect, useMemo } = React;

// ───────────────────────── Icons ─────────────────────────
// Stroke icons, 20px viewBox, 1.6 stroke. Pass size/color as props.
const Ico = ({ d, size = 18, fill = 'none', stroke = 'currentColor', sw = 1.6, style, children }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill={fill} stroke={stroke}
       strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={{ flex: '0 0 auto', ...style }}>
    {d ? <path d={d} /> : children}
  </svg>
);
const I = {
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
  pin:     (p) => <Ico {...p}><path d="M10 2v8M10 18v-3"/><path d="M5 7h10l-1 5H6L5 7z"/></Ico>,
  star:    (p) => <Ico {...p}><path d="M10 3l2.2 4.6 5 .7-3.6 3.5.9 5L10 14.4 5.5 16.8l.9-5L2.8 8.3l5-.7L10 3z"/></Ico>,
  flame:   (p) => <Ico {...p}><path d="M10 17a4.5 4.5 0 0 1-3-7.8c.5 2 1.5 2.5 1.5 2.5S8 9 11 5c0 3 3 4.5 3 7.5A4.5 4.5 0 0 1 10 17z"/></Ico>,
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
  ghost:   (p) => <Ico {...p}><circle cx="10" cy="10" r="7"/><path d="M7 9h.01M13 9h.01M7 13a3 3 0 0 1 6 0"/></Ico>,
  inbox:   (p) => <Ico {...p}><path d="M3 13l2-8a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1l2 8"/><path d="M3 13v3a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-3"/><path d="M3 13h4l1 2h4l1-2h4"/></Ico>,
  qr:      (p) => <Ico {...p}><rect x="3" y="3" width="5" height="5" rx="1"/><rect x="12" y="3" width="5" height="5" rx="1"/><rect x="3" y="12" width="5" height="5" rx="1"/><path d="M12 12h2v2M16 12v.01M12 16v.01M14 14v3M17 14v.01M17 17v.01"/></Ico>,
  sun:     (p) => <Ico {...p}><circle cx="10" cy="10" r="3.5"/><path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.5 4.5L6 6M14 14l1.5 1.5M4.5 15.5L6 14M14 6l1.5-1.5"/></Ico>,
  moon:    (p) => <Ico {...p}><path d="M16 12.5A6 6 0 1 1 7.5 4a5 5 0 0 0 8.5 8.5z"/></Ico>,
  trend:   (p) => <Ico {...p}><path d="M3 14l4-4 3 3 7-7"/><path d="M13 6h4v4"/></Ico>,
  burger:  (p) => <Ico {...p}><path d="M3 6h14M3 10h14M3 14h14"/></Ico>,
  film:    (p) => <Ico {...p}><rect x="3" y="4" width="14" height="12" rx="1"/><path d="M3 8h14M3 12h14M7 4v12M13 4v12"/></Ico>,
};

// ───────────────────────── Brand wordmark ─────────────────────────
const ARKULogo = ({ size = 22 }) => (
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

// ───────────────────────── Frame wrapper ─────────────────────────
const Frame = ({ w = 1280, h = 832, theme, density, pair, children, style }) => (
  <div className="frame" data-theme={theme} data-density={density} data-pair={pair}
       style={{ width: w, height: h, ...style }}>
    {children}
  </div>
);

// ───────────────────────── Desktop sidebar ─────────────────────────
const DesktopSidebar = ({ active = 'dash' }) => {
  const items = [
    { id: 'dash',  label: 'Dashboard',     icon: I.home },
    { id: 'mine',  label: 'My Courses',    icon: I.book },
    { id: 'cat',   label: 'Catalog',       icon: I.grid },
    { id: 'cal',   label: 'Calendar',      icon: I.cal },
    { id: 'att',   label: 'Attendance',    icon: I.checkc },
    { id: 'asg',   label: 'Assignments',   icon: I.doc },
    { id: 'gr',    label: 'Grades',        icon: I.award },
  ];
  const sec = [
    { id: 'msg', label: 'Messages', icon: I.msg, count: 3 },
    { id: 'not', label: 'Notifications', icon: I.bell, count: 5 },
    { id: 'set', label: 'Settings', icon: I.set },
  ];
  return (
    <aside style={{
      width: 232, flex: '0 0 232px',
      borderRight: '1px solid var(--rule)',
      background: 'var(--surface)',
      padding: 'var(--sp-5) var(--sp-3)',
      display: 'flex', flexDirection: 'column', gap: 'var(--sp-4)',
    }}>
      <div style={{ padding: '0 8px 4px' }}>
        <ARKULogo size={20} />
        <div className="eyebrow" style={{ marginTop: 6, fontSize: 9.5 }}>Learning Portal · S26</div>
      </div>

      <div className="divider-soft" style={{ margin: '0 -12px' }} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <div className="eyebrow" style={{ padding: '0 12px 6px' }}>Study</div>
        {items.map(({ id, label, icon: Icon }) => (
          <div key={id} className={'nav-item' + (id === active ? ' active' : '')}>
            <Icon size={16} sw={1.5}/>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <div className="eyebrow" style={{ padding: '0 12px 6px' }}>Account</div>
        {sec.map(({ id, label, icon: Icon, count }) => (
          <div key={id} className={'nav-item' + (id === active ? ' active' : '')}>
            <Icon size={16} sw={1.5}/>
            <span>{label}</span>
            {count != null && (
              <span className="tag tag-terra" style={{ marginLeft: 'auto', height: 18, padding: '0 6px', fontSize: 10 }}>
                {count}
              </span>
            )}
          </div>
        ))}
      </div>

      <div style={{ marginTop: 'auto', borderTop: '1px solid var(--rule-2)', paddingTop: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 8px' }}>
          <div className="avatar">MN</div>
          <div style={{ minWidth: 0, lineHeight: 1.25 }}>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--on-bg)' }}>Maya Noor</div>
            <div style={{ fontSize: 11, color: 'var(--on-bg-3)' }}>BSc · Year 3</div>
          </div>
          <I.logout size={15} style={{ marginLeft: 'auto', color: 'var(--on-bg-3)' }}/>
        </div>
      </div>
    </aside>
  );
};

// ───────────────────────── Top bar (desktop) ─────────────────────────
const TopBar = ({ title, eyebrow, right, breadcrumb }) => (
  <header style={{
    height: 64, flex: '0 0 64px',
    padding: '0 var(--sp-6)',
    borderBottom: '1px solid var(--rule)',
    display: 'flex', alignItems: 'center', gap: 'var(--sp-4)',
    background: 'var(--surface)',
  }}>
    <div style={{ minWidth: 0 }}>
      {breadcrumb && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--on-bg-3)', fontSize: 11.5, marginBottom: 2 }}>
          {breadcrumb.map((b, i) => (
            <React.Fragment key={i}>
              {i > 0 && <I.chevR size={11} sw={1.4}/>}
              <span style={{ color: i === breadcrumb.length-1 ? 'var(--on-bg)' : 'var(--on-bg-3)', fontWeight: i === breadcrumb.length-1 ? 500 : 400 }}>{b}</span>
            </React.Fragment>
          ))}
        </div>
      )}
      {eyebrow && <div className="eyebrow" style={{ marginBottom: 2 }}>{eyebrow}</div>}
      {title && <div className="serif" style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.01em' }}>{title}</div>}
    </div>
    <div style={{ flex: 1 }} />
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ position: 'relative' }}>
        <I.search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--on-bg-3)' }}/>
        <input className="input" placeholder="Search courses, people…" style={{ width: 260, paddingLeft: 30 }} readOnly/>
        <span className="mono" style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', fontSize: 10, color: 'var(--on-bg-4)', border: '1px solid var(--rule)', borderRadius: 4, padding: '1px 5px' }}>⌘K</span>
      </div>
      <button className="btn btn-ghost" style={{ width: 36, padding: 0, position: 'relative' }}>
        <I.bell size={16}/>
        <span style={{ position: 'absolute', top: 6, right: 6, width: 7, height: 7, borderRadius: '50%', background: 'var(--terra)' }}/>
      </button>
      {right}
      <div className="avatar">MN</div>
    </div>
  </header>
);

// ───────────────────────── Mobile chrome ─────────────────────────
const MobileStatus = ({ time = '9:41', dark }) => (
  <div style={{
    height: 44, flex: '0 0 44px',
    padding: '0 22px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    fontSize: 14, fontWeight: 600, color: 'var(--on-bg)',
    fontFamily: 'ui-sans-serif, system-ui, sans-serif',
  }}>
    <span>{time}</span>
    <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
      <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="0.5"/><rect x="4.5" y="5" width="3" height="6" rx="0.5"/><rect x="9" y="2.5" width="3" height="8.5" rx="0.5"/><rect x="13.5" y="0" width="3" height="11" rx="0.5"/></svg>
      <svg width="16" height="11" viewBox="0 0 16 11" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M1 4 a8 8 0 0 1 14 0"/><path d="M3.5 6.5 a4.5 4.5 0 0 1 9 0"/><circle cx="8" cy="9" r="1" fill="currentColor"/></svg>
      <svg width="22" height="11" viewBox="0 0 22 11" fill="none" stroke="currentColor" strokeWidth="1"><rect x="0.5" y="0.5" width="18" height="10" rx="2.5"/><rect x="2" y="2" width="14" height="7" rx="1" fill="currentColor"/><rect x="19.5" y="3.5" width="1.5" height="4" rx="0.5" fill="currentColor"/></svg>
    </div>
  </div>
);

const MobileTabBar = ({ active = 'home' }) => {
  const items = [
    { id: 'home', label: 'Home',    icon: I.home },
    { id: 'my',   label: 'Courses', icon: I.book },
    { id: 'att',  label: 'Attend',  icon: I.checkc },
    { id: 'cal',  label: 'Calendar',icon: I.cal },
    { id: 'me',   label: 'Profile', icon: I.user },
  ];
  return (
    <nav style={{
      borderTop: '1px solid var(--rule)',
      background: 'var(--surface)',
      padding: '8px 8px 22px',
      display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 4,
    }}>
      {items.map(({ id, label, icon: Icon }) => {
        const on = id === active;
        return (
          <div key={id} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            padding: '6px 2px', borderRadius: 8,
            color: on ? 'var(--ink)' : 'var(--on-bg-3)',
          }}>
            <Icon size={18} sw={on ? 1.8 : 1.5}/>
            <span style={{ fontSize: 10, fontWeight: on ? 600 : 500 }}>{label}</span>
          </div>
        );
      })}
    </nav>
  );
};

const MobileHeader = ({ title, sub, leftIcon, rightIcons }) => (
  <header style={{
    padding: '8px 18px 14px',
    display: 'flex', alignItems: 'center', gap: 12,
    borderBottom: '1px solid var(--rule-2)',
    background: 'var(--surface)',
  }}>
    {leftIcon && <button style={{ background: 'transparent', border: 0, padding: 4, color: 'var(--on-bg)' }}>{leftIcon}</button>}
    <div style={{ flex: 1, minWidth: 0 }}>
      {sub && <div className="eyebrow" style={{ fontSize: 9 }}>{sub}</div>}
      <div className="serif" style={{ fontSize: 19, fontWeight: 600, letterSpacing: '-0.01em' }}>{title}</div>
    </div>
    {rightIcons}
  </header>
);

// ───────────────────────── Sparkline / minichart ─────────────────────────
const Spark = ({ data = [3,5,4,6,5,7,6,8,7,9], w = 120, h = 28, color = 'currentColor' }) => {
  const max = Math.max(...data), min = Math.min(...data), range = max - min || 1;
  const pts = data.map((v, i) => `${(i / (data.length-1)) * w},${h - ((v - min) / range) * (h-2) - 1}`).join(' ');
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: 'block' }}>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
};

// ───────────────────────── Donut ─────────────────────────
const Donut = ({ size = 120, value = 0.86, label, sub, color = 'var(--navy)', track = 'var(--rule)' }) => {
  const r = size/2 - 8, c = 2 * Math.PI * r;
  const off = c * (1 - value);
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={track} strokeWidth="6"/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="6"
                strokeLinecap="round" strokeDasharray={c} strokeDashoffset={off}/>
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center', gap: 1 }}>
        <div className="serif" style={{ fontSize: size*0.26, fontWeight: 600 }}>{label}</div>
        {sub && <div className="eyebrow" style={{ fontSize: 9 }}>{sub}</div>}
      </div>
    </div>
  );
};

// ───────────────────────── Bar chart ─────────────────────────
const Bars = ({ data, w = 280, h = 90, color = 'var(--navy)', label }) => {
  const max = Math.max(...data.map(d => d.v));
  const bw = (w - (data.length-1)*6) / data.length;
  return (
    <div>
      <svg width={w} height={h}>
        {data.map((d, i) => {
          const bh = (d.v / max) * (h - 18);
          return (
            <g key={i}>
              <rect x={i*(bw+6)} y={h - 18 - bh} width={bw} height={bh} rx={2} fill={d.dim ? 'var(--rule)' : color}/>
              <text x={i*(bw+6) + bw/2} y={h-4} textAnchor="middle" fontSize="9" fill="var(--on-bg-3)" fontFamily="var(--sans)">{d.l}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

Object.assign(window, { Frame, ARKULogo, DesktopSidebar, TopBar, MobileStatus, MobileTabBar, MobileHeader, I, Ico, Spark, Donut, Bars });
