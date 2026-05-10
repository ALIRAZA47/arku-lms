import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { I, ARKULogo } from '../components/Icons';

export default function Login() {
  const { login, credentials } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState(credentials.email);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepSigned, setKeepSigned] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const ok = login(email, password);
    if (ok) {
      navigate('/');
    } else {
      setError('Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="login-wrapper" style={styles.wrapper}>
      {/* ── Left Panel ── */}
      <div className="login-left" style={styles.left}>
        <div style={styles.leftInner}>
          <div style={{ marginBottom: 48 }}>
            <ARKULogo size={28} />
          </div>

          <span className="eyebrow" style={{ color: 'var(--gold)', marginBottom: 24, display: 'block' }}>
            SPRING SEMESTER &middot; 2026
          </span>

          <h1 className="serif" style={styles.heading}>
            Read deeply.<br />
            <em style={{ color: 'var(--terra)', fontStyle: 'italic' }}>Question</em> everything.<br />
            Build something.
          </h1>

          <p style={styles.subtitle}>
            Your learning portal to coursework, research, live sessions,
            and everything that shapes your semester at ARKU.
          </p>

          <div style={styles.stats}>
            <span className="sc" style={styles.stat}>14,820 students</span>
            <span style={styles.statDot}>&middot;</span>
            <span className="sc" style={styles.stat}>342 active modules</span>
            <span style={styles.statDot}>&middot;</span>
            <span className="sc" style={styles.stat}>11 faculties</span>
          </div>
        </div>

        {/* Decorative circles */}
        <svg style={styles.deco} width="260" height="260" viewBox="0 0 260 260" fill="none">
          <circle cx="130" cy="130" r="120" stroke="var(--cream)" strokeWidth="1" opacity="0.12" />
          <circle cx="130" cy="130" r="80" stroke="var(--cream)" strokeWidth="1" opacity="0.12" />
          <circle cx="130" cy="130" r="40" stroke="var(--cream)" strokeWidth="1" opacity="0.12" />
        </svg>
      </div>

      {/* ── Right Panel ── */}
      <div className="login-right" style={styles.right}>
        <div style={styles.formWrap}>
          <span className="eyebrow" style={{ marginBottom: 12, display: 'block' }}>
            SIGN IN
          </span>

          <h2 className="serif" style={styles.formHeading}>
            Welcome back,{' '}
            <em style={{ color: 'var(--terra)', fontStyle: 'italic' }}>scholar.</em>
          </h2>

          <p style={styles.formSubtitle}>
            Use your university email to continue.
          </p>

          <form onSubmit={handleSubmit} style={{ marginTop: 32 }}>
            {/* Email */}
            <div style={{ marginBottom: 20 }}>
              <label className="label" htmlFor="login-email">Student ID or email</label>
              <input
                id="login-email"
                className="input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="maya@arku.edu"
                autoComplete="email"
              />
            </div>

            {/* Password */}
            <div style={{ marginBottom: 8 }}>
              <div style={styles.labelRow}>
                <label className="label" htmlFor="login-pw" style={{ marginBottom: 0 }}>Password</label>
                <a href="#" style={styles.forgotLink} onClick={(e) => e.preventDefault()}>Forgot?</a>
              </div>
              <div style={{ position: 'relative', marginTop: 8 }}>
                <input
                  id="login-pw"
                  className="input"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  style={{ paddingRight: 40 }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={styles.eyeBtn}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  <I.eye size={16} stroke="var(--on-bg-4)" />
                </button>
              </div>
            </div>

            {/* Hint */}
            <p style={styles.hint}>Hint: password is <strong>scholar2026</strong></p>

            {/* Error */}
            {error && <p style={styles.error}>{error}</p>}

            {/* Keep signed in */}
            <label style={styles.checkRow}>
              <input
                type="checkbox"
                checked={keepSigned}
                onChange={() => setKeepSigned(!keepSigned)}
                style={styles.checkbox}
              />
              <span style={{ fontSize: 13, color: 'var(--on-bg-2)' }}>Keep me signed in for 30 days</span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              className="btn btn-primary btn-lg"
              style={{ width: '100%', marginTop: 8 }}
            >
              Sign in <I.arr size={16} />
            </button>
          </form>

          {/* Divider */}
          <div style={styles.divider}>
            <span style={styles.dividerLine} />
            <span style={styles.dividerText}>or continue with</span>
            <span style={styles.dividerLine} />
          </div>

          {/* OAuth buttons */}
          <div style={{ display: 'flex', gap: 12 }}>
            <button className="btn btn-ghost btn-lg" style={{ flex: 1 }}>
              SSO &middot; Microsoft
            </button>
            <button className="btn btn-ghost btn-lg" style={{ flex: 1 }}>
              Google
            </button>
          </div>

          {/* Footer */}
          <p style={styles.footerText}>
            New to ARKU?{' '}
            <a href="#" style={{ color: 'var(--navy)', fontWeight: 600 }} onClick={(e) => e.preventDefault()}>
              Create an account
            </a>
          </p>
        </div>
      </div>

      <style>{responsiveCSS}</style>
    </div>
  );
}

/* ── Responsive CSS ── */
const responsiveCSS = `
  @media (max-width: 860px) {
    .login-wrapper {
      flex-direction: column !important;
    }
    .login-left {
      display: none !important;
    }
    .login-right {
      min-height: 100vh !important;
      justify-content: flex-start !important;
      padding-top: 48px !important;
    }
  }
`;

/* ── Inline styles ── */
const styles = {
  wrapper: {
    display: 'flex',
    minHeight: '100vh',
  },
  /* Left */
  left: {
    flex: '0 0 46%',
    background: 'var(--ink)',
    color: 'var(--cream)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: '64px 56px',
    position: 'relative',
    overflow: 'hidden',
  },
  leftInner: {
    position: 'relative',
    zIndex: 1,
  },
  heading: {
    fontSize: 38,
    lineHeight: 1.22,
    fontWeight: 500,
    letterSpacing: '-0.02em',
    marginBottom: 24,
    color: 'var(--cream)',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 1.65,
    color: 'var(--ink-4)',
    maxWidth: 380,
    marginBottom: 48,
  },
  stats: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },
  stat: {
    fontSize: 12,
    color: 'var(--ink-4)',
  },
  statDot: {
    color: 'var(--ink-4)',
    fontSize: 14,
  },
  deco: {
    position: 'absolute',
    bottom: -40,
    right: -40,
    pointerEvents: 'none',
  },
  /* Right */
  right: {
    flex: 1,
    background: 'var(--bg)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '48px 40px',
  },
  formWrap: {
    width: '100%',
    maxWidth: 400,
  },
  formHeading: {
    fontSize: 28,
    fontWeight: 500,
    letterSpacing: '-0.02em',
    marginBottom: 6,
  },
  formSubtitle: {
    fontSize: 14,
    color: 'var(--on-bg-3)',
    lineHeight: 1.5,
  },
  labelRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  forgotLink: {
    fontSize: 12,
    fontWeight: 500,
    color: 'var(--navy)',
    cursor: 'pointer',
  },
  eyeBtn: {
    position: 'absolute',
    right: 10,
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 4,
    display: 'flex',
    alignItems: 'center',
  },
  hint: {
    fontSize: 12,
    color: 'var(--on-bg-4)',
    marginBottom: 16,
    marginTop: 6,
  },
  error: {
    fontSize: 13,
    color: 'var(--red)',
    background: 'var(--red-tint)',
    padding: '10px 14px',
    borderRadius: 'var(--r)',
    marginBottom: 16,
  },
  checkRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
    cursor: 'pointer',
  },
  checkbox: {
    width: 16,
    height: 16,
    accentColor: 'var(--navy)',
    cursor: 'pointer',
  },
  divider: {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    margin: '28px 0',
  },
  dividerLine: {
    flex: 1,
    height: 1,
    background: 'var(--rule)',
  },
  dividerText: {
    fontSize: 12,
    color: 'var(--on-bg-4)',
    whiteSpace: 'nowrap',
  },
  footerText: {
    textAlign: 'center',
    marginTop: 28,
    fontSize: 13,
    color: 'var(--on-bg-3)',
  },
};
