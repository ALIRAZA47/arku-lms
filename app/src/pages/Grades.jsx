import { I } from '../components/Icons';
import { AppLayout, TopBar } from '../components/Layout';

const gpaHistory = [
  { term: 'F23', value: 3.4 },
  { term: 'S24', value: 3.5 },
  { term: 'F24', value: 3.5 },
  { term: 'S25', value: 3.6 },
  { term: 'F25', value: 3.7 },
  { term: 'S26', value: 3.74 },
];

const distribution = [
  { grade: 'A',  count: 3, color: 'var(--green)' },
  { grade: 'A−', count: 2, color: 'var(--green)' },
  { grade: 'B+', count: 1, color: 'var(--gold)' },
  { grade: 'B',  count: 0, color: 'var(--rule)' },
  { grade: 'B−', count: 0, color: 'var(--rule)' },
];

const standing = [
  { label: "Dean's list",        sub: '5 semesters in a row', icon: I.award, color: 'var(--terra)',  bg: 'var(--terra-tint)' },
  { label: 'Honours track',     sub: 'On track for cum laude', icon: I.star, color: 'var(--gold)',   bg: 'var(--gold-tint)' },
  { label: 'Major requirements', sub: '24/36 credits done',   icon: I.book, color: 'var(--navy)',   bg: 'var(--navy-tint)' },
  { label: 'Electives',         sub: '9/12 credits done',     icon: I.check, color: 'var(--green)', bg: 'var(--green-tint)' },
];

const terms = ['F23', 'S24', 'F24', 'S25', 'F25', 'S26'];

const rows = [
  { code: 'PHIL 204', title: 'Ethics of Technology',   cr: 3, mid: 'A−', assign: 'A',  final: '—', grade: 'A−' },
  { code: 'CS 301',   title: 'Data Structures II',     cr: 4, mid: 'B+',      assign: 'B+', final: '—', grade: 'B+' },
  { code: 'HIST 110', title: 'Modern Empires',         cr: 3, mid: 'A',       assign: 'A',  final: '—', grade: 'A' },
  { code: 'MATH 220', title: 'Real Analysis',          cr: 4, mid: 'B',       assign: 'B+', final: '—', grade: 'B+' },
  { code: 'ENG 215',  title: 'Postcolonial Lit.',      cr: 3, mid: 'A−', assign: 'A',  final: '—', grade: 'A' },
  { code: 'SEM 010',  title: 'Honours Seminar',        cr: 1, mid: '—',  assign: '—', final: '—', grade: 'P' },
];

const colWidths = ['1fr', '54px', '90px', '100px', '70px', '80px'];

export default function Grades() {
  const maxCount = Math.max(...distribution.map(d => d.count), 1);

  return (
    <AppLayout>
      <TopBar eyebrow="UNOFFICIAL TRANSCRIPT" title="Grades & progress" />

      <div style={{ padding: 24, overflow: 'auto', display: 'flex', flexDirection: 'column', gap: 20 }}>

        {/* ── A) TOP ROW: 3 CARDS ── */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: 16 }}>

          {/* Card 1 — GPA */}
          <div className="card" style={{
            background: 'var(--ink)', color: 'var(--cream)',
            borderColor: 'var(--ink)', padding: '20px 24px 18px',
          }}>
            <div className="eyebrow" style={{ color: 'var(--gold)', marginBottom: 12 }}>CUMULATIVE GPA</div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 4 }}>
              <span className="serif" style={{ fontSize: 76, fontWeight: 600, lineHeight: 1, letterSpacing: '-0.02em' }}>
                3.74
              </span>
              <span style={{
                display: 'inline-flex', alignItems: 'center', gap: 4,
                color: 'var(--green)', fontSize: 14, fontWeight: 600,
              }}>
                <I.trend size={14} sw={2} /> +0.08
              </span>
            </div>

            <div style={{ fontSize: 12.5, color: 'var(--ink-4)', marginBottom: 20 }}>
              72 credits earned &middot; top 12% of class
            </div>

            {/* Bar chart */}
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 60 }}>
              {gpaHistory.map((g, i) => {
                const pct = (g.value - 3) * 60;
                const isLast = i === gpaHistory.length - 1;
                return (
                  <div key={g.term} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                    <div style={{
                      width: '100%', maxWidth: 32,
                      height: `${pct}%`,
                      borderRadius: '3px 3px 0 0',
                      background: isLast ? 'var(--terra)' : 'rgba(255,255,255,0.25)',
                      minHeight: 4,
                    }} />
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 6 }}>
              {gpaHistory.map((g, i) => {
                const isLast = i === gpaHistory.length - 1;
                return (
                  <div key={g.term} style={{ flex: 1, textAlign: 'center' }}>
                    <div style={{ fontSize: 10, color: isLast ? 'var(--cream)' : 'var(--ink-3)', fontWeight: 500 }}>
                      {g.term}
                    </div>
                    <div style={{ fontSize: 10.5, color: isLast ? 'var(--cream)' : 'var(--ink-4)', fontWeight: isLast ? 600 : 400 }}>
                      {g.value}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Card 2 — Distribution */}
          <div className="card" style={{ padding: '20px 24px' }}>
            <div className="eyebrow" style={{ marginBottom: 16 }}>Distribution &middot; this term</div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {distribution.map((d) => (
                <div key={d.grade} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span className="serif" style={{ width: 24, fontSize: 15, fontWeight: 600, textAlign: 'right' }}>
                    {d.grade}
                  </span>
                  <div style={{ flex: 1, height: 12, borderRadius: 3, background: 'var(--surface-2)' }}>
                    {d.count > 0 && (
                      <div style={{
                        width: `${(d.count / maxCount) * 100}%`,
                        height: '100%', borderRadius: 3,
                        background: d.color,
                      }} />
                    )}
                  </div>
                  <span style={{ width: 16, fontSize: 12.5, fontWeight: 600, color: d.count > 0 ? 'var(--on-bg)' : 'var(--on-bg-4)', textAlign: 'right' }}>
                    {d.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 3 — Standing */}
          <div className="card" style={{ padding: '20px 24px' }}>
            <div className="eyebrow" style={{ marginBottom: 16 }}>Standing</div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {standing.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{
                      width: 34, height: 34, borderRadius: '50%',
                      background: s.bg, color: s.color,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flex: '0 0 34px',
                    }}>
                      <Icon size={16} sw={1.6} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 1 }}>{s.label}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--on-bg-3)' }}>{s.sub}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── B) TERM SECTION ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>

          {/* Term header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span className="serif" style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.01em' }}>
              Spring 2026
            </span>
            <span className="tag tag-amber" style={{ fontSize: 11 }}>In progress</span>
            <div style={{ flex: 1 }} />
            <div style={{ display: 'flex', gap: 4 }}>
              {terms.map((t) => (
                <button key={t} className={`btn btn-sm ${t === 'S26' ? 'btn-primary' : 'btn-ghost'}`}
                  style={{ minWidth: 40, padding: '0 10px' }}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Grades table */}
          <div className="card" style={{ overflow: 'hidden' }}>

            {/* Header row */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: colWidths.join(' '),
              padding: '10px 20px',
              background: 'var(--cream-2)',
              borderBottom: '1px solid var(--rule-2)',
              fontSize: 11, fontWeight: 600, color: 'var(--on-bg-3)',
              letterSpacing: '0.06em', textTransform: 'uppercase',
            }}>
              <span>Course</span>
              <span style={{ textAlign: 'center' }}>Credits</span>
              <span style={{ textAlign: 'center' }}>Mid-term</span>
              <span style={{ textAlign: 'center' }}>Assignments</span>
              <span style={{ textAlign: 'center' }}>Final</span>
              <span style={{ textAlign: 'center' }}>Grade</span>
            </div>

            {/* Data rows */}
            {rows.map((r, i) => (
              <div key={i} style={{
                display: 'grid',
                gridTemplateColumns: colWidths.join(' '),
                padding: '12px 20px',
                alignItems: 'center',
                borderBottom: i < rows.length - 1 ? '1px solid var(--rule-2)' : 'none',
                fontSize: 13.5,
              }}>
                {/* Course */}
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, minWidth: 0 }}>
                  <span className="mono" style={{ fontSize: 11.5, color: 'var(--on-bg-3)', flex: '0 0 auto' }}>{r.code}</span>
                  <span className="serif" style={{ fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.title}</span>
                </div>
                {/* Credits */}
                <span style={{ textAlign: 'center', color: 'var(--on-bg-2)' }}>{r.cr}</span>
                {/* Mid-term */}
                <span className="serif" style={{ textAlign: 'center', fontWeight: 500 }}>{r.mid}</span>
                {/* Assignments */}
                <span className="serif" style={{ textAlign: 'center', fontWeight: 500 }}>{r.assign}</span>
                {/* Final */}
                <span className="serif" style={{ textAlign: 'center', fontWeight: 500, color: r.final === '—' ? 'var(--on-bg-4)' : 'var(--on-bg)' }}>{r.final}</span>
                {/* Grade badge */}
                <div style={{ textAlign: 'center' }}>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    minWidth: 36, height: 24, padding: '0 10px',
                    borderRadius: 'var(--r)',
                    background: r.grade === 'P' ? 'var(--navy-tint)' : 'var(--green-tint)',
                    color: r.grade === 'P' ? 'var(--navy)' : 'var(--green)',
                    fontFamily: 'var(--serif)', fontWeight: 600, fontSize: 13,
                  }}>
                    {r.grade}
                  </span>
                </div>
              </div>
            ))}

            {/* Footer row */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: colWidths.join(' '),
              padding: '12px 20px',
              alignItems: 'center',
              borderTop: '1px solid var(--rule)',
              background: 'var(--surface)',
              fontSize: 13,
              fontWeight: 600,
            }}>
              <span>
                <span style={{ color: 'var(--on-bg-2)' }}>Term GPA &middot; </span>
                <span className="serif" style={{ fontSize: 15, fontWeight: 600 }}>3.82</span>
              </span>
              <span style={{ textAlign: 'center', color: 'var(--on-bg-2)' }}>18 cr</span>
              <span />
              <span />
              <span />
              <span style={{ textAlign: 'center' }}>
                <span className="tag tag-amber" style={{ fontSize: 10.5 }}>Provisional</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
