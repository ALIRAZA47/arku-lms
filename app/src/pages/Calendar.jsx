import { I } from '../components/Icons';
import { AppLayout, TopBar } from '../components/Layout';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const dates = [9, 10, 11, 12, 13];
const hours = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

const events = [
  { d: 0, s: 2, e: 4, c: 'PHIL 204', t: 'Lecture · The trolley reframed', loc: 'Hall B-204', col: 'navy' },
  { d: 0, s: 4.5, e: 5.5, c: 'CS 301', t: 'Lab · Group B', loc: 'Lab 3', col: 'terra' },
  { d: 0, s: 7, e: 8.5, c: 'HIST 110', t: 'Seminar · Empire & icon.', loc: 'Rm 412', col: 'gold' },
  { d: 1, s: 1, e: 3, c: 'MATH 220', t: 'Lecture · Series', loc: 'Hall A-101', col: 'green' },
  { d: 1, s: 6, e: 7, c: 'CS 301', t: 'Office hours · Bhatti', loc: 'Rm 211', col: 'terra' },
  { d: 2, s: 2, e: 4, c: 'PHIL 204', t: 'Lecture · Auditing AI', loc: 'Hall B-204', col: 'navy' },
  { d: 2, s: 4.5, e: 5.5, c: 'ENG 215', t: 'Workshop · Postcolonial', loc: 'Rm 305', col: 'green' },
  { d: 3, s: 1, e: 3, c: 'MATH 220', t: 'Recitation', loc: 'Rm 207', col: 'green' },
  { d: 3, s: 5, e: 7, c: 'PHIL 204', t: 'Symposium · Dr. Aslam', loc: 'Aud 1', col: 'terra' },
  { d: 4, s: 1, e: 2.5, c: 'HIST 110', t: 'Lecture · Iconography', loc: 'Hall C-12', col: 'gold' },
  { d: 4, s: 3, e: 4, c: 'STUDY', t: 'Group study', loc: 'Library', col: 'cream' },
];

function EventBlock({ ev }) {
  const isCream = ev.col === 'cream';
  const bg = isCream ? 'var(--cream-2)' : `var(--${ev.col}-tint)`;
  const border = isCream ? 'var(--cream-3)' : `var(--${ev.col})`;

  return (
    <div style={{
      position: 'absolute',
      top: ev.s * 64,
      height: (ev.e - ev.s) * 64 - 4,
      left: 4,
      right: 4,
      background: bg,
      borderLeft: `3px solid ${border}`,
      borderRadius: 6,
      padding: '6px 8px',
      overflow: 'hidden',
      cursor: 'pointer',
    }}>
      <div className="mono" style={{
        fontSize: 11,
        fontWeight: 600,
        color: isCream ? 'var(--on-bg)' : `var(--${ev.col})`,
        marginBottom: 2,
      }}>
        {ev.c}
      </div>
      <div className="serif" style={{ fontSize: 12, lineHeight: 1.3, marginBottom: 2 }}>
        {ev.t}
      </div>
      <div style={{ fontSize: 10, color: 'var(--on-bg-3)' }}>
        {ev.loc}
      </div>
    </div>
  );
}

export default function Calendar() {
  const dayEvents = (d) => events.filter((ev) => ev.d === d);

  return (
    <AppLayout>
      <TopBar title="Week 5 · 9–13 March" eyebrow="SPRING 2026" />

      <div style={{ padding: 24, overflow: 'hidden', display: 'flex', flexDirection: 'column', flex: 1 }}>

        {/* A) Day headers */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '60px repeat(5, 1fr)',
          borderBottom: '1px solid var(--rule)',
          paddingBottom: 12,
          marginBottom: 0,
          flex: '0 0 auto',
        }}>
          <div />
          {days.map((day, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div className="eyebrow" style={{ marginBottom: 4 }}>{day}</div>
              <div className="serif" style={{
                fontSize: 24,
                fontWeight: 600,
                color: i === 0 ? 'var(--terra)' : 'var(--on-bg)',
              }}>
                {dates[i]}
              </div>
            </div>
          ))}
        </div>

        {/* B) Calendar grid */}
        <div style={{
          flex: 1,
          overflow: 'auto',
          display: 'grid',
          gridTemplateColumns: '60px repeat(5, 1fr)',
        }}>
          {/* Hour labels column */}
          <div>
            {hours.map((h, i) => (
              <div key={i} className="mono" style={{
                height: 64,
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'flex-end',
                paddingRight: 12,
                paddingTop: 0,
                fontSize: 11,
                color: 'var(--on-bg-3)',
                lineHeight: 1,
                marginTop: i === 0 ? 0 : 0,
              }}>
                {h}
              </div>
            ))}
          </div>

          {/* Day columns */}
          {days.map((_, di) => (
            <div key={di} style={{ position: 'relative' }}>
              {/* Grid lines */}
              {hours.map((_, hi) => (
                <div key={hi} style={{
                  height: 64,
                  borderTop: '1px solid var(--rule-2)',
                  borderLeft: '1px solid var(--rule-2)',
                }} />
              ))}

              {/* Events */}
              {dayEvents(di).map((ev, ei) => (
                <EventBlock key={ei} ev={ev} />
              ))}

              {/* Now line — Monday at 10:24 (slot 2 + 24px offset) */}
              {di === 0 && (
                <div style={{
                  position: 'absolute',
                  top: 2 * 64 + 24,
                  left: 0,
                  right: 0,
                  height: 0,
                  borderTop: '2px solid var(--terra)',
                  zIndex: 2,
                  pointerEvents: 'none',
                }}>
                  <div style={{
                    position: 'absolute',
                    left: -4,
                    top: -5,
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: 'var(--terra)',
                  }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
