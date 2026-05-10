import { I } from '../components/Icons';
import { AppLayout, TopBar } from '../components/Layout';

const statCards = [
  { label: 'Due this week', value: '3',    sub: 'tasks',          color: 'var(--terra)' },
  { label: 'On time submissions', value: '94%', sub: 'last 30 days', color: 'var(--green)' },
  { label: 'Graded',        value: '22',   sub: 'of 36 returned', color: 'var(--navy)' },
  { label: 'Avg. score',    value: '87/100', sub: 'across graded', color: 'var(--gold)' },
];

const tabs = [
  { label: 'Open',      count: 4,  active: true },
  { label: 'Submitted', count: 22 },
  { label: 'Graded',    count: 22 },
  { label: 'Drafts',    count: 1 },
];

const columns = ['Type', 'Title · Course', 'Due', 'Weight', 'Status', 'Action'];

const openRows = [
  {
    icon: I.doc,
    type: 'Essay',
    title: 'Trolley reframed',
    course: 'PHIL 204',
    module: 'Module 3',
    due: 'Tomorrow',
    dueTime: '23:59',
    dueColor: 'var(--red)',
    weight: '25%',
    status: 'In progress',
    statusTag: 'tag-amber',
  },
  {
    icon: I.hash,
    type: 'PS-04',
    title: 'B-tree insertions',
    course: 'CS 301',
    module: 'Module 5',
    due: 'Fri',
    dueTime: '17:00',
    dueColor: 'var(--on-bg-3)',
    weight: '10%',
    status: 'Not started',
    statusTag: 'tag-red',
  },
  {
    icon: I.book,
    type: 'Reading response',
    title: '§2',
    course: 'HIST 110',
    module: 'Module 2',
    due: 'Mon',
    dueTime: '09:00',
    dueColor: 'var(--on-bg-3)',
    weight: '5%',
    status: 'Drafted',
    statusTag: 'tag-navy',
  },
  {
    icon: I.checkc,
    type: 'Quiz 3',
    title: 'Series',
    course: 'MATH 220',
    module: 'Module 4',
    due: 'Wed',
    dueTime: '14:00',
    dueColor: 'var(--on-bg-3)',
    weight: '8%',
    status: 'Not started',
    statusTag: 'tag-green',
  },
];

const gradedCards = [
  {
    course: 'PHIL 204',
    title: 'Essay · Frameworks',
    grade: 'A-',
    score: 91,
    total: 100,
    feedback: '“Thoughtful analysis of consequentialist tensions — your Rawlsian counter was especially sharp.”',
  },
  {
    course: 'CS 301',
    title: 'PS-03 · Trees',
    grade: 'B+',
    score: 86,
    total: 100,
    feedback: '“Correct traversals but the complexity argument for delete could be tighter.”',
  },
  {
    course: 'HIST 110',
    title: 'Reading response §1',
    grade: 'A',
    score: 94,
    total: 100,
    feedback: '“Excellent primary-source engagement. The link to Sadat’s rhetoric was original.”',
  },
];

export default function Assignments() {
  return (
    <AppLayout>
      <TopBar eyebrow="14 OPEN · 36 SUBMITTED" title="Assignments" />

      <div style={{ padding: 24, overflow: 'auto', flex: 1, display: 'flex', flexDirection: 'column', gap: 20 }}>

        {/* A) Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          {statCards.map((s, i) => (
            <div key={i} className="card" style={{ padding: '16px 16px 14px' }}>
              <div className="eyebrow" style={{ marginBottom: 10, fontSize: 10 }}>{s.label}</div>
              <div className="serif" style={{ fontSize: 28, fontWeight: 600, lineHeight: 1, color: s.color, marginBottom: 6 }}>
                {s.value}
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--on-bg-3)' }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* B) Tabs */}
        <div style={{
          display: 'flex',
          gap: 24,
          borderBottom: '1px solid var(--rule-2)',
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
              {t.label} &middot; {t.count}
            </button>
          ))}
        </div>

        {/* C) Open assignments table */}
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          {/* Header */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '48px 1fr 120px 64px 120px 100px',
            alignItems: 'center',
            gap: 12,
            padding: '10px 16px',
            background: 'var(--cream-2)',
            borderBottom: '1px solid var(--rule-2)',
          }}>
            {columns.map((col) => (
              <div key={col} className="eyebrow" style={{ fontSize: 10 }}>{col}</div>
            ))}
          </div>

          {/* Rows */}
          {openRows.map((row, i) => {
            const Icon = row.icon;
            return (
              <div key={i} style={{
                display: 'grid',
                gridTemplateColumns: '48px 1fr 120px 64px 120px 100px',
                alignItems: 'center',
                gap: 12,
                padding: '12px 16px',
                borderTop: i > 0 ? '1px solid var(--rule-2)' : 'none',
              }}>
                {/* Type icon */}
                <div style={{
                  width: 36,
                  height: 36,
                  borderRadius: 'var(--r)',
                  background: 'var(--cream-2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--on-bg-2)',
                }}>
                  <Icon size={16} />
                </div>

                {/* Title + Course */}
                <div style={{ minWidth: 0 }}>
                  <div className="serif" style={{ fontSize: 14, fontWeight: 600, marginBottom: 2 }}>
                    {row.type} &middot; {row.title}
                  </div>
                  <div className="mono" style={{ fontSize: 11, color: 'var(--on-bg-3)' }}>
                    {row.course} &middot; {row.module}
                  </div>
                </div>

                {/* Due */}
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: row.dueColor }}>{row.due}</div>
                  <div style={{ fontSize: 11, color: 'var(--on-bg-3)' }}>{row.dueTime}</div>
                </div>

                {/* Weight */}
                <div style={{ fontSize: 13, fontWeight: 500 }}>{row.weight}</div>

                {/* Status */}
                <div>
                  <span className={`tag ${row.statusTag}`} style={{ height: 22, padding: '0 8px', fontSize: 11 }}>
                    &#9679; {row.status}
                  </span>
                </div>

                {/* Action */}
                <div>
                  <button className="btn btn-primary btn-sm">Continue</button>
                </div>
              </div>
            );
          })}
        </div>

        {/* D) Recently graded */}
        <div className="serif" style={{ fontSize: 18, fontWeight: 600, marginTop: 4 }}>Recently graded</div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {gradedCards.map((g, i) => (
            <div key={i} className="card" style={{ padding: '16px 20px 20px' }}>
              <div className="mono" style={{ fontSize: 11, color: 'var(--on-bg-3)', marginBottom: 4 }}>{g.course}</div>
              <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 12 }}>{g.title}</div>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 8 }}>
                <span className="serif" style={{ fontSize: 30, fontWeight: 600, color: 'var(--green)', lineHeight: 1 }}>
                  {g.grade}
                </span>
                <span style={{ fontSize: 13, color: 'var(--on-bg-3)' }}>{g.score}/{g.total}</span>
              </div>

              {/* Progress bar */}
              <div style={{
                height: 5,
                borderRadius: 3,
                background: 'var(--surface-2)',
                marginBottom: 14,
                overflow: 'hidden',
              }}>
                <div style={{
                  width: `${(g.score / g.total) * 100}%`,
                  height: '100%',
                  borderRadius: 3,
                  background: 'var(--green)',
                }} />
              </div>

              <div className="serif" style={{
                fontSize: 12.5,
                fontStyle: 'italic',
                color: 'var(--on-bg-2)',
                lineHeight: 1.5,
              }}>
                {g.feedback}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
