import { Link } from 'react-router-dom';
import { I } from '../components/Icons';
import { AppLayout, TopBar } from '../components/Layout';

const tabs = ['Modules', 'Syllabus', 'Assignments', 'Attendance', 'Discussion', 'People', 'Grades'];

const modules = [
  { num: 'I',   title: 'Foundations & frameworks',    weeks: '1–2',   status: 'done' },
  { num: 'II',  title: 'Consequences & calculation',  weeks: '3–4',   status: 'done' },
  { num: 'III', title: 'The trolley, reframed',       weeks: '5–7',   status: 'now'  },
  { num: 'IV',  title: 'Auditing machine systems',    weeks: '8–10',  status: 'next' },
  { num: 'V',   title: 'Studio · build & defend', weeks: '11–14', status: 'next' },
];

const modIIIItems = [
  { label: 'Lecture 7 — Autonomous moral agents',      icon: I.doc,    state: 'done'    },
  { label: 'Lecture 8 — Bias in sentencing algorithms', icon: I.play,   state: 'current', live: true },
  { label: 'Discussion — Who bears the cost?',         icon: I.msg,    state: 'upcoming' },
  { label: 'Reading — O’Neil, ch. 4–5',      icon: I.doc,    state: 'upcoming' },
  { label: 'Essay — Position paper draft',             icon: I.upload, state: 'upcoming', due: 'Due Tomorrow 23:59' },
];

const resources = [
  'Course syllabus S26.pdf',
  'Essay rubric v2.pdf',
  'Reading list — full.pdf',
  'Lecture slides archive.zip',
];

export default function CourseDetail() {
  return (
    <AppLayout>
      <TopBar breadcrumb={['My courses', 'PHIL 204', 'Module 3 — The trolley, reframed']} />

      {/* ── Hero ── */}
      <section style={s.hero}>
        <div className="mono" style={s.heroEyebrow}>PHIL 204 &middot; 3 CREDITS &middot; SPRING 2026</div>
        <h1 className="serif" style={s.heroTitle}>
          Ethics of <em style={{ color: 'var(--terra)', fontStyle: 'italic' }}>Technology</em>
        </h1>
        <p style={s.heroDesc}>
          An advanced survey of ethical frameworks applied to emerging technologies &mdash;
          from algorithmic bias and autonomous systems to surveillance, data sovereignty, and
          the moral weight of machine decisions.
        </p>

        <div style={s.heroInfo}>
          <span style={s.heroInfoItem}>
            <span className="avatar avatar-sm" style={{ fontSize: 9 }}>RS</span>
            Prof.&nbsp;R.&nbsp;Saeed
          </span>
          <span style={s.heroInfoItem}>
            <I.cal size={14} sw={1.4} /> M/W 10:00 &mdash; Hall B-204
          </span>
          <span style={s.heroInfoItem}>
            <I.users size={14} sw={1.4} /> 248 enrolled
          </span>
        </div>

        <Link to="/attendance/mark" className="btn btn-terra" style={{ marginTop: 20 }}>
          <I.checkc size={15} sw={1.5} /> Mark today&apos;s attendance
        </Link>
      </section>

      {/* ── Tab bar ── */}
      <nav style={s.tabs}>
        {tabs.map((t) => (
          <button key={t} style={{
            ...s.tab,
            ...(t === 'Modules' ? s.tabActive : {}),
          }}>
            {t}
          </button>
        ))}
      </nav>

      {/* ── Main content ── */}
      <div style={s.main}>

        {/* LEFT — Module list */}
        <div>
          <div className="eyebrow" style={{ marginBottom: 4 }}>Course outline</div>
          <div className="serif" style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.01em' }}>
            5 modules &middot; 14 weeks
          </div>
          <div style={{ fontSize: 13, color: 'var(--on-bg-3)', marginTop: 4, marginBottom: 24 }}>
            Overall progress &middot; 62%
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {modules.map((m) => (
              <div key={m.num} className="card" style={{ padding: '16px 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  {/* status indicator */}
                  {m.status === 'done' && (
                    <span style={s.statusDone}><I.check size={12} sw={2.2} stroke="#fff" /></span>
                  )}
                  {m.status === 'now' && <span style={s.statusNow} />}
                  {m.status === 'next' && <span style={s.statusNext} />}

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span className="mono" style={{ fontSize: 11, color: 'var(--on-bg-3)' }}>
                        Module {m.num}
                      </span>
                      <span style={{ fontSize: 12, color: 'var(--on-bg-4)' }}>
                        Weeks {m.weeks}
                      </span>
                      {m.status === 'now' && (
                        <span className="tag tag-terra" style={{ height: 18, padding: '0 7px', fontSize: 10 }}>
                          Now playing
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: 14, fontWeight: 500, marginTop: 2, color: 'var(--on-bg)' }}>
                      {m.title}
                    </div>
                  </div>

                  <I.chevR size={16} stroke="var(--on-bg-4)" sw={1.4} />
                </div>

                {/* Expanded items for Module III */}
                {m.status === 'now' && (
                  <div style={s.expandedList}>
                    {modIIIItems.map((item, i) => {
                      const Icon = item.icon;
                      return (
                        <div key={i} style={s.expandedItem}>
                          <Icon
                            size={15}
                            sw={1.4}
                            stroke={
                              item.state === 'done' ? 'var(--green)' :
                              item.state === 'current' ? 'var(--terra)' :
                              'var(--on-bg-4)'
                            }
                          />
                          <span style={{
                            flex: 1,
                            fontSize: 13,
                            color: item.state === 'current' ? 'var(--terra)' :
                                   item.state === 'done' ? 'var(--on-bg-2)' :
                                   'var(--on-bg-3)',
                            fontWeight: item.state === 'current' ? 600 : 400,
                          }}>
                            {item.label}
                          </span>
                          {item.state === 'done' && (
                            <I.check size={13} sw={2} stroke="var(--green)" />
                          )}
                          {item.live && (
                            <span className="tag tag-terra" style={{ height: 18, padding: '0 7px', fontSize: 10, fontWeight: 700 }}>
                              &#9679; LIVE
                            </span>
                          )}
                          {item.due && (
                            <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--red)' }}>
                              {item.due}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Your standing */}
          <div className="card" style={{ padding: '20px 22px' }}>
            <div className="eyebrow" style={{ marginBottom: 14 }}>Your standing</div>
            <div style={s.standingGrid}>
              <div>
                <div style={s.standingValue}>A&minus;</div>
                <div style={s.standingLabel}>Grade</div>
              </div>
              <div>
                <div style={s.standingValue}>96%</div>
                <div style={s.standingLabel}>Attendance</div>
              </div>
              <div>
                <div style={s.standingValue}>7/8</div>
                <div style={s.standingLabel}>Submissions</div>
              </div>
            </div>
          </div>

          {/* Office hours */}
          <div className="card" style={{ padding: '20px 22px' }}>
            <div className="eyebrow" style={{ marginBottom: 14 }}>Office hours</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <span className="avatar avatar-sm" style={{ fontSize: 9 }}>RS</span>
              <span style={{ fontSize: 13, fontWeight: 500 }}>Prof. R. Saeed</span>
            </div>
            <div style={{ fontSize: 12.5, color: 'var(--on-bg-3)', marginBottom: 14, lineHeight: 1.5 }}>
              Tue/Thu 14:00&ndash;16:00 &middot; Rm 412
            </div>
            <button className="btn btn-ghost btn-sm" style={{ width: '100%' }}>
              Book a slot
            </button>
          </div>

          {/* Resources */}
          <div className="card" style={{ padding: '20px 22px' }}>
            <div className="eyebrow" style={{ marginBottom: 14 }}>Resources</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {resources.map((r, i) => (
                <div key={i} style={s.resourceRow}>
                  <I.doc size={14} sw={1.4} stroke="var(--on-bg-3)" />
                  <span style={{ fontSize: 13, color: 'var(--on-bg-2)' }}>{r}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

/* ── Styles ── */
const s = {
  /* Hero */
  hero: {
    background: 'var(--ink)',
    color: 'var(--cream)',
    padding: '28px 32px',
  },
  heroEyebrow: {
    fontSize: 11,
    letterSpacing: '0.1em',
    color: 'var(--ink-4)',
    marginBottom: 8,
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: 500,
    letterSpacing: '-0.02em',
    lineHeight: 1.2,
    marginBottom: 12,
  },
  heroDesc: {
    fontSize: 14,
    lineHeight: 1.65,
    color: 'var(--ink-4)',
    maxWidth: 560,
    marginBottom: 16,
  },
  heroInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: 20,
    flexWrap: 'wrap',
    fontSize: 13,
    color: 'var(--cream-3)',
  },
  heroInfoItem: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
  },

  /* Tabs */
  tabs: {
    display: 'flex',
    gap: 0,
    borderBottom: '1px solid var(--rule)',
    padding: '0 32px',
    background: 'var(--surface)',
  },
  tab: {
    background: 'none',
    border: 'none',
    borderBottom: '2px solid transparent',
    padding: '12px 16px',
    font: '500 13px/1 var(--sans)',
    color: 'var(--on-bg-3)',
    cursor: 'pointer',
  },
  tabActive: {
    color: 'var(--terra)',
    borderBottomColor: 'var(--terra)',
    fontWeight: 600,
  },

  /* Main grid */
  main: {
    display: 'grid',
    gridTemplateColumns: '1fr 320px',
    gap: 28,
    padding: '28px 32px',
    overflow: 'auto',
    flex: 1,
    alignContent: 'start',
  },

  /* Module status indicators */
  statusDone: {
    width: 22,
    height: 22,
    borderRadius: '50%',
    background: 'var(--green)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flex: '0 0 22px',
  },
  statusNow: {
    width: 22,
    height: 22,
    borderRadius: '50%',
    background: 'var(--ink)',
    border: '2px solid var(--ink)',
    flex: '0 0 22px',
  },
  statusNext: {
    width: 22,
    height: 22,
    borderRadius: '50%',
    background: 'var(--surface-2)',
    border: '1px solid var(--rule)',
    flex: '0 0 22px',
  },

  /* Expanded module items */
  expandedList: {
    marginTop: 14,
    paddingTop: 14,
    borderTop: '1px solid var(--rule-2)',
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
  },
  expandedItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    padding: '6px 0 6px 36px',
  },

  /* Standing card */
  standingGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr',
    gap: 12,
    textAlign: 'center',
  },
  standingValue: {
    fontFamily: 'var(--serif)',
    fontSize: 22,
    fontWeight: 600,
    letterSpacing: '-0.01em',
    color: 'var(--on-bg)',
    marginBottom: 2,
  },
  standingLabel: {
    fontSize: 11,
    color: 'var(--on-bg-3)',
    fontWeight: 500,
  },

  /* Resources */
  resourceRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    padding: '4px 0',
    cursor: 'pointer',
  },
};
