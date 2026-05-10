// courses.jsx — Catalog (browse), My Courses, Course Detail

const COURSE_PALETTE = [
  { code:'PHIL 204', title:'Ethics of Technology',    prof:'Prof. R. Saeed',  credits:3, dept:'Philosophy', cov:'cover-ink',   tag:'Core' },
  { code:'CS 301',   title:'Data Structures II',      prof:'Dr. A. Bhatti',   credits:4, dept:'Computer Sci.', cov:'cover-terra', tag:'Lab' },
  { code:'HIST 110', title:'Modern Empires',          prof:'Prof. M. Yusra',  credits:3, dept:'History', cov:'cover-gold',  tag:'Seminar' },
  { code:'MATH 220', title:'Real Analysis',           prof:'Dr. K. Iqbal',    credits:4, dept:'Mathematics', cov:'cover-cream', tag:'Core' },
  { code:'ENG 215',  title:'Postcolonial Lit.',       prof:'Prof. S. Daud',   credits:3, dept:'English', cov:'cover-green', tag:'Elective' },
  { code:'PSY 102',  title:'Mind & Behaviour',        prof:'Dr. N. Hashmi',   credits:3, dept:'Psychology', cov:'cover-terra', tag:'Open' },
  { code:'BIO 240',  title:'Cell Biology',            prof:'Dr. F. Anwar',    credits:4, dept:'Biology', cov:'cover-green', tag:'Lab' },
  { code:'ECON 150', title:'Microeconomics',          prof:'Prof. T. Riaz',   credits:3, dept:'Economics', cov:'cover-ink', tag:'Core' },
];

const CourseCover = ({ cov, code, big, small }) => (
  <div className={'cover ' + cov} style={{ width: '100%', aspectRatio: big ? '16/7' : '16/9', position: 'relative' }}>
    <div style={{ position: 'absolute', inset: 0, padding: small ? 10 : 16, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', zIndex: 1 }}>
      <div className="mono" style={{ fontSize: small ? 9 : 10.5, opacity: .8, letterSpacing: '0.1em' }}>{code}</div>
      <div className="serif" style={{ fontSize: small ? 18 : (big ? 32 : 22), fontWeight: 600, lineHeight: 1, fontStyle: 'italic', letterSpacing: '-0.01em' }}>
        {code.split(' ')[0]}
      </div>
    </div>
  </div>
);

const CatalogScreen = ({ w = 1280, h = 832, ...t }) => (
  <Frame w={w} h={h} {...t}>
    <div style={{ display: 'flex', height: '100%' }}>
      <DesktopSidebar active="cat"/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopBar
          eyebrow="SPRING 2026 · ENROLMENT OPEN"
          title="Course catalog"
          right={<button className="btn btn-primary"><I.plus size={14}/> Petition course</button>}
        />
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '232px 1fr', overflow: 'hidden' }}>
          {/* Filters */}
          <aside style={{ borderRight: '1px solid var(--rule)', padding: 'var(--sp-5)', overflow: 'auto' }}>
            <div className="eyebrow" style={{ marginBottom: 10 }}>Filters</div>

            <div style={{ marginBottom: 18 }}>
              <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8 }}>Department</div>
              {['Philosophy','Computer Sci.','Mathematics','History','English','Biology','Economics','Psychology'].map((d,i)=>(
                <label key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, padding: '4px 0' }}>
                  <span style={{ width: 14, height: 14, borderRadius: 3, border: '1.5px solid var(--rule)', background: i<2 ? 'var(--navy)' : 'transparent', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                    {i<2 && <I.check size={9} stroke="#f6f4ef" sw={2.8}/>}
                  </span>
                  <span>{d}</span>
                  <span style={{ marginLeft: 'auto', color: 'var(--on-bg-4)', fontSize: 11 }}>{[34,28,22,19,15,17,21,12][i]}</span>
                </label>
              ))}
            </div>

            <div style={{ marginBottom: 18 }}>
              <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8 }}>Level</div>
              <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                {['100','200','300','400'].map((l,i)=>(
                  <span key={i} className={'tag' + (i === 1 ? ' tag-navy' : '')} style={{ height: 24 }}>{l}</span>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 18 }}>
              <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8 }}>Credits</div>
              <div style={{ display: 'flex', gap: 4 }}>
                {['1','2','3','4'].map((l,i)=>(
                  <span key={i} className={'tag' + (i >= 2 ? ' tag-navy' : '')} style={{ height: 24 }}>{l}</span>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 18 }}>
              <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8 }}>Schedule</div>
              {['Mornings','Afternoons','Evenings','Online'].map((d,i)=>(
                <label key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, padding: '4px 0' }}>
                  <span style={{ width: 14, height: 14, borderRadius: 3, border: '1.5px solid var(--rule)' }}/>
                  <span>{d}</span>
                </label>
              ))}
            </div>

            <button className="btn btn-ghost btn-sm" style={{ width: '100%' }}>Reset filters</button>
          </aside>

          {/* Results */}
          <div style={{ padding: 'var(--sp-5)', overflow: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
              <div style={{ position: 'relative', flex: 1, maxWidth: 360 }}>
                <I.search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--on-bg-3)' }}/>
                <input className="input" placeholder="Find a course, professor, or topic" style={{ paddingLeft: 30 }}/>
              </div>
              <span className="tag tag-navy">Computer Sci. ×</span>
              <span className="tag tag-navy">Philosophy ×</span>
              <span className="tag tag-navy">Level 200 ×</span>
              <div style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--on-bg-3)' }}>
                <span style={{ color: 'var(--on-bg)' }}>62</span> courses · sort by <b style={{ color: 'var(--on-bg)' }}>Recommended</b> <I.chev size={12} style={{ verticalAlign: 'middle' }}/>
              </div>
            </div>

            {/* Featured row */}
            <div style={{ marginBottom: 24 }}>
              <div className="eyebrow" style={{ marginBottom: 10 }}>Featured this term</div>
              <div className="card" style={{ padding: 0, display: 'grid', gridTemplateColumns: '1.2fr 1fr', overflow: 'hidden', minHeight: 180 }}>
                <CourseCover cov="cover-ink" code="PHIL 204" big/>
                <div style={{ padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <span className="mono" style={{ fontSize: 11, color: 'var(--on-bg-3)' }}>PHIL 204 · 3 cr</span>
                      <span className="tag tag-terra">Most enrolled</span>
                    </div>
                    <div className="serif" style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.01em', marginBottom: 6 }}>Ethics of Technology</div>
                    <p style={{ fontSize: 13, color: 'var(--on-bg-2)', margin: 0, lineHeight: 1.55 }}>
                      A close reading of how moral frameworks meet machine systems. Includes a 4-week studio building auditable AI guidelines.
                    </p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 14 }}>
                    <div className="avatar avatar-sm">RS</div>
                    <div style={{ fontSize: 12, color: 'var(--on-bg-3)' }}>Prof. R. Saeed · M/W 10:00</div>
                    <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 4, color: 'var(--gold)', fontSize: 12 }}>
                      <I.star size={12} fill="currentColor"/> 4.8 · 218 reviews
                    </span>
                    <button className="btn btn-primary btn-sm">Enrol</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Grid */}
            <div className="eyebrow" style={{ marginBottom: 10 }}>All courses</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
              {COURSE_PALETTE.map((c, i) => (
                <div key={i} className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <CourseCover cov={c.cov} code={c.code}/>
                  <div style={{ padding: 14, flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span className="mono" style={{ fontSize: 10.5, color: 'var(--on-bg-3)' }}>{c.code}</span>
                      <span className="tag" style={{ height: 18, fontSize: 10 }}>{c.tag}</span>
                      <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--on-bg-3)' }}>{c.credits} cr</span>
                    </div>
                    <div className="serif" style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.005em' }}>{c.title}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--on-bg-3)' }}>{c.prof} · {c.dept}</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 'auto', paddingTop: 8 }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--on-bg-3)' }}>
                        <I.users size={12}/> {120 + i*23}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'var(--gold)' }}>
                        <I.star size={11} fill="currentColor"/> 4.{6 - (i%3)}
                      </span>
                      <button className={'btn ' + (i < 3 ? 'btn-primary' : 'btn-ghost') + ' btn-sm'} style={{ marginLeft: 'auto' }}>
                        {i < 3 ? 'Enrol' : 'View'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </Frame>
);

const MyCoursesScreen = ({ w = 1280, h = 832, ...t }) => (
  <Frame w={w} h={h} {...t}>
    <div style={{ display: 'flex', height: '100%' }}>
      <DesktopSidebar active="mine"/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopBar
          eyebrow="SPRING 2026 · 18 of 24 credits"
          title="My courses"
          right={<>
            <button className="btn btn-ghost btn-sm"><I.filter size={13}/> Filter</button>
            <button className="btn btn-primary btn-sm"><I.plus size={13}/> Add course</button>
          </>}
        />
        <main style={{ flex: 1, padding: 'var(--sp-6)', overflow: 'auto' }}>
          {/* Term summary */}
          <div className="card" style={{ padding: 'var(--sp-5)', marginBottom: 'var(--sp-5)', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 24 }}>
            {[
              ['Active','6','Modules in progress'],
              ['Avg. progress','58%','Across all modules'],
              ['Attendance','92%','Term to date'],
              ['Avg. grade','A-','Cumulative this term'],
              ['Hours / week','17.4','Lectures + study'],
            ].map(([l,v,s],i)=>(
              <div key={i} style={{ paddingLeft: i ? 24 : 0, borderLeft: i ? '1px solid var(--rule-2)' : 'none' }}>
                <div className="eyebrow">{l}</div>
                <div className="serif" style={{ fontSize: 26, fontWeight: 600, marginTop: 4, letterSpacing: '-0.02em' }}>{v}</div>
                <div style={{ fontSize: 11.5, color: 'var(--on-bg-3)' }}>{s}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 24, borderBottom: '1px solid var(--rule)', marginBottom: 18 }}>
            {['In progress · 6','Completed · 14','Wishlist · 3','Archived · 8'].map((t,i)=>(
              <div key={i} style={{
                padding: '12px 0', fontSize: 13, fontWeight: i === 0 ? 600 : 500,
                color: i === 0 ? 'var(--on-bg)' : 'var(--on-bg-3)',
                borderBottom: i === 0 ? '2px solid var(--terra)' : '2px solid transparent',
                marginBottom: -1,
              }}>{t}</div>
            ))}
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
              <button className="btn btn-ghost btn-sm" style={{ padding: 8 }}><I.grid size={14}/></button>
              <button className="btn btn-ghost btn-sm" style={{ padding: 8, background: 'var(--surface-2)' }}><I.burger size={14}/></button>
            </div>
          </div>

          {/* List */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {COURSE_PALETTE.slice(0,6).map((c,i)=>{
              const progress = [62,41,78,33,55,12][i];
              const next = ['Lecture · Today 10:00','Lab · Today 12:30','Seminar · Today 15:00','Lecture · Tomorrow 09:00','Reading due Fri','Quiz Wed 14:00'][i];
              const att = [92,88,96,84,90,100][i];
              const grade = ['A-','B+','A','B','A-','—'][i];
              return (
                <div key={i} style={{ display: 'grid',
                                      gridTemplateColumns: '90px 2fr 1.4fr 0.9fr 0.7fr 110px',
                                      gap: 16, alignItems: 'center',
                                      padding: '14px 4px', borderTop: i ? '1px solid var(--rule-2)' : '1px solid var(--rule)' }}>
                  <div className={'cover ' + c.cov} style={{ height: 60 }}>
                    <span className="serif" style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 18, fontStyle: 'italic', zIndex: 1 }}>{c.code.split(' ')[0]}</span>
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className="mono" style={{ fontSize: 11, color: 'var(--on-bg-3)' }}>{c.code}</span>
                      <span className="tag" style={{ height: 18, fontSize: 10 }}>{c.tag}</span>
                    </div>
                    <div className="serif" style={{ fontSize: 17, fontWeight: 600, marginTop: 2 }}>{c.title}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--on-bg-3)' }}>{c.prof}</div>
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--on-bg-3)', marginBottom: 4 }}>
                      <span>Progress</span><span style={{ color: 'var(--on-bg)', fontWeight: 600 }}>{progress}%</span>
                    </div>
                    <div style={{ height: 4, background: 'var(--rule)', borderRadius: 999 }}>
                      <div style={{ height: '100%', width: `${progress}%`, background: 'var(--navy)', borderRadius: 999 }}/>
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--on-bg-3)', marginTop: 6 }}>{next}</div>
                  </div>
                  <div>
                    <div className="eyebrow">Attendance</div>
                    <div className="serif" style={{ fontSize: 18, fontWeight: 600, marginTop: 2, color: att < 85 ? 'var(--amber)' : 'var(--on-bg)' }}>{att}%</div>
                  </div>
                  <div>
                    <div className="eyebrow">Grade</div>
                    <div className="serif" style={{ fontSize: 18, fontWeight: 600, marginTop: 2, color: grade === '—' ? 'var(--on-bg-4)' : 'var(--on-bg)' }}>{grade}</div>
                  </div>
                  <button className="btn btn-ghost btn-sm" style={{ width: '100%' }}>Open <I.arr size={12}/></button>
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  </Frame>
);

const CourseDetailScreen = ({ w = 1280, h = 832, ...t }) => (
  <Frame w={w} h={h} {...t}>
    <div style={{ display: 'flex', height: '100%' }}>
      <DesktopSidebar active="mine"/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopBar
          breadcrumb={['My courses', 'PHIL 204', 'Module 3 — The trolley, reframed']}
          right={<button className="btn btn-ghost btn-sm"><I.pin size={13}/> Pin</button>}
        />
        {/* Hero */}
        <div style={{ background: 'var(--ink)', color: 'var(--cream)', padding: '28px 32px 24px', position: 'relative', overflow: 'hidden' }}>
          <div className="mono" style={{ fontSize: 11, opacity: .65, letterSpacing: '0.1em' }}>PHIL 204 · 3 CREDITS · SPRING 2026</div>
          <h1 className="serif" style={{ fontSize: 36, fontWeight: 600, letterSpacing: '-0.015em', margin: '4px 0 6px' }}>
            Ethics of <span style={{ fontStyle: 'italic', color: 'var(--terra)' }}>Technology</span>
          </h1>
          <p style={{ fontSize: 13.5, color: 'rgba(246,244,239,.65)', maxWidth: 640, margin: 0 }}>
            A close reading of how moral frameworks meet machine systems — from the trolley to training data.
          </p>
          <div style={{ display: 'flex', gap: 24, marginTop: 18, fontSize: 12, alignItems: 'center' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div className="avatar avatar-sm" style={{ background: 'rgba(246,244,239,.15)', color: 'var(--cream)' }}>RS</div>
              Prof. R. Saeed
            </span>
            <span style={{ opacity: .55 }}>·</span>
            <span><I.cal size={12} style={{ verticalAlign: '-2px', marginRight: 4 }}/> M/W 10:00 — Hall B-204</span>
            <span style={{ opacity: .55 }}>·</span>
            <span><I.users size={12} style={{ verticalAlign: '-2px', marginRight: 4 }}/> 248 enrolled</span>
            <button className="btn btn-terra btn-sm" style={{ marginLeft: 'auto' }}><I.checkc size={13}/> Mark today's attendance</button>
          </div>

          {/* Decoration */}
          <svg style={{ position: 'absolute', right: -50, top: -50, opacity: .08 }} width="280" height="280" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="48" stroke="white" strokeWidth=".4" fill="none"/>
            <circle cx="50" cy="50" r="36" stroke="white" strokeWidth=".4" fill="none"/>
            <circle cx="50" cy="50" r="24" stroke="white" strokeWidth=".4" fill="none"/>
          </svg>
        </div>

        {/* Tabs */}
        <div style={{ padding: '0 32px', borderBottom: '1px solid var(--rule)', display: 'flex', gap: 28, background: 'var(--surface)' }}>
          {['Modules','Syllabus','Assignments','Attendance','Discussion','People','Grades'].map((t,i)=>(
            <div key={i} style={{ padding: '14px 0', fontSize: 13, fontWeight: i === 0 ? 600 : 500, color: i === 0 ? 'var(--on-bg)' : 'var(--on-bg-3)', borderBottom: i === 0 ? '2px solid var(--terra)' : '2px solid transparent', marginBottom: -1 }}>{t}</div>
          ))}
        </div>

        <main style={{ flex: 1, padding: 'var(--sp-6)', display: 'grid', gridTemplateColumns: '1fr 320px', gap: 'var(--sp-5)', overflow: 'auto' }}>
          {/* Modules list */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 14 }}>
              <div>
                <div className="eyebrow">Course outline</div>
                <div className="serif" style={{ fontSize: 22, fontWeight: 600 }}>5 modules · 14 weeks</div>
              </div>
              <div style={{ fontSize: 12, color: 'var(--on-bg-3)' }}>Overall progress · <b style={{ color: 'var(--on-bg)' }}>62%</b></div>
            </div>

            {[
              { n:'I',  t:'Foundations & frameworks',     w:'Weeks 1–2', s:'done', items:5 },
              { n:'II', t:'Consequences & calculation',   w:'Weeks 3–4', s:'done', items:6 },
              { n:'III',t:'The trolley, reframed',        w:'Weeks 5–7', s:'now',  items:7 },
              { n:'IV', t:'Auditing machine systems',     w:'Weeks 8–10',s:'next', items:6 },
              { n:'V',  t:'Studio · build & defend',      w:'Weeks 11–14',s:'next',items:4 },
            ].map((m,i)=>(
              <div key={i} className="card" style={{ marginBottom: 10, overflow: 'hidden' }}>
                <div style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 14, background: m.s === 'now' ? 'var(--cream-2)' : 'var(--paper)' }}>
                  <span className="serif" style={{ width: 36, height: 36, borderRadius: '50%', border: '1px solid var(--rule)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontStyle: 'italic', fontWeight: 600, fontSize: 14, background: m.s === 'done' ? 'var(--green)' : (m.s === 'now' ? 'var(--ink)' : 'var(--paper)'), color: m.s === 'done' ? '#fff' : (m.s === 'now' ? 'var(--cream)' : 'var(--on-bg-3)'), borderColor: m.s === 'done' ? 'var(--green)' : (m.s === 'now' ? 'var(--ink)' : 'var(--rule)') }}>
                    {m.s === 'done' ? <I.check size={14} stroke="#fff" sw={2.5}/> : m.n}
                  </span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className="mono" style={{ fontSize: 10.5, color: 'var(--on-bg-3)' }}>MOD {m.n}</span>
                      <span style={{ fontSize: 11, color: 'var(--on-bg-3)' }}>· {m.w}</span>
                      {m.s === 'now' && <span className="tag tag-terra" style={{ height: 18 }}>Now playing</span>}
                    </div>
                    <div className="serif" style={{ fontSize: 17, fontWeight: 600, marginTop: 2 }}>{m.t}</div>
                  </div>
                  <span style={{ fontSize: 11.5, color: 'var(--on-bg-3)' }}>{m.items} items</span>
                  <I.chev size={14} style={{ transform: m.s === 'now' ? 'rotate(180deg)' : 'none', color: 'var(--on-bg-3)' }}/>
                </div>

                {m.s === 'now' && (
                  <div style={{ padding: '4px 18px 14px', background: 'var(--cream-2)', borderTop: '1px solid var(--rule-2)' }}>
                    {[
                      { t:'Lecture 7 · The Foot/Thomson divide', d:'Reading · 28 pp.', icon:I.doc, done:true },
                      { t:'Lecture 8 · Reframing autonomy', d:'Video · 42 min · Today', icon:I.play, current:true },
                      { t:'Discussion · Section A', d:'Thread · 12 replies', icon:I.msg },
                      { t:'Reading · Selected essays', d:'PDF · 6 files', icon:I.doc },
                      { t:'Essay · Trolley reframed', d:'Due Tomorrow 23:59', icon:I.upload, due:true },
                    ].map((x,j)=>(
                      <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderTop: j ? '1px solid var(--rule-2)' : '1px solid var(--rule-2)' }}>
                        <span style={{ width: 24, height: 24, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: 6, background: x.done ? 'var(--green-tint)' : (x.current ? 'var(--terra-tint)' : 'var(--surface)'), color: x.done ? 'var(--green)' : (x.current ? 'var(--terra-2)' : 'var(--on-bg-3)') }}>
                          <x.icon size={13}/>
                        </span>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 13, fontWeight: x.current ? 600 : 500 }}>
                            {x.t}
                            {x.current && <span style={{ marginLeft: 8, fontSize: 10.5, color: 'var(--terra-2)', fontWeight: 600 }}>● LIVE</span>}
                          </div>
                          <div style={{ fontSize: 11, color: x.due ? 'var(--red)' : 'var(--on-bg-3)' }}>{x.d}</div>
                        </div>
                        <I.chevR size={12} style={{ color: 'var(--on-bg-4)' }}/>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right rail */}
          <aside style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div className="card" style={{ padding: 16 }}>
              <div className="eyebrow">Your standing</div>
              <div className="serif" style={{ fontSize: 26, fontWeight: 600, marginTop: 4 }}>Grade · A−</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: 'var(--on-bg-3)', marginTop: 8 }}>
                <span>Attendance · <b style={{ color: 'var(--green)' }}>96%</b></span>
                <span>Submissions · <b style={{ color: 'var(--on-bg)' }}>7/8</b></span>
              </div>
            </div>

            <div className="card" style={{ padding: 16 }}>
              <div className="eyebrow">Office hours</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 8 }}>
                <div className="avatar">RS</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>Prof. R. Saeed</div>
                  <div style={{ fontSize: 11, color: 'var(--on-bg-3)' }}>Tue/Thu 14:00–16:00 · Rm 412</div>
                </div>
              </div>
              <button className="btn btn-ghost btn-sm" style={{ width: '100%', marginTop: 10 }}>Book a slot</button>
            </div>

            <div className="card" style={{ padding: 16 }}>
              <div className="eyebrow">Resources</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '8px 0 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  ['Syllabus.pdf', '2.4 MB'],
                  ['Reading list — week 5', '8 articles'],
                  ['Essay rubric', 'PDF · 1.1 MB'],
                  ['Lecture slides bundle', '64 files'],
                ].map(([a,b],i)=>(
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12.5 }}>
                    <I.doc size={13} style={{ color: 'var(--on-bg-3)' }}/>
                    <span style={{ flex: 1 }}>{a}</span>
                    <span style={{ color: 'var(--on-bg-3)', fontSize: 11 }}>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </main>
      </div>
    </div>
  </Frame>
);

Object.assign(window, { CatalogScreen, MyCoursesScreen, CourseDetailScreen, COURSE_PALETTE, CourseCover });
