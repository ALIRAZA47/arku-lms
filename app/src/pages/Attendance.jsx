import { Link } from 'react-router-dom';
import { I } from '../components/Icons';
import { Donut } from '../components/Charts';
import { AppLayout, TopBar } from '../components/Layout';
import { COURSE_PALETTE, ATTENDANCE_GRID } from '../data/courses';

const palette = Object.fromEntries(COURSE_PALETTE.map(c => [c.code, c]));

export default function Attendance() {
  return (
    <AppLayout>
      <TopBar
        eyebrow="SPRING 2026"
        title="Attendance"
        right={
          <>
            <button className="btn btn-ghost btn-sm"><I.download size={14}/> Export CSV</button>
            <Link to="/attendance/mark" className="btn btn-primary btn-sm" style={{ textDecoration: 'none' }}>
              <I.checkc size={14}/> Mark today
            </Link>
          </>
        }
      />

      <div style={{ padding: 24, overflow: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: 20 }}>

        {/* ── A) Summary row ── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 12 }}>

          {/* Overall donut card */}
          <div className="card" style={{ padding: 20, display: 'flex', alignItems: 'center', gap: 20 }}>
            <Donut size={120} value={0.92} label="92%" sub="ON TRACK" color="var(--green)" />
            <div style={{ minWidth: 0 }}>
              <div className="serif" style={{ fontSize: 17, fontWeight: 600, marginBottom: 2 }}>Term overall</div>
              <div style={{ fontSize: 12, color: 'var(--on-bg-3)', marginBottom: 4 }}>52 sessions tracked</div>
              <div style={{ fontSize: 11.5, color: 'var(--on-bg-4)', marginBottom: 12 }}>University minimum is 75%</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {[
                  { n: 48, label: 'Present', cls: 'att-p' },
                  { n: 2,  label: 'Late',    cls: 'att-l' },
                  { n: 2,  label: 'Absent',  cls: 'att-a' },
                ].map((d, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <span style={{
                      width: 8, height: 8, borderRadius: '50%',
                      background: d.cls === 'att-p' ? 'var(--green)' : d.cls === 'att-l' ? 'var(--amber)' : 'var(--red)',
                    }} />
                    <span style={{ fontSize: 11, color: 'var(--on-bg-2)' }}>{d.n} {d.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Best streak */}
          <div className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div className="eyebrow" style={{ marginBottom: 8 }}>Best streak</div>
            <div className="serif" style={{ fontSize: 36, fontWeight: 600, lineHeight: 1, color: 'var(--terra)' }}>11</div>
            <div style={{ fontSize: 12, color: 'var(--on-bg-3)', marginTop: 4 }}>consecutive sessions</div>
          </div>

          {/* This week */}
          <div className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div className="eyebrow" style={{ marginBottom: 8 }}>This week</div>
            <div className="serif" style={{ fontSize: 36, fontWeight: 600, lineHeight: 1, color: 'var(--green)' }}>5/5</div>
            <div style={{ fontSize: 12, color: 'var(--on-bg-3)', marginTop: 4 }}>sessions attended</div>
          </div>

          {/* At-risk courses */}
          <div className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div className="eyebrow" style={{ marginBottom: 8 }}>At-risk courses</div>
            <div className="serif" style={{ fontSize: 36, fontWeight: 600, lineHeight: 1, color: 'var(--amber)' }}>1</div>
            <div style={{ fontSize: 12, color: 'var(--on-bg-3)', marginTop: 4 }}>MATH 220 &middot; 84%</div>
          </div>
        </div>

        {/* ── B) Toolbar ── */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span className="serif" style={{ fontSize: 18, fontWeight: 600 }}>Per-course log</span>
          <span className="tag" style={{ marginLeft: 4 }}>Spring 2026</span>
          <div style={{ flex: 1 }} />
          <div style={{ display: 'flex', gap: 0 }}>
            {['By week', 'By course', 'Calendar'].map((v, i) => (
              <button key={v} className="btn btn-sm" style={{
                borderRadius: i === 0 ? 'var(--r) 0 0 var(--r)' : i === 2 ? '0 var(--r) var(--r) 0' : 0,
                background: v === 'By course' ? 'var(--ink)' : 'transparent',
                color: v === 'By course' ? 'var(--cream)' : 'var(--on-bg-2)',
                borderColor: 'var(--rule)',
                borderWidth: 1,
                borderStyle: 'solid',
                marginLeft: i > 0 ? -1 : 0,
              }}>
                {v}
              </button>
            ))}
          </div>
        </div>

        {/* ── C) Attendance grid card ── */}
        <div className="card" style={{ overflow: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--rule-2)' }}>
                <th style={{ textAlign: 'left', padding: '12px 16px', fontWeight: 600, fontSize: 11, color: 'var(--on-bg-3)', letterSpacing: '0.06em', textTransform: 'uppercase', minWidth: 160 }}>
                  Course
                </th>
                {Array.from({ length: 14 }, (_, i) => (
                  <th key={i} style={{ textAlign: 'center', padding: '12px 4px', fontWeight: 600, fontSize: 10, color: 'var(--on-bg-4)', letterSpacing: '0.04em' }}>
                    W{i + 1}
                  </th>
                ))}
                <th style={{ textAlign: 'center', padding: '12px 12px', fontWeight: 600, fontSize: 11, color: 'var(--on-bg-3)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  Rate
                </th>
                <th style={{ textAlign: 'center', padding: '12px 16px', fontWeight: 600, fontSize: 11, color: 'var(--on-bg-3)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  Risk
                </th>
              </tr>
            </thead>
            <tbody>
              {ATTENDANCE_GRID.map((row) => {
                const info = palette[row.code] || {};
                const present = row.weeks.filter(x => x === 'p').length;
                const total = row.weeks.filter(x => x).length;
                const rate = total > 0 ? Math.round((present / total) * 100) : 0;
                const risk = rate < 85 ? 'amber' : 'green';

                return (
                  <tr key={row.code} style={{ borderBottom: '1px solid var(--rule-2)' }}>
                    {/* Course name */}
                    <td style={{ padding: '10px 16px' }}>
                      <span className="mono" style={{ fontSize: 10.5, color: 'var(--on-bg-3)' }}>{row.code}</span>
                      <div className="serif" style={{ fontSize: 13.5, fontWeight: 500, lineHeight: 1.3, marginTop: 1 }}>
                        {info.title}
                      </div>
                    </td>

                    {/* Week dots */}
                    {row.weeks.map((w, wi) => {
                      let cls = 'att-dot att-x';
                      let label = '·';
                      if (w === 'p') { cls = 'att-dot att-p'; label = '✓'; }
                      else if (w === 'l') { cls = 'att-dot att-l'; label = 'L'; }
                      else if (w === 'a') { cls = 'att-dot att-a'; label = '×'; }
                      return (
                        <td key={wi} style={{ textAlign: 'center', padding: '10px 3px' }}>
                          <span className={cls}>{label}</span>
                        </td>
                      );
                    })}

                    {/* Rate */}
                    <td style={{ textAlign: 'center', padding: '10px 12px' }}>
                      <span className="serif" style={{
                        fontSize: 15, fontWeight: 600,
                        color: risk === 'amber' ? 'var(--amber)' : 'var(--green)',
                      }}>
                        {rate}%
                      </span>
                    </td>

                    {/* Risk tag */}
                    <td style={{ textAlign: 'center', padding: '10px 16px' }}>
                      <span className={`tag tag-${risk}`} style={{ fontSize: 10 }}>
                        {risk === 'amber' ? 'Watch' : 'OK'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {/* Legend */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 16, padding: '12px 16px',
            borderTop: '1px solid var(--rule-2)', fontSize: 11, color: 'var(--on-bg-3)',
          }}>
            <span style={{ fontWeight: 600, marginRight: 4 }}>Legend:</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span className="att-dot att-p">{'✓'}</span> Present</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span className="att-dot att-l">L</span> Late</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span className="att-dot att-a">{'×'}</span> Absent</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span className="att-dot att-x">{'·'}</span> No session</span>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
