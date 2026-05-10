import { Link } from 'react-router-dom';
import { I } from '../components/Icons';
import { AppLayout, TopBar } from '../components/Layout';
import { COURSE_PALETTE } from '../data/courses';

const PROGRESS  = [62, 41, 78, 33, 55, 12];
const NEXT      = ['Lecture · Today 10:00','Lab · Today 12:30','Seminar · Today 15:00','Lecture · Tomorrow 09:00','Reading due Fri','Quiz Wed 14:00'];
const ATT       = [92, 88, 96, 84, 90, 100];
const GRADES    = ['A-','B+','A','B','A-','—'];

const TAG_COLORS = { Core:'tag-navy', Lab:'tag-terra', Seminar:'tag-gold', Elective:'tag-green', Open:'tag-amber' };

const tabs = [
  { label: 'In progress', count: 6, active: true },
  { label: 'Completed',   count: 14 },
  { label: 'Wishlist',    count: 3 },
  { label: 'Archived',    count: 8 },
];

const summaryStats = [
  { label: 'Active',       value: '6',    sub: 'Modules in progress' },
  { label: 'Avg. progress',value: '58%',  sub: 'Across all modules' },
  { label: 'Attendance',   value: '92%',  sub: 'Term to date' },
  { label: 'Avg. grade',   value: 'A−', sub: 'Cumulative this term' },
  { label: 'Hours / week', value: '17.4', sub: 'Lectures + study' },
];

export default function MyCourses() {
  const courses = COURSE_PALETTE.slice(0, 6);

  return (
    <AppLayout>
      <TopBar eyebrow="SPRING 2026 · 18 of 24 credits" title="My courses" />

      <div style={{ padding: 24, overflow: 'auto', flex: 1 }}>

        {/* ── Term summary card ── */}
        <div className="card" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          padding: '20px 0',
          marginBottom: 28,
        }}>
          {summaryStats.map((s, i) => (
            <div key={i} style={{
              padding: '0 24px',
              borderLeft: i > 0 ? '1px solid var(--rule-2)' : 'none',
            }}>
              <div className="eyebrow" style={{ marginBottom: 6 }}>{s.label}</div>
              <div className="serif" style={{ fontSize: 26, fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                {s.value}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--on-bg-4)', marginTop: 4 }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* ── Tabs row ── */}
        <div style={{
          display: 'flex',
          gap: 24,
          borderBottom: '1px solid var(--rule-2)',
          marginBottom: 20,
        }}>
          {tabs.map((t, i) => (
            <button key={i} style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '0 0 10px',
              fontSize: 13,
              fontWeight: 500,
              fontFamily: 'var(--sans)',
              color: t.active ? 'var(--on-bg)' : 'var(--on-bg-3)',
              borderBottom: t.active ? '2px solid var(--terra)' : '2px solid transparent',
              marginBottom: -1,
            }}>
              {t.label} · {t.count}
            </button>
          ))}
        </div>

        {/* ── Course list ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {courses.map((c, i) => {
            const pct = PROGRESS[i];
            const attLow = ATT[i] < 85;
            const codePrefix = c.code.split(' ')[0];

            return (
              <div key={c.code} className="card" style={{
                display: 'grid',
                gridTemplateColumns: '90px 1fr 160px 80px 64px 80px',
                alignItems: 'center',
                gap: 16,
                padding: '14px 16px',
              }}>
                {/* Cover */}
                <div className={`cover ${c.cov}`} style={{
                  height: 60,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <span className="serif" style={{
                    fontSize: 15,
                    fontStyle: 'italic',
                    fontWeight: 500,
                    position: 'relative',
                    zIndex: 1,
                  }}>
                    {codePrefix}
                  </span>
                </div>

                {/* Course info */}
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
                    <span className="mono" style={{ fontSize: 11, color: 'var(--on-bg-3)' }}>{c.code}</span>
                    <span className={`tag ${TAG_COLORS[c.tag] || ''}`} style={{ height: 18, padding: '0 6px', fontSize: 10 }}>
                      {c.tag}
                    </span>
                  </div>
                  <div className="serif" style={{ fontSize: 17, fontWeight: 500, lineHeight: 1.25, marginBottom: 2 }}>
                    {c.title}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--on-bg-3)' }}>{c.prof}</div>
                </div>

                {/* Progress */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <div style={{
                      flex: 1,
                      height: 6,
                      background: 'var(--surface-2)',
                      borderRadius: 3,
                      overflow: 'hidden',
                    }}>
                      <div style={{
                        width: `${pct}%`,
                        height: '100%',
                        background: 'var(--navy)',
                        borderRadius: 3,
                      }} />
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--on-bg-2)', minWidth: 32, textAlign: 'right' }}>
                      {pct}%
                    </span>
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--on-bg-4)' }}>
                    Next: {NEXT[i]}
                  </div>
                </div>

                {/* Attendance */}
                <div style={{ textAlign: 'center' }}>
                  <div className="eyebrow" style={{ marginBottom: 2, fontSize: 9.5 }}>Attend.</div>
                  <div className="serif" style={{
                    fontSize: 18,
                    fontWeight: 600,
                    color: attLow ? 'var(--amber)' : 'var(--on-bg)',
                  }}>
                    {ATT[i]}%
                  </div>
                </div>

                {/* Grade */}
                <div style={{ textAlign: 'center' }}>
                  <div className="eyebrow" style={{ marginBottom: 2, fontSize: 9.5 }}>Grade</div>
                  <div className="serif" style={{ fontSize: 18, fontWeight: 600 }}>
                    {GRADES[i]}
                  </div>
                </div>

                {/* Open button */}
                <div style={{ textAlign: 'center' }}>
                  <Link to="/courses/detail" className="btn btn-ghost btn-sm" style={{ textDecoration: 'none' }}>
                    Open
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppLayout>
  );
}
