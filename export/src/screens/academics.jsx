// academics.jsx — Assignments, Grades/Transcript, Calendar

const AssignmentsScreen = ({ w = 1280, h = 832, ...t }) => (
  <Frame w={w} h={h} {...t}>
    <div style={{ display: 'flex', height: '100%' }}>
      <DesktopSidebar active="asg"/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopBar
          eyebrow="14 OPEN · 36 SUBMITTED"
          title="Assignments"
          right={<button className="btn btn-ghost btn-sm"><I.filter size={13}/> All courses</button>}
        />
        <main style={{ flex: 1, padding: 'var(--sp-6)', overflow: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--sp-5)' }}>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--sp-4)' }}>
            {[
              ['Due this week','3','tasks','var(--terra)'],
              ['On time submissions','94%','last 30 days','var(--green)'],
              ['Graded','22','of 36 returned','var(--navy)'],
              ['Avg. score','87/100','across graded','var(--gold)'],
            ].map(([l,v,s,c],i)=>(
              <div key={i} className="card" style={{ padding: 16 }}>
                <div className="eyebrow">{l}</div>
                <div className="serif" style={{ fontSize: 28, fontWeight: 600, color: c, marginTop: 4, letterSpacing: '-0.02em' }}>{v}</div>
                <div style={{ fontSize: 11.5, color: 'var(--on-bg-3)' }}>{s}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 24, borderBottom: '1px solid var(--rule)' }}>
            {['Open · 4','Submitted · 22','Graded · 22','Drafts · 1'].map((t,i)=>(
              <div key={i} style={{ padding: '12px 0', fontSize: 13, fontWeight: i === 0 ? 600 : 500, color: i === 0 ? 'var(--on-bg)' : 'var(--on-bg-3)', borderBottom: i === 0 ? '2px solid var(--terra)' : '2px solid transparent', marginBottom: -1 }}>{t}</div>
            ))}
          </div>

          {/* Open list */}
          <div className="card" style={{ overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '60px 1.6fr 1fr 1fr 1.2fr 130px', gap: 16, padding: '12px 18px', background: 'var(--cream-2)', alignItems: 'center' }}>
              {['Type','Title · Course','Due','Weight','Status','Action'].map((h,i)=>(
                <div key={i} className="eyebrow" style={{ fontSize: 9.5 }}>{h}</div>
              ))}
            </div>
            {[
              { typ:'essay', t:'Essay · Trolley reframed', c:'PHIL 204 · Module 3', due:'Tomorrow · 23:59', w:'25%', s:'In progress', sCol:'amber', sub:'1,820 / 2,500 words drafted' },
              { typ:'pset',  t:'PS-04 · B-tree insertions', c:'CS 301 · Module 5',  due:'Fri · 17:00',     w:'10%', s:'Not started', sCol:'red', sub:'8 problems · est. 3h' },
              { typ:'read',  t:'Reading response §2',      c:'HIST 110 · Module 2', due:'Mon · 09:00',     w:'5%',  s:'Drafted',     sCol:'navy', sub:'320 / 500 words' },
              { typ:'quiz',  t:'Quiz 3 · Series',           c:'MATH 220 · Module 4',due:'Wed · 14:00',     w:'8%',  s:'Not started', sCol:'green', sub:'30 min · multiple attempts' },
            ].map((a,i)=>(
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '60px 1.6fr 1fr 1fr 1.2fr 130px', gap: 16, padding: '14px 18px', alignItems: 'center', borderTop: '1px solid var(--rule-2)' }}>
                <div style={{ width: 44, height: 44, borderRadius: 8, background: 'var(--cream-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--on-bg-2)' }}>
                  {a.typ === 'essay' ? <I.doc size={18}/> : a.typ === 'pset' ? <I.hash size={18}/> : a.typ === 'read' ? <I.book size={18}/> : <I.checkc size={18}/>}
                </div>
                <div>
                  <div className="serif" style={{ fontSize: 15, fontWeight: 600 }}>{a.t}</div>
                  <div style={{ fontSize: 11, color: 'var(--on-bg-3)', marginTop: 2 }}>{a.c}</div>
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: i === 0 ? 'var(--red)' : 'var(--on-bg)' }}>{a.due}</div>
                  <div style={{ fontSize: 11, color: 'var(--on-bg-3)' }}>{a.sub}</div>
                </div>
                <div className="serif" style={{ fontSize: 16, fontWeight: 600 }}>{a.w}</div>
                <div><span className={'tag tag-' + a.sCol}>● {a.s}</span></div>
                <button className="btn btn-primary btn-sm" style={{ width: '100%' }}>Continue <I.arr size={12}/></button>
              </div>
            ))}
          </div>

          {/* Recently graded */}
          <div>
            <div className="serif" style={{ fontSize: 18, fontWeight: 600, marginBottom: 10 }}>Recently graded</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
              {[
                { c:'PHIL 204', t:'Essay · Frameworks', g:'A-', n:91, fb:'Sharp argumentation. Tighten the second section.' },
                { c:'CS 301',   t:'PS-03 · Trees',     g:'B+', n:86, fb:'Solve correct, but proof of insertion missing.' },
                { c:'HIST 110', t:'Reading response §1', g:'A', n:94, fb:'Beautifully argued. Cite Said directly next time.' },
              ].map((g,i)=>(
                <div key={i} className="card" style={{ padding: 18 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div>
                      <div className="mono" style={{ fontSize: 10.5, color: 'var(--on-bg-3)' }}>{g.c}</div>
                      <div className="serif" style={{ fontSize: 16, fontWeight: 600, marginTop: 2 }}>{g.t}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div className="serif" style={{ fontSize: 30, fontWeight: 600, lineHeight: 1, color: 'var(--green)' }}>{g.g}</div>
                      <div style={{ fontSize: 11, color: 'var(--on-bg-3)' }}>{g.n}/100</div>
                    </div>
                  </div>
                  <div style={{ height: 4, background: 'var(--rule)', borderRadius: 999, marginTop: 12 }}>
                    <div style={{ height: '100%', width: `${g.n}%`, background: 'var(--green)', borderRadius: 999 }}/>
                  </div>
                  <p className="serif" style={{ fontSize: 13, fontStyle: 'italic', color: 'var(--on-bg-2)', marginTop: 12 }}>"{g.fb}"</p>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  </Frame>
);

const GradesScreen = ({ w = 1280, h = 832, ...t }) => (
  <Frame w={w} h={h} {...t}>
    <div style={{ display: 'flex', height: '100%' }}>
      <DesktopSidebar active="gr"/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopBar
          eyebrow="UNOFFICIAL TRANSCRIPT"
          title="Grades & progress"
          right={<>
            <button className="btn btn-ghost btn-sm"><I.download size={13}/> Download PDF</button>
          </>}
        />
        <main style={{ flex: 1, padding: 'var(--sp-6)', overflow: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--sp-5)' }}>

          {/* Top GPA card */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: 'var(--sp-5)' }}>
            <div className="card" style={{ padding: 'var(--sp-5)', background: 'var(--ink)', color: 'var(--cream)', position: 'relative', overflow: 'hidden' }}>
              <div className="eyebrow" style={{ color: 'var(--gold)' }}>CUMULATIVE GPA</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 6 }}>
                <div className="serif" style={{ fontSize: 76, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1 }}>3.74</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: 'var(--green)', fontSize: 13, fontWeight: 600 }}>
                  <I.trend size={14}/> +0.08
                </div>
              </div>
              <div style={{ fontSize: 13, opacity: .7, marginTop: 4 }}>72 credits earned · top 12% of class</div>

              <div style={{ display: 'flex', gap: 4, marginTop: 22 }}>
                {[3.4,3.5,3.5,3.6,3.7,3.74].map((v,i)=>(
                  <div key={i} style={{ flex: 1, textAlign: 'center' }}>
                    <div style={{ height: 60, display: 'flex', alignItems: 'flex-end' }}>
                      <div style={{ width: '100%', height: `${(v-3)*60}%`, background: i === 5 ? 'var(--terra)' : 'rgba(246,244,239,.25)', borderRadius: 3 }}/>
                    </div>
                    <div style={{ fontSize: 10, opacity: .6, marginTop: 4 }}>{['F23','S24','F24','S25','F25','S26'][i]}</div>
                    <div className="mono" style={{ fontSize: 10, marginTop: 1 }}>{v.toFixed(2)}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{ padding: 'var(--sp-5)' }}>
              <div className="eyebrow">Distribution · this term</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
                {[['A',3,'var(--green)'],['A−',2,'var(--green)'],['B+',1,'var(--gold)'],['B',0,'var(--rule)'],['B−',0,'var(--rule)']].map(([l,n,c],i)=>(
                  <div key={i} style={{ display: 'grid', gridTemplateColumns: '32px 1fr 24px', gap: 10, alignItems: 'center' }}>
                    <span className="serif" style={{ fontSize: 18, fontWeight: 600 }}>{l}</span>
                    <div style={{ height: 8, background: 'var(--rule-2)', borderRadius: 999 }}>
                      <div style={{ height: '100%', width: `${n*16}%`, background: c, borderRadius: 999 }}/>
                    </div>
                    <span style={{ fontSize: 12, color: 'var(--on-bg-3)', textAlign: 'right' }}>{n}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card" style={{ padding: 'var(--sp-5)' }}>
              <div className="eyebrow">Standing</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 12 }}>
                {[
                  ['Dean\u2019s list','5 semesters in a row','var(--terra)'],
                  ['Honours track','On track for cum laude','var(--gold)'],
                  ['Major requirements','24 / 36 credits done','var(--navy)'],
                  ['Electives','9 / 12 credits done','var(--green)'],
                ].map(([t,s,c],i)=>(
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, paddingTop: i ? 12 : 0, borderTop: i ? '1px solid var(--rule-2)' : 'none' }}>
                    <span style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--cream-2)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: c }}>
                      <I.award size={15}/>
                    </span>
                    <div>
                      <div style={{ fontSize: 12.5, fontWeight: 600 }}>{t}</div>
                      <div style={{ fontSize: 11, color: 'var(--on-bg-3)' }}>{s}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Term selector + table */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 14 }}>
              <div className="serif" style={{ fontSize: 20, fontWeight: 600 }}>Spring 2026</div>
              <span className="tag">In progress</span>
              <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
                {['F23','S24','F24','S25','F25','S26'].map((t,i)=>(
                  <button key={i} className={'btn btn-sm ' + (i === 5 ? 'btn-primary' : 'btn-ghost')}>{t}</button>
                ))}
              </div>
            </div>

            <div className="card" style={{ overflow: 'hidden' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 0.6fr 0.7fr 0.6fr 0.5fr 0.6fr', padding: '12px 18px', background: 'var(--cream-2)', gap: 12 }}>
                {['Course','Credits','Mid-term','Assignments','Final','Grade'].map((h,i)=>(
                  <div key={i} className="eyebrow" style={{ fontSize: 9.5, textAlign: i === 0 ? 'left' : 'right' }}>{h}</div>
                ))}
              </div>
              {[
                ['PHIL 204','Ethics of Technology',3,'A−','A','—','A−'],
                ['CS 301','Data Structures II',4,'B+','B+','—','B+'],
                ['HIST 110','Modern Empires',3,'A','A','—','A'],
                ['MATH 220','Real Analysis',4,'B','B+','—','B+'],
                ['ENG 215','Postcolonial Lit.',3,'A−','A','—','A'],
                ['SEM 010','Honours Seminar',1,'—','—','—','P'],
              ].map((r,i)=>(
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '1.6fr 0.6fr 0.7fr 0.6fr 0.5fr 0.6fr', padding: '14px 18px', alignItems: 'center', gap: 12, borderTop: '1px solid var(--rule-2)' }}>
                  <div>
                    <div className="mono" style={{ fontSize: 10.5, color: 'var(--on-bg-3)' }}>{r[0]}</div>
                    <div className="serif" style={{ fontSize: 14.5, fontWeight: 600 }}>{r[1]}</div>
                  </div>
                  <div style={{ textAlign: 'right', fontSize: 13 }}>{r[2]}</div>
                  <div style={{ textAlign: 'right' }}><span className="serif" style={{ fontSize: 14, fontWeight: 600 }}>{r[3]}</span></div>
                  <div style={{ textAlign: 'right' }}><span className="serif" style={{ fontSize: 14, fontWeight: 600 }}>{r[4]}</span></div>
                  <div style={{ textAlign: 'right', fontSize: 13, color: 'var(--on-bg-3)' }}>{r[5]}</div>
                  <div style={{ textAlign: 'right' }}>
                    <span className="serif" style={{ fontSize: 18, fontWeight: 600, padding: '2px 10px', borderRadius: 6, background: 'var(--green-tint)', color: 'var(--green)' }}>{r[6]}</span>
                  </div>
                </div>
              ))}
              <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 0.6fr 0.7fr 0.6fr 0.5fr 0.6fr', padding: '14px 18px', gap: 12, borderTop: '1px solid var(--rule)', background: 'var(--cream-2)' }}>
                <div className="serif" style={{ fontSize: 14, fontWeight: 600 }}>Term GPA · 3.82</div>
                <div style={{ textAlign: 'right', fontSize: 13, fontWeight: 600 }}>18 cr</div>
                <div/><div/><div/>
                <div style={{ textAlign: 'right', fontSize: 12, color: 'var(--on-bg-3)' }}>Provisional</div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  </Frame>
);

const CalendarScreen = ({ w = 1280, h = 832, ...t }) => {
  const days = ['Mon 9','Tue 10','Wed 11','Thu 12','Fri 13'];
  const hours = ['08','09','10','11','12','13','14','15','16','17'];
  const events = [
    { d:0, s:2, e:4, c:'PHIL 204', t:'Lecture · The trolley reframed',  loc:'Hall B-204', col:'navy' },
    { d:0, s:4.5, e:5.5, c:'CS 301', t:'Lab · Group B', loc:'Lab 3', col:'terra' },
    { d:0, s:7, e:8.5, c:'HIST 110', t:'Seminar · Empire & icon.', loc:'Rm 412', col:'gold' },
    { d:1, s:1, e:3, c:'MATH 220', t:'Lecture · Series',  loc:'Hall A-101', col:'green' },
    { d:1, s:6, e:7, c:'CS 301', t:'Office hours · Bhatti', loc:'Rm 211', col:'terra' },
    { d:2, s:2, e:4, c:'PHIL 204', t:'Lecture · Auditing AI',  loc:'Hall B-204', col:'navy' },
    { d:2, s:4.5, e:5.5, c:'ENG 215', t:'Workshop · Postcolonial',  loc:'Rm 305', col:'green' },
    { d:3, s:1, e:3, c:'MATH 220', t:'Recitation', loc:'Rm 207', col:'green' },
    { d:3, s:5, e:7, c:'PHIL 204', t:'Symposium · Dr. Aslam', loc:'Aud 1', col:'terra' },
    { d:4, s:1, e:2.5, c:'HIST 110', t:'Lecture · Iconography', loc:'Hall C-12', col:'gold' },
    { d:4, s:3, e:4, c:'STUDY', t:'Group study', loc:'Library', col:'cream' },
  ];
  return (
    <Frame w={w} h={h} {...t}>
      <div style={{ display: 'flex', height: '100%' }}>
        <DesktopSidebar active="cal"/>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          <TopBar
            title="Week 5 · 9–13 March"
            eyebrow="SPRING 2026"
            right={<>
              <button className="btn btn-ghost btn-sm">Day</button>
              <button className="btn btn-ghost btn-sm" style={{ background: 'var(--ink)', color: 'var(--cream)', border: 0 }}>Week</button>
              <button className="btn btn-ghost btn-sm">Month</button>
              <button className="btn btn-ghost btn-sm" style={{ width: 32, padding: 0 }}><I.arrL size={14}/></button>
              <button className="btn btn-ghost btn-sm" style={{ width: 32, padding: 0 }}><I.arr size={14}/></button>
            </>}
          />
          <main style={{ flex: 1, padding: 'var(--sp-6)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            {/* Day headers */}
            <div style={{ display: 'grid', gridTemplateColumns: '60px repeat(5, 1fr)', gap: 0, marginBottom: 8 }}>
              <div/>
              {days.map((d,i)=>(
                <div key={i} style={{ textAlign: 'center', padding: '8px 0', borderBottom: '1px solid var(--rule)' }}>
                  <div className="eyebrow" style={{ fontSize: 9.5 }}>{d.split(' ')[0]}</div>
                  <div className="serif" style={{ fontSize: 22, fontWeight: 600, color: i === 0 ? 'var(--terra)' : 'var(--on-bg)', marginTop: 2 }}>{d.split(' ')[1]}</div>
                </div>
              ))}
            </div>

            {/* Grid */}
            <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '60px repeat(5, 1fr)', gap: 0, position: 'relative', overflow: 'auto' }}>
              {/* Hour col */}
              <div>
                {hours.map((h,i)=>(
                  <div key={i} style={{ height: 64, paddingRight: 8, textAlign: 'right', fontSize: 10.5, color: 'var(--on-bg-3)' }} className="mono">{h}:00</div>
                ))}
              </div>

              {/* Day columns */}
              {days.map((_,di)=>(
                <div key={di} style={{ position: 'relative', borderLeft: '1px solid var(--rule-2)' }}>
                  {hours.map((_,i)=>(
                    <div key={i} style={{ height: 64, borderTop: '1px solid var(--rule-2)' }}/>
                  ))}
                  {events.filter(e => e.d === di).map((e,i)=>(
                    <div key={i} style={{
                      position: 'absolute', left: 4, right: 4,
                      top: e.s * 64, height: (e.e - e.s) * 64 - 4,
                      background: `var(--${e.col}-tint, var(--cream-2))`,
                      borderLeft: `3px solid var(--${e.col})`,
                      borderRadius: 6,
                      padding: '6px 8px',
                      overflow: 'hidden',
                    }}>
                      <div className="mono" style={{ fontSize: 9.5, color: `var(--${e.col})`, fontWeight: 600 }}>{e.c}</div>
                      <div className="serif" style={{ fontSize: 12, fontWeight: 600, marginTop: 2, lineHeight: 1.2 }}>{e.t}</div>
                      <div style={{ fontSize: 10, color: 'var(--on-bg-3)', marginTop: 2 }}>{e.loc}</div>
                    </div>
                  ))}

                  {/* Now line on Mon */}
                  {di === 0 && (
                    <div style={{ position: 'absolute', left: 0, right: 0, top: 2 * 64 + 24, borderTop: '1.5px solid var(--terra)' }}>
                      <span style={{ position: 'absolute', left: -6, top: -5, width: 10, height: 10, borderRadius: '50%', background: 'var(--terra)' }}/>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </Frame>
  );
};

Object.assign(window, { AssignmentsScreen, GradesScreen, CalendarScreen });
