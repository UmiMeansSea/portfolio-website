import { useRef, useState } from 'react';
import { IPodApp } from './IPodApp';
import { AppId } from '../data/osData';
import { soundFx } from '../utils/soundFx';

export interface MobileAppShortcut {
  id: AppId | 'github';
  label: string;
  kind: string;
  thumb?: string;
}

interface MobilePhoneHomeProps {
  liveTime: Date;
  trashedCount: number;
  hiddenIds?: string[];
  onOpenApp: (id: AppId) => void;
  onOpenGitHub: () => void;
  onMoveToFolder?: (itemId: string, folderId: string) => void;
  onMoveToTrash?: (itemId: string) => void;
  renderIcon: (kind: string, thumb?: string) => React.ReactNode;
}

const DEFAULT_PAGE_1: MobileAppShortcut[] = [
  { id: 'cv', label: 'CV 2026', kind: 'doc-red' },
  { id: 'readme', label: 'About_me.md', kind: 'doc-blue' },
  { id: 'frugal', label: 'Research', kind: 'folder' },
  { id: 'projects', label: 'Projects', kind: 'folder' },
  { id: 'browser', label: 'Browser', kind: 'browser' },
  { id: 'github', label: 'GitHub', kind: 'github' },
  { id: 'bmo', label: 'BMO.app', kind: 'bmo' },
  { id: 'romanticists', label: '21st Rom.', kind: 'romanticists' },
];

const DEFAULT_PAGE_2: MobileAppShortcut[] = [
  { id: 'survivors', label: 'Survivors', kind: 'survivors' },
  { id: 'poems', label: 'Poems.txt', kind: 'doc-yellow' },
  { id: 'photos', label: 'Photos', kind: 'photo', thumb: '/assets/photo-band-show.png' },
  { id: 'camcorder', label: 'Videos', kind: 'video' },
  { id: 'bass', label: 'Bass Rig', kind: 'cloud' },
  { id: 'french', label: 'Club Lumière', kind: 'folder' },
  { id: 'calendar', label: 'Calendar', kind: 'calendar' },
  { id: 'trash', label: 'Trash', kind: 'smiley' },
];

const MOBILE_PAGES_STORAGE_KEY = 'umi_os_mobile_pages_v1';
const FOLDER_IDS = new Set(['frugal', 'projects', 'french']);

function loadMobilePages(): [MobileAppShortcut[], MobileAppShortcut[]] {
  try {
    const raw = localStorage.getItem(MOBILE_PAGES_STORAGE_KEY);
    if (!raw) return [DEFAULT_PAGE_1, DEFAULT_PAGE_2];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length === 2 && Array.isArray(parsed[0]) && Array.isArray(parsed[1])) {
      return [parsed[0], parsed[1]];
    }
    return [DEFAULT_PAGE_1, DEFAULT_PAGE_2];
  } catch {
    return [DEFAULT_PAGE_1, DEFAULT_PAGE_2];
  }
}

export function MobilePhoneHome({
  liveTime,
  hiddenIds = [],
  onOpenApp,
  onOpenGitHub,
  onMoveToFolder,
  onMoveToTrash,
  renderIcon,
}: MobilePhoneHomeProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState<[MobileAppShortcut[], MobileAppShortcut[]]>(loadMobilePages);

  // Long-press drag-and-drop state
  const [dragging, setDragging] = useState<{
    item: MobileAppShortcut;
    fromPage: number;
    x: number;
    y: number;
  } | null>(null);
  const [hoverTargetId, setHoverTargetId] = useState<string | null>(null);

  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const dragCtxRef = useRef<{
    item: MobileAppShortcut;
    fromPage: number;
    pointerId: number;
    startX: number;
    startY: number;
    active: boolean;
    timer: number | null;
  } | null>(null);

  const savePages = (next: [MobileAppShortcut[], MobileAppShortcut[]]) => {
    setPages(next);
    try {
      localStorage.setItem(MOBILE_PAGES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleScroll = () => {
    if (dragging) return;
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

  const findDropTarget = (clientX: number, clientY: number, excludeId: string): string | null => {
    for (const [id, el] of Object.entries(itemRefs.current)) {
      if (!el || id === excludeId) continue;
      const r = el.getBoundingClientRect();
      if (clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom) {
        return id;
      }
    }
    return null;
  };

  const handleIconPointerDown = (
    item: MobileAppShortcut,
    pageIdx: number,
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    const pointerId = e.pointerId;
    const startX = e.clientX;
    const startY = e.clientY;
    const targetEl = e.currentTarget;

    const timer = window.setTimeout(() => {
      if (!dragCtxRef.current || dragCtxRef.current.pointerId !== pointerId) return;
      dragCtxRef.current.active = true;
      try {
        targetEl.setPointerCapture(pointerId);
      } catch {
        // ignore if pointer already released
      }
      soundFx.playClick(640);
      setDragging({ item, fromPage: pageIdx, x: startX, y: startY });
    }, 180);

    dragCtxRef.current = {
      item,
      fromPage: pageIdx,
      pointerId,
      startX,
      startY,
      active: false,
      timer,
    };

    const onMove = (ev: PointerEvent) => {
      const ctx = dragCtxRef.current;
      if (!ctx || ev.pointerId !== pointerId) return;
      const dx = ev.clientX - ctx.startX;
      const dy = ev.clientY - ctx.startY;
      if (!ctx.active) {
        if (Math.hypot(dx, dy) > 12) {
          if (ctx.timer) clearTimeout(ctx.timer);
          ctx.timer = null;
          dragCtxRef.current = null;
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          window.removeEventListener('pointercancel', onUp);
          if (Math.abs(dx) > Math.abs(dy)) {
            if (dx < -24 && page === 0) goToPage(1);
            else if (dx > 24 && page === 1) goToPage(0);
          }
        }
        return;
      }
      ev.preventDefault();
      setDragging({ item: ctx.item, fromPage: ctx.fromPage, x: ev.clientX, y: ev.clientY });
      setHoverTargetId(findDropTarget(ev.clientX, ev.clientY, ctx.item.id));
    };

    const onUp = (ev: PointerEvent) => {
      const ctx = dragCtxRef.current;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      if (!ctx) return;
      if (ctx.timer) clearTimeout(ctx.timer);
      try {
        if (targetEl.hasPointerCapture(pointerId)) {
          targetEl.releasePointerCapture(pointerId);
        }
      } catch {
        // ignore
      }

      if (!ctx.active) {
        dragCtxRef.current = null;
        if (ev.type !== 'pointercancel') {
          launch(ctx.item.id);
        }
        return;
      }

      const targetId = findDropTarget(ev.clientX, ev.clientY, ctx.item.id);
      dragCtxRef.current = null;
      setDragging(null);
      setHoverTargetId(null);

      if (!targetId) return;

      if (targetId === 'trash' && onMoveToTrash && ctx.item.id !== 'trash') {
        onMoveToTrash(ctx.item.id);
        return;
      }

      if (FOLDER_IDS.has(targetId) && onMoveToFolder && !FOLDER_IDS.has(ctx.item.id)) {
        onMoveToFolder(ctx.item.id, targetId);
        return;
      }

      // Swap / reorder items across or within the 2 pages
      const next: [MobileAppShortcut[], MobileAppShortcut[]] = [[...pages[0]], [...pages[1]]];
      const srcPage = next[ctx.fromPage];
      const srcIdx = srcPage.findIndex((x) => x.id === ctx.item.id);
      const dstPageIdx = next[0].findIndex((x) => x.id === targetId) !== -1 ? 0 : 1;
      const dstIdx = next[dstPageIdx].findIndex((x) => x.id === targetId);
      if (srcIdx !== -1 && dstIdx !== -1) {
        const temp = next[dstPageIdx][dstIdx];
        next[dstPageIdx][dstIdx] = srcPage[srcIdx];
        next[ctx.fromPage][srcIdx] = temp;
        soundFx.playClick(580);
        savePages(next);
      }
    };

    window.addEventListener('pointermove', onMove, { passive: false });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  const renderGrid = (items: MobileAppShortcut[], pageIdx: number) => (
    <div style={gridStyle}>
      {items
        .filter((app) => !hiddenIds.includes(app.id))
        .map((app) => {
          const isBeingDragged = dragging?.item.id === app.id;
          const isDropTarget = hoverTargetId === app.id;
          const isFolderOrTrash = FOLDER_IDS.has(app.id) || app.id === 'trash';
          return (
            <button
              key={app.id}
              ref={(el) => {
                itemRefs.current[app.id] = el;
              }}
              onPointerDown={(e) => handleIconPointerDown(app, pageIdx, e)}
              onContextMenu={(e) => e.preventDefault()}
              style={{
                ...appBtnStyle,
                opacity: isBeingDragged ? 0.28 : 1,
                background: isDropTarget
                  ? isFolderOrTrash
                    ? 'rgba(126, 200, 227, 0.28)'
                    : 'rgba(255, 255, 255, 0.14)'
                  : 'transparent',
                border: isDropTarget ? '1px solid #7ec8e3' : '1px solid transparent',
                borderRadius: '12px',
                transform: isDropTarget ? 'scale(1.06)' : 'scale(1)',
                transition: 'transform 0.14s ease, background 0.14s ease',
              }}
            >
              <div style={iconSlotStyle}>{renderIcon(app.kind, app.thumb)}</div>
              <span style={appLabelStyle}>{app.label}</span>
            </button>
          );
        })}
    </div>
  );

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
      {/* Horizontal Swipeable Home Pages (2 Pages) */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        style={{
          flex: 1,
          display: 'flex',
          overflowX: dragging ? 'hidden' : 'auto',
          scrollSnapType: 'x mandatory',
          scrollbarWidth: 'none',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {/* PAGE 1: Clock Widget + Priority Apps */}
        <section style={slideStyle}>
          <div style={glassCardStyle}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#cfe0f5', fontFamily: '"JetBrains Mono", monospace' }}>
              <span>{liveTime.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</span>
              <span>IST</span>
            </div>
            <div style={{ fontSize: '32px', fontWeight: 700, fontFamily: '"JetBrains Mono", monospace', lineHeight: 1.1, marginTop: '2px' }}>
              {liveTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}
            </div>
            <div style={{ fontSize: '11px', color: '#b7cbe2', marginTop: '2px' }}>Aniket Karjee · Kolkata / Bhubaneswar</div>
          </div>

          {renderGrid(pages[0], 0)}
        </section>

        {/* PAGE 2: Music Player Widget + Media, Games, Folders & Trash */}
        <section style={slideStyle}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <IPodApp compact />
          </div>
          {renderGrid(pages[1], 1)}
        </section>
      </div>

      {/* Floating Drag Preview */}
      {dragging && (
        <div
          style={{
            position: 'fixed',
            left: dragging.x,
            top: dragging.y,
            transform: 'translate(-50%, -65%) scale(1.12)',
            zIndex: 990,
            pointerEvents: 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px',
            color: '#fff',
            textShadow: '0 2px 8px rgba(0,0,0,0.85)',
            filter: 'drop-shadow(0 14px 24px rgba(0,0,0,0.65))',
          }}
        >
          {renderIcon(dragging.item.kind, dragging.item.thumb)}
          <span style={appLabelStyle}>{dragging.item.label}</span>
        </div>
      )}

      {/* 2-Page Indicator Dots */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px', padding: '4px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
          {[0, 1].map((i) => (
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
        <span style={{ fontSize: '9.5px', color: 'rgba(255,255,255,0.55)', fontFamily: '"JetBrains Mono", monospace' }}>
          Hold &amp; drag icons to arrange or move into folders
        </span>
      </div>
    </div>
  );
}

const slideStyle: React.CSSProperties = {
  minWidth: '100%',
  width: '100%',
  height: '100%',
  scrollSnapAlign: 'start',
  padding: '12px 14px',
  display: 'flex',
  flexDirection: 'column',
  gap: '14px',
  overflowY: 'auto',
};

const glassCardStyle: React.CSSProperties = {
  background:
    'repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, transparent 1px, transparent 3px), linear-gradient(180deg, rgba(135, 165, 205, 0.34) 0%, rgba(45, 70, 110, 0.44) 100%)',
  backdropFilter: 'blur(20px) saturate(135%)',
  border: '1px solid rgba(255, 255, 255, 0.32)',
  borderRadius: '20px',
  padding: '12px 16px',
  color: '#ffffff',
  boxShadow: '0 14px 32px rgba(8, 15, 30, 0.36)',
};

const gridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  gap: '12px 6px',
  alignItems: 'start',
};

const appBtnStyle: React.CSSProperties = {
  width: '100%',
  minHeight: '84px',
  padding: '6px 4px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'flex-start',
  gap: '6px',
  cursor: 'pointer',
  color: '#ffffff',
  textShadow: '0 1px 4px rgba(0,0,0,0.7)',
  userSelect: 'none',
  WebkitUserSelect: 'none',
  WebkitTouchCallout: 'none',
  touchAction: 'none',
};

const iconSlotStyle: React.CSSProperties = {
  height: '54px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const appLabelStyle: React.CSSProperties = {
  fontSize: '11px',
  fontWeight: 600,
  textAlign: 'center',
  lineHeight: 1.15,
  width: '100%',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
};
