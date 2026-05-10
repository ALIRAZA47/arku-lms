// auth.jsx — Login + Signup screens (desktop)

const LoginScreen = ({ w = 1280, h = 832, ...t }) => (
  <Frame w={w} h={h} {...t}>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', height: '100%' }}>
      {/* Left brand panel */}
      <div style={{
        background: 'var(--ink)', color: 'var(--cream)',
        padding: 'var(--sp-10)',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--cream)' }}>
          <ARKULogo size={24}/>
        </div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="eyebrow" style={{ color: 'var(--gold)', marginBottom: 14 }}>SPRING SEMESTER · 2026</div>
          <h1 className="serif" style={{ fontSize: 56, lineHeight: 1.05, fontWeight: 500, letterSpacing: '-0.02em', margin: 0 }}>
            Read deeply.<br/>
            <span style={{ fontStyle: 'italic', color: 'var(--terra)' }}>Question</span> everything.<br/>
            Build something.
          </h1>
          <p style={{ marginTop: 20, fontSize: 14.5, lineHeight: 1.55, color: 'rgba(246,244,239,.7)', maxWidth: 440 }}>
            Welcome back to the ARKU learning portal. Pick up where you left off — your enrolled modules, attendance, and submissions are waiting.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 32, color: 'rgba(246,244,239,.55)', fontSize: 11.5 }}>
          <div><b style={{ color: 'var(--cream)', fontFamily: 'var(--serif)', fontSize: 22, fontWeight: 600 }}>14,820</b><div>students</div></div>
          <div><b style={{ color: 'var(--cream)', fontFamily: 'var(--serif)', fontSize: 22, fontWeight: 600 }}>342</b><div>active modules</div></div>
          <div><b style={{ color: 'var(--cream)', fontFamily: 'var(--serif)', fontSize: 22, fontWeight: 600 }}>11</b><div>faculties</div></div>
        </div>

        {/* deco arches */}
        <svg style={{ position: 'absolute', bottom: -120, right: -120, opacity: .12 }} width="420" height="420" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="48" stroke="white" strokeWidth=".4" fill="none"/>
          <circle cx="50" cy="50" r="36" stroke="white" strokeWidth=".4" fill="none"/>
          <circle cx="50" cy="50" r="24" stroke="white" strokeWidth=".4" fill="none"/>
          <path d="M2 50 Q50 -10 98 50" stroke="white" strokeWidth=".4" fill="none"/>
          <path d="M2 50 Q50 110 98 50" stroke="white" strokeWidth=".4" fill="none"/>
        </svg>
      </div>

      {/* Right form */}
      <div style={{ background: 'var(--bg)', padding: 'var(--sp-10)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ maxWidth: 380, margin: '0 auto', width: '100%' }}>
          <div className="eyebrow" style={{ marginBottom: 8 }}>Sign in</div>
          <h2 className="serif" style={{ fontSize: 32, fontWeight: 600, letterSpacing: '-0.01em', margin: '0 0 8px' }}>
            Welcome back, <span style={{ fontStyle: 'italic', color: 'var(--terra)' }}>scholar</span>.
          </h2>
          <p style={{ color: 'var(--on-bg-3)', fontSize: 13.5, marginTop: 0, marginBottom: 28 }}>
            Use your university email to continue.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div>
              <label className="label">Student ID or email</label>
              <input className="input" defaultValue="m.noor@arku.edu"/>
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <label className="label">Password</label>
                <a className="btn-text" style={{ fontSize: 11.5 }}>Forgot?</a>
              </div>
              <div style={{ position: 'relative' }}>
                <input className="input" type="password" defaultValue="••••••••••" style={{ paddingRight: 36 }}/>
                <I.eye size={15} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--on-bg-3)' }}/>
              </div>
            </div>

            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--on-bg-2)' }}>
              <span style={{ width: 16, height: 16, borderRadius: 4, border: '1.5px solid var(--navy)', background: 'var(--navy)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <I.check size={11} stroke="#f6f4ef" sw={2.5}/>
              </span>
              Keep me signed in for 30 days
            </label>

            <button className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 4 }}>
              Sign in <I.arr size={15}/>
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: 'var(--on-bg-4)', fontSize: 11 }}>
              <div style={{ flex: 1, height: 1, background: 'var(--rule)' }}/>
              <span className="sc">or continue with</span>
              <div style={{ flex: 1, height: 1, background: 'var(--rule)' }}/>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <button className="btn btn-ghost">SSO · Microsoft</button>
              <button className="btn btn-ghost">Google</button>
            </div>

            <p style={{ textAlign: 'center', fontSize: 12.5, color: 'var(--on-bg-3)', marginTop: 8 }}>
              New to ARKU? <a style={{ color: 'var(--terra)', fontWeight: 600 }}>Create an account</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </Frame>
);

const SignupScreen = ({ w = 1280, h = 832, ...t }) => (
  <Frame w={w} h={h} {...t}>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', height: '100%' }}>
      <div style={{ background: 'var(--bg)', padding: 'var(--sp-10)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{ maxWidth: 420, margin: '0 auto', width: '100%' }}>
          <ARKULogo size={20}/>
          <div className="eyebrow" style={{ marginTop: 28, marginBottom: 8 }}>Create account · Step 1 of 2</div>
          <h2 className="serif" style={{ fontSize: 30, fontWeight: 600, letterSpacing: '-0.01em', margin: '0 0 6px' }}>
            Begin your <span style={{ fontStyle: 'italic', color: 'var(--terra)' }}>study</span> here.
          </h2>
          <p style={{ color: 'var(--on-bg-3)', fontSize: 13, marginTop: 0, marginBottom: 24 }}>
            Use the credentials sent in your admissions email. Confirmation code is required.
          </p>

          {/* Stepper */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 24, height: 24, borderRadius: '50%', background: 'var(--navy)', color: 'var(--cream)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600 }}>1</span>
              <span style={{ fontSize: 12, fontWeight: 600 }}>Identity</span>
            </div>
            <div style={{ flex: 1, height: 1, background: 'var(--rule)' }}/>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 24, height: 24, borderRadius: '50%', border: '1.5px solid var(--rule)', color: 'var(--on-bg-3)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 600 }}>2</span>
              <span style={{ fontSize: 12, color: 'var(--on-bg-3)' }}>Verify</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div><label className="label">First name</label><input className="input" defaultValue="Maya"/></div>
              <div><label className="label">Last name</label><input className="input" defaultValue="Noor"/></div>
            </div>
            <div><label className="label">University email</label><input className="input" defaultValue="m.noor@arku.edu"/></div>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 10 }}>
              <div><label className="label">Student ID</label><input className="input" defaultValue="ARK-2024-2381" /></div>
              <div><label className="label">Year</label>
                <select className="input" defaultValue="3">
                  <option value="1">Year 1</option><option value="2">Year 2</option><option value="3">Year 3</option><option value="4">Year 4</option>
                </select>
              </div>
            </div>
            <div><label className="label">Password</label><input className="input" type="password" defaultValue="••••••••••"/>
              <div style={{ display: 'flex', gap: 4, marginTop: 6 }}>
                <span style={{ flex: 1, height: 3, borderRadius: 2, background: 'var(--green)' }}/>
                <span style={{ flex: 1, height: 3, borderRadius: 2, background: 'var(--green)' }}/>
                <span style={{ flex: 1, height: 3, borderRadius: 2, background: 'var(--amber)' }}/>
                <span style={{ flex: 1, height: 3, borderRadius: 2, background: 'var(--rule)' }}/>
                <span style={{ marginLeft: 6, fontSize: 11, color: 'var(--on-bg-3)' }}>Strong enough</span>
              </div>
            </div>

            <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 12.5, color: 'var(--on-bg-2)', marginTop: 4 }}>
              <span style={{ width: 16, height: 16, borderRadius: 4, border: '1.5px solid var(--rule)', flex: '0 0 16px', marginTop: 2 }}/>
              I accept the ARKU <a style={{ color: 'var(--terra)' }}>Honour Code</a> and <a style={{ color: 'var(--terra)' }}>Terms of Study</a>.
            </label>

            <button className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 6 }}>
              Continue to verification <I.arr size={15}/>
            </button>

            <p style={{ textAlign: 'center', fontSize: 12.5, color: 'var(--on-bg-3)' }}>
              Already enrolled? <a style={{ color: 'var(--terra)', fontWeight: 600 }}>Sign in</a>
            </p>
          </div>
        </div>
      </div>

      {/* Right poster */}
      <div style={{ background: 'var(--cream-2)', padding: 'var(--sp-10)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative', overflow: 'hidden' }}>
        <div className="eyebrow" style={{ color: 'var(--terra-2)' }}>EST. 1962 · ARKU UNIVERSITY</div>

        <div>
          <h3 className="serif" style={{ fontSize: 38, lineHeight: 1.1, fontWeight: 500, margin: 0, letterSpacing: '-0.01em' }}>
            What you'll find inside
          </h3>
          <ul style={{ listStyle: 'none', padding: 0, marginTop: 28, display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              ['Enrol & track','Browse the catalog and add modules in seconds.'],
              ['Mark attendance','Type the daily code your professor reads aloud.'],
              ['Submit & review','Hand in essays, get feedback, see your grade trend.'],
              ['Stay in flow','One calendar pulls every lecture, lab and deadline.'],
            ].map(([t,d], i) => (
              <li key={i} style={{ display: 'grid', gridTemplateColumns: '32px 1fr', gap: 14, alignItems: 'flex-start' }}>
                <span style={{ width: 28, height: 28, border: '1px solid var(--ink)', borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--serif)', fontWeight: 600, fontSize: 13, fontStyle: 'italic' }}>{['I','II','III','IV'][i]}</span>
                <div>
                  <div className="serif" style={{ fontSize: 17, fontWeight: 600 }}>{t}</div>
                  <div style={{ fontSize: 13, color: 'var(--on-bg-3)', marginTop: 1 }}>{d}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div style={{
          padding: 16, background: 'var(--paper)', borderRadius: 12, border: '1px solid var(--rule)',
          display: 'flex', alignItems: 'center', gap: 14, maxWidth: 460,
        }}>
          <div className="avatar avatar-lg" style={{ background: 'var(--terra-tint)', color: 'var(--terra-2)' }}>OK</div>
          <div>
            <p className="serif" style={{ fontSize: 15.5, fontStyle: 'italic', margin: 0, lineHeight: 1.4 }}>
              "Cleanest student portal I've used. Code-based attendance is genuinely fast."
            </p>
            <div style={{ marginTop: 6, fontSize: 11.5, color: 'var(--on-bg-3)' }}>
              <b style={{ color: 'var(--on-bg)' }}>Omar K.</b> · Civil Engineering, Y2
            </div>
          </div>
        </div>
      </div>
    </div>
  </Frame>
);

Object.assign(window, { LoginScreen, SignupScreen });
