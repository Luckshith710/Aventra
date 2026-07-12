import { useState, useEffect } from 'react';
import { useTheme } from './ThemeContext';
import { auth } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { DataProvider } from './DataContext';
import LandingPage from './views/LandingPage';
import Login from './views/Login';
import Dashboard from './views/Dashboard';
import CuratedItinerary from './views/CuratedItinerary';
import PlanJourney from './views/PlanJourney';
import BudgetPlanner from './views/BudgetPlanner';
import GroupPlanner from './views/GroupPlanner';
import TravelJournal from './views/TravelJournal';
import ExplorerMap from './views/ExplorerMap';
import AssistantChat from './views/AssistantChat';
import Profile from './views/Profile';
import SafetyHub from './views/SafetyHub';
import PlanBRecovery from './views/PlanBRecovery';
import './App.css';

const APP_PAGES = [
  'dashboard', 'curated-itinerary', 'plan-journey', 'budget-planner',
  'group-planner', 'travel-journal', 'explorer-map', 'assistant-chat',
  'profile', 'safety-hub', 'plan-b-recovery'
];

const NAV_ITEMS = [
  { id: 'dashboard',        icon: 'dashboard',            label: 'Dashboard' },
  { id: 'plan-journey',     icon: 'explore',              label: 'Plan Journey' },
  { id: 'curated-itinerary',icon: 'map',                  label: 'Itinerary' },
  { id: 'budget-planner',   icon: 'account_balance_wallet',label: 'Budget' },
  { id: 'group-planner',    icon: 'groups',               label: 'Group Planner' },
  { id: 'travel-journal',   icon: 'auto_stories',         label: 'Memory Book' },
  { id: 'explorer-map',     icon: 'travel_explore',       label: 'Explorer Map' },
  { id: 'assistant-chat',   icon: 'support_agent',        label: 'AI Concierge' },
  { id: 'safety-hub',       icon: 'shield',               label: 'Safety Hub' },
  { id: 'plan-b-recovery',  icon: 'restart_alt',          label: 'Plan B' },
];

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      className="theme-toggle"
      aria-label="Toggle dark/light mode"
      title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      <div className="theme-toggle-thumb" />
    </button>
  );
}

function Sidebar({ currentPage, onNavigate, collapsed, setCollapsed, onLogout }) {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <aside
      className={`fixed top-0 left-0 h-full z-40 flex flex-col transition-all duration-300 glass-sidebar ${collapsed ? 'w-[72px]' : 'w-64'}`}
    >
      {/* Logo */}
      <div className="h-[70px] flex items-center px-4 gap-3" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 cursor-pointer"
          style={{ background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-purple))' }}
          onClick={() => onNavigate('landing')}
        >
          <span className="material-symbols-outlined text-white text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            travel_explore
          </span>
        </div>
        {!collapsed && (
          <span className="font-extrabold text-lg tracking-tight whitespace-nowrap" style={{ color: 'var(--text-body)' }}>
            Aventra
          </span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="ml-auto p-1.5 rounded-lg transition-colors hover:opacity-70"
          style={{ color: 'var(--text-muted)' }}
        >
          <span className="material-symbols-outlined text-[20px]">{collapsed ? 'menu_open' : 'menu'}</span>
        </button>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 overflow-y-auto py-5 px-3 space-y-1 custom-scrollbar">
        {NAV_ITEMS.map(item => {
          const active = currentPage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3.5 px-3 py-2.5 rounded-xl transition-all duration-200 group
                ${active ? 'nav-active' : 'border border-transparent hover:bg-[rgba(124,111,255,0.07)]'}`}
              style={{ color: active ? 'var(--accent-lavender)' : 'var(--text-muted)' }}
            >
              <span
                className="material-symbols-outlined text-[21px] flex-shrink-0"
                style={active ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {item.icon}
              </span>
              {!collapsed && (
                <span className="text-[13.5px] font-semibold whitespace-nowrap">{item.label}</span>
              )}
              {!collapsed && active && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[var(--accent-violet)]" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom: Theme toggle + Profile + Logout */}
      <div className="p-3 space-y-1" style={{ borderTop: '1px solid var(--border-subtle)' }}>
        {/* Theme Toggle Row */}
        {!collapsed && (
          <div className="flex items-center justify-between px-3 py-2.5 rounded-xl" style={{ color: 'var(--text-muted)' }}>
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[20px]">
                {theme === 'dark' ? 'dark_mode' : 'light_mode'}
              </span>
              <span className="text-[13px] font-semibold">{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
            </div>
            <ThemeToggle />
          </div>
        )}
        {collapsed && (
          <button onClick={() => {}} className="w-full flex items-center justify-center py-2.5" style={{ color: 'var(--text-muted)' }}>
            <ThemeToggle />
          </button>
        )}

        <button
          onClick={() => onNavigate('profile')}
          className={`w-full flex items-center gap-3.5 px-3 py-2.5 rounded-xl transition-all border ${
            currentPage === 'profile' ? 'nav-active' : 'border-transparent hover:bg-[rgba(124,111,255,0.07)]'
          }`}
          style={{ color: currentPage === 'profile' ? 'var(--accent-lavender)' : 'var(--text-muted)' }}
        >
          <span className="material-symbols-outlined text-[21px] flex-shrink-0" style={currentPage === 'profile' ? { fontVariationSettings: "'FILL' 1" } : {}}>account_circle</span>
          {!collapsed && <span className="text-[13.5px] font-semibold">Profile</span>}
        </button>

        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3.5 px-3 py-2.5 rounded-xl border border-transparent transition-all hover:bg-red-500/10 hover:text-red-400"
          style={{ color: 'var(--text-muted)' }}
        >
          <span className="material-symbols-outlined text-[21px] flex-shrink-0">logout</span>
          {!collapsed && <span className="text-[13.5px] font-semibold">Logout</span>}
        </button>
      </div>
    </aside>
  );
}

const PAGE_TITLES = {
  'dashboard': '✦ Dashboard',
  'plan-journey': '✈︎ Plan Journey',
  'curated-itinerary': '🗺 Itinerary',
  'budget-planner': '💳 Budget Planner',
  'group-planner': '👥 Group Planner',
  'travel-journal': '📖 Memory Book',
  'explorer-map': '🌍 Explorer Map',
  'assistant-chat': '🤖 AI Concierge',
  'profile': '👤 Profile',
  'safety-hub': '🛡 Safety Hub',
  'plan-b-recovery': '🔄 Plan B Recovery',
};

function AppShell({ currentPage, onNavigate, onLogout, children }) {
  const [collapsed, setCollapsed] = useState(false);
  const { theme } = useTheme();

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--bg-base)', color: 'var(--text-body)' }}>
      <Sidebar
        currentPage={currentPage}
        onNavigate={onNavigate}
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        onLogout={onLogout}
      />

      <main className={`flex-1 min-h-screen overflow-y-auto transition-all duration-300 ${collapsed ? 'ml-[72px]' : 'ml-64'}`}>
        {/* Top Bar */}
        <header
          className="sticky top-0 z-30 h-[70px] flex items-center px-8 glass-nav"
        >
          <h1 className="font-bold text-[15px]" style={{ color: 'var(--text-body)' }}>
            {PAGE_TITLES[currentPage] || currentPage}
          </h1>

          <div className="ml-auto flex items-center gap-3">
            {/* AI Quick button */}
            <button
              onClick={() => onNavigate('assistant-chat')}
              className="flex items-center gap-2 px-4 py-1.5 rounded-full text-[13px] font-semibold transition-all border"
              style={{
                background: 'rgba(124,111,255,0.10)',
                borderColor: 'rgba(124,111,255,0.30)',
                color: 'var(--accent-lavender)',
              }}
            >
              <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
              Ask AI
            </button>

            {/* Notification */}
            <button
              className="w-9 h-9 rounded-xl flex items-center justify-center relative transition-all hover:opacity-80"
              style={{ background: 'var(--bg-elevated)', color: 'var(--text-muted)', border: '1px solid var(--border-subtle)' }}
            >
              <span className="material-symbols-outlined text-[20px]">notifications</span>
              <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[var(--accent-rose)]" />
            </button>

            {/* Avatar */}
            <button
              onClick={() => onNavigate('profile')}
              className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-white text-sm transition-all hover:opacity-80"
              style={{ background: 'linear-gradient(135deg, var(--accent-violet), var(--accent-purple))' }}
            >
              AC
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8 page-enter">
          {children}
        </div>
      </main>
    </div>
  );
}

function renderPage(page, onNavigate) {
  switch (page) {
    case 'dashboard':         return <Dashboard onNavigate={onNavigate} />;
    case 'curated-itinerary': return <CuratedItinerary onNavigate={onNavigate} />;
    case 'plan-journey':      return <PlanJourney onNavigate={onNavigate} />;
    case 'budget-planner':    return <BudgetPlanner onNavigate={onNavigate} />;
    case 'group-planner':     return <GroupPlanner onNavigate={onNavigate} />;
    case 'travel-journal':    return <TravelJournal onNavigate={onNavigate} />;
    case 'explorer-map':      return <ExplorerMap onNavigate={onNavigate} />;
    case 'assistant-chat':    return <AssistantChat onNavigate={onNavigate} />;
    case 'profile':           return <Profile onNavigate={onNavigate} />;
    case 'safety-hub':        return <SafetyHub onNavigate={onNavigate} />;
    case 'plan-b-recovery':   return <PlanBRecovery onNavigate={onNavigate} />;
    default:                  return <Dashboard onNavigate={onNavigate} />;
  }
}

export default function App() {
  const [page, setPage] = useState('landing');
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const { theme } = useTheme();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
      if (currentUser && (page === 'landing' || page === 'login')) {
        setPage('dashboard');
      }
    });
    return () => unsubscribe();
  }, [page]);

  const onNavigate = (target) => {
    // If not authenticated and trying to access a protected route, go to login
    if (!user && APP_PAGES.includes(target)) {
      setPage('login');
    } else {
      setPage(target);
    }
    window.scrollTo(0, 0);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setPage('landing');
    } catch (e) {
      console.error(e);
    }
  };

  if (authLoading) {
    return <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg-base)', color: 'var(--text-body)' }}>Loading...</div>;
  }

  if (page === 'landing') return <LandingPage onNavigate={onNavigate} />;
  if (page === 'login')   return <Login onNavigate={onNavigate} />;

  if (APP_PAGES.includes(page)) {
    return (
      <DataProvider user={user}>
        <AppShell currentPage={page} onNavigate={onNavigate} onLogout={handleLogout}>
          {renderPage(page, onNavigate)}
        </AppShell>
      </DataProvider>
    );
  }

  return <LandingPage onNavigate={onNavigate} />;
}
