import { NavLink, useNavigate } from 'react-router-dom';
import { I, ARKULogo } from './Icons';
import { useAuth } from '../context/AuthContext';

const sideItems = [
  { to: '/',            label: 'Dashboard',   icon: I.home },
  { to: '/courses',     label: 'My Courses',  icon: I.book },
  { to: '/calendar',    label: 'Calendar',    icon: I.cal },
  { to: '/attendance',  label: 'Attendance',  icon: I.checkc },
  { to: '/assignments', label: 'Assignments', icon: I.doc },
  { to: '/grades',      label: 'Grades',      icon: I.award },
];

const sideSecondary = [
  { to: '/notifications', label: 'Notifications', icon: I.bell, count: 5 },
  { to: '/profile',       label: 'Settings',      icon: I.set },
];

export function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <aside style={{
      width: 232, flex: '0 0 232px',
      borderRight: '1px solid var(--rule)',
      background: 'var(--surface)',
      padding: '20px 12px',
      display: 'flex', flexDirection: 'column', gap: 16,
      overflow: 'auto',
    }}>
      <div style={{ padding: '0 8px 4px' }}>
        <ARKULogo size={20} />
        <div className="eyebrow" style={{ marginTop: 6, fontSize: 9.5 }}>Learning Portal · S26</div>
      </div>

      <div style={{ height: 1, background: 'var(--rule-2)', margin: '0 -12px' }} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <div className="eyebrow" style={{ padding: '0 12px 6px' }}>Study</div>
        {sideItems.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}
            style={{ textDecoration: 'none' }}>
            <Icon size={16} sw={1.5}/> <span>{label}</span>
          </NavLink>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <div className="eyebrow" style={{ padding: '0 12px 6px' }}>Account</div>
        {sideSecondary.map(({ to, label, icon: Icon, count }) => (
          <NavLink key={to} to={to} className={({ isActive }) => 'nav-item' + (isActive ? ' active' : '')}
            style={{ textDecoration: 'none' }}>
            <Icon size={16} sw={1.5}/> <span>{label}</span>
            {count != null && (
              <span className="tag tag-terra" style={{ marginLeft: 'auto', height: 18, padding: '0 6px', fontSize: 10 }}>
                {count}
              </span>
            )}
          </NavLink>
        ))}
      </div>

      <div style={{ marginTop: 'auto', borderTop: '1px solid var(--rule-2)', paddingTop: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 8px' }}>
          <div className="avatar">MN</div>
          <div style={{ minWidth: 0, lineHeight: 1.25 }}>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--on-bg)' }}>{user?.name}</div>
            <div style={{ fontSize: 11, color: 'var(--on-bg-3)' }}>BSc · Year {user?.year}</div>
          </div>
          <button onClick={() => { logout(); navigate('/login'); }}
            style={{ marginLeft: 'auto', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--on-bg-3)' }}>
            <I.logout size={15}/>
          </button>
        </div>
      </div>
    </aside>
  );
}

export function TopBar({ title, eyebrow, right, breadcrumb }) {
  return (
    <header style={{
      height: 64, flex: '0 0 64px',
      padding: '0 24px',
      borderBottom: '1px solid var(--rule)',
      display: 'flex', alignItems: 'center', gap: 16,
      background: 'var(--surface)',
    }}>
      <div style={{ minWidth: 0 }}>
        {breadcrumb && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--on-bg-3)', fontSize: 11.5, marginBottom: 2 }}>
            {breadcrumb.map((b, i) => (
              <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {i > 0 && <I.chevR size={11} sw={1.4}/>}
                <span style={{ color: i === breadcrumb.length-1 ? 'var(--on-bg)' : 'var(--on-bg-3)', fontWeight: i === breadcrumb.length-1 ? 500 : 400 }}>{b}</span>
              </span>
            ))}
          </div>
        )}
        {eyebrow && <div className="eyebrow" style={{ marginBottom: 2 }}>{eyebrow}</div>}
        {title && <div className="serif" style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.01em' }}>{title}</div>}
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {right}
        <NavLink to="/notifications" style={{ position: 'relative', color: 'var(--on-bg)' }}>
          <I.bell size={16}/>
          <span style={{ position: 'absolute', top: -4, right: -4, width: 7, height: 7, borderRadius: '50%', background: 'var(--terra)' }}/>
        </NavLink>
        <NavLink to="/profile"><div className="avatar">MN</div></NavLink>
      </div>
    </header>
  );
}

export function AppLayout({ children }) {
  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {children}
      </div>
    </div>
  );
}
