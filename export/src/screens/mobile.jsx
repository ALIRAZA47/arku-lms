// mobile.jsx — Mobile mockups (375x812)

const PhoneFrame = ({ w = 375, h = 812, theme, density, pair, children }) => (
  <div style={{
    width: w, height: h,
    borderRadius: 44,
    padding: 8,
    background: theme === 'dark' ? '#0a0907' : '#1c1a14',
    boxShadow: '0 24px 60px rgba(41,38,27,.18), 0 6px 12px rgba(41,38,27,.08), inset 0 0 0 1.5px rgba(255,255,255,.06)',
    position: 'relative',
  }}>
    <div className="frame" data-theme={theme} data-density={density} data-pair={pair} style={{
      width: '100%', height: '100%',
      borderRadius: 36,
      overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Notch */}
      <div style={{
        position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)',
        width: 110, height: 32, borderRadius: 999,
        background: '#000',
        zIndex: 100,
      }}/>
      {children}
    </div>
  </div>
);

const MobileLogin = ({ ...t }) => (
  <PhoneFrame {...t}>
    <MobileStatus/>
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '12px 24px 24px', overflow: 'hidden' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <ARKULogo size={20}/>
        <div className="eyebrow" style={{ marginTop: 36, marginBottom: 6 }}>SIGN IN</div>
        <h2 className="serif" style={{ fontSize: 32, fontWeight: 600, letterSpacing: '-0.015em', lineHeight: 1.1, margin: 0 }}>
          Welcome back,<br/><span style={{ fontStyle: 'italic', color: 'var(--terra)' }}>scholar.</span>
        </h2>
        <p style={{ fontSize: 13, color: 'var(--on-bg-3)', margin: '8px 0 28px' }}>
          Use your university email to continue.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div><label className="label">Email</label><input className="input" defaultValue="m.noor@arku.edu" style={{ height: 46 }}/></div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <label className="label">Password</label>
              <a className="btn-text" style={{ fontSize: 11 }}>Forgot?</a>
            </div>
            <input className="input" type="password" defaultValue="••••••••" style={{ height: 46 }}/>
          </div>
        </div>

        <button className="btn btn-primary btn-lg" style={{ width: '100%', height: 50, marginTop: 20 }}>
          Sign in <I.arr size={15}/>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--on-bg-4)', fontSize: 11, margin: '18px 0' }}>
          <div style={{ flex: 1, height: 1, background: 'var(--rule)' }}/>
          <span className="sc">or</span>
          <div style={{ flex: 1, height: 1, background: 'var(--rule)' }}/>
        </div>

        <button className="btn btn-ghost btn-lg" style={{ width: '100%', height: 46 }}>SSO · Microsoft</button>
      </div>

      <p style={{ textAlign: 'center', fontSize: 12.5, color: 'var(--on-bg-3)', marginTop: 18, marginBottom: 0 }}>
        New here? <a style={{ color: 'var(--terra)', fontWeight: 600 }}>Create account</a>
      </p>

      <div style={{ width: 134, height: 5, background: 'var(--ink)', opacity: .35, borderRadius: 999, margin: '12px auto 0' }}/>
    </div>
  </PhoneFrame>
);

const MobileDashboard = ({ ...t }) => (
  <PhoneFrame {...t}>
    <MobileStatus/>
    <div style={{ padding: '8px 18px 4px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div className="avatar">MN</div>
        <div>
          <div className="eyebrow" style={{ fontSize: 9 }}>MONDAY · 9 MAR</div>
          <div className="serif" style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.15 }}>Hi, Maya</div>
        </div>
        <div style={{ marginLeft: 'auto', position: 'relative' }}>
          <I.bell size={20}/>
          <span style={{ position: 'absolute', top: -2, right: -2, width: 8, height: 8, borderRadius: '50%', background: 'var(--terra)', border: '1.5px solid var(--bg)' }}/>
        </div>
      </div>
    </div>
    <div style={{ flex: 1, overflow: 'auto', padding: '12px 18px', display: 'flex', flexDirection: 'column', gap: 14 }}>

      {/* Hero */}
      <div className="card" style={{ padding: 16, background: 'var(--ink)', color: 'var(--cream)', position: 'relative', overflow: 'hidden', border: 0 }}>
        <div className="eyebrow" style={{ color: 'var(--gold)' }}>NEXT IN 18 MIN</div>
        <div className="serif" style={{ fontSize: 18, fontWeight: 600, marginTop: 4 }}>PHIL 204 · Lecture 8</div>
        <div style={{ fontSize: 11.5, opacity: .7, marginTop: 2 }}>Hall B-204 · Prof. Saeed</div>
        <button className="btn btn-terra btn-sm" style={{ marginTop: 12, width: '100%' }}>
          <I.checkc size={13}/> Mark attendance
        </button>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {[
          ['GPA','3.74','+0.08','var(--navy)'],
          ['Attend','92%','48/52','var(--green)'],
          ['Credits','18','of 24','var(--terra)'],
          ['Open','4','due soon','var(--gold)'],
        ].map(([l,v,s,c],i)=>(
          <div key={i} className="card" style={{ padding: 12 }}>
            <div className="eyebrow" style={{ fontSize: 9 }}>{l.toUpperCase()}</div>
            <div className="serif" style={{ fontSize: 22, fontWeight: 600, color: c, lineHeight: 1.1, marginTop: 2 }}>{v}</div>
            <div style={{ fontSize: 10.5, color: 'var(--on-bg-3)' }}>{s}</div>
          </div>
        ))}
      </div>

      <div className="serif" style={{ fontSize: 16, fontWeight: 600, marginTop: 4 }}>Today's schedule</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {[
          ['10:00','PHIL 204','Lecture','Hall B-204','navy', true],
          ['12:30','CS 301','Lab · Group B','Lab 3','terra'],
          ['15:00','HIST 110','Seminar','Rm 412','gold'],
        ].map(([t,c,k,l,col,now],i)=>(
          <div key={i} className="card" style={{ padding: 12, display: 'grid', gridTemplateColumns: '52px 1fr auto', gap: 10, alignItems: 'center', borderLeft: `3px solid var(--${col})`, borderRadius: 8 }}>
            <div className="mono" style={{ fontSize: 11, color: 'var(--on-bg-3)' }}>{t}</div>
            <div style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span className="mono" style={{ fontSize: 10, color: 'var(--on-bg-3)' }}>{c}</span>
                {now && <span className="tag tag-terra" style={{ height: 16, fontSize: 9, padding: '0 5px' }}>NOW</span>}
              </div>
              <div className="serif" style={{ fontSize: 13.5, fontWeight: 600, marginTop: 1 }}>{k}</div>
              <div style={{ fontSize: 10.5, color: 'var(--on-bg-3)' }}>{l}</div>
            </div>
            <I.chevR size={14} style={{ color: 'var(--on-bg-3)' }}/>
          </div>
        ))}
      </div>
    </div>
    <MobileTabBar active="home"/>
  </PhoneFrame>
);

const MobileMyCourses = ({ ...t }) => (
  <PhoneFrame {...t}>
    <MobileStatus/>
    <MobileHeader title="My courses" sub="SPRING 2026 · 6 ACTIVE"
      rightIcons={<><I.search size={20}/></>}/>
    <div style={{ flex: 1, overflow: 'auto', padding: '14px 18px' }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 14, overflow: 'hidden' }}>
        <span className="tag tag-navy" style={{ height: 26, padding: '0 12px' }}>Active</span>
        <span className="tag" style={{ height: 26, padding: '0 12px' }}>Done</span>
        <span className="tag" style={{ height: 26, padding: '0 12px' }}>Wishlist</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {COURSE_PALETTE.slice(0,5).map((c,i)=>{
          const progress = [62,41,78,33,55][i];
          const att = [92,88,96,84,90][i];
          return (
            <div key={i} className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ display: 'flex', gap: 12, padding: 12 }}>
                <div className={'cover ' + c.cov} style={{ width: 56, height: 56, borderRadius: 8, flex: '0 0 56px' }}>
                  <span className="serif" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 16, fontStyle: 'italic', zIndex: 1 }}>{c.code.split(' ')[0]}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--on-bg-3)' }}>{c.code}</div>
                  <div className="serif" style={{ fontSize: 14.5, fontWeight: 600, lineHeight: 1.2, marginTop: 1 }}>{c.title}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                    <div style={{ flex: 1, height: 3, background: 'var(--rule)', borderRadius: 999 }}>
                      <div style={{ height: '100%', width: `${progress}%`, background: 'var(--navy)', borderRadius: 999 }}/>
                    </div>
                    <span style={{ fontSize: 10.5, color: 'var(--on-bg-3)' }}>{progress}%</span>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', borderTop: '1px solid var(--rule-2)', fontSize: 10.5 }}>
                <div style={{ flex: 1, padding: '8px 12px', borderRight: '1px solid var(--rule-2)' }}>
                  <span style={{ color: 'var(--on-bg-3)' }}>Att.</span> <b style={{ color: att < 85 ? 'var(--amber)' : 'var(--on-bg)' }}>{att}%</b>
                </div>
                <div style={{ flex: 1, padding: '8px 12px', borderRight: '1px solid var(--rule-2)' }}>
                  <span style={{ color: 'var(--on-bg-3)' }}>Next</span> <b>{['10:00','12:30','15:00','Tue 09','Fri'][i]}</b>
                </div>
                <div style={{ flex: 1, padding: '8px 12px', textAlign: 'right' }}>
                  <span style={{ color: 'var(--terra)', fontWeight: 600 }}>Open <I.arr size={10} style={{ verticalAlign: '-1px' }}/></span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
    <MobileTabBar active="my"/>
  </PhoneFrame>
);

const MobileMarkAttendance = ({ ...t }) => (
  <PhoneFrame {...t}>
    <MobileStatus/>
    <MobileHeader title="Attendance" sub="LIVE · CLOSES IN 04:12"
      leftIcon={<I.arrL size={20}/>}/>
    <div style={{ flex: 1, padding: '20px 24px', overflow: 'auto', position: 'relative' }}>
      <div className="paper-grid" style={{ position: 'absolute', inset: 0, opacity: .25, pointerEvents: 'none' }}/>
      <div style={{ position: 'relative' }}>
        <span className="tag tag-terra" style={{ fontWeight: 600 }}>● LIVE NOW</span>
        <h2 className="serif" style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.01em', lineHeight: 1.15, margin: '8px 0 4px' }}>
          Today's <span style={{ fontStyle: 'italic', color: 'var(--terra)' }}>code</span>
        </h2>
        <div style={{ fontSize: 12, color: 'var(--on-bg-3)' }}>
          PHIL 204 · Prof. Saeed read aloud
        </div>

        {/* Code */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6, marginTop: 28 }}>
          {['7','3','K','9','M',''].map((c,i)=>(
            <div key={i} style={{
              aspectRatio: '1/1.15',
              borderRadius: 10,
              background: 'var(--paper)',
              border: i === 5 ? '2px solid var(--navy)' : '1.5px solid var(--rule)',
              boxShadow: i === 5 ? '0 0 0 4px var(--navy-tint)' : 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--serif)', fontSize: 28, fontWeight: 600,
            }}>
              {c || <span style={{ width: 2, height: 22, background: 'var(--navy)' }}/>}
            </div>
          ))}
        </div>

        {/* Numpad */}
        <div style={{ marginTop: 24, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
          {['1','2','3','4','5','6','7','8','9','ABC','0','⌫'].map((k,i)=>(
            <button key={i} style={{
              height: 52, border: 0, borderRadius: 10,
              background: 'var(--paper)',
              fontFamily: 'var(--serif)', fontSize: 22, fontWeight: 500,
              color: 'var(--on-bg)',
              boxShadow: 'var(--shadow-sm)',
            }}>{k}</button>
          ))}
        </div>

        <button className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 20, height: 52 }}>
          Confirm presence <I.check size={16} sw={2.4}/>
        </button>

        <div style={{ marginTop: 14, padding: '10px 12px', background: 'var(--cream-2)', borderRadius: 10, fontSize: 11, color: 'var(--on-bg-3)', display: 'flex', alignItems: 'center', gap: 8 }}>
          <I.alert size={13}/> Marking for another student violates the honour code.
        </div>
      </div>
      <div style={{ width: 134, height: 5, background: 'var(--ink)', opacity: .35, borderRadius: 999, margin: '14px auto 0', position: 'relative' }}/>
    </div>
  </PhoneFrame>
);

const MobileCourseDetail = ({ ...t }) => (
  <PhoneFrame {...t}>
    <MobileStatus/>
    {/* Hero */}
    <div style={{ background: 'var(--ink)', color: 'var(--cream)', padding: '12px 18px 18px', position: 'relative', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <I.arrL size={20}/>
        <span className="mono" style={{ fontSize: 11, opacity: .7, marginLeft: 'auto' }}>PHIL 204 · 3 CR</span>
        <I.more size={20}/>
      </div>
      <h1 className="serif" style={{ fontSize: 26, fontWeight: 600, letterSpacing: '-0.01em', margin: '14px 0 6px', lineHeight: 1.05 }}>
        Ethics of <span style={{ fontStyle: 'italic', color: 'var(--terra)' }}>Technology</span>
      </h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11.5, opacity: .75 }}>
        <div className="avatar avatar-sm" style={{ background: 'rgba(255,255,255,.15)', color: 'var(--cream)' }}>RS</div>
        Prof. R. Saeed
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
        <button className="btn btn-terra btn-sm" style={{ flex: 1 }}><I.checkc size={13}/> Attend</button>
        <button className="btn btn-ghost btn-sm" style={{ flex: 1, color: 'var(--cream)', borderColor: 'rgba(255,255,255,.2)' }}>Syllabus</button>
      </div>
    </div>

    {/* Tabs */}
    <div style={{ display: 'flex', gap: 18, padding: '0 18px', borderBottom: '1px solid var(--rule)', background: 'var(--surface)', overflow: 'hidden' }}>
      {['Modules','Assign.','Attend.','People'].map((t,i)=>(
        <div key={i} style={{ padding: '12px 0', fontSize: 12, fontWeight: i === 0 ? 600 : 500, color: i === 0 ? 'var(--on-bg)' : 'var(--on-bg-3)', borderBottom: i === 0 ? '2px solid var(--terra)' : '2px solid transparent', marginBottom: -1, whiteSpace: 'nowrap' }}>{t}</div>
      ))}
    </div>

    <div style={{ flex: 1, overflow: 'auto', padding: '16px 18px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
        <div className="eyebrow">Outline</div>
        <div style={{ fontSize: 11, color: 'var(--on-bg-3)' }}>Progress · <b style={{ color: 'var(--on-bg)' }}>62%</b></div>
      </div>
      {[
        { n:'I',  t:'Foundations & frameworks',     w:'W1–2', s:'done', items:5 },
        { n:'II', t:'Consequences & calculation',   w:'W3–4', s:'done', items:6 },
        { n:'III',t:'The trolley, reframed',        w:'W5–7', s:'now',  items:7 },
        { n:'IV', t:'Auditing machine systems',     w:'W8–10',s:'next', items:6 },
      ].map((m,i)=>(
        <div key={i} className="card" style={{ padding: 14, marginBottom: 8, background: m.s === 'now' ? 'var(--cream-2)' : 'var(--paper)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="serif" style={{ width: 30, height: 30, borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontStyle: 'italic', fontWeight: 600, fontSize: 12, background: m.s === 'done' ? 'var(--green)' : (m.s === 'now' ? 'var(--ink)' : 'var(--cream-2)'), color: m.s === 'done' ? '#fff' : (m.s === 'now' ? 'var(--cream)' : 'var(--on-bg-3)') }}>
              {m.s === 'done' ? <I.check size={12} stroke="#fff" sw={2.5}/> : m.n}
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="mono" style={{ fontSize: 9.5, color: 'var(--on-bg-3)' }}>{m.w}</div>
              <div className="serif" style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.2, marginTop: 1 }}>{m.t}</div>
            </div>
            <I.chevR size={14} style={{ color: 'var(--on-bg-3)' }}/>
          </div>
        </div>
      ))}
    </div>
    <MobileTabBar active="my"/>
  </PhoneFrame>
);

const MobileNotifs = ({ ...t }) => (
  <PhoneFrame {...t}>
    <MobileStatus/>
    <MobileHeader title="Inbox" sub="5 UNREAD"
      rightIcons={<I.set size={20}/>}/>
    <div style={{ flex: 1, overflow: 'auto' }}>
      <div style={{ display: 'flex', gap: 8, padding: '12px 18px 8px', overflow: 'hidden' }}>
        <span className="tag tag-navy" style={{ height: 26, padding: '0 12px' }}>All · 24</span>
        <span className="tag" style={{ height: 26, padding: '0 12px' }}>Mentions</span>
        <span className="tag" style={{ height: 26, padding: '0 12px' }}>Grades</span>
        <span className="tag" style={{ height: 26, padding: '0 12px' }}>Due</span>
      </div>
      {[
        { tag:'GRADE', col:'green', t:'Essay graded · A−', s:'PHIL 204 · Prof. Saeed', time:'2m', unread:true },
        { tag:'DUE',   col:'red',   t:'Essay due tomorrow', s:'PHIL 204 · Trolley reframed', time:'1h', unread:true },
        { tag:'WARN',  col:'amber', t:'MATH 220 attendance below 90%', s:'Registrar', time:'3h', unread:true },
        { tag:'@',     col:'navy',  t:'@maya — check my B-tree proof?', s:'Lina P. · CS 301', time:'5h', unread:true },
        { tag:'NEWS',  col:'gold',  t:'Library hours extended', s:'University', time:'1d' },
        { tag:'GRADE', col:'green', t:'Quiz 2 graded · B+', s:'MATH 220 · Dr. Iqbal', time:'2d' },
      ].map((n,i)=>(
        <div key={i} style={{ padding: '12px 18px', borderTop: '1px solid var(--rule-2)', position: 'relative', display: 'flex', gap: 12, background: n.unread ? 'var(--paper)' : 'var(--bg)' }}>
          {n.unread && <span style={{ position: 'absolute', left: 8, top: 22, width: 6, height: 6, borderRadius: '50%', background: 'var(--terra)' }}/>}
          <span className={'tag tag-' + n.col} style={{ height: 22, fontSize: 9.5, fontWeight: 700, alignSelf: 'flex-start' }}>{n.tag}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
              <div style={{ fontSize: 13, fontWeight: n.unread ? 600 : 500, lineHeight: 1.2 }}>{n.t}</div>
              <span style={{ fontSize: 10.5, color: 'var(--on-bg-3)', flex: '0 0 auto' }}>{n.time}</span>
            </div>
            <div style={{ fontSize: 11, color: 'var(--on-bg-3)', marginTop: 2 }}>{n.s}</div>
          </div>
        </div>
      ))}
    </div>
    <MobileTabBar active="me"/>
  </PhoneFrame>
);

const MobileAttSheet = ({ ...t }) => (
  <PhoneFrame {...t}>
    <MobileStatus/>
    <MobileHeader title="Attendance" sub="SPRING 2026"
      leftIcon={<I.arrL size={20}/>}
      rightIcons={<I.download size={20}/>}/>
    <div style={{ flex: 1, overflow: 'auto', padding: '14px 18px' }}>
      <div className="card" style={{ padding: 18, display: 'flex', alignItems: 'center', gap: 16, marginBottom: 14 }}>
        <Donut size={84} value={0.92} label="92%" color="var(--green)"/>
        <div>
          <div className="eyebrow">TERM OVERALL</div>
          <div className="serif" style={{ fontSize: 16, fontWeight: 600, marginTop: 2 }}>52 sessions tracked</div>
          <div style={{ display: 'flex', gap: 10, marginTop: 6, fontSize: 11 }}>
            <span style={{ color: 'var(--green)' }}>● 48 P</span>
            <span style={{ color: 'var(--amber)' }}>● 2 L</span>
            <span style={{ color: 'var(--red)' }}>● 2 A</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {ATTENDANCE_GRID.map((row,i)=>{
          const present = row.weeks.filter(x => x === 'p').length;
          const total = row.weeks.filter(x => x).length;
          const rate = Math.round((present / total) * 100);
          const risk = rate < 85 ? 'amber' : 'green';
          return (
            <div key={i} className="card" style={{ padding: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <span className="mono" style={{ fontSize: 10, color: 'var(--on-bg-3)' }}>{row.code}</span>
                <span className="serif" style={{ fontSize: 13.5, fontWeight: 600 }}>{COURSE_PALETTE.find(c=>c.code===row.code)?.title}</span>
                <span className={'tag tag-' + risk} style={{ marginLeft: 'auto', height: 18, fontSize: 9.5 }}>{rate}%</span>
              </div>
              <div style={{ display: 'flex', gap: 3 }}>
                {row.weeks.map((s, j) => (
                  <div key={j} style={{ flex: 1, height: 16, borderRadius: 3, background: s === null ? 'var(--rule-2)' : s === 'p' ? 'var(--green)' : s === 'l' ? 'var(--amber)' : 'var(--red)', opacity: s === null ? 1 : 0.85 }}/>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
    <MobileTabBar active="att"/>
  </PhoneFrame>
);

Object.assign(window, { PhoneFrame, MobileLogin, MobileDashboard, MobileMyCourses, MobileMarkAttendance, MobileCourseDetail, MobileNotifs, MobileAttSheet });
