import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { I } from '../components/Icons';
import { AppLayout, TopBar } from '../components/Layout';

const recentMarks = [
  { code: 'CS 301',   date: 'Mon 5 May',  status: 'Present', cls: 'tag-green' },
  { code: 'PHIL 204', date: 'Mon 5 May',  status: 'Present', cls: 'tag-green' },
  { code: 'HIST 110', date: 'Fri 2 May',  status: 'Late',    cls: 'tag-amber' },
  { code: 'MATH 220', date: 'Thu 1 May',  status: 'Present', cls: 'tag-green' },
];

export default function MarkAttendance() {
  const [code, setCode] = useState('');
  const inputRef = useRef(null);

  const handleChange = (e) => {
    const val = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
    setCode(val);
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      const cleaned = text.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
      setCode(cleaned);
    } catch {
      inputRef.current?.focus();
    }
  };

  const focusInput = () => inputRef.current?.focus();

  return (
    <AppLayout>
      <TopBar breadcrumb={['Attendance', 'Mark today']} />

      <div style={{ padding: 24, overflow: 'auto', flex: 1, display: 'grid', gridTemplateColumns: '1fr 360px', gap: 20 }}>

        {/* ── LEFT: Code entry ── */}
        <div className="paper-grid" style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          borderRadius: 'var(--r-md)', padding: 48,
        }}>
          <span className="tag tag-terra" style={{ marginBottom: 20, fontWeight: 600 }}>
            &#9679; LIVE &middot; CLOSES IN 04:12
          </span>

          <h1 className="serif" style={{
            fontSize: 44, fontWeight: 500, letterSpacing: '-0.02em', textAlign: 'center',
            lineHeight: 1.15, marginBottom: 10,
          }}>
            Mark today's{' '}
            <em style={{ color: 'var(--terra)', fontStyle: 'italic' }}>attendance</em>
          </h1>

          <p style={{
            fontSize: 14, color: 'var(--on-bg-3)', textAlign: 'center',
            maxWidth: 420, lineHeight: 1.55, marginBottom: 32,
          }}>
            Enter the 6-character code shown on screen by{' '}
            <strong style={{ color: 'var(--on-bg-2)' }}>Prof. R. Saeed</strong>{' '}
            in <strong style={{ color: 'var(--on-bg-2)' }}>PHIL 204</strong>.
          </p>

          {/* Hidden input */}
          <input
            ref={inputRef}
            value={code}
            onChange={handleChange}
            maxLength={6}
            autoFocus
            style={{
              position: 'absolute', opacity: 0, width: 0, height: 0,
              pointerEvents: 'none',
            }}
          />

          {/* Code boxes */}
          <div
            onClick={focusInput}
            style={{ display: 'flex', gap: 10, marginBottom: 28, cursor: 'text' }}
          >
            {Array.from({ length: 6 }, (_, i) => {
              const char = code[i] || '';
              const isNext = i === code.length && code.length < 6;
              return (
                <div key={i} style={{
                  width: 72, height: 88,
                  borderRadius: 'var(--r-md)',
                  border: isNext ? '2px solid var(--navy)' : '1.5px solid var(--rule)',
                  background: char ? 'var(--paper)' : 'var(--surface)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  position: 'relative',
                  boxShadow: isNext ? '0 0 0 3px var(--navy-tint)' : 'var(--shadow-sm)',
                  transition: 'border-color .15s, box-shadow .15s',
                }}>
                  {char ? (
                    <span className="serif" style={{ fontSize: 44, fontWeight: 600, color: 'var(--on-bg)' }}>
                      {char}
                    </span>
                  ) : isNext ? (
                    <span style={{
                      width: 2, height: 36, background: 'var(--navy)',
                      borderRadius: 1,
                      animation: 'blink 1s infinite',
                    }} />
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 32 }}>
            <button className="btn btn-ghost" onClick={handlePaste}>
              <I.inbox size={15}/> Paste
            </button>
            <button
              className="btn btn-primary"
              disabled={code.length < 6}
              style={{ opacity: code.length < 6 ? 0.5 : 1 }}
            >
              <I.check size={15}/> Confirm presence
            </button>
          </div>

          {/* Honor code */}
          <div style={{
            maxWidth: 400, textAlign: 'center',
            fontSize: 11.5, color: 'var(--on-bg-4)', lineHeight: 1.55,
          }}>
            <I.alert size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} />
            By confirming, you certify that you are physically present in the
            classroom. Fraudulent attendance marks are a violation of the
            ARKU Honor Code and may result in disciplinary action.
          </div>
        </div>

        {/* ── RIGHT sidebar ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

          {/* Class in session */}
          <div className="card" style={{ padding: 20 }}>
            <div className="eyebrow" style={{ marginBottom: 10 }}>Class in session</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span className="mono" style={{ fontSize: 11, color: 'var(--on-bg-3)' }}>PHIL 204</span>
              <span className="tag tag-navy" style={{ height: 18, padding: '0 6px', fontSize: 10 }}>Lecture 8</span>
            </div>
            <div className="serif" style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>
              The trolley reframed
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { icon: I.cal,  text: 'Saturday, 10 May 2026' },
                { icon: I.clock, text: '10:00 AM — 11:30 AM' },
                { icon: I.loc,  text: 'Hall B-204, Main Campus' },
                { icon: I.user, text: 'Prof. R. Saeed' },
              ].map((row, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <row.icon size={14} sw={1.4} style={{ color: 'var(--on-bg-4)', flex: '0 0 14px' }} />
                  <span style={{ fontSize: 12.5, color: 'var(--on-bg-2)' }}>{row.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Window closes in */}
          <div className="card" style={{ padding: 20 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Window closes in</div>
            <div className="mono" style={{
              fontSize: 48, fontWeight: 700, lineHeight: 1, color: 'var(--terra)',
              marginBottom: 14, letterSpacing: '-0.02em',
            }}>
              04:12
            </div>
            <div style={{
              height: 6, borderRadius: 3, background: 'var(--surface-2)', overflow: 'hidden',
              marginBottom: 10,
            }}>
              <div style={{
                width: '28%', height: '100%', borderRadius: 3, background: 'var(--terra)',
              }} />
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--on-bg-4)' }}>
              Code expires at 10:15 AM &middot; 4 min 12 sec remaining
            </div>
          </div>

          {/* Recent marks */}
          <div className="card" style={{ padding: 20 }}>
            <div className="eyebrow" style={{ marginBottom: 12 }}>Recent marks</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {recentMarks.map((m, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '10px 0',
                  borderTop: i > 0 ? '1px solid var(--rule-2)' : 'none',
                }}>
                  <I.checkc size={15} style={{
                    color: m.cls === 'tag-green' ? 'var(--green)' : 'var(--amber)',
                    flex: '0 0 15px',
                  }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <span className="mono" style={{ fontSize: 11, color: 'var(--on-bg-3)' }}>{m.code}</span>
                    <div style={{ fontSize: 12, color: 'var(--on-bg-2)', marginTop: 1 }}>{m.date}</div>
                  </div>
                  <span className={`tag ${m.cls}`} style={{ height: 20, padding: '0 7px', fontSize: 10 }}>
                    {m.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
