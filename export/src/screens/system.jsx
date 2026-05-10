// system.jsx — Notifications, Profile/Settings, Empty/Error states

const NotificationsScreen = ({ w = 1280, h = 832, ...t }) => (
  <Frame w={w} h={h} {...t}>
    <div style={{ display: 'flex', height: '100%' }}>
      <DesktopSidebar active="not"/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopBar
          eyebrow="5 UNREAD"
          title="Inbox"
          right={<>
            <button className="btn btn-ghost btn-sm">Mark all read</button>
            <button className="btn btn-ghost btn-sm"><I.set size={13}/> Preferences</button>
          </>}
        />
        <main style={{ flex: 1, display: 'grid', gridTemplateColumns: '240px 1fr 1fr', overflow: 'hidden' }}>
          {/* Filter rail */}
          <aside style={{ borderRight: '1px solid var(--rule)', padding: 'var(--sp-5)' }}>
            <div className="eyebrow" style={{ marginBottom: 10 }}>Folders</div>
            {[
              ['All','24','inbox',true],
              ['Mentions','3','msg'],
              ['Grades','2','award'],
              ['Attendance','5','checkc'],
              ['Assignments','9','doc'],
              ['Announcements','5','bell'],
            ].map(([l,n,ic,active],i)=>(
              <div key={i} className={'nav-item' + (active ? ' active' : '')} style={{ marginBottom: 2 }}>
                {React.createElement(I[ic], { size: 15 })}
                <span>{l}</span>
                <span style={{ marginLeft: 'auto', fontSize: 11, color: active ? 'var(--cream)' : 'var(--on-bg-3)' }}>{n}</span>
              </div>
            ))}
            <div className="eyebrow" style={{ marginTop: 18, marginBottom: 10 }}>By course</div>
            {COURSE_PALETTE.slice(0,5).map((c,i)=>(
              <div key={i} className="nav-item" style={{ marginBottom: 2 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: ['var(--ink)','var(--terra)','var(--gold)','var(--cream-3)','var(--green)'][i] }}/>
                <span className="mono" style={{ fontSize: 11 }}>{c.code}</span>
              </div>
            ))}
          </aside>

          {/* List */}
          <div style={{ borderRight: '1px solid var(--rule)', overflow: 'auto' }}>
            {[
              { tag:'GRADE', col:'green', from:'Prof. R. Saeed', course:'PHIL 204', t:'Essay · Frameworks graded · A−', preview:'Sharp argumentation. Tighten your second section — see margin notes…', time:'2m', unread:true, sel:true },
              { tag:'DUE',   col:'red',   from:'Course system', course:'PHIL 204', t:'Essay · Trolley reframed due tomorrow', preview:'Your draft is at 1,820 / 2,500 words. Submit by 23:59 to avoid…', time:'1h', unread:true },
              { tag:'ATTENDANCE', col:'amber', from:'Registrar', course:'MATH 220', t:'Attendance below 90% — heads up', preview:'You\u2019ve missed 2 of 16 sessions. Minimum is 75%, but the…', time:'3h', unread:true },
              { tag:'MENTION', col:'navy', from:'Lina P.', course:'CS 301', t:'@maya — can you check my B-tree proof?', preview:'I think my insertion case 2 is wrong. Posted in the discussion…', time:'5h', unread:true },
              { tag:'ANNOUNCE', col:'gold', from:'Library', course:'University', t:'Library hours extended for finals', preview:'24/7 access from Mar 18. Quiet floors on 3 and 4…', time:'1d' },
              { tag:'GRADE', col:'green', from:'Dr. K. Iqbal', course:'MATH 220', t:'Quiz 2 graded · B+', preview:'Solid work. Watch your sign on partial fractions…', time:'2d' },
              { tag:'ATTENDANCE', col:'green', from:'Course system', course:'PHIL 204', t:'Marked present · Lecture 7', preview:'Attendance recorded for 7 Mar at 10:02.', time:'2d' },
              { tag:'MENTION', col:'navy', from:'Omar K.', course:'PHIL 204', t:'@maya thanks for the notes!', preview:'Saved my life. Sending coffee.', time:'3d' },
            ].map((n,i)=>(
              <div key={i} style={{
                padding: '14px 18px',
                borderBottom: '1px solid var(--rule-2)',
                background: n.sel ? 'var(--cream-2)' : 'var(--paper)',
                position: 'relative',
                cursor: 'pointer',
              }}>
                {n.unread && <span style={{ position: 'absolute', left: 6, top: 22, width: 6, height: 6, borderRadius: '50%', background: 'var(--terra)' }}/>}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <span className={'tag tag-' + n.col} style={{ height: 18, fontSize: 9.5, fontWeight: 700 }}>{n.tag}</span>
                  <span className="mono" style={{ fontSize: 10.5, color: 'var(--on-bg-3)' }}>{n.course}</span>
                  <span style={{ marginLeft: 'auto', fontSize: 10.5, color: 'var(--on-bg-3)' }}>{n.time}</span>
                </div>
                <div style={{ fontSize: 13.5, fontWeight: n.unread ? 600 : 500 }}>{n.t}</div>
                <div style={{ fontSize: 11.5, color: 'var(--on-bg-3)', marginTop: 2 }}>
                  <b style={{ color: 'var(--on-bg-2)', fontWeight: 600 }}>{n.from}</b> · {n.preview}
                </div>
              </div>
            ))}
          </div>

          {/* Detail pane */}
          <div style={{ padding: 'var(--sp-6)', overflow: 'auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <span className="tag tag-green">● GRADE</span>
              <span className="mono" style={{ fontSize: 11, color: 'var(--on-bg-3)' }}>PHIL 204</span>
              <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--on-bg-3)' }}>2 min ago</span>
            </div>
            <h2 className="serif" style={{ fontSize: 26, fontWeight: 600, letterSpacing: '-0.01em', margin: '0 0 6px' }}>
              Essay · Frameworks graded — A−
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
              <div className="avatar avatar-sm">RS</div>
              <span style={{ fontSize: 12.5 }}><b>Prof. R. Saeed</b> — Faculty of Arts</span>
            </div>

            <div className="card" style={{ padding: 18, marginBottom: 18, background: 'var(--cream-2)', border: 0 }}>
              <p className="serif" style={{ fontStyle: 'italic', fontSize: 16, lineHeight: 1.5, margin: 0 }}>
                "Sharp argumentation. The opening framing of utilitarian calculus is one of the cleaner ones I've read this term. Tighten your second section — the move from autonomy to consent feels rushed, and the Foot/Thomson contrast deserves more space than a paragraph."
              </p>
              <div style={{ marginTop: 12, fontSize: 12, color: 'var(--on-bg-3)' }}>— Margin note, p. 4</div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12, marginBottom: 18 }}>
              {[['Score','91/100'],['Class median','82'],['Position','Top 18%']].map(([l,v],i)=>(
                <div key={i} className="card" style={{ padding: 14 }}>
                  <div className="eyebrow">{l}</div>
                  <div className="serif" style={{ fontSize: 22, fontWeight: 600, marginTop: 2 }}>{v}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-primary"><I.doc size={14}/> Open submission</button>
              <button className="btn btn-ghost"><I.msg size={14}/> Reply to professor</button>
            </div>
          </div>
        </main>
      </div>
    </div>
  </Frame>
);

const ProfileScreen = ({ w = 1280, h = 832, ...t }) => (
  <Frame w={w} h={h} {...t}>
    <div style={{ display: 'flex', height: '100%' }}>
      <DesktopSidebar active="set"/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopBar title="Profile & settings" eyebrow="ACCOUNT"/>

        <main style={{ flex: 1, padding: 'var(--sp-6)', overflow: 'auto', display: 'grid', gridTemplateColumns: '220px 1fr', gap: 'var(--sp-6)' }}>
          {/* Settings nav */}
          <aside>
            <div className="eyebrow" style={{ marginBottom: 8 }}>Sections</div>
            {[
              ['Profile', I.user, true],
              ['Account & login', I.set],
              ['Notifications', I.bell],
              ['Privacy', I.eye],
              ['Connected apps', I.link],
              ['Accessibility', I.sun],
              ['Honour code', I.award],
            ].map(([l,Ic,active],i)=>(
              <div key={i} className={'nav-item' + (active ? ' active' : '')}>
                <Ic size={15}/>
                <span>{l}</span>
              </div>
            ))}
          </aside>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-5)' }}>
            {/* Identity card */}
            <div className="card" style={{ padding: 'var(--sp-6)', display: 'grid', gridTemplateColumns: '120px 1fr auto', gap: 'var(--sp-5)', alignItems: 'center' }}>
              <div style={{ width: 96, height: 96, borderRadius: '50%', background: 'var(--terra-tint)', color: 'var(--terra-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--serif)', fontSize: 36, fontWeight: 600, fontStyle: 'italic', position: 'relative' }}>
                MN
                <button style={{ position: 'absolute', bottom: 0, right: 0, width: 28, height: 28, borderRadius: '50%', background: 'var(--ink)', color: 'var(--cream)', border: '2px solid var(--paper)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><I.upload size={12} sw={2}/></button>
              </div>
              <div>
                <div className="eyebrow">STUDENT · ARK-2024-2381</div>
                <h2 className="serif" style={{ fontSize: 30, fontWeight: 600, letterSpacing: '-0.015em', margin: '4px 0 4px' }}>Maya Noor</h2>
                <div style={{ fontSize: 13, color: 'var(--on-bg-2)' }}>BSc Philosophy & Computer Science · Year 3 · Spring 2026</div>
                <div style={{ display: 'flex', gap: 14, marginTop: 8, fontSize: 12, color: 'var(--on-bg-3)' }}>
                  <span><I.loc size={12} style={{ verticalAlign: '-2px', marginRight: 4 }}/> Karachi · Faculty of Arts</span>
                  <span><I.cal size={12} style={{ verticalAlign: '-2px', marginRight: 4 }}/> Joined Sep 2023</span>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <button className="btn btn-primary btn-sm">Edit profile</button>
                <button className="btn btn-ghost btn-sm">View public card</button>
              </div>
            </div>

            {/* Form */}
            <div className="card" style={{ padding: 'var(--sp-6)' }}>
              <div className="eyebrow" style={{ marginBottom: 4 }}>Personal</div>
              <div className="serif" style={{ fontSize: 18, fontWeight: 600, marginBottom: 18 }}>How you appear on ARKU</div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div><label className="label">Display name</label><input className="input" defaultValue="Maya Noor"/></div>
                <div><label className="label">Pronouns</label><input className="input" defaultValue="she / her"/></div>
                <div><label className="label">University email</label><input className="input" defaultValue="m.noor@arku.edu" disabled style={{ background: 'var(--cream-2)' }}/></div>
                <div><label className="label">Personal email</label><input className="input" defaultValue="maya.n@gmail.com"/></div>
                <div style={{ gridColumn: 'span 2' }}>
                  <label className="label">Bio (visible to classmates)</label>
                  <textarea className="input" defaultValue="Hybrid kid — half philosophy, half code. Currently obsessed with the messy edges of algorithmic ethics." style={{ height: 76, padding: 10, lineHeight: 1.5 }}/>
                </div>
                <div><label className="label">Major</label>
                  <select className="input"><option>Philosophy & CS (joint)</option></select>
                </div>
                <div><label className="label">Year</label>
                  <select className="input"><option>Year 3</option></select>
                </div>
              </div>

              <div className="divider" style={{ margin: '24px 0' }}/>

              <div className="eyebrow" style={{ marginBottom: 4 }}>Privacy</div>
              <div className="serif" style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Who sees what</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  ['Show me in classmate directory','Visible to enrolled students only', true],
                  ['Allow classmates to message me','Direct messages from same course', true],
                  ['Show GPA on public card','Hidden by default', false],
                  ['Allow research opt-in','Anonymous learning analytics', true],
                ].map(([t,d,on],i)=>(
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 0', borderTop: i ? '1px solid var(--rule-2)' : 'none' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13.5, fontWeight: 500 }}>{t}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--on-bg-3)' }}>{d}</div>
                    </div>
                    <div style={{ width: 38, height: 22, borderRadius: 999, background: on ? 'var(--navy)' : 'var(--rule)', position: 'relative' }}>
                      <div style={{ position: 'absolute', top: 2, left: on ? 18 : 2, width: 18, height: 18, borderRadius: '50%', background: 'var(--paper)', boxShadow: '0 1px 2px rgba(0,0,0,.2)' }}/>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 10, marginTop: 24, paddingTop: 18, borderTop: '1px solid var(--rule)' }}>
                <button className="btn btn-primary">Save changes</button>
                <button className="btn btn-ghost">Discard</button>
                <button className="btn btn-ghost" style={{ marginLeft: 'auto', color: 'var(--red)' }}>Sign out everywhere</button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  </Frame>
);

// Empty + Error states
const StatesScreen = ({ w = 1280, h = 832, ...t }) => (
  <Frame w={w} h={h} {...t}>
    <div style={{ display: 'flex', height: '100%' }}>
      <DesktopSidebar active="dash"/>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <TopBar title="Edge states" eyebrow="DESIGN COVERAGE"/>
        <main style={{ flex: 1, padding: 'var(--sp-6)', overflow: 'auto' }}>
          <div className="eyebrow" style={{ marginBottom: 12 }}>Empty & error states</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--sp-5)' }}>

            {/* Empty: no courses */}
            <div className="card" style={{ padding: 'var(--sp-6)', textAlign: 'center', minHeight: 280, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <svg width="92" height="92" viewBox="0 0 92 92" fill="none" stroke="var(--on-bg-3)" strokeWidth="1.2">
                <rect x="18" y="22" width="56" height="48" rx="3"/>
                <path d="M18 32 H74"/>
                <path d="M30 44 H56 M30 50 H46"/>
                <circle cx="62" cy="60" r="9" fill="var(--cream-2)"/>
                <path d="M58 60 H66"/>
              </svg>
              <h3 className="serif" style={{ fontSize: 22, fontWeight: 600, margin: '14px 0 4px' }}>No courses yet</h3>
              <p style={{ fontSize: 13, color: 'var(--on-bg-3)', maxWidth: 340 }}>
                Browse the catalog to enrol in your first module. We'll bring its lectures, readings and attendance straight here.
              </p>
              <button className="btn btn-primary" style={{ marginTop: 14 }}>Browse catalog <I.arr size={14}/></button>
              <span style={{ position: 'absolute', top: 12, left: 12, fontSize: 10, color: 'var(--on-bg-4)' }} className="mono">EMPTY · COURSES</span>
            </div>

            {/* Empty: no notifications */}
            <div className="card" style={{ padding: 'var(--sp-6)', textAlign: 'center', minHeight: 280, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <svg width="92" height="92" viewBox="0 0 92 92" fill="none" stroke="var(--on-bg-3)" strokeWidth="1.2">
                <path d="M30 60 H62 L57 50 V40 a11 11 0 0 0-22 0 v10 z"/>
                <path d="M40 66 a6 6 0 0 0 12 0"/>
                <path d="M22 30 L18 34 M70 30 L74 34"/>
              </svg>
              <h3 className="serif" style={{ fontSize: 22, fontWeight: 600, margin: '14px 0 4px' }}>You're all caught up</h3>
              <p style={{ fontSize: 13, color: 'var(--on-bg-3)', maxWidth: 340 }}>
                Inbox zero. We'll ping you the moment a grade lands or a deadline approaches.
              </p>
              <button className="btn btn-ghost" style={{ marginTop: 14 }}>Tune notifications</button>
              <span style={{ position: 'absolute', top: 12, left: 12, fontSize: 10, color: 'var(--on-bg-4)' }} className="mono">EMPTY · INBOX</span>
            </div>

            {/* Error: code expired */}
            <div className="card" style={{ padding: 'var(--sp-6)', textAlign: 'center', minHeight: 280, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', background: 'var(--red-tint)', borderColor: 'var(--red)' }}>
              <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--paper)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--red)' }}>
                <I.alert size={28} sw={1.6}/>
              </div>
              <h3 className="serif" style={{ fontSize: 22, fontWeight: 600, margin: '14px 0 4px' }}>That code has expired</h3>
              <p style={{ fontSize: 13, color: 'var(--on-bg-2)', maxWidth: 340 }}>
                The PHIL 204 attendance window closed at 10:15. Ask Prof. Saeed to reopen it for you.
              </p>
              <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
                <button className="btn btn-primary"><I.msg size={14}/> Message professor</button>
                <button className="btn btn-ghost">Try again</button>
              </div>
              <span style={{ position: 'absolute', top: 12, left: 12, fontSize: 10, color: 'var(--red)' }} className="mono">ERROR · ATTENDANCE</span>
            </div>

            {/* Offline */}
            <div className="card" style={{ padding: 'var(--sp-6)', textAlign: 'center', minHeight: 280, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <svg width="92" height="92" viewBox="0 0 92 92" fill="none" stroke="var(--on-bg-3)" strokeWidth="1.2">
                <path d="M14 38 a32 32 0 0 1 64 0"/>
                <path d="M24 48 a22 22 0 0 1 44 0"/>
                <path d="M34 58 a12 12 0 0 1 24 0"/>
                <circle cx="46" cy="68" r="3" fill="var(--on-bg-3)"/>
                <path d="M14 14 L78 78" stroke="var(--red)" strokeWidth="1.6"/>
              </svg>
              <h3 className="serif" style={{ fontSize: 22, fontWeight: 600, margin: '14px 0 4px' }}>You're offline</h3>
              <p style={{ fontSize: 13, color: 'var(--on-bg-3)', maxWidth: 340 }}>
                Cached lectures and readings still work. Submissions and attendance will sync when you're back.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, fontSize: 12 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--amber)' }}/>
                3 items queued for sync
              </div>
              <span style={{ position: 'absolute', top: 12, left: 12, fontSize: 10, color: 'var(--on-bg-4)' }} className="mono">ERROR · NETWORK</span>
            </div>
          </div>
        </main>
      </div>
    </div>
  </Frame>
);

Object.assign(window, { NotificationsScreen, ProfileScreen, StatesScreen });
