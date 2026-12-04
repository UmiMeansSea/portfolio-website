import { ReactNode, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Maximize2, Minimize2, X } from 'lucide-react';
import { soundFx } from '../utils/soundFx';

interface OSWindowProps {
  id: string;
  title: string;
  subtitle?: string;
  accent?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  isFocused: boolean;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMove: (x: number, y: number) => void;
  onResize: (width: number, height: number) => void;
  children: ReactNode;
}

const BRUSHED_GLASS_BG =
  'repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, rgba(255,255,255,0) 1px, rgba(255,255,255,0) 3px), linear-gradient(180deg, rgba(135, 165, 205, 0.34) 0%, rgba(45, 70, 110, 0.42) 100%)';

export function OSWindow({
  title,
  x,
  y,
  width,
  height,
  zIndex,
  isFocused,
  onFocus,
  onClose,
  onMove,
  onResize,
  children,
}: OSWindowProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobile || fullscreen) return;
    if ((e.target as HTMLElement).closest('button')) return;
    e.preventDefault();
    window.getSelection()?.removeAllRanges();
    document.body.classList.add('is-dragging');
    onFocus();
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: x,
      origY: y,
    };
    const onMoveWin = (ev: PointerEvent) => {
      if (!dragRef.current) return;
      const nx = Math.max(8, Math.min(window.innerWidth - 180, dragRef.current.origX + (ev.clientX - dragRef.current.startX)));
      const ny = Math.max(36, Math.min(window.innerHeight - 90, dragRef.current.origY + (ev.clientY - dragRef.current.startY)));
      onMove(nx, ny);
    };
    const onUp = () => {
      dragRef.current = null;
      document.body.classList.remove('is-dragging');
      window.removeEventListener('pointermove', onMoveWin);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMoveWin);
    window.addEventListener('pointerup', onUp);
  };

  const startResize = (dir: 'right' | 'bottom' | 'corner', e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.preventDefault();
    window.getSelection()?.removeAllRanges();
    document.body.classList.add('is-dragging');
    onFocus();
    const startX = e.clientX;
    const startY = e.clientY;
    const origW = width;
    const origH = height;

    const onMoveResize = (ev: PointerEvent) => {
      const nextW =
        dir === 'right' || dir === 'corner'
          ? Math.max(300, Math.min(window.innerWidth - x - 12, origW + (ev.clientX - startX)))
          : origW;
      const nextH =
        dir === 'bottom' || dir === 'corner'
          ? Math.max(200, Math.min(window.innerHeight - y - 76, origH + (ev.clientY - startY)))
          : origH;
      onResize(nextW, nextH);
    };

    const onUpResize = () => {
      document.body.classList.remove('is-dragging');
      window.removeEventListener('pointermove', onMoveResize);
      window.removeEventListener('pointerup', onUpResize);
    };

    window.addEventListener('pointermove', onMoveResize);
    window.addEventListener('pointerup', onUpResize);
  };

  return (
    <div
      className="os-window"
      onMouseDown={onFocus}
      style={{
        position: 'fixed',
        left: isMobile || fullscreen ? 0 : Math.max(6, Math.min(x, window.innerWidth - 200)),
        top: isMobile || fullscreen ? 28 : Math.max(32, Math.min(y, window.innerHeight - 110)),
        width: isMobile || fullscreen ? '100vw' : collapsed ? `min(340px, 86vw)` : `min(${width}px, 94vw)`,
        height: isMobile || fullscreen ? 'calc(100dvh - 28px)' : collapsed ? '42px' : `min(${height}px, calc(100vh - 104px))`,
        zIndex: fullscreen ? Math.max(zIndex, 940) : zIndex,
        display: 'flex',
        flexDirection: 'column',
        background: BRUSHED_GLASS_BG,
        backdropFilter: 'blur(22px) saturate(135%)',
        border: isMobile || fullscreen
          ? 'none'
          : isFocused
          ? '1px solid rgba(255, 255, 255, 0.42)'
          : '1px solid rgba(255, 255, 255, 0.24)',
        borderRadius: isMobile || fullscreen ? '0px' : collapsed ? '999px' : '16px',
        boxShadow: isFocused
          ? '0 22px 54px rgba(8, 15, 30, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.35)'
          : '0 12px 30px rgba(8, 15, 30, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.22)',
        overflow: 'hidden',
        transition: 'border-radius 0.2s ease, box-shadow 0.2s ease',
      }}
    >
      {/* Brushed Glass Header */}
      <div
        onPointerDown={handlePointerDown}
        onDoubleClick={() => {
          if (!isMobile) {
            soundFx.playClick(560);
            setCollapsed(false);
            setFullscreen((f) => !f);
          }
        }}
        style={{
          height: '40px',
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 14px',
          borderBottom: collapsed ? 'none' : '1px solid rgba(255, 255, 255, 0.18)',
          cursor: fullscreen ? 'default' : 'grab',
        }}
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            soundFx.playClick(420);
            onClose();
          }}
          title="Close"
          style={{
            width: '18px',
            height: '18px',
            borderRadius: '50%',
            border: '1px solid rgba(255,255,255,0.3)',
            background: 'rgba(255, 255, 255, 0.14)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            color: '#fff',
          }}
        >
          <X size={10} strokeWidth={2.5} />
        </button>

        <span
          style={{
            fontSize: '13px',
            fontWeight: 600,
            color: '#ffffff',
            textShadow: '0 1px 3px rgba(0,0,0,0.35)',
            letterSpacing: '0.1px',
          }}
        >
          {title}
        </span>

        {!isMobile ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                soundFx.playClick(560);
                setCollapsed(false);
                setFullscreen((f) => !f);
              }}
              title={fullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
              style={{
                width: '22px',
                height: '22px',
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.22)',
                background: fullscreen ? 'rgba(126, 200, 227, 0.26)' : 'rgba(255,255,255,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: '#ffffff',
              }}
            >
              {fullscreen ? <Minimize2 size={11} /> : <Maximize2 size={11} />}
            </button>
            {!fullscreen && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  soundFx.playClick(520);
                  setCollapsed((c) => !c);
                }}
                title={collapsed ? 'Expand' : 'Collapse'}
                style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  border: 'none',
                  background: 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#ffffff',
                }}
              >
                {collapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
              </button>
            )}
          </div>
        ) : (
          <span style={{ width: '18px' }} />
        )}
      </div>

      {/* Window Content */}
      {!collapsed && (
        <div className="os-scroll" style={{ flex: 1, overflowY: 'auto', padding: isMobile ? '10px' : '16px', userSelect: 'text' }}>
          {children}
        </div>
      )}

      {/* Resize Handles (Desktop only) */}
      {!collapsed && !fullscreen && !isMobile && (
        <>
          <div
            onPointerDown={(e) => startResize('right', e)}
            style={{ position: 'absolute', top: '40px', right: 0, width: '7px', bottom: '14px', cursor: 'ew-resize' }}
          />
          <div
            onPointerDown={(e) => startResize('bottom', e)}
            style={{ position: 'absolute', left: '12px', right: '14px', bottom: 0, height: '7px', cursor: 'ns-resize' }}
          />
          <div
            onPointerDown={(e) => startResize('corner', e)}
            title="Drag to resize"
            style={{
              position: 'absolute',
              right: '2px',
              bottom: '2px',
              width: '16px',
              height: '16px',
              cursor: 'nwse-resize',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'flex-end',
              padding: '3px',
            }}
          >
            <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
              <path d="M8 1L1 8M8 5L5 8" stroke="rgba(255,255,255,0.5)" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </div>
        </>
      )}
    </div>
  );
}
