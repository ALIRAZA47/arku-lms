// dashboard.jsx — Student dashboard (desktop)

const DashboardScreen = ({ w = 1280, h = 832, ...t }) => (
  <Frame w={w} h={h} {...t}>
    <div style={{ display: 'flex', height: '100%' }}>
      <DesktopSidebar active="dash"/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopBar
          eyebrow="MONDAY · 9 MAR 2026"
          title="Good morning, Maya."
        />
        <main style={{ flex: 1, padding: 'var(--sp-6)', display: 'grid',
                       gridTemplateColumns: '1fr 320px', gap: 'var(--sp-5)', overflow: 'hidden' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-5)', minWidth: 0 }}>

            {/* Hero strip */}
            <div className="card" style={{ padding: 'var(--sp-5)', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24, position: 'relative', overflow: 'hidden' }}>
              <div>
                <div className="eyebrow" style={{ color: 'var(--terra-2)' }}>NEXT UP · IN 18 MIN</div>
                <h3 className="serif" style={{ fontSize: 26, fontWeight: 600, margin: '6px 0 4px', letterSpacing: '-0.01em' }}>
                  PHIL 204 — Ethics of Technology
                </h3>
                <div style={{ fontSize: 13, color: 'var(--on-bg-3)' }}>
                  Lecture 8 · Hall B-204 · Prof. R. Saeed
                </div>
                <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
                  <button className="btn btn-primary"><I.checkc size={15}/> Mark attendance</button>
                  <button className="btn btn-ghost"><I.doc size={15}/> Open syllabus</button>
                </div>
              </div>
              <div style={{ borderLeft: '1px solid var(--rule-2)', paddingLeft: 24 }}>
                <div className="eyebrow" style={{ marginBottom: 8 }}>Today</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[
                    ['10:00','PHIL 204','Lecture','navy'],
                    ['12:30','CS 301','Lab · Group B','terra'],
                    ['15:00','HIST 110','Seminar','gold'],
                  ].map(([t,c,k,col],i)=>(
                    <div key={i} style={{ display: 'grid', gridTemplateColumns: '52px 1fr auto', alignItems: 'center', gap: 10, fontSize: 12.5 }}>
                      <span className="mono" style={{ color: 'var(--on-bg-3)' }}>{t}</span>
                      <span><b style={{ marginRight: 6 }}>{c}</b><span style={{ color: 'var(--on-bg-3)' }}>{k}</span></span>
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: `var(--${col})` }}/>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--sp-4)' }}>
              {[
                { l:'GPA · Cumulative', v:'3.74', sub:'+0.08 vs last term', spark:[3.4,3.5,3.5,3.6,3.7,3.74], color:'var(--navy)' },
                { l:'Attendance', v:'92%', sub:'48 of 52 sessions', spark:[88,90,89,91,92,92], color:'var(--green)' },
                { l:'Credits enrolled', v:'18', sub:'of 24 max', spark:[12,15,15,18,18,18], color:'var(--terra)' },
                { l:'Open assignments', v:'4', sub:'1 due tomorrow', spark:[6,5,3,4,4,4], color:'var(--gold)' },
              ].map((s,i)=>(
                <div key={i} className="card" style={{ padding: 16 }}>
                  <div className="eyebrow">{s.l}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 6 }}>
                    <div className="serif" style={{ fontSize: 30, fontWeight: 600, letterSpacing: '-0.02em' }}>{s.v}</div>
                    <Spark data={s.spark} w={70} h={26} color={s.color}/>
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--on-bg-3)', marginTop: 4 }}>{s.sub}</div>
                </div>
              ))}
            </div>

            {/* Continue + Assignments */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 'var(--sp-5)' }}>
              <div className="card" style={{ padding: 'var(--sp-5)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <div>
                    <div className="eyebrow">Continue learning</div>
                    <div className="serif" style={{ fontSize: 18, fontWeight: 600 }}>Pick up a module</div>
                  </div>
                  <a className="btn-text" style={{ fontSize: 12 }}>All courses →</a>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {[
                    { code:'PHIL 204', t:'The Trolley, Reframed', m:'Module 3 · Lecture 8', p:0.62, cov:'cover-ink' },
                    { code:'CS 301',   t:'B-Trees & Indexing', m:'Module 5 · Lab', p:0.41, cov:'cover-terra' },
                    { code:'HIST 110', t:'Empire & Iconography', m:'Module 2 · Reading', p:0.78, cov:'cover-gold' },
                  ].map((c,i)=>(
                    <div key={i} style={{ display: 'grid', gridTemplateColumns: '64px 1fr 110px auto', gap: 14, alignItems: 'center' }}>
                      <div className={'cover ' + c.cov} style={{ width: 64, height: 48 }}>
                        <span className="serif" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 13, fontStyle: 'italic', zIndex: 1 }}>{c.code.split(' ')[0]}</span>
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span className="mono" style={{ fontSize: 11, color: 'var(--on-bg-3)' }}>{c.code}</span>
                          <span className="tag" style={{ height: 18, fontSize: 10 }}>{c.m}</span>
                        </div>
                        <div className="serif" style={{ fontSize: 16, fontWeight: 600, marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.t}</div>
                      </div>
                      <div>
                        <div style={{ height: 4, background: 'var(--rule)', borderRadius: 999 }}>
                          <div style={{ height: '100%', width: `${c.p*100}%`, background: 'var(--navy)', borderRadius: 999 }}/>
                        </div>
                        <div style={{ fontSize: 10.5, color: 'var(--on-bg-3)', marginTop: 4 }}>{Math.round(c.p*100)}% complete</div>
                      </div>
                      <button className="btn btn-ghost btn-sm">Resume <I.arr size={12}/></button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card" style={{ padding: 'var(--sp-5)' }}>
                <div className="eyebrow">Due soon</div>
                <div className="serif" style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Assignments</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[
                    ['PHIL 204', 'Essay · Trolley reframed', 'Tomorrow · 23:59','red'],
                    ['CS 301',   'PS-04 · B-tree insertions', 'Fri · 17:00','amber'],
                    ['HIST 110', 'Reading response §2', 'Mon · 09:00','navy'],
                    ['MATH 220', 'Quiz 3 · Series', 'Wed · 14:00','navy'],
                  ].map(([c,t,d,col],i)=>(
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '8px 0', borderTop: i ? '1px solid var(--rule-2)' : 'none' }}>
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: `var(--${col})`, marginTop: 6, flex: '0 0 6px' }}/>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                          <span className="mono" style={{ fontSize: 10.5, color: 'var(--on-bg-3)' }}>{c}</span>
                          <span style={{ fontSize: 10.5, color: col === 'red' ? 'var(--red)' : 'var(--on-bg-3)', fontWeight: col === 'red' ? 600 : 400 }}>{d}</span>
                        </div>
                        <div style={{ fontSize: 13, fontWeight: 500, marginTop: 1 }}>{t}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right rail */}
          <aside style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-5)', minWidth: 0 }}>
            {/* Attendance ring */}
            <div className="card" style={{ padding: 'var(--sp-5)', textAlign: 'center' }}>
              <div className="eyebrow">Term attendance</div>
              <div style={{ display: 'flex', justifyContent: 'center', margin: '14px 0 6px' }}>
                <Donut size={140} value={0.92} label="92%" sub="ON TRACK" color="var(--green)"/>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-around', fontSize: 11, color: 'var(--on-bg-3)', marginTop: 8 }}>
                <div><b style={{ color: 'var(--green)', fontFamily: 'var(--serif)', fontSize: 16 }}>48</b><div>Present</div></div>
                <div><b style={{ color: 'var(--amber)', fontFamily: 'var(--serif)', fontSize: 16 }}>2</b><div>Late</div></div>
                <div><b style={{ color: 'var(--red)', fontFamily: 'var(--serif)', fontSize: 16 }}>2</b><div>Absent</div></div>
              </div>
            </div>

            {/* Quick mark */}
            <div className="card" style={{ padding: 'var(--sp-5)', background: 'var(--ink)', color: 'var(--cream)', position: 'relative', overflow: 'hidden' }}>
              <div className="eyebrow" style={{ color: 'var(--gold)' }}>QUICK MARK</div>
              <div className="serif" style={{ fontSize: 18, fontWeight: 600, margin: '4px 0 2px' }}>Today's code</div>
              <div style={{ fontSize: 12, opacity: .65 }}>PHIL 204 · 10:00 — open until 10:15</div>
              <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
                {[1,2,3,4,5,6].map(i => (
                  <div key={i} style={{ flex: 1, height: 38, borderRadius: 6, border: '1px dashed rgba(246,244,239,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--mono)', fontSize: 16, fontWeight: 500 }}>
                    <span style={{ opacity: .25 }}>•</span>
                  </div>
                ))}
              </div>
              <button className="btn btn-terra" style={{ width: '100%', marginTop: 12 }}>Enter code</button>
            </div>

            {/* Announcements */}
            <div className="card" style={{ padding: 'var(--sp-5)' }}>
              <div className="eyebrow">Bulletin</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
                {[
                  ['Library hours extended','Open 24/7 thru exam week.'],
                  ['Symposium · 12 Mar','Reserve a seat for Dr. Aslam.'],
                  ['Course evals open','Eval window closes 22 Mar.'],
                ].map(([t,d],i)=>(
                  <div key={i} style={{ display: 'flex', gap: 10, paddingTop: i ? 10 : 0, borderTop: i ? '1px solid var(--rule-2)' : 'none' }}>
                    <span style={{ width: 4, alignSelf: 'stretch', borderRadius: 2, background: i === 0 ? 'var(--terra)' : 'var(--rule)' }}/>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{t}</div>
                      <div style={{ fontSize: 12, color: 'var(--on-bg-3)' }}>{d}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </main>
      </div>
    </div>
  </Frame>
);

Object.assign(window, { DashboardScreen });
