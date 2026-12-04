import { useRef, useState } from 'react';
import { IPodApp } from './IPodApp';
import { AppId } from '../data/osData';

interface MobilePhoneHomeProps {
  liveTime: Date;
  trashedCount: number;
  onOpenApp: (id: AppId) => void;
  onOpenGitHub: () => void;
  renderIcon: (kind: string, thumb?: string) => React.ReactNode;
}

const SLIDE_1_APPS: { id: AppId | 'github'; label: string; kind: string; thumb?: string }[] = [
  { id: 'cv', label: 'CV 2026', kind: 'doc-red' },
  { id: 'readme', label: 'About_me.md', kind: 'doc-blue' },
  { id: 'frugal', label: 'Research', kind: 'folder' },
  { id: 'projects', label: 'Projects', kind: 'folder' },
  { id: 'browser', label: 'Browser', kind: 'browser' },
  { id: 'github', label: 'GitHub', kind: 'github' },
  { id: 'bmo', label: 'BMO.app', kind: 'bmo' },
  { id: 'romanticists', label: '21st Rom.', kind: 'romanticists' },
];

const SLIDE_2_APPS: { id: AppId; label: string; kind: string; thumb?: string }[] = [
  { id: 'survivors', label: 'Survivors', kind: 'survivors' },
  { id: 'poems', label: 'Poems.txt', kind: 'doc-yellow' },
  { id: 'photos', label: 'Photos', kind: 'photo', thumb: '/assets/photo-band-show.png' },
  { id: 'camcorder', label: 'Videos', kind: 'video' },
  { id: 'bass', label: 'Bass Rig', kind: 'cloud' },
  { id: 'french', label: 'Club Lumière', kind: 'folder' },
  { id: 'calendar', label: 'Calendar', kind: 'calendar' },
  { id: 'trash', label: 'Trash', kind: 'smiley' },
];

const SLIDE_3_APPS: { id: AppId; label: string; kind: string; thumb?: string }[] = [
  { id: 'bass', label: 'Bass Rig', kind: 'cloud' },
  { id: 'camcorder', label: 'Videos', kind: 'video' },
  { id: 'poems', label: 'Poems.txt', kind: 'doc-yellow' },
  { id: 'photos', label: 'Photos', kind: 'photo', thumb: '/assets/photo-band-show.png' },
];

export function MobilePhoneHome({
  liveTime,
  onOpenApp,
  onOpenGitHub,
  renderIcon,
}: MobilePhoneHomeProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== page) setPage(idx);
  };

  const goToPage = (idx: number) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ left: idx * el.clientWidth, behavior: 'smooth' });
    setPage(idx);
  };

  const launch = (id: AppId | 'github') => {
    if (id === 'github') onOpenGitHub();
    else onOpenApp(id);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: '30px 0 82px 0',
        zIndex: 10,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Horizontal Swipeable Home Pages */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        style={{
          flex: 1,
          display: 'flex',
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          scrollbarWidth: 'none',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {/* SLIDE 1: Clock Widget + Priority Apps */}
        <section style={slideStyle}>
          <div style={glassCardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#cfe0f5', fontFamily: '"JetBrains Mono", monospace' }}>
              <span>{liveTime.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</span>
              <span>IST</span>
            </div>
            <div style={{ fontSize: '34px', fontWeight: 700, fontFamily: '"JetBrains Mono", monospace', lineHeight: 1.1, marginTop: '2px' }}>
              {liveTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}
            </div>
            <div style={{ fontSize: '11px', color: '#b7cbe2', marginTop: '2px' }}>Aniket Karjee · Kolkata / Bhubaneswar</div>
          </div>

          <div style={gridStyle}>
            {SLIDE_1_APPS.map((app) => (
              <button key={app.id} onClick={() => launch(app.id)} style={appBtnStyle}>
                {renderIcon(app.kind, app.thumb)}
                <span style={appLabelStyle}>{app.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* SLIDE 2: Games, Media, Poems, Calendar & Trash */}
        <section style={slideStyle}>
          <div style={gridStyle}>
            {SLIDE_2_APPS.map((app) => (
              <button key={app.id} onClick={() => launch(app.id)} style={appBtnStyle}>
                {renderIcon(app.kind, app.thumb)}
                <span style={appLabelStyle}>{app.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* SLIDE 3: Music Player Widget + Audio/Creative Apps */}
        <section style={{ ...slideStyle, alignItems: 'center' }}>
          <IPodApp />
          <div style={{ ...gridStyle, width: '100%' }}>
            {SLIDE_3_APPS.map((app) => (
              <button key={app.id} onClick={() => launch(app.id)} style={appBtnStyle}>
                {renderIcon(app.kind, app.thumb)}
                <span style={appLabelStyle}>{app.label}</span>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Page Indicator Dots */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', padding: '6px 0' }}>
        {[0, 1, 2].map((i) => (
          <button
            key={i}
            onClick={() => goToPage(i)}
            aria-label={`Home page ${i + 1}`}
            style={{
              width: page === i ? '18px' : '7px',
              height: '7px',
              borderRadius: '999px',
              border: 'none',
              background: page === i ? '#ffffff' : 'rgba(255,255,255,0.4)',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
          />
        ))}
      </div>
    </div>
  );
}

const slideStyle: React.CSSProperties = {
  minWidth: '100%',
  width: '100%',
  height: '100%',
  scrollSnapAlign: 'start',
  padding: '14px 16px',
  display: 'flex',
  flexDirection: 'column',
  gap: '16px',
  overflowY: 'auto',
};

const glassCardStyle: React.CSSProperties = {
  background:
    'repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, transparent 1px, transparent 3px), linear-gradient(180deg, rgba(135, 165, 205, 0.34) 0%, rgba(45, 70, 110, 0.44) 100%)',
  backdropFilter: 'blur(20px) saturate(135%)',
  border: '1px solid rgba(255, 255, 255, 0.32)',
  borderRadius: '20px',
  padding: '14px 18px',
  color: '#ffffff',
  boxShadow: '0 14px 32px rgba(8, 15, 30, 0.36)',
};

const gridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: '16px 8px',
  justifyItems: 'center',
};

const appBtnStyle: React.CSSProperties = {
  background: 'transparent',
  border: 'none',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '6px',
  cursor: 'pointer',
  color: '#ffffff',
  textShadow: '0 1px 4px rgba(0,0,0,0.7)',
};

const appLabelStyle: React.CSSProperties = {
  fontSize: '11px',
  fontWeight: 600,
  textAlign: 'center',
  lineHeight: 1.15,
};
