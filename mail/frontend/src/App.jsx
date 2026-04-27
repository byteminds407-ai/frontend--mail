import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { getMe, logout as apiLogout } from './api/taskApi';
import Dashboard from './components/Dashboard';

/* ── Layout Helpers ──────────────────────────────────────────── */
const Blob = ({ style }) => (
  <div style={{
    position: 'fixed', borderRadius: '50%',
    filter: 'blur(100px)', opacity: 0.07,
    pointerEvents: 'none', zIndex: 0, ...style
  }}/>
);

/* ── Header ──────────────────────────────────────────────────── */
function Header({ user, onLogout }) {
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 10,
      background: 'rgba(13,14,23,0.85)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--border)',
      padding: '16px 0',
    }}>
      <div style={{
        maxWidth: 860, margin: '0 auto', padding: '0 24px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, boxShadow: '0 0 20px rgba(124,106,247,0.4)',
          }}>⚡</div>
          <div>
            <div style={{
              fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 17,
              background: 'linear-gradient(90deg, var(--accent), var(--accent2))',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            }}>ByteMinds</div>
            <div style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'var(--font-mono)', letterSpacing: 2, textTransform: 'uppercase' }}>
              Email Task Extractor
            </div>
          </div>
        </div>

        {user ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>
              {user.email}
            </span>
            <button onClick={onLogout} style={{
              background: 'transparent', color: 'var(--high)',
              border: '1px solid rgba(255,95,126,0.3)',
              padding: '7px 14px', borderRadius: 8,
              fontFamily: 'var(--font-mono)', fontSize: 12,
              cursor: 'pointer', letterSpacing: '0.5px',
            }}>
              Disconnect
            </button>
          </div>
        ) : (
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: 10,
            color: 'var(--muted)', letterSpacing: 2,
            border: '1px solid var(--border)', padding: '4px 10px', borderRadius: 20,
          }}>
            DESIGNATHON 1.0 · 2026
          </span>
        )}
      </div>
    </header>
  );
}

/* ── Landing Page ─────────────────────────────────────────────── */
function LandingPage({ error }) {
  const handleLogin = () => {
    window.location.href = '/api/auth/login';
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 73px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '40px 24px',
      position: 'relative', zIndex: 1,
    }}>
      <div style={{ maxWidth: 520, textAlign: 'center' }}>
        <div style={{ fontSize: 64, marginBottom: 24 }}>📬</div>

        <h1 style={{
          fontFamily: 'var(--font-mono)', fontSize: 32, fontWeight: 700,
          marginBottom: 16, lineHeight: 1.2,
          background: 'linear-gradient(135deg, var(--text), var(--accent))',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}>
          Turn your inbox<br/>into a task list
        </h1>

        <p style={{
          color: 'var(--muted)', fontSize: 15, lineHeight: 1.7,
          marginBottom: 32, maxWidth: 400, margin: '0 auto 32px',
        }}>
          ByteMinds reads your Gmail, extracts every actionable task using NLP,
          and organises them by priority — automatically.
        </p>

        {error && (
          <div style={{
            background: 'rgba(255,95,126,0.1)', border: '1px solid rgba(255,95,126,0.3)',
            color: 'var(--high)', padding: '10px 16px', borderRadius: 10,
            fontSize: 13, marginBottom: 20, fontFamily: 'var(--font-mono)',
          }}>
            ⚠️ {decodeURIComponent(error)}
          </div>
        )}

        <button onClick={handleLogin} style={{
          background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
          color: '#fff', border: 'none', padding: '14px 32px',
          borderRadius: 12, fontFamily: 'var(--font-sans)', fontWeight: 700,
          fontSize: 15, cursor: 'pointer',
          boxShadow: '0 0 30px rgba(124,106,247,0.3)',
          transition: 'opacity 0.2s, transform 0.1s',
        }}
        onMouseEnter={e => e.currentTarget.style.opacity = '0.9'}
        onMouseLeave={e => e.currentTarget.style.opacity = '1'}
        >
          🔗 Connect Gmail
        </button>

        <p style={{ marginTop: 14, fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>
          Read-only access · Your data stays in your database
        </p>

        {/* Feature Grid */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 12, marginTop: 48, textAlign: 'left',
        }}>
          {[
            { icon: '🔴', title: 'HIGH', desc: 'Urgent, deadline today, from boss/professor' },
            { icon: '🟡', title: 'MEDIUM', desc: 'Action required, meetings, submissions' },
            { icon: '🟢', title: 'LOW', desc: 'Routine tasks, FYI emails with actions' },
          ].map(f => (
            <div key={f.title} style={{
              background: 'var(--card)', border: '1px solid var(--border)',
              borderRadius: 12, padding: '14px',
            }}>
              <div style={{ fontSize: 20, marginBottom: 6 }}>{f.icon}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700, marginBottom: 4, color: 'var(--text)' }}>{f.title}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', lineHeight: 1.5 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Dashboard Page ───────────────────────────────────────────── */
function DashboardPage({ user }) {
  if (!user) return null;
  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '32px 24px', position: 'relative', zIndex: 1 }}>
      <div style={{ marginBottom: 24 }}>
        <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--muted)', letterSpacing: 2, textTransform: 'uppercase' }}>
          Task Dashboard
        </h2>
      </div>
      <Dashboard user={user} />
    </div>
  );
}

/* ── Manual Page ─────────────────────────────────────────────── */
function ManualPage() {
  const steps = [
    {
      num: '01', title: 'Google Cloud Setup',
      body: 'Go to console.cloud.google.com → create a project called ByteMinds → enable Gmail API → create OAuth 2.0 credentials (Web Application type) → add http://localhost:8080/api/auth/callback as an authorized redirect URI.'
    },
    {
      num: '02', title: 'Configure application.properties',
      body: 'Open backend/src/main/resources/application.properties and fill in your MySQL password, Google Client ID, and Client Secret.'
    },
    {
      num: '03', title: 'Create MySQL Database',
      body: 'Run: mysql -u root -p < backend/src/main/resources/schema.sql — this creates the byteminds database with users, emails, and tasks tables.'
    },
    {
      num: '04', title: 'Start the Backend',
      body: 'cd backend && ./mvnw spring-boot:run — Spring Boot starts on http://localhost:8080. Test with: http://localhost:8080/api/auth/health'
    },
    {
      num: '05', title: 'Start the Frontend',
      body: 'cd frontend && npm install && npm run dev — React starts on http://localhost:5173. Open this URL in your browser.'
    },
    {
      num: '06', title: 'Connect Gmail & Use',
      body: 'Click "Connect Gmail" → approve Google permissions → you\'re redirected back to the dashboard. Click "Fetch from Gmail" to extract tasks from your unread emails!'
    },
  ];

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '32px 24px', position: 'relative', zIndex: 1 }}>
      <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--muted)', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 28 }}>
        📖 Setup Manual
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {steps.map(s => (
          <div key={s.num} style={{
            background: 'var(--card)', border: '1px solid var(--border)',
            borderRadius: 14, padding: '20px 24px',
            display: 'flex', gap: 20, alignItems: 'flex-start',
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
              background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 700,
            }}>{s.num}</div>
            <div>
              <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 6, color: 'var(--text)' }}>{s.title}</h3>
              <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.7 }}>{s.body}</p>
            </div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: 28, background: 'rgba(110,247,196,0.07)',
        border: '1px solid rgba(110,247,196,0.2)',
        borderRadius: 14, padding: '20px 24px',
      }}>
        <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--accent3)', letterSpacing: 1, marginBottom: 10 }}>
          👥 TEAM BYTEMINDS
        </h3>
        {['Sathish Santalingam MS', 'Likithaa S', 'Sam Haris S', 'Sanjit Kumar S', 'Santhya S'].map(n => (
          <div key={n} style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 4 }}>· {n}</div>
        ))}
        <div style={{ marginTop: 10, fontSize: 12, color: 'var(--muted)' }}>
          Mentor: Geethara Gowri — Rajalakshmi Institute of Technology
        </div>
      </div>
    </div>
  );
}

/* ── Nav ─────────────────────────────────────────────────────── */
function Nav({ user }) {
  const location = useLocation();
  const navigate = useNavigate();

  if (!user) return null;

  const links = [
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/manual',    label: 'Manual' },
  ];

  return (
    <div style={{
      borderBottom: '1px solid var(--border)',
      background: 'var(--surface)',
    }}>
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '0 24px', display: 'flex', gap: 4 }}>
        {links.map(l => (
          <button key={l.path} onClick={() => navigate(l.path)} style={{
            background: 'transparent', border: 'none',
            color: location.pathname === l.path ? 'var(--accent)' : 'var(--muted)',
            fontFamily: 'var(--font-mono)', fontSize: 12, cursor: 'pointer',
            padding: '12px 16px', letterSpacing: 1,
            borderBottom: location.pathname === l.path ? '2px solid var(--accent)' : '2px solid transparent',
            transition: 'all 0.2s',
          }}>
            {l.label.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── App Root ─────────────────────────────────────────────────── */
export default function App() {
  const [user, setUser]   = useState(null);
  const [ready, setReady] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const params   = new URLSearchParams(location.search);
  const error    = params.get('error');

  useEffect(() => {
    getMe().then(me => {
      setUser(me);
      if (me && location.pathname === '/') navigate('/dashboard');
      setReady(true);
    });
  }, []);

  const handleLogout = async () => {
    await apiLogout();
    setUser(null);
    navigate('/');
  };

  if (!ready) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', color: 'var(--muted)', fontFamily: 'var(--font-mono)', fontSize: 13 }}>
      Loading...
    </div>
  );

  return (
    <>
      <Blob style={{ width: 600, height: 600, background: 'var(--accent)', top: -200, left: -200 }}/>
      <Blob style={{ width: 400, height: 400, background: 'var(--accent2)', bottom: -100, right: -100 }}/>

      <Header user={user} onLogout={handleLogout} />
      <Nav user={user} />

      <Routes>
        <Route path="/"          element={<LandingPage error={error} />} />
        <Route path="/dashboard" element={user ? <DashboardPage user={user} /> : <LandingPage />} />
        <Route path="/manual"    element={<ManualPage />} />
      </Routes>

      <footer style={{
        textAlign: 'center', padding: '24px',
        borderTop: '1px solid var(--border)',
        fontFamily: 'var(--font-mono)', fontSize: 11,
        color: 'var(--muted)', letterSpacing: 1,
        position: 'relative', zIndex: 1,
      }}>
        ⚡ ByteMinds · Designathon 1.0 2026 · Rajalakshmi Institute of Technology
      </footer>
    </>
  );
}
