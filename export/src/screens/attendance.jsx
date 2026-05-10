// attendance.jsx — Attendance sheet (history) + Mark attendance (code entry)

const ATTENDANCE_GRID = (() => {
  // 5 courses × 14 weeks
  const rng = (i) => {
    const r = Math.sin(i * 9301 + 49297) * 233280;
    return Math.abs(r - Math.floor(r));
  };
  const courses = ['PHIL 204','CS 301','HIST 110','MATH 220','ENG 215'];
  return courses.map((c, ci) => ({
    code: c,
    weeks: Array.from({length: 14}, (_, wi) => {
      const r = rng(ci*14 + wi + 1);
      if (wi >= 11) return null; // future
      if (r < 0.06) return 'a';
      if (r < 0.12) return 'l';
      return 'p';
    }),
  }));
})();

const AttendanceSheetScreen = ({ w = 1280, h = 832, ...t }) => (
  <Frame w={w} h={h} {...t}>
    <div style={{ display: 'flex', height: '100%' }}>
      <DesktopSidebar active="att"/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopBar
          eyebrow="SPRING 2026"
          title="Attendance"
          right={<>
            <button className="btn btn-ghost btn-sm"><I.download size={13}/> Export CSV</button>
            <button className="btn btn-primary btn-sm"><I.checkc size={13}/> Mark today</button>
          </>}
        />
        <main style={{ flex: 1, padding: 'var(--sp-6)', overflow: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--sp-5)' }}>
          {/* Summary */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 'var(--sp-4)' }}>
            <div className="card" style={{ padding: 18, display: 'flex', alignItems: 'center', gap: 18 }}>
              <Donut size={120} value={0.92} label="92%" sub="ON TRACK" color="var(--green)"/>
              <div>
                <div className="eyebrow">Term overall</div>
                <div className="serif" style={{ fontSize: 22, fontWeight: 600, marginTop: 4 }}>52 sessions tracked</div>
                <div style={{ fontSize: 12, color: 'var(--on-bg-3)', marginTop: 2 }}>
                  University minimum is <b style={{ color: 'var(--on-bg)' }}>75%</b> — you're well above.
                </div>
                <div style={{ display: 'flex', gap: 14, marginTop: 12, fontSize: 11.5 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span className="att-dot att-p" style={{ width: 10, height: 10 }}/> 48 Present</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span className="att-dot att-l" style={{ width: 10, height: 10 }}/> 2 Late</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span className="att-dot att-a" style={{ width: 10, height: 10 }}/> 2 Absent</span>
                </div>
              </div>
            </div>
            {[
              ['Best streak','11', 'consecutive sessions','var(--terra)'],
              ['This week','5/5','sessions attended','var(--green)'],
              ['At-risk courses','1','MATH 220 · 84%','var(--amber)'],
            ].map(([l,v,s,c],i)=>(
              <div key={i} className="card" style={{ padding: 18 }}>
                <div className="eyebrow">{l}</div>
                <div className="serif" style={{ fontSize: 32, fontWeight: 600, color: c, letterSpacing: '-0.02em', marginTop: 4 }}>{v}</div>
                <div style={{ fontSize: 11.5, color: 'var(--on-bg-3)', marginTop: 2 }}>{s}</div>
              </div>
            ))}
          </div>

          {/* Toolbar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className="serif" style={{ fontSize: 18, fontWeight: 600 }}>Per-course log</div>
            <span className="tag">Spring 2026</span>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
              <button className="btn btn-ghost btn-sm">By week</button>
              <button className="btn btn-ghost btn-sm" style={{ background: 'var(--ink)', color: 'var(--cream)', border: 0 }}>By course</button>
              <button className="btn btn-ghost btn-sm">Calendar</button>
            </div>
          </div>

          {/* Grid */}
          <div className="card" style={{ padding: 'var(--sp-5)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '160px repeat(14, 1fr) 80px 70px', gap: 6, alignItems: 'center', marginBottom: 8 }}>
              <div className="eyebrow">Course</div>
              {Array.from({length: 14}).map((_,i)=>(
                <div key={i} className="mono" style={{ fontSize: 9.5, textAlign: 'center', color: 'var(--on-bg-3)' }}>W{i+1}</div>
              ))}
              <div className="eyebrow" style={{ textAlign: 'right' }}>Rate</div>
              <div className="eyebrow" style={{ textAlign: 'right' }}>Risk</div>
            </div>

            {ATTENDANCE_GRID.map((row, i) => {
              const present = row.weeks.filter(x => x === 'p').length;
              const total = row.weeks.filter(x => x).length;
              const rate = Math.round((present / total) * 100);
              const risk = rate < 85 ? 'amber' : (rate < 75 ? 'red' : 'green');
              return (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '160px repeat(14, 1fr) 80px 70px', gap: 6, alignItems: 'center', padding: '10px 0', borderTop: '1px solid var(--rule-2)' }}>
                  <div>
                    <div className="mono" style={{ fontSize: 10.5, color: 'var(--on-bg-3)' }}>{row.code}</div>
                    <div className="serif" style={{ fontSize: 14, fontWeight: 600 }}>{COURSE_PALETTE.find(c=>c.code===row.code)?.title}</div>
                  </div>
                  {row.weeks.map((s, j) => (
                    <div key={j} style={{ display: 'flex', justifyContent: 'center' }}>
                      {s === null ? (
                        <span className="att-dot att-x">·</span>
                      ) : s === 'p' ? (
                        <span className="att-dot att-p"><I.check size={10} sw={2.6} stroke="currentColor" style={{ verticalAlign: '-2px' }}/></span>
                      ) : s === 'l' ? (
                        <span className="att-dot att-l">L</span>
                      ) : (
                        <span className="att-dot att-a">×</span>
                      )}
                    </div>
                  ))}
                  <div style={{ textAlign: 'right' }}>
                    <div className="serif" style={{ fontSize: 18, fontWeight: 600, color: `var(--${risk})` }}>{rate}%</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span className={'tag tag-' + risk} style={{ height: 20 }}>{risk === 'green' ? 'OK' : (risk === 'amber' ? 'Watch' : 'Fail')}</span>
                  </div>
                </div>
              );
            })}

            <div style={{ display: 'flex', alignItems: 'center', gap: 16, paddingTop: 14, marginTop: 4, borderTop: '1px solid var(--rule)', fontSize: 11.5, color: 'var(--on-bg-3)' }}>
              <span><span className="att-dot att-p" style={{ width: 12, height: 12 }}/> Present</span>
              <span><span className="att-dot att-l" style={{ width: 12, height: 12 }}/> Late · counts as ½</span>
              <span><span className="att-dot att-a" style={{ width: 12, height: 12 }}/> Absent</span>
              <span><span className="att-dot att-x" style={{ width: 12, height: 12 }}/> Future / no class</span>
              <span style={{ marginLeft: 'auto' }}>Last updated 2 min ago by Registrar</span>
            </div>
          </div>
        </main>
      </div>
    </div>
  </Frame>
);

const MarkAttendanceScreen = ({ w = 1280, h = 832, code = ['7','3','K','9','M','2'], ...t }) => (
  <Frame w={w} h={h} {...t}>
    <div style={{ display: 'flex', height: '100%' }}>
      <DesktopSidebar active="att"/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopBar
          breadcrumb={['Attendance', 'Mark today']}
        />
        <main style={{ flex: 1, padding: 'var(--sp-6)', display: 'grid', gridTemplateColumns: '1fr 360px', gap: 'var(--sp-5)', overflow: 'hidden' }}>

          {/* Code entry */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative' }}>
            <div className="paper-grid" style={{ position: 'absolute', inset: 0, opacity: .35, pointerEvents: 'none' }}/>

            <div style={{ position: 'relative', maxWidth: 560, width: '100%', textAlign: 'center', zIndex: 1 }}>
              <span className="tag tag-terra" style={{ height: 22, fontWeight: 600 }}>● LIVE · CLOSES IN 04:12</span>
              <h1 className="serif" style={{ fontSize: 44, fontWeight: 600, letterSpacing: '-0.015em', margin: '14px 0 6px' }}>
                Mark today's <span style={{ fontStyle: 'italic', color: 'var(--terra)' }}>attendance</span>
              </h1>
              <p style={{ color: 'var(--on-bg-3)', fontSize: 14, margin: 0 }}>
                Enter the 6-character code <b style={{ color: 'var(--on-bg)' }}>Prof. R. Saeed</b> just read aloud in PHIL 204.
              </p>

              {/* Code boxes */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 36 }}>
                {code.map((c, i) => (
                  <div key={i} style={{
                    width: 72, height: 88, borderRadius: 12,
                    background: 'var(--paper)',
                    border: i < code.length-1 ? '1.5px solid var(--rule)' : '2px solid var(--navy)',
                    boxShadow: i === code.length-1 ? '0 0 0 6px var(--navy-tint)' : 'var(--shadow-sm)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--serif)', fontSize: 44, fontWeight: 600,
                    color: c === ' ' ? 'transparent' : 'var(--on-bg)',
                    position: 'relative',
                  }}>
                    {c.trim() ? c : <span style={{ width: 2, height: 36, background: 'var(--navy)', animation: 'blink 1s infinite' }}/>}
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 24 }}>
                <button className="btn btn-ghost">Paste</button>
                <button className="btn btn-primary btn-lg">Confirm presence <I.check size={16} sw={2}/></button>
              </div>

              <p style={{ color: 'var(--on-bg-3)', fontSize: 12, marginTop: 22 }}>
                Trouble hearing? <a style={{ color: 'var(--terra)', fontWeight: 600 }}>Request from professor →</a>
              </p>

              {/* Honour code */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginTop: 24, padding: '10px 14px', borderRadius: 999, background: 'var(--cream-2)', fontSize: 11.5, color: 'var(--on-bg-3)' }}>
                <I.alert size={13}/>
                Marking for another student violates the ARKU honour code.
              </div>
            </div>
          </div>

          {/* Right rail */}
          <aside style={{ display: 'flex', flexDirection: 'column', gap: 16, paddingTop: 8 }}>
            <div className="card" style={{ padding: 18 }}>
              <div className="eyebrow">Class in session</div>
              <div className="serif" style={{ fontSize: 18, fontWeight: 600, marginTop: 4 }}>PHIL 204 · Lecture 8</div>
              <div style={{ fontSize: 12, color: 'var(--on-bg-3)', marginTop: 2 }}>The trolley, reframed</div>

              <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10, fontSize: 12.5 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <I.cal size={14} style={{ color: 'var(--on-bg-3)' }}/>
                  <span>Mon, 9 Mar · 10:00 — 11:30</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <I.loc size={14} style={{ color: 'var(--on-bg-3)' }}/>
                  <span>Hall B-204 · Faculty of Arts</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div className="avatar avatar-sm">RS</div>
                  <span>Prof. R. Saeed</span>
                </div>
              </div>
            </div>

            <div className="card" style={{ padding: 18 }}>
              <div className="eyebrow">Window closes in</div>
              <div className="mono" style={{ fontSize: 36, fontWeight: 500, letterSpacing: '0.02em', marginTop: 4 }}>04:12</div>
              <div style={{ height: 4, background: 'var(--rule)', borderRadius: 999, marginTop: 8 }}>
                <div style={{ height: '100%', width: '28%', background: 'var(--terra)', borderRadius: 999 }}/>
              </div>
              <div style={{ fontSize: 11, color: 'var(--on-bg-3)', marginTop: 6 }}>
                Code expires at 10:15 · 187 of 248 already marked
              </div>
            </div>

            <div className="card" style={{ padding: 18 }}>
              <div className="eyebrow">Recent marks</div>
              <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  ['CS 301',   'Today · 12:30', 'Pending'],
                  ['HIST 110', 'Fri · 15:00',   'Present'],
                  ['MATH 220', 'Fri · 09:00',   'Present'],
                  ['ENG 215',  'Thu · 14:00',   'Late'],
                ].map(([c,d,s],i)=>(
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, paddingTop: i ? 8 : 0, borderTop: i ? '1px solid var(--rule-2)' : 'none' }}>
                    <span className="mono" style={{ fontSize: 10.5, color: 'var(--on-bg-3)', minWidth: 60 }}>{c}</span>
                    <span style={{ fontSize: 12, color: 'var(--on-bg-2)' }}>{d}</span>
                    <span className={'tag tag-' + (s === 'Present' ? 'green' : s === 'Late' ? 'amber' : 'navy')} style={{ marginLeft: 'auto', height: 20 }}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </main>
      </div>
    </div>
    <style dangerouslySetInnerHTML={{__html:`@keyframes blink { 0%,49% { opacity: 1; } 50%,100% { opacity: 0; } }`}}/>
  </Frame>
);

Object.assign(window, { AttendanceSheetScreen, MarkAttendanceScreen, ATTENDANCE_GRID });
