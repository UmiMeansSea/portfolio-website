import { useEffect, useRef, useState } from 'react';
import { soundFx } from '../utils/soundFx';

const BOOT_LINES = [
  'UMI_OS BIOS v2.6 // FRUGAL AI WORKSTATION',
  'Initializing hardware-aware Deep Learning runtime... OK',
  'Loading INT8 QAT weights (560 KB)... OK',
  'Tuning 4-string bass rig (E1 A1 D2 G2)... OK',
  'Mounting ~/desktop/Club Lumière & Projects_&_Work... OK',
  'Starting Umi_OS Desktop Shell...',
];

export function BootSplash({ onDone }: { onDone: () => void }) {
  const [visibleLines, setVisibleLines] = useState(1);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const timers: number[] = [];
    for (let i = 2; i <= BOOT_LINES.length; i++) {
      timers.push(
        window.setTimeout(() => {
          setVisibleLines(i);
        }, (i - 1) * 120)
      );
    }
    timers.push(
      window.setTimeout(() => {
        onDoneRef.current();
      }, BOOT_LINES.length * 120 + 220)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: '#080c12',
        color: '#a8f0c6',
        fontFamily: '"JetBrains Mono", monospace',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '24px',
      }}
    >
      <div
        style={{
          width: 'min(540px, 92vw)',
          background: 'rgba(14, 21, 32, 0.9)',
          border: '1px solid rgba(168, 240, 198, 0.25)',
          borderRadius: '10px',
          padding: '20px 22px',
          boxShadow: '0 24px 60px rgba(0,0,0,0.7)',
        }}
      >
        <div style={{ fontSize: '12px', color: '#7ec8e3', marginBottom: '12px', fontWeight: 700 }}>
          UMI_OS // SYSTEM BOOT
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px', lineHeight: 1.5 }}>
          {BOOT_LINES.slice(0, visibleLines).map((line) => (
            <div key={line}>
              <span style={{ color: '#6b7f96' }}>&gt; </span>
              {line}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
          <button
            onClick={() => {
              soundFx.playClick(600);
              onDoneRef.current();
            }}
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#e6edf6',
              borderRadius: '6px',
              padding: '5px 12px',
              fontSize: '11.5px',
              fontFamily: 'inherit',
              cursor: 'pointer',
            }}
          >
            Skip →
          </button>
        </div>
      </div>
    </div>
  );
}
