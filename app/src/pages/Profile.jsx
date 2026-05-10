import { useState } from 'react';
import { I } from '../components/Icons';
import { AppLayout, TopBar } from '../components/Layout';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { label: 'Profile',         icon: I.user  },
  { label: 'Account & login', icon: I.set   },
  { label: 'Notifications',   icon: I.bell  },
  { label: 'Privacy',         icon: I.eye   },
  { label: 'Connected apps',  icon: I.link  },
  { label: 'Accessibility',   icon: I.sun   },
  { label: 'Honour code',     icon: I.award },
];

const initialToggles = [
  { label: 'Show me in classmate directory', desc: 'Visible to enrolled students only', on: true },
  { label: 'Allow classmates to message me', desc: 'Direct messages from same course',  on: true },
  { label: 'Show GPA on public card',        desc: 'Hidden by default',                 on: false },
  { label: 'Allow research opt-in',          desc: 'Anonymous learning analytics',       on: true },
];

function Toggle({ on, onToggle }) {
  return (
    <button
      onClick={onToggle}
      style={{
        position: 'relative',
        width: 38, height: 22, borderRadius: 11,
        background: on ? 'var(--navy)' : 'var(--rule)',
        border: 'none', cursor: 'pointer',
        transition: 'background .15s',
        flex: '0 0 38px',
      }}
    >
      <span style={{
        position: 'absolute',
        top: 3, left: on ? 19 : 3,
        width: 16, height: 16, borderRadius: '50%',
        background: '#fff',
        transition: 'left .15s',
        boxShadow: '0 1px 3px rgba(0,0,0,.18)',
      }} />
    </button>
  );
}

export default function Profile() {
  const { user } = useAuth();
  const [activeNav, setActiveNav] = useState(0);
  const [toggles, setToggles] = useState(initialToggles);

  const flipToggle = (i) =>
    setToggles((prev) => prev.map((t, j) => (j === i ? { ...t, on: !t.on } : t)));

  return (
    <AppLayout>
      <TopBar title="Profile & settings" eyebrow="ACCOUNT" />

      <div style={{
        display: 'grid', gridTemplateColumns: '220px 1fr',
        gap: 24, padding: 24, overflow: 'auto',
      }}>

        {/* ── LEFT: Settings nav ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div className="eyebrow" style={{ padding: '0 12px 8px' }}>Sections</div>
          {navItems.map(({ label, icon: Icon }, i) => (
            <div
              key={label}
              className={'nav-item' + (i === activeNav ? ' active' : '')}
              onClick={() => setActiveNav(i)}
            >
              <Icon size={16} sw={1.5} /> <span>{label}</span>
            </div>
          ))}
        </div>

        {/* ── RIGHT: Content ── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* A) Identity card */}
          <div className="card" style={{ padding: 24 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr auto', gap: 20, alignItems: 'center' }}>

              {/* Avatar */}
              <div style={{ position: 'relative', width: 96, height: 96 }}>
                <div style={{
                  width: 96, height: 96, borderRadius: '50%',
                  background: 'var(--terra-tint)', color: 'var(--terra-2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--serif)', fontStyle: 'italic',
                  fontSize: 36, fontWeight: 600,
                }}>
                  MN
                </div>
                <button style={{
                  position: 'absolute', bottom: 0, right: 0,
                  width: 28, height: 28, borderRadius: '50%',
                  background: 'var(--navy)', color: '#fff',
                  border: '2px solid var(--paper)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer',
                }}>
                  <I.upload size={13} sw={1.8} />
                </button>
              </div>

              {/* Info */}
              <div style={{ minWidth: 0 }}>
                <div className="eyebrow" style={{ marginBottom: 4 }}>STUDENT · ARK-2024-2381</div>
                <div className="serif" style={{ fontSize: 30, fontWeight: 600, letterSpacing: '-0.01em', marginBottom: 4 }}>
                  Maya Noor
                </div>
                <div style={{ fontSize: 13, color: 'var(--on-bg-2)', marginBottom: 8 }}>
                  BSc Philosophy & Computer Science · Year 3 · Spring 2026
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 12.5, color: 'var(--on-bg-3)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <I.loc size={14} sw={1.4} /> Amman, Jordan
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <I.cal size={14} sw={1.4} /> Joined Sep 2024
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <button className="btn btn-primary"><I.user size={15} /> Edit profile</button>
                <button className="btn btn-ghost"><I.eye size={15} /> View public card</button>
              </div>
            </div>
          </div>

          {/* B) Form card */}
          <div className="card" style={{ padding: 24 }}>

            {/* Personal section */}
            <div className="eyebrow" style={{ marginBottom: 4 }}>Personal</div>
            <div className="serif" style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.01em', marginBottom: 20 }}>
              How you appear on ARKU
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>

              {/* Display name */}
              <div>
                <label className="label">Display name</label>
                <input className="input" defaultValue="Maya Noor" />
              </div>

              {/* Pronouns */}
              <div>
                <label className="label">Pronouns</label>
                <input className="input" defaultValue="she / her" />
              </div>

              {/* University email */}
              <div>
                <label className="label">University email</label>
                <input
                  className="input"
                  defaultValue={user?.email || 'm.noor@arku.edu'}
                  disabled
                  style={{ background: 'var(--cream-2)', color: 'var(--on-bg-3)', cursor: 'not-allowed' }}
                />
              </div>

              {/* Personal email */}
              <div>
                <label className="label">Personal email</label>
                <input className="input" defaultValue="maya.n@gmail.com" />
              </div>

              {/* Bio */}
              <div style={{ gridColumn: 'span 2' }}>
                <label className="label">Bio</label>
                <textarea
                  className="input"
                  rows={3}
                  style={{ height: 'auto' }}
                  defaultValue="Hybrid kid — half philosophy, half code. Currently obsessed with the messy edges of algorithmic ethics."
                />
              </div>

              {/* Major */}
              <div>
                <label className="label">Major</label>
                <select className="input" defaultValue="Philosophy & CS (joint)">
                  <option>Philosophy & CS (joint)</option>
                  <option>Computer Science</option>
                  <option>Philosophy</option>
                </select>
              </div>

              {/* Year */}
              <div>
                <label className="label">Year</label>
                <select className="input" defaultValue="Year 3">
                  <option>Year 1</option>
                  <option>Year 2</option>
                  <option>Year 3</option>
                  <option>Year 4</option>
                </select>
              </div>
            </div>

            {/* Divider */}
            <div style={{ height: 1, background: 'var(--rule-2)', margin: '24px 0' }} />

            {/* Privacy section */}
            <div className="eyebrow" style={{ marginBottom: 4 }}>Privacy</div>
            <div className="serif" style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.01em', marginBottom: 20 }}>
              Who sees what
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {toggles.map((t, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  gap: 16,
                }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 2 }}>{t.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--on-bg-3)' }}>{t.desc}</div>
                  </div>
                  <Toggle on={t.on} onToggle={() => flipToggle(i)} />
                </div>
              ))}
            </div>

            {/* Footer */}
            <div style={{ height: 1, background: 'var(--rule-2)', margin: '24px 0 16px' }} />

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button className="btn btn-primary">Save changes</button>
              <button className="btn btn-ghost">Discard</button>
              <button
                className="btn btn-ghost"
                style={{ marginLeft: 'auto', color: 'var(--red)', borderColor: 'var(--red-tint)' }}
              >
                Sign out everywhere
              </button>
            </div>
          </div>

        </div>
      </div>
    </AppLayout>
  );
}
