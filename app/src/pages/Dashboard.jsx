import { Link } from 'react-router-dom';
import { I } from '../components/Icons';
import { Spark, Donut } from '../components/Charts';
import { AppLayout, TopBar } from '../components/Layout';

const schedule = [
  { time: '10:00', code: 'PHIL 204', type: 'Lecture', color: 'var(--navy)' },
  { time: '12:30', code: 'CS 301',   type: 'Lab · Group B', color: 'var(--terra)' },
  { time: '15:00', code: 'HIST 110', type: 'Seminar', color: 'var(--gold)' },
];

const stats = [
  { label: 'GPA · Cumulative',  value: '3.74', sub: '+0.08 vs last term',  data: [3.4,3.5,3.5,3.6,3.7,3.74], color: 'var(--navy)' },
  { label: 'Attendance',        value: '92%',  sub: '48 of 52 sessions',   data: [88,90,89,91,92,92],          color: 'var(--green)' },
  { label: 'Credits enrolled',  value: '18',   sub: 'of 24 max',           data: [12,15,15,18,18,18],          color: 'var(--terra)' },
  { label: 'Open assignments',  value: '4',    sub: '1 due tomorrow',      data: [6,5,3,4,4,4],                color: 'var(--gold)' },
];

const courses = [
  { code: 'CS 301',   title: 'Data Structures & Algorithms', module: 'Module 6 · Trees & Graphs',    progress: 0.68 },
  { code: 'PHIL 204', title: 'Ethics of Technology',         module: 'Module 4 · AI & Responsibility', progress: 0.52 },
  { code: 'HIST 110', title: 'Modern Middle East',           module: 'Module 7 · Post-1967',           progress: 0.81 },
];

const assignments = [
  { code: 'CS 301',   title: 'Binary tree traversal',     due: 'Due tomorrow',   color: 'var(--red)' },
  { code: 'PHIL 204', title: 'Reflection essay #3',        due: 'Due in 3 days',  color: 'var(--terra)' },
  { code: 'HIST 110', title: 'Source analysis worksheet',  due: 'Due in 5 days',  color: 'var(--gold)' },
  { code: 'CS 301',   title: 'Lab 6 submission',           due: 'Due in 7 days',  color: 'var(--green)' },
];

const bulletins = [
  { accent: 'var(--navy)', title: 'Library hours extended', body: 'Open until midnight through finals week. Floor 3 reserved for group study.', time: '2h ago' },
  { accent: 'var(--terra)', title: 'CS 301 lab rescheduled', body: 'Thursday lab moved to Room B-110 due to maintenance.', time: '5h ago' },
  { accent: 'var(--gold)', title: 'Registration opens soon', body: 'Fall 2026 course registration begins May 20. Priority for seniors.', time: '1d ago' },
];

export default function Dashboard() {
  return (
    <AppLayout>
      <TopBar eyebrow="MONDAY · 9 MAR 2026" title="Good morning, Maya." />

      <div style={{ padding: 24, display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20, overflow: 'auto' }}>

        {/* ── LEFT COLUMN ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Hero card */}
          <div className="card" style={{ padding: 20 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 20 }}>
              {/* Left: next up */}
              <div>
                <div className="eyebrow" style={{ color: 'var(--terra-2)', marginBottom: 8 }}>NEXT UP · IN 18 MIN</div>
                <div className="serif" style={{ fontSize: 26, fontWeight: 600, letterSpacing: '-0.01em', marginBottom: 4 }}>
                  PHIL 204 — Ethics of Technology
                </div>
                <div style={{ fontSize: 13, color: 'var(--on-bg-3)', marginBottom: 16 }}>
                  Lecture 8 · Hall B-204 · Prof. R. Saeed
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="btn btn-primary"><I.checkc size={15}/> Mark attendance</button>
                  <button className="btn btn-ghost"><I.doc size={15}/> Open syllabus</button>
                </div>
              </div>

              {/* Right: today schedule */}
              <div style={{ borderLeft: '1px solid var(--rule-2)', paddingLeft: 20 }}>
                <div className="eyebrow" style={{ marginBottom: 10 }}>Today</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {schedule.map((s, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className="mono" style={{ fontSize: 12, color: 'var(--on-bg-3)', width: 38 }}>{s.time}</span>
                      <span style={{
                        width: 8, height: 8, borderRadius: '50%', background: s.color, flex: '0 0 8px',
                      }} />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{s.code}</div>
                        <div style={{ fontSize: 11.5, color: 'var(--on-bg-3)' }}>{s.type}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
            {stats.map((s, i) => (
              <div key={i} className="card" style={{ padding: '16px 16px 14px' }}>
                <div className="eyebrow" style={{ marginBottom: 10, fontSize: 10 }}>{s.label}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <span className="serif" style={{ fontSize: 28, fontWeight: 600, lineHeight: 1 }}>{s.value}</span>
                  <Spark data={s.data} w={56} h={22} color={s.color} />
                </div>
                <div style={{ fontSize: 11.5, color: 'var(--on-bg-3)' }}>{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Continue learning + Due soon */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 16 }}>

            {/* Continue learning */}
            <div className="card" style={{ padding: '16px 20px 20px' }}>
              <div className="eyebrow" style={{ marginBottom: 14 }}>Continue learning</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {courses.map((c, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '10px 0',
                    borderTop: i > 0 ? '1px solid var(--rule-2)' : 'none',
                  }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                        <span className="mono" style={{ fontSize: 11, color: 'var(--on-bg-3)' }}>{c.code}</span>
                      </div>
                      <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 2 }}>{c.title}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--on-bg-3)', marginBottom: 8 }}>{c.module}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <div style={{
                          flex: 1, height: 4, borderRadius: 2,
                          background: 'var(--surface-2)',
                        }}>
                          <div style={{
                            width: `${c.progress * 100}%`, height: '100%', borderRadius: 2,
                            background: 'var(--navy)',
                          }} />
                        </div>
                        <span style={{ fontSize: 11, color: 'var(--on-bg-3)', flex: '0 0 auto' }}>
                          {Math.round(c.progress * 100)}%
                        </span>
                      </div>
                    </div>
                    <Link to={`/courses/${c.code.replace(' ', '-').toLowerCase()}`}
                      className="btn btn-ghost btn-sm" style={{ flex: '0 0 auto' }}>
                      Resume
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Due soon */}
            <div className="card" style={{ padding: '16px 20px 20px' }}>
              <div className="eyebrow" style={{ marginBottom: 14 }}>Due soon</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {assignments.map((a, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'flex-start', gap: 10,
                    padding: '10px 0',
                    borderTop: i > 0 ? '1px solid var(--rule-2)' : 'none',
                  }}>
                    <span style={{
                      width: 8, height: 8, borderRadius: '50%', background: a.color,
                      flex: '0 0 8px', marginTop: 4,
                    }} />
                    <div style={{ minWidth: 0 }}>
                      <span className="mono" style={{ fontSize: 10.5, color: 'var(--on-bg-3)' }}>{a.code}</span>
                      <div style={{ fontSize: 13, fontWeight: 600, marginTop: 1 }}>{a.title}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--on-bg-3)', marginTop: 2 }}>{a.due}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Attendance ring */}
          <div className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="eyebrow" style={{ marginBottom: 14, alignSelf: 'flex-start' }}>Attendance</div>
            <Donut size={140} value={0.92} label="92%" sub="ON TRACK" color="var(--green)" />
            <div style={{
              display: 'flex', gap: 20, marginTop: 16,
              fontSize: 12, color: 'var(--on-bg-2)',
            }}>
              {[
                { label: 'Present', count: 48, cls: 'att-p' },
                { label: 'Late',    count: 3,  cls: 'att-l' },
                { label: 'Absent',  count: 1,  cls: 'att-a' },
              ].map((a, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span className={`att-dot ${a.cls}`}>{a.count}</span>
                  <span style={{ fontSize: 11.5 }}>{a.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick mark */}
          <Link to="/attendance/mark" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="card" style={{
              padding: 20, background: 'var(--ink)', color: 'var(--cream)',
              borderColor: 'var(--ink)',
            }}>
              <div className="eyebrow" style={{ color: 'var(--gold)', marginBottom: 8 }}>QUICK MARK</div>
              <div className="serif" style={{ fontSize: 18, fontWeight: 600, marginBottom: 14 }}>Today's code</div>
              <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} style={{
                    width: 36, height: 42, borderRadius: 'var(--r)',
                    border: '1.5px dashed var(--ink-3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 20, fontFamily: 'var(--mono)', fontWeight: 600,
                    color: 'var(--cream-3)',
                  }} />
                ))}
              </div>
              <button className="btn btn-terra btn-sm" style={{ width: '100%' }}>Enter code</button>
            </div>
          </Link>

          {/* Bulletin */}
          <div className="card" style={{ padding: '16px 20px 20px' }}>
            <div className="eyebrow" style={{ marginBottom: 14 }}>Bulletin</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {bulletins.map((b, i) => (
                <div key={i} style={{
                  borderLeft: `3px solid ${b.accent}`,
                  paddingLeft: 12,
                  paddingTop: i > 0 ? 12 : 0,
                  borderTop: i > 0 ? '1px solid var(--rule-2)' : 'none',
                }}>
                  <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 2 }}>{b.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--on-bg-3)', lineHeight: 1.45, marginBottom: 4 }}>{b.body}</div>
                  <div style={{ fontSize: 10.5, color: 'var(--on-bg-4)' }}>{b.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
