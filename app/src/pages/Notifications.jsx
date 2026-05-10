import { useState } from 'react';
import { I } from '../components/Icons';
import { AppLayout, TopBar } from '../components/Layout';

const folders = [
  { label: 'All', count: 24, icon: I.inbox, active: true },
  { label: 'Mentions', count: 3, icon: I.msg },
  { label: 'Grades', count: 2, icon: I.award },
  { label: 'Attendance', count: 5, icon: I.checkc },
  { label: 'Assignments', count: 9, icon: I.doc },
  { label: 'Announcements', count: 5, icon: I.bell },
];

const courseFilters = [
  { code: 'PHIL 204', color: 'var(--ink)' },
  { code: 'CS 301', color: 'var(--terra)' },
  { code: 'HIST 110', color: 'var(--gold)' },
  { code: 'MATH 220', color: 'var(--cream-3)' },
  { code: 'ENG 215', color: 'var(--green)' },
];

const notifications = [
  { tag: 'GRADE', col: 'green', from: 'Prof. R. Saeed', course: 'PHIL 204', t: 'Essay · Frameworks graded · A−', preview: 'Sharp argumentation. Tighten your second section — see margin notes…', time: '2m', unread: true },
  { tag: 'DUE', col: 'red', from: 'Course system', course: 'PHIL 204', t: 'Essay · Trolley reframed due tomorrow', preview: 'Your draft is at 1,820 / 2,500 words. Submit by 23:59 to avoid…', time: '1h', unread: true },
  { tag: 'ATTEND', col: 'amber', from: 'Registrar', course: 'MATH 220', t: 'Attendance below 90% — heads up', preview: 'You’ve missed 2 of 16 sessions…', time: '3h', unread: true },
  { tag: 'MENTION', col: 'navy', from: 'Lina P.', course: 'CS 301', t: '@maya — check my B-tree proof?', preview: 'I think my insertion case 2 is wrong…', time: '5h', unread: true },
  { tag: 'NEWS', col: 'gold', from: 'Library', course: 'University', t: 'Library hours extended for finals', preview: '24/7 access from Mar 18…', time: '1d' },
  { tag: 'GRADE', col: 'green', from: 'Dr. K. Iqbal', course: 'MATH 220', t: 'Quiz 2 graded · B+', preview: 'Solid work. Watch your sign on partial fractions…', time: '2d' },
  { tag: 'ATTEND', col: 'green', from: 'Course system', course: 'PHIL 204', t: 'Marked present · Lecture 7', preview: 'Attendance recorded for 7 Mar at 10:02.', time: '2d' },
  { tag: 'MENTION', col: 'navy', from: 'Omar K.', course: 'PHIL 204', t: '@maya thanks for the notes!', preview: 'Saved my life. Sending coffee.', time: '3d' },
];

export default function Notifications() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const selected = notifications[selectedIndex];

  return (
    <AppLayout>
      <TopBar eyebrow="5 UNREAD" title="Inbox" />

      <div style={{
        flex: 1,
        display: 'grid',
        gridTemplateColumns: '240px 1fr 1fr',
        overflow: 'hidden',
      }}>

        {/* ── COLUMN 1: Filter sidebar ── */}
        <div style={{
          borderRight: '1px solid var(--rule)',
          padding: 20,
          overflow: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
        }}>
          <div className="eyebrow" style={{ padding: '0 12px 6px' }}>Folders</div>

          {folders.map((f) => {
            const Icon = f.icon;
            return (
              <button
                key={f.label}
                className={'nav-item' + (f.active ? ' active' : '')}
              >
                <Icon size={16} sw={1.5} />
                <span>{f.label}</span>
                <span style={{
                  marginLeft: 'auto',
                  fontSize: 11,
                  fontWeight: 500,
                  fontFamily: 'var(--mono)',
                  opacity: 0.7,
                }}>{f.count}</span>
              </button>
            );
          })}

          <div style={{ height: 1, background: 'var(--rule-2)', margin: '12px 0' }} />

          <div className="eyebrow" style={{ padding: '0 12px 6px' }}>By course</div>

          {courseFilters.map((c) => (
            <button key={c.code} className="nav-item">
              <span style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: c.color,
                flex: '0 0 auto',
              }} />
              <span>{c.code}</span>
            </button>
          ))}
        </div>

        {/* ── COLUMN 2: Notification list ── */}
        <div style={{
          borderRight: '1px solid var(--rule)',
          overflow: 'auto',
        }}>
          {notifications.map((n, i) => (
            <div
              key={i}
              onClick={() => setSelectedIndex(i)}
              style={{
                position: 'relative',
                padding: '14px 16px 14px 24px',
                borderBottom: '1px solid var(--rule-2)',
                cursor: 'pointer',
                background: selectedIndex === i ? 'var(--cream-2)' : 'transparent',
                transition: 'background .1s',
              }}
            >
              {/* Unread dot */}
              {n.unread && (
                <span style={{
                  position: 'absolute',
                  left: 6,
                  top: 20,
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: 'var(--terra)',
                }} />
              )}

              {/* Top row: tag, course, time */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 4,
              }}>
                <span className={`tag tag-${n.col}`} style={{
                  height: 18,
                  padding: '0 6px',
                  fontSize: 10,
                }}>{n.tag}</span>
                <span className="mono" style={{
                  fontSize: 10.5,
                  color: 'var(--on-bg-3)',
                }}>{n.course}</span>
                <span style={{
                  marginLeft: 'auto',
                  fontSize: 11,
                  color: 'var(--on-bg-4)',
                  whiteSpace: 'nowrap',
                }}>{n.time}</span>
              </div>

              {/* Title */}
              <div style={{
                fontSize: 13.5,
                fontWeight: n.unread ? 600 : 400,
                color: 'var(--on-bg)',
                marginBottom: 3,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}>{n.t}</div>

              {/* From + preview */}
              <div style={{
                fontSize: 12,
                color: 'var(--on-bg-3)',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}>
                <span style={{ fontWeight: 600, color: 'var(--on-bg-2)' }}>{n.from}</span>
                {' — '}
                {n.preview}
              </div>
            </div>
          ))}
        </div>

        {/* ── COLUMN 3: Detail pane ── */}
        <div style={{
          padding: 24,
          overflow: 'auto',
        }}>
          {/* Header: tag + course + time */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <span className={`tag tag-${selected.col}`} style={{
              height: 20,
              padding: '0 8px',
              fontSize: 10.5,
            }}>{selected.tag}</span>
            <span className="mono" style={{ fontSize: 11, color: 'var(--on-bg-3)' }}>{selected.course}</span>
            <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--on-bg-4)' }}>{selected.time}</span>
          </div>

          {/* Title */}
          <div className="serif" style={{
            fontSize: 26,
            fontWeight: 600,
            letterSpacing: '-0.01em',
            lineHeight: 1.25,
            marginBottom: 20,
          }}>{selected.t}</div>

          {/* Sender */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 24,
          }}>
            <div className="avatar" style={{
              width: 36,
              height: 36,
              fontSize: 12,
            }}>
              {selected.from.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 600 }}>{selected.from}</div>
              <div style={{ fontSize: 12, color: 'var(--on-bg-3)' }}>
                {selectedIndex === 0 ? 'Faculty of Arts' :
                 selected.course !== 'University' ? selected.course : 'University'}
              </div>
            </div>
          </div>

          {selectedIndex === 0 ? (
            <>
              {/* Quote card */}
              <div style={{
                background: 'var(--cream-2)',
                borderRadius: 'var(--r)',
                padding: '16px 20px',
                marginBottom: 24,
              }}>
                <div className="serif" style={{
                  fontSize: 14,
                  fontStyle: 'italic',
                  color: 'var(--on-bg-2)',
                  lineHeight: 1.6,
                }}>
                  {'“'}Sharp argumentation throughout. Your Rawlsian counter in section one was especially effective.
                  Tighten your second section {'—'} the consequentialist rebuttal needs a clearer warrant.
                  See margin notes for specifics.{'”'}
                </div>
              </div>

              {/* Stat cards */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 12,
                marginBottom: 24,
              }}>
                {[
                  { label: 'Score', value: '91/100', color: 'var(--green)' },
                  { label: 'Class median', value: '82', color: 'var(--on-bg)' },
                  { label: 'Position', value: 'Top 18%', color: 'var(--navy)' },
                ].map((s, i) => (
                  <div key={i} className="card" style={{ padding: '14px 16px' }}>
                    <div className="eyebrow" style={{ marginBottom: 8, fontSize: 10 }}>{s.label}</div>
                    <div className="serif" style={{
                      fontSize: 22,
                      fontWeight: 600,
                      lineHeight: 1,
                      color: s.color,
                    }}>{s.value}</div>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: 10 }}>
                <button className="btn btn-primary">Open submission</button>
                <button className="btn btn-ghost">Reply to professor</button>
              </div>
            </>
          ) : (
            <>
              {/* Simple detail view for other notifications */}
              <div style={{
                background: 'var(--cream-2)',
                borderRadius: 'var(--r)',
                padding: '16px 20px',
                marginBottom: 24,
              }}>
                <div style={{
                  fontSize: 13.5,
                  color: 'var(--on-bg-2)',
                  lineHeight: 1.6,
                }}>
                  {selected.preview}
                </div>
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <button className="btn btn-ghost">Dismiss</button>
              </div>
            </>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
