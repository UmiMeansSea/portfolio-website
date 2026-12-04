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

const DEFAULT_PAGE_1: (MobileAppShortcut | null)[] = [
  { id: 'cv', label: 'CV 2026', kind: 'doc-red' },
  { id: 'readme', label: 'About_me.md', kind: 'doc-blue' },
  { id: 'frugal', label: 'Research', kind: 'folder' },
  { id: 'projects', label: 'Projects', kind: 'folder' },
  { id: 'browser', label: 'Browser', kind: 'browser' },
  { id: 'github', label: 'GitHub', kind: 'github' },
  { id: 'bmo', label: 'BMO.app', kind: 'bmo' },
  { id: 'romanticists', label: '21st Rom.', kind: 'romanticists' },
  null, null, null, null,
  null, null, null, null,
];

const DEFAULT_PAGE_2: (MobileAppShortcut | null)[] = [
  { id: 'survivors', label: 'Survivors', kind: 'survivors' },
  { id: 'poems', label: 'Poems.txt', kind: 'doc-yellow' },
  { id: 'photos', label: 'Photos', kind: 'photo', thumb: '/assets/photo-band-show.png' },
  { id: 'camcorder', label: 'Videos', kind: 'video' },
  { id: 'bass', label: 'Bass Rig', kind: 'cloud' },
  { id: 'french', label: 'Club Lumière', kind: 'folder' },
  { id: 'calendar', label: 'Calendar', kind: 'calendar' },
  { id: 'trash', label: 'Trash', kind: 'smiley' },
  null, null, null, null,
];

const MOBILE_PAGES_STORAGE_KEY = 'umi_os_mobile_pages_v2';
const FOLDER_IDS = new Set(['frugal', 'projects', 'french']);

function loadMobilePages(): [(MobileAppShortcut | null)[], (MobileAppShortcut | null)[]] {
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
  const [pages, setPages] = useState<[(MobileAppShortcut | null)[], (MobileAppShortcut | null)[]]>(loadMobilePages);

  // Long-press drag-and-drop state
  const [dragging, setDragging] = useState<{
    item: MobileAppShortcut;
    fromPage: number;
    fromSlot: number;
    x: number;
    y: number;
  } | null>(null);
  const [hoverSlotKey, setHoverSlotKey] = useState<string | null>(null);

  const slotRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const edgeFlipTimerRef = useRef<number | null>(null);
  const currentPageRef = useRef(page);
  currentPageRef.current = page;

  const dragCtxRef = useRef<{
    item: MobileAppShortcut;
    fromPage: number;
    fromSlot: number;
    pointerId: number;
    startX: number;
    startY: number;
    active: boolean;
    timer: number | null;
  } | null>(null);

  const savePages = (next: [(MobileAppShortcut | null)[], (MobileAppShortcut | null)[]]) => {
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

  const findDropSlot = (clientX: number, clientY: number, activePage: number): string | null => {
    const prefix = `${activePage}-`;
    for (const [key, el] of Object.entries(slotRefs.current)) {
      if (!el || !key.startsWith(prefix)) continue;
      const r = el.getBoundingClientRect();
      if (clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom) {
        return key;
      }
    }
    return null;
  };

  const handleIconPointerDown = (
    item: MobileAppShortcut,
    pageIdx: number,
    slotIdx: number,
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
        // ignore
      }
      soundFx.playClick(640);
      setDragging({ item, fromPage: pageIdx, fromSlot: slotIdx, x: startX, y: startY });
    }, 180);

    dragCtxRef.current = {
      item,
      fromPage: pageIdx,
      fromSlot: slotIdx,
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
            if (dx < -24 && currentPageRef.current === 0) goToPage(1);
            else if (dx > 24 && currentPageRef.current === 1) goToPage(0);
          }
        }
        return;
      }

      ev.preventDefault();
      setDragging({ item: ctx.item, fromPage: ctx.fromPage, fromSlot: ctx.fromSlot, x: ev.clientX, y: ev.clientY });

      // Edge-flip between Page 1 & Page 2 while dragging
      const vw = window.innerWidth;
      if (ev.clientX > vw - 28 && currentPageRef.current === 0) {
        if (edgeFlipTimerRef.current === null) {
          edgeFlipTimerRef.current = window.setTimeout(() => {
            goToPage(1);
            edgeFlipTimerRef.current = null;
          }, 320);
        }
      } else if (ev.clientX < 28 && currentPageRef.current === 1) {
        if (edgeFlipTimerRef.current === null) {
          edgeFlipTimerRef.current = window.setTimeout(() => {
            goToPage(0);
            edgeFlipTimerRef.current = null;
          }, 320);
        }
      } else if (edgeFlipTimerRef.current !== null) {
        clearTimeout(edgeFlipTimerRef.current);
        edgeFlipTimerRef.current = null;
      }

      setHoverSlotKey(findDropSlot(ev.clientX, ev.clientY, currentPageRef.current));
    };

    const onUp = (ev: PointerEvent) => {
      const ctx = dragCtxRef.current;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      if (edgeFlipTimerRef.current !== null) {
        clearTimeout(edgeFlipTimerRef.current);
        edgeFlipTimerRef.current = null;
      }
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

      const dropKey = findDropSlot(ev.clientX, ev.clientY, currentPageRef.current);
      dragCtxRef.current = null;
      setDragging(null);
      setHoverSlotKey(null);

      if (!dropKey) return;
      const [dstPageStr, dstSlotStr] = dropKey.split('-');
      const dstPageIdx = Number(dstPageStr);
      const dstSlotIdx = Number(dstSlotStr);
      if (dstPageIdx === ctx.fromPage && dstSlotIdx === ctx.fromSlot) return;

      const targetItem = pages[dstPageIdx][dstSlotIdx];
      if (targetItem && !hiddenIds.includes(targetItem.id)) {
        if (targetItem.id === 'trash' && onMoveToTrash && ctx.item.id !== 'trash') {
          onMoveToTrash(ctx.item.id);
          return;
        }
        if (FOLDER_IDS.has(targetItem.id) && onMoveToFolder && !FOLDER_IDS.has(ctx.item.id)) {
          onMoveToFolder(ctx.item.id, targetItem.id);
          return;
        }
      }

      // Move into empty slot OR swap with occupied slot
      const next: [(MobileAppShortcut | null)[], (MobileAppShortcut | null)[]] = [
        [...pages[0]],
        [...pages[1]],
      ];
      const moving = next[ctx.fromPage][ctx.fromSlot];
      next[ctx.fromPage][ctx.fromSlot] = next[dstPageIdx][dstSlotIdx];
      next[dstPageIdx][dstSlotIdx] = moving;
      soundFx.playClick(580);
      savePages(next);
    };

    window.addEventListener('pointermove', onMove, { passive: false });
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  const renderGrid = (slots: (MobileAppShortcut | null)[], pageIdx: number) => (
    <div style={gridStyle}>
      {slots.map((slotItem, slotIdx) => {
        const key = `${pageIdx}-${slotIdx}`;
        const app = slotItem && !hiddenIds.includes(slotItem.id) ? slotItem : null;
        const isBeingDragged = dragging?.item.id === app?.id;
        const isDropTarget = hoverSlotKey === key && !(dragging?.fromPage === pageIdx && dragging?.fromSlot === slotIdx);
        const isFolderOrTrash = app ? FOLDER_IDS.has(app.id) || app.id === 'trash' : false;

        return (
          <div
            key={key}
            ref={(el) => {
              slotRefs.current[key] = el;
            }}
            style={{
              width: '100%',
              minHeight: '84px',
              borderRadius: '12px',
              background: isDropTarget
                ? app && isFolderOrTrash
                  ? 'rgba(126, 200, 227, 0.28)'
                  : 'rgba(255, 255, 255, 0.12)'
                : 'transparent',
              border: isDropTarget
                ? '1.5px dashed #7ec8e3'
                : dragging && !app
                  ? '1px dashed rgba(255,255,255,0.14)'
                  : '1px solid transparent',
              transform: isDropTarget ? 'scale(1.05)' : 'scale(1)',
              transition: 'transform 0.14s ease, background 0.14s ease',
            }}
          >
            {app && (
              <button
                onPointerDown={(e) => handleIconPointerDown(app, pageIdx, slotIdx, e)}
                onContextMenu={(e) => e.preventDefault()}
                style={{
                  ...appBtnStyle,
                  opacity: isBeingDragged ? 0.25 : 1,
                }}
              >
                <div style={iconSlotStyle}>{renderIcon(app.kind, app.thumb)}</div>
                <span style={appLabelStyle}>{app.label}</span>
              </button>
            )}
          </div>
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
        {/* PAGE 1: Clock Widget + 4x4 Grid */}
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

        {/* PAGE 2: Music Player Widget + 4x3 Grid */}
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
          Hold &amp; drag icons anywhere on the grid or into folders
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
  gap: '10px 6px',
  alignItems: 'start',
};

const appBtnStyle: React.CSSProperties = {
  width: '100%',
  minHeight: '84px',
  padding: '6px 4px',
  background: 'transparent',
  border: 'none',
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
