import { useState } from 'react';
import { Lock } from 'lucide-react';
import { soundFx } from '../utils/soundFx';

export function LockScreen({
  liveTime,
  onUnlock,
}: {
  liveTime: Date;
  onUnlock: () => void;
}) {
  const [unlocking, setUnlocking] = useState(false);

  const triggerUnlock = () => {
    if (unlocking) return;
    setUnlocking(true);
    soundFx.playClick(660);
    window.setTimeout(() => {
      onUnlock();
    }, 320);
  };

  const dateStr = liveTime
    .toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' })
    .toUpperCase();
  const timeStr = liveTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={triggerUnlock}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerUnlock();
        }
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9998,
        background:
          'repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 3px), radial-gradient(circle at 50% 35%, #0d2b57 0%, #061530 65%, #040d1f 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '44px 20px 36px',
        color: '#e8eff7',
        cursor: 'pointer',
        userSelect: 'none',
        opacity: unlocking ? 0 : 1,
        transform: unlocking ? 'scale(1.03)' : 'scale(1)',
        transition: 'opacity 0.32s ease, transform 0.32s ease',
      }}
    >
      {/* Top Lock + Date & Big Clock */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
        <Lock size={16} strokeWidth={2.2} color="#cbd8e6" />
        <div
          style={{
            fontSize: '15px',
            fontWeight: 600,
            letterSpacing: '0.12em',
            color: '#d4e1f0',
            marginTop: '6px',
          }}
        >
          {dateStr}
        </div>
        <div
          style={{
            fontSize: 'clamp(58px, 12vw, 92px)',
            fontWeight: 600,
            lineHeight: 1,
            letterSpacing: '-2px',
            color: '#f1f5fa',
            fontFamily: '"DM Sans", "Inter", sans-serif',
          }}
        >
          {timeStr}
        </div>
      </div>

      {/* Center User Badge */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
        <div
          style={{
            width: '82px',
            height: '82px',
            borderRadius: '50%',
            padding: '3px',
            background: 'linear-gradient(135deg, rgba(126, 200, 227, 0.7), rgba(245, 184, 218, 0.7))',
            boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45)',
          }}
        >
          <img
            src="/assets/aniket-portrait.jpg"
            alt="Aniket Karjee"
            style={{
              width: '100%',
              height: '100%',
              borderRadius: '50%',
              objectFit: 'cover',
              objectPosition: 'center top',
              display: 'block',
            }}
          />
        </div>
        <div
          style={{
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.14em',
            color: '#dbe6f4',
          }}
        >
          UMI_OS // ANIKET KARJEE
        </div>
      </div>

      {/* Bottom Unlock Hint */}
      <div
        style={{
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '11.5px',
          color: 'rgba(212, 225, 240, 0.7)',
          letterSpacing: '0.04em',
        }}
      >
        Click or touch anywhere to unlock
      </div>
    </div>
  );
}
