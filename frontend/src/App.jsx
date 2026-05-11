import { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import Dashboard from './components/Dashboard/Dashboard';
import Failures from './components/Failures/Failures';
import Settings from './components/Settings/Settings';
import Chatbot from './components/Chatbot/Chatbot';
import Login from './components/Login/Login';
import { exportCSV, getStats, getUserMe } from './services/api';
import './index.css';

const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', icon: '📊' },
  { key: 'failures', label: 'Failures', icon: '⚠️' },
  { key: 'settings', label: 'Settings', icon: '⚙️' },
];

const PAGE_TITLES = {
  dashboard: '📊 Dashboard Overview',
  failures: '⚠️ Equipment Failures',
  settings: '⚙️ Application Settings',
};

export default function App() {
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [tab, setTab] = useState('dashboard');
  const [criticalCount, setCriticalCount] = useState(0);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const { data } = await getUserMe();
          setUser(data);
        } catch {
          localStorage.removeItem('token');
        }
      }
      setLoadingAuth(false);
    };
    checkAuth();
  }, []);

  useEffect(() => {
    if (!user) return;
    const fetchBadge = async () => {
      try {
        const { data } = await getStats();
        setCriticalCount(data.critical_count || 0);
      } catch { /* silent */ }
    };
    fetchBadge();
    const interval = setInterval(fetchBadge, 30000);
    return () => clearInterval(interval);
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  if (loadingAuth) return <div className="loading-screen">Loading...</div>;
  if (!user) return <Login onLogin={setUser} />;

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            background: 'rgba(22, 22, 35, 0.98)',
            color: '#f0f0f5',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '14px',
            fontFamily: 'Inter, sans-serif',
            fontSize: '0.88em',
            backdropFilter: 'blur(12px)',
          },
          success: { iconTheme: { primary: '#34d399', secondary: '#0a0a0f' } },
          error: { iconTheme: { primary: '#f87171', secondary: '#0a0a0f' } },
        }}
      />

      <div className="app-layout">
        {/* ── Sidebar ── */}
        <aside className="sidebar">
          <div className="sidebar-brand">
            <div className="sidebar-brand-icon">
              <div className="brand-symbol">🏥</div>
              <h1>Equipment<br/>Tracker</h1>
            </div>
            <div className="sidebar-brand-subtitle">Hospital Management System</div>
          </div>

          <nav className="sidebar-nav">
            {NAV_ITEMS.map(item => (
              <button
                key={item.key}
                className={`nav-item ${tab === item.key ? 'active' : ''}`}
                onClick={() => setTab(item.key)}
              >
                <span className="nav-item-icon">{item.icon}</span>
                <span>{item.label}</span>
                {item.key === 'failures' && criticalCount > 0 && (
                  <span className="nav-item-badge">{criticalCount}</span>
                )}
              </button>
            ))}
          </nav>

          <div className="sidebar-footer">
            <button className="sidebar-footer-btn" onClick={exportCSV}>
              <span>📥</span>
              <span>Export CSV</span>
            </button>
            <button className="sidebar-footer-btn" onClick={handleLogout} style={{ marginTop: '10px', color: '#f87171' }}>
              <span>🚪</span>
              <span>Logout ({user.username})</span>
            </button>
          </div>
        </aside>

        {/* ── Main Content ── */}
        <main className="main-area">
          <div className="topbar">
            <div className="topbar-title">{PAGE_TITLES[tab]}</div>
            <div className="topbar-actions">
              <div className="status-indicator">
                <div className="pulse-dot"></div>
                <span>System Online</span>
              </div>
            </div>
          </div>

          <div className="page-content">
            <div className="fade-in" key={tab}>
              {tab === 'dashboard' && <Dashboard />}
              {tab === 'failures' && <Failures />}
              {tab === 'settings' && <Settings />}
            </div>
          </div>
        </main>
      </div>

      <Chatbot />
    </>
  );
}
