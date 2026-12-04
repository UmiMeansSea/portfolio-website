import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookMarked,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Plus,
  RefreshCw,
  RotateCw,
  Save,
  Search,
  Settings,
  Star,
  Terminal,
  UploadCloud,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { soundFx } from '../utils/soundFx';

export type BrowserTabId = 'mentorpath' | 'thriftly' | 'sams' | 'research' | 'romanticists';

interface BrowserTab {
  id: BrowserTabId;
  title: string;
  url: string;
  githubUrl: string;
  liveUrl?: string;
}

const DEFAULT_TABS: BrowserTab[] = [
  {
    id: 'mentorpath',
    title: 'MentorPath (Live)',
    url: 'https://mentor-mentee-portal.vercel.app/',
    githubUrl: 'https://github.com/UmiMeansSea/Mentor_Mentee_Portal',
    liveUrl: 'https://mentor-mentee-portal.vercel.app/',
  },
  {
    id: 'thriftly',
    title: 'Thriftly (Live)',
    url: 'https://thrfitly.vercel.app/',
    githubUrl: 'https://github.com/UmiMeansSea/Thrfitly',
    liveUrl: 'https://thrfitly.vercel.app/',
  },
  {
    id: 'sams',
    title: 'OrgMap (SAMS)',
    url: 'https://github.com/UmiMeansSea/SAMS',
    githubUrl: 'https://github.com/UmiMeansSea/SAMS',
  },
  {
    id: 'romanticists',
    title: '21st Romanticists (Live)',
    url: 'https://21st-romanticists.vercel.app/',
    githubUrl: 'https://github.com/UmiMeansSea/21stRomanticists',
    liveUrl: 'https://21st-romanticists.vercel.app/',
  },
  {
    id: 'research',
    title: 'Research Assistant',
    url: 'https://github.com/HeimerHart/research_assistant2/tree/feature/react-fastapi-frontend',
    githubUrl: 'https://github.com/HeimerHart/research_assistant2/tree/feature/react-fastapi-frontend',
  },
];

export function BrowserApp({
  initialTab,
  tabNonce,
}: {
  initialTab?: BrowserTabId;
  tabNonce?: number;
}) {
  const [tabs, setTabs] = useState<BrowserTab[]>(DEFAULT_TABS);
  const [activeId, setActiveId] = useState<BrowserTabId>(initialTab ?? 'mentorpath');
  const [zoom, setZoom] = useState(100);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  const [demoNotice, setDemoNotice] = useState<{ githubUrl: string; action: string } | null>(null);

  useEffect(() => {
    if (!initialTab) return;
    setTabs((prev) => {
      if (prev.some((t) => t.id === initialTab)) return prev;
      const found = DEFAULT_TABS.find((t) => t.id === initialTab);
      return found ? [...prev, found] : prev;
    });
    setActiveId(initialTab);
  }, [initialTab, tabNonce]);

  const activeTab = tabs.find((t) => t.id === activeId) || tabs[0];

  const triggerBackendNotice = (action: string, githubUrl: string) => {
    soundFx.playClick(500);
    setDemoNotice({ action, githubUrl });
    setTimeout(() => {
      setDemoNotice((cur) => (cur?.action === action ? null : cur));
    }, 4500);
  };

  const closeTab = (id: BrowserTab['id'], e: React.MouseEvent) => {
    e.stopPropagation();
    soundFx.playClick(440);
    const remaining = tabs.filter((t) => t.id !== id);
    setTabs(remaining);
    if (activeId === id && remaining.length > 0) {
      setActiveId(remaining[0].id);
    }
    setDemoNotice(null);
  };

  const restoreTabs = () => {
    soundFx.playClick(600);
    setTabs(DEFAULT_TABS);
    setActiveId('mentorpath');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '6px', color: '#e6eff8' }}>
      {/* Browser Tab Strip */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', overflowX: 'auto', paddingBottom: '2px' }}>
        {tabs.map((t) => {
          const isActive = activeTab?.id === t.id;
          return (
            <div
              key={t.id}
              onClick={() => {
                soundFx.playClick(580);
                setActiveId(t.id);
                setDemoNotice(null);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '5px 10px',
                borderRadius: '8px 8px 4px 4px',
                background: isActive ? 'rgba(255, 255, 255, 0.2)' : 'rgba(255, 255, 255, 0.06)',
                border: isActive ? '1px solid rgba(255,255,255,0.28)' : '1px solid transparent',
                fontSize: '11.5px',
                fontWeight: isActive ? 700 : 500,
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <span>{t.title}</span>
              <button
                onClick={(e) => closeTab(t.id, e)}
                title="Close Tab"
                style={{ background: 'none', border: 'none', color: '#cbd5e1', cursor: 'pointer', display: 'flex', padding: '1px' }}
              >
                <X size={11} />
              </button>
            </div>
          );
        })}

        {tabs.length < DEFAULT_TABS.length && (
          <button
            onClick={restoreTabs}
            title="Reopen Project Tabs"
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.16)',
              color: '#fff',
              borderRadius: '6px',
              padding: '4px 6px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Plus size={13} />
          </button>
        )}
      </div>

      {/* Address Bar & Settings */}
      {activeTab && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', position: 'relative' }}>
          <button style={navBtnStyle} title="Back" onClick={() => soundFx.playClick(480)}>
            <ArrowLeft size={13} />
          </button>
          <button style={navBtnStyle} title="Forward" onClick={() => soundFx.playClick(480)}>
            <ArrowRight size={13} />
          </button>
          <button
            style={navBtnStyle}
            title="Reload"
            onClick={() => {
              setDemoNotice(null);
              setReloadNonce((n) => n + 1);
            }}
          >
            <RotateCw size={12} />
          </button>

          <div
            style={{
              flex: 1,
              background: 'rgba(8, 13, 22, 0.65)',
              border: '1px solid rgba(255,255,255,0.16)',
              borderRadius: '999px',
              padding: '4px 12px',
              fontSize: '11px',
              fontFamily: '"JetBrains Mono", monospace',
              color: '#cfe0f5',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {activeTab.url}
          </div>

          {activeTab.liveUrl && (
            <a
              href={activeTab.liveUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                background: '#1d4ed8',
                border: '1px solid rgba(255,255,255,0.28)',
                color: '#fff',
                padding: '4px 9px',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Live <ExternalLink size={11} />
            </a>
          )}

          <a
            href={activeTab.githubUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              background: '#24292f',
              border: '1px solid rgba(255,255,255,0.28)',
              color: '#fff',
              padding: '4px 9px',
              borderRadius: '6px',
              fontSize: '11px',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            GitHub <ExternalLink size={11} />
          </a>

          <button
            onClick={() => setShowSettings((s) => !s)}
            title="Browser Settings (Zoom)"
            style={{
              ...navBtnStyle,
              background: showSettings ? '#7ec8e3' : 'rgba(255,255,255,0.1)',
              color: showSettings ? '#0c1824' : '#fff',
            }}
          >
            <Settings size={13} />
          </button>

          {showSettings && (
            <div
              style={{
                position: 'absolute',
                top: '34px',
                right: 0,
                zIndex: 30,
                width: '215px',
                background: 'rgba(14, 22, 36, 0.96)',
                backdropFilter: 'blur(16px)',
                border: '1px solid rgba(255,255,255,0.24)',
                borderRadius: '10px',
                padding: '10px',
                boxShadow: '0 14px 30px rgba(0,0,0,0.45)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                fontSize: '12px',
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '11px', color: '#9ab0c4' }}>BROWSER SETTINGS</div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span>Zoom ({zoom}%)</span>
                <div style={{ display: 'flex', gap: '4px' }}>
                  <button onClick={() => setZoom((z) => Math.max(60, z - 10))} style={miniBtnStyle} title="Zoom Out">
                    <ZoomOut size={12} />
                  </button>
                  <button onClick={() => setZoom(100)} style={miniBtnStyle}>
                    100%
                  </button>
                  <button onClick={() => setZoom((z) => Math.min(150, z + 10))} style={miniBtnStyle} title="Zoom In">
                    <ZoomIn size={12} />
                  </button>
                </div>
              </div>
              <a href="https://github.com/UmiMeansSea" target="_blank" rel="noreferrer" style={{ color: '#7ec8e3', fontSize: '11.5px', textDecoration: 'underline' }}>
                github.com/UmiMeansSea →
              </a>
            </div>
          )}
        </div>
      )}

      {/* Floating Demo Notification Toast */}
      {demoNotice && (
        <div
          style={{
            position: 'fixed',
            top: '44px',
            right: '20px',
            zIndex: 980,
            maxWidth: '340px',
            background: 'rgba(18, 28, 46, 0.94)',
            backdropFilter: 'blur(14px)',
            border: '1px solid rgba(250, 204, 21, 0.55)',
            borderRadius: '10px',
            padding: '10px 12px',
            boxShadow: '0 14px 32px rgba(0,0,0,0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            fontSize: '12px',
            color: '#fef08a',
          }}
        >
          <div>
            <div style={{ fontWeight: 700, marginBottom: '2px' }}>Demo Mode · {demoNotice.action}</div>
            <div style={{ fontSize: '11px', color: '#e2e8f0' }}>
              This is just a demo. Check out the real thing on GitHub →
            </div>
          </div>
          <a
            href={demoNotice.githubUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              background: '#facc15',
              color: '#1a1404',
              padding: '5px 9px',
              borderRadius: '6px',
              fontWeight: 700,
              fontSize: '11px',
              textDecoration: 'none',
              flexShrink: 0,
            }}
          >
            GitHub →
          </a>
        </div>
      )}

      {/* Exact 1:1 Replica Viewport */}
      <div
        className="os-scroll"
        style={{
          flex: 1,
          overflow: 'auto',
          borderRadius: '8px',
          border: '1px solid rgba(255,255,255,0.16)',
          background: '#ffffff',
        }}
      >
        {!activeTab ? (
          <div style={{ textAlign: 'center', padding: '48px 16px', color: '#1e293b' }}>
            <div style={{ fontSize: '15px', fontWeight: 700, marginBottom: '8px' }}>All tabs closed</div>
            <button onClick={restoreTabs} style={{ background: '#1e293b', color: '#fff', border: 'none', borderRadius: '6px', padding: '6px 14px', fontSize: '12px', cursor: 'pointer' }}>
              Reopen Project Tabs
            </button>
          </div>
        ) : (
          <div style={{ zoom: `${zoom}%`, height: '100%', minHeight: '100%' }}>
            {activeTab.liveUrl ? (
              <iframe
                key={`${activeTab.id}-${reloadNonce}`}
                src={activeTab.liveUrl}
                title={activeTab.title}
                style={{ width: '100%', height: '100%', minHeight: '420px', border: 'none', display: 'block' }}
              />
            ) : activeTab.id === 'sams' ? (
              <SamsOrgMapReplica onBackendAction={(act) => triggerBackendNotice(act, activeTab.githubUrl)} />
            ) : (
              <ResearchAssistantReplica onBackendAction={(act) => triggerBackendNotice(act, activeTab.githubUrl)} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 1. MENTORPATH 1:1 REPLICA (Espresso #463F3A, Cream #F4F3EE, Rose #E0AFA0)
// ============================================================================
function MentorPathReplica({ onBackendAction }: { onBackendAction: (a: string) => void }) {
  const [role, setRole] = useState<'MENTEE' | 'MENTOR'>('MENTEE');
  const [activeNav, setActiveNav] = useState('Dashboard');
  const [joinCode, setJoinCode] = useState('');

  const navItems =
    role === 'MENTEE'
      ? [
          { label: 'Dashboard', icon: '⊞' },
          { label: 'My Mentors', icon: '🎓' },
          { label: 'My Goals', icon: '🎯' },
          { label: 'My Tasks', icon: '✅' },
          { label: 'Calendar', icon: '📅' },
          { label: 'Messages', icon: '💬' },
          { label: 'Profile', icon: '👤' },
        ]
      : [
          { label: 'Dashboard', icon: '⊞' },
          { label: 'My Mentees', icon: '👥' },
          { label: 'Tasks', icon: '✅' },
          { label: 'Goals Review', icon: '🎯' },
          { label: 'Calendar', icon: '📅' },
          { label: 'Messages', icon: '💬' },
          { label: 'Profile', icon: '👤' },
        ];

  return (
    <div style={{ fontFamily: '"DM Sans", sans-serif', background: '#F4F3EE', color: '#463F3A', minHeight: '420px', display: 'flex', flexDirection: 'column' }}>
      {/* .shell-bar */}
      <div style={{ background: '#463F3A', height: '48px', display: 'flex', alignItems: 'center', padding: '0 16px', gap: '10px' }}>
        <div style={{ width: '28px', height: '28px', background: '#E0AFA0', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: '12px', color: '#463F3A' }}>
          MP
        </div>
        <span style={{ color: '#F4F3EE', fontSize: '15px', fontWeight: 600 }}>MentorPath</span>
        <span style={{ color: 'rgba(255,255,255,0.3)' }}>|</span>
        <span style={{ color: '#A8A09A', fontSize: '12px' }}>{role === 'MENTEE' ? 'Mentee Portal' : 'Mentor Portal'}</span>
        <div style={{ flex: 1 }} />
        <button
          onClick={() => setRole((r) => (r === 'MENTEE' ? 'MENTOR' : 'MENTEE'))}
          style={{ background: 'rgba(224,175,160,0.2)', border: '1px solid #E0AFA0', color: '#F4F3EE', borderRadius: '6px', padding: '3px 8px', fontSize: '11px', cursor: 'pointer' }}
        >
          Switch to {role === 'MENTEE' ? 'Mentor' : 'Mentee'}
        </button>
        <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#E0AFA0', color: '#463F3A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700 }}>
          AK
        </div>
      </div>

      {/* .app-layout */}
      <div style={{ display: 'flex', flex: 1 }}>
        {/* .sidebar */}
        <nav style={{ width: '175px', background: '#FFFFFF', borderRight: '1px solid #D8D5D0', padding: '12px 8px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.8px', color: '#8A817C', padding: '4px 10px 6px', fontWeight: 600 }}>
            Navigation
          </div>
          {navItems.map((item) => {
            const active = activeNav === item.label;
            return (
              <button
                key={item.label}
                onClick={() => setActiveNav(item.label)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '7px 10px',
                  borderRadius: '6px',
                  border: 'none',
                  background: active ? '#FAF0EC' : 'transparent',
                  color: active ? '#463F3A' : '#5C534D',
                  fontWeight: active ? 600 : 400,
                  fontSize: '12px',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
          <div style={{ marginTop: 'auto', paddingTop: '10px', borderTop: '1px solid #D8D5D0', fontSize: '11px', color: '#8A817C', paddingLeft: '8px' }}>
            <div style={{ fontWeight: 600, color: '#463F3A' }}>Aniket Karjee</div>
            <span style={{ display: 'inline-block', marginTop: '3px', background: '#FAF0EC', color: '#C4907F', padding: '1px 6px', borderRadius: '4px', fontSize: '10px', fontWeight: 700 }}>
              {role}
            </span>
          </div>
        </nav>

        {/* .main-content */}
        <main style={{ flex: 1, padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div>
            <div style={{ fontSize: '11px', color: '#8A817C' }}>Home / {activeNav}</div>
            <h1 style={{ fontFamily: '"Playfair Display", serif', fontSize: '20px', fontWeight: 700, color: '#463F3A' }}>
              Welcome, Aniket 👋
            </h1>
            <p style={{ fontSize: '12px', color: '#8A817C' }}>Track your goals, tasks, and sessions</p>
          </div>

          {/* Join a Mentor card */}
          <div style={{ background: '#FFFFFF', border: '1px solid #D8D5D0', borderRadius: '10px', padding: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontWeight: 600, fontSize: '13px' }}>Join a Mentor</span>
              <span style={{ fontSize: '11px', color: '#8A817C' }}>You can have up to 2 mentors</span>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onBackendAction('POST /api/mentorships/join');
              }}
              style={{ display: 'flex', gap: '8px' }}
            >
              <input
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value)}
                placeholder="Enter invite code (e.g. SARAH2024)"
                style={{ flex: 1, padding: '6px 10px', borderRadius: '6px', border: '1px solid #D8D5D0', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1.5px' }}
              />
              <button type="submit" style={{ background: '#463F3A', color: '#F4F3EE', border: 'none', borderRadius: '6px', padding: '6px 14px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }}>
                Join
              </button>
            </form>
          </div>

          {/* .stat-grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
            {[
              { label: 'My Mentors', val: '1/2', sub: 'Active mentors' },
              { label: 'Goals', val: '3', sub: '1 awaiting approval' },
              { label: 'Tasks', val: '4', sub: '2 open' },
            ].map((st) => (
              <div key={st.label} style={{ background: '#FFFFFF', border: '1px solid #D8D5D0', borderRadius: '10px', padding: '10px 12px' }}>
                <div style={{ fontSize: '11px', color: '#8A817C' }}>{st.label}</div>
                <div style={{ fontSize: '20px', fontWeight: 700, color: '#463F3A' }}>{st.val}</div>
                <div style={{ fontSize: '10.5px', color: '#8A817C' }}>{st.sub}</div>
              </div>
            ))}
          </div>

          {/* .grid-2 */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div style={{ background: '#FFFFFF', border: '1px solid #D8D5D0', borderRadius: '10px', padding: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontWeight: 600, fontSize: '12.5px' }}>
                <span>My Mentors</span>
                <button onClick={() => onBackendAction('Chat Socket.IO')} style={{ background: '#FAF0EC', border: 'none', color: '#463F3A', borderRadius: '4px', padding: '2px 8px', fontSize: '11px', cursor: 'pointer' }}>
                  Chat
                </button>
              </div>
              <div style={{ fontSize: '12px', fontWeight: 500 }}>Dr. Sarah Chen</div>
              <div style={{ fontSize: '11px', color: '#8A817C' }}>sarah.chen@mentorplatform.com</div>
            </div>
            <div style={{ background: '#FFFFFF', border: '1px solid #D8D5D0', borderRadius: '10px', padding: '12px' }}>
              <div style={{ fontWeight: 600, fontSize: '12.5px', marginBottom: '8px' }}>Recent Tasks</div>
              <div style={{ fontSize: '11.5px' }}>• Prisma Schema Review</div>
              <div style={{ fontSize: '11.5px', color: '#8A817C' }}>• Weekly Progress Sync</div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

// ============================================================================
// 2. SAMS / ORGMAP 1:1 REPLICA (Slate & Blue Light Theme + Dotted Canvas)
// ============================================================================
function SamsOrgMapReplica({ onBackendAction }: { onBackendAction: (a: string) => void }) {
  const [theme, setTheme] = useState<'slate' | 'forest' | 'sunset'>('slate');
  const [selectedId, setSelectedId] = useState('n1');
  const [search, setSearch] = useState('');

  const palette =
    theme === 'slate'
      ? { bg: '#f0f4f8', panel: '#ffffff', border: '#cbd5e1', text: '#0f172a', accent: '#1d4ed8', dot: '#94a3b8' }
      : theme === 'forest'
      ? { bg: '#f0fdf4', panel: '#ffffff', border: '#86efac', text: '#052e16', accent: '#15803d', dot: '#86efac' }
      : { bg: '#fff7ed', panel: '#ffffff', border: '#fdba74', text: '#431407', accent: '#c2410c', dot: '#fdba74' };

  const people = [
    { id: 'n1', name: 'Aniket Karjee', role: 'Lead Architect', cat: 'Leadership' },
    { id: 'n2', name: 'Rohan Mehta', role: 'Engineering Manager', cat: 'Manager' },
    { id: 'n3', name: 'Priya Nair', role: 'Senior Frontend Dev', cat: 'Engineering' },
    { id: 'n4', name: 'Aarav Sen', role: 'MLOps Engineer', cat: 'Data & AI' },
  ].filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.role.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="os-sams-wrap" style={{ background: palette.bg, color: palette.text, fontFamily: '"Inter", sans-serif' }}>
      {/* LeftSidebar.jsx replica */}
      <aside className="os-sams-sidebar" style={{ background: palette.panel, borderRight: `1px solid ${palette.border}`, padding: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 700, fontSize: '13px', color: palette.accent }}>OrgMap</span>
          <span style={{ fontSize: '10px', background: palette.bg, padding: '2px 6px', borderRadius: '4px' }}>SAMS</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', background: palette.bg, border: `1px solid ${palette.border}`, borderRadius: '6px', padding: '4px 7px' }}>
          <Search size={12} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search people..."
            style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '11px', width: '100%', color: palette.text }}
          />
        </div>

        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ fontSize: '10px', fontWeight: 700, opacity: 0.6, display: 'flex', alignItems: 'center', gap: '4px' }}>
            <ChevronDown size={11} /> DIRECTORY ({people.length})
          </div>
          {people.map((p) => (
            <button
              key={p.id}
              onClick={() => setSelectedId(p.id)}
              style={{
                background: selectedId === p.id ? palette.bg : 'transparent',
                border: `1px solid ${selectedId === p.id ? palette.accent : 'transparent'}`,
                borderRadius: '6px',
                padding: '5px 7px',
                textAlign: 'left',
                cursor: 'pointer',
                color: palette.text,
              }}
            >
              <div style={{ fontSize: '11.5px', fontWeight: 600 }}>{p.name}</div>
              <div style={{ fontSize: '10px', opacity: 0.7 }}>{p.role}</div>
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', borderTop: `1px solid ${palette.border}`, paddingTop: '8px' }}>
          <button
            onClick={() => onBackendAction('XLSX Bulk Import')}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', background: palette.bg, border: `1px solid ${palette.border}`, borderRadius: '6px', padding: '5px', fontSize: '11px', fontWeight: 600, cursor: 'pointer', color: palette.text }}
          >
            <UploadCloud size={12} /> Import .XLSX
          </button>
          <button
            onClick={() => onBackendAction('PUT /api/projects/save')}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px', background: palette.accent, border: 'none', borderRadius: '6px', padding: '5px', fontSize: '11px', fontWeight: 600, cursor: 'pointer', color: '#fff' }}
          >
            <Save size={12} /> Save Project
          </button>
        </div>
      </aside>

      {/* Center React Flow Dotted Canvas */}
      <div
        style={{
          flex: 1,
          position: 'relative',
          backgroundImage: `radial-gradient(${palette.dot} 1px, transparent 1px)`,
          backgroundSize: '16px 16px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '16px',
          gap: '16px',
        }}
      >
        {/* Top-Right Theme Switcher */}
        <div style={{ position: 'absolute', top: '10px', right: '10px', display: 'flex', gap: '4px', background: palette.panel, padding: '4px', borderRadius: '6px', border: `1px solid ${palette.border}` }}>
          {(['slate', 'forest', 'sunset'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTheme(t)}
              style={{
                border: 'none',
                background: theme === t ? palette.accent : 'transparent',
                color: theme === t ? '#fff' : palette.text,
                borderRadius: '4px',
                padding: '2px 7px',
                fontSize: '10px',
                fontWeight: 600,
                cursor: 'pointer',
                textTransform: 'capitalize',
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {/* PersonNode Cards */}
        <div
          onClick={() => setSelectedId('n1')}
          style={{
            background: palette.panel,
            border: `2px solid ${selectedId === 'n1' ? palette.accent : palette.border}`,
            borderRadius: '10px',
            padding: '10px 16px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            cursor: 'pointer',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '10px', fontWeight: 700, color: palette.accent }}>LEADERSHIP</div>
          <div style={{ fontSize: '13px', fontWeight: 700 }}>Aniket Karjee</div>
          <div style={{ fontSize: '11px', opacity: 0.7 }}>Lead Architect</div>
        </div>

        <div style={{ width: '2px', height: '16px', background: palette.dot }} />

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {people.slice(1).map((p) => (
            <div
              key={p.id}
              onClick={() => setSelectedId(p.id)}
              style={{
                background: palette.panel,
                border: `2px solid ${selectedId === p.id ? palette.accent : palette.border}`,
                borderRadius: '10px',
                padding: '9px 12px',
                boxShadow: '0 4px 10px rgba(0,0,0,0.06)',
                cursor: 'pointer',
                minWidth: '120px',
              }}
            >
              <div style={{ fontSize: '9.5px', fontWeight: 700, color: palette.accent }}>{p.cat.toUpperCase()}</div>
              <div style={{ fontSize: '12px', fontWeight: 700 }}>{p.name}</div>
              <div style={{ fontSize: '10.5px', opacity: 0.7 }}>{p.role}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 3. RESEARCH ASSISTANT 2 1:1 REPLICA (#fbfbf9 Paper, Instrument Serif, Black Ink)
// ============================================================================
function ResearchAssistantReplica({ onBackendAction }: { onBackendAction: (a: string) => void }) {
  const [topic, setTopic] = useState('');
  const [page, setPage] = useState(0);

  const papers = [
    { title: 'Attention Is All You Need', authors: 'Ashish Vaswani et al.', year: '2017', cat: 'COMPUTING & AI', cites: '136,431', grad: 'linear-gradient(180deg, #e2ece9, #cde0da)' },
    { title: 'The Materials Project', authors: 'Anubhav Jain et al.', year: '2013', cat: 'ENERGY STORAGE', cites: '13,882', grad: 'linear-gradient(180deg, #eae4e9, #d8ced6)' },
    { title: 'GPT-4 Technical Report', authors: 'OpenAI et al.', year: '2023', cat: 'AUTONOMOUS SYSTEMS', cites: '38,402', grad: 'linear-gradient(180deg, #fde2e4, #f5cacf)' },
    { title: 'Frugal AI: Pruning & QAT', authors: 'Aniket Karjee', year: '2026', cat: 'SOBRIÉTÉ NUMÉRIQUE', cites: 'Zenodo', grad: 'linear-gradient(180deg, #d8f3dc, #b7e4c7)' },
  ];

  return (
    <div style={{ background: '#fbfbf9', color: '#111110', padding: '18px 22px', fontFamily: '"Inter", sans-serif', minHeight: '420px' }}>
      {/* Search Pill */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onBackendAction('POST /api/research (FastAPI)');
        }}
        style={{
          display: 'flex',
          alignItems: 'center',
          background: '#ffffff',
          border: '1px solid #dcdcd4',
          borderRadius: '999px',
          padding: '4px 4px 4px 14px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
          marginBottom: '16px',
        }}
      >
        <Search size={14} color="#777770" />
        <input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Search arXiv, Zenodo, conference papers or enter a research topic..."
          style={{ flex: 1, border: 'none', outline: 'none', padding: '6px 10px', fontSize: '12px', background: 'transparent', color: '#111110' }}
        />
        <button
          type="submit"
          style={{ background: '#000000', color: '#ffffff', border: 'none', borderRadius: '999px', padding: '7px 14px', fontSize: '11.5px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}
        >
          <span>Begin</span>
          <ArrowRight size={13} />
        </button>
      </form>

      {/* Featured Literature Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #111110', paddingBottom: '6px', marginBottom: '12px', flexWrap: 'wrap', gap: '6px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
            Featured Inquiries &amp; Research Literature
          </span>
          <span style={{ fontSize: '9.5px', fontFamily: '"JetBrains Mono", monospace', background: '#f2f2ed', border: '1px solid #dcdcd4', padding: '1px 7px', borderRadius: '999px', display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#555550' }}>
            <Clock size={10} /> 6H AUTO-REFRESH
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            onClick={() => onBackendAction('Refresh OpenAlex/arXiv')}
            style={{ fontSize: '10.5px', fontFamily: '"JetBrains Mono", monospace', background: '#fff', border: '1px solid #d8d8d2', borderRadius: '4px', padding: '3px 8px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
          >
            <RefreshCw size={10} /> Refresh Deck
          </button>
          <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #d8d8d2', borderRadius: '4px', background: '#fff', padding: '1px' }}>
            <button onClick={() => setPage((p) => (p === 0 ? 1 : 0))} style={{ border: 'none', background: 'none', cursor: 'pointer', padding: '2px' }}>
              <ChevronLeft size={12} />
            </button>
            <span style={{ fontSize: '10px', fontFamily: '"JetBrains Mono", monospace', padding: '0 4px' }}>{page + 1}/1</span>
            <button onClick={() => setPage(0)} style={{ border: 'none', background: 'none', cursor: 'pointer', padding: '2px' }}>
              <ChevronRight size={12} />
            </button>
          </div>
        </div>
      </div>

      {/* 4 Paper Art Cards */}
      <div className="os-grid-papers" style={{ marginBottom: '16px' }}>
        {papers.map((p) => (
          <div
            key={p.title}
            onClick={() => onBackendAction(`Open "${p.title}" Synthesis`)}
            style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '6px' }}
          >
            <div style={{ height: '130px', borderRadius: '10px', border: '1px solid rgba(0,0,0,0.14)', background: p.grad, padding: '10px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '4px' }}>
                <span style={{ fontSize: '8.5px', fontFamily: '"JetBrains Mono", monospace', background: 'rgba(255,255,255,0.75)', padding: '2px 5px', borderRadius: '3px' }}>
                  {p.cat}
                </span>
                <span style={{ fontSize: '8.5px', fontFamily: '"JetBrains Mono", monospace', background: 'rgba(255,255,255,0.6)', padding: '1px 4px', borderRadius: '3px' }}>
                  {p.year}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ background: 'rgba(0,0,0,0.85)', color: '#fff', padding: '3px 7px', borderRadius: '6px', fontSize: '9.5px', fontFamily: '"JetBrains Mono", monospace', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <Star size={9} fill="#fcd34d" color="#fcd34d" /> {p.cites}
                </span>
                <span style={{ width: '22px', height: '22px', borderRadius: '50%', background: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Bookmark size={11} />
                </span>
              </div>
            </div>
            <div>
              <div style={{ fontSize: '11.5px', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.title}</div>
              <div style={{ fontSize: '9.5px', fontFamily: '"JetBrains Mono", monospace', color: '#666660', textTransform: 'uppercase', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                written by {p.authors}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Collaborative Desk + Manuscript Split */}
      <div className="os-ra-split">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ background: '#fff', border: '1px solid #e5e5df', borderRadius: '10px', padding: '10px' }}>
            <div style={{ fontSize: '10.5px', fontWeight: 700, textTransform: 'uppercase', borderBottom: '1px solid #e5e5df', paddingBottom: '6px', marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
              <span>Collaborative Desk</span>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', color: '#777770', fontWeight: 400 }}>Standby</span>
            </div>
            {['1. Research Agent', '2. Analyst Agent', '3. Writer Agent'].map((a) => (
              <div key={a} style={{ fontSize: '11px', padding: '5px 8px', border: '1px solid #ecece6', borderRadius: '6px', marginBottom: '4px', color: '#555550' }}>
                {a}
              </div>
            ))}
          </div>
          <div style={{ background: '#fff', border: '1px solid #e5e5df', borderRadius: '10px', padding: '10px', fontSize: '10.5px', fontFamily: '"JetBrains Mono", monospace', color: '#777770' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#111110', marginBottom: '4px' }}>
              <Terminal size={12} /> Research Log Transcript
            </div>
            Agents ready for synthesis...
          </div>
        </div>

        <div style={{ background: '#fff', border: '1px solid #e5e5df', borderRadius: '10px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '8px 12px', borderBottom: '1px solid #e5e5df', background: '#fafaf7', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <BookOpen size={13} />
            <span style={{ fontSize: '10.5px', fontWeight: 700, textTransform: 'uppercase' }}>Manuscript / Synthesis</span>
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px', textAlign: 'center', color: '#888880' }}>
            <BookMarked size={26} color="#bbbbb2" style={{ marginBottom: '8px' }} />
            <div style={{ fontFamily: '"Instrument Serif", Georgia, serif', fontSize: '18px', color: '#111110' }}>
              The Library Catalog is Empty
            </div>
            <div style={{ fontSize: '11px', maxWidth: '240px', marginTop: '4px' }}>
              Submit an inquiry or click any paper card above to start RAG synthesis across arXiv and Zenodo.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const navBtnStyle: React.CSSProperties = {
  background: 'rgba(255,255,255,0.1)',
  border: '1px solid rgba(255,255,255,0.16)',
  color: '#fff',
  borderRadius: '6px',
  padding: '4px 6px',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
};

const miniBtnStyle: React.CSSProperties = {
  background: 'rgba(255,255,255,0.14)',
  border: '1px solid rgba(255,255,255,0.2)',
  color: '#fff',
  borderRadius: '5px',
  padding: '3px 7px',
  fontSize: '11px',
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
};
