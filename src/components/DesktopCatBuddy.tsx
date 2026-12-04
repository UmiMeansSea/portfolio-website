import { useEffect, useRef, useState } from 'react';
import { soundFx } from '../utils/soundFx';

type CatHabit = 'walk' | 'idle' | 'nap' | 'happy' | 'curious';

const CAT_QUIPS = [
  'meow~',
  '*stares at your code*',
  'pet me!',
  'is that a bug?',
  'nya~ ♪',
  '100% frugal cat',
  'moo? wait no, meow',
  '*sniff sniff*',
];

export function DesktopCatBuddy({
  muted,
  bassActive,
}: {
  muted: boolean;
  bassActive: boolean;
}) {
  const [pos, setPos] = useState(() => ({
    x: typeof window !== 'undefined' ? Math.max(80, window.innerWidth * 0.28) : 280,
    y: typeof window !== 'undefined' ? Math.max(120, window.innerHeight - 156) : 540,
  }));
  const [dir, setDir] = useState<1 | -1>(1);
  const [habit, setHabit] = useState<CatHabit>('walk');
  const [stepPhase, setStepPhase] = useState(0);
  const [blink, setBlink] = useState(false);
  const [bubble, setBubble] = useState<string | null>('meow~');
  const [dragging, setDragging] = useState(false);

  const targetRef = useRef<{ x: number; y: number }>({ x: 460, y: pos.y });
  const habitRef = useRef<CatHabit>(habit);
  habitRef.current = habit;
  const draggingRef = useRef(dragging);
  draggingRef.current = dragging;
  const posRef = useRef(pos);
  posRef.current = pos;

  const showBubble = (msg: string, ms = 2400) => {
    setBubble(msg);
    window.setTimeout(() => {
      setBubble((cur) => (cur === msg ? null : cur));
    }, ms);
  };

  // Blinking habit
  useEffect(() => {
    const id = window.setInterval(() => {
      if (habitRef.current === 'nap') return;
      setBlink(true);
      window.setTimeout(() => setBlink(false), 140);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  // Habit scheduler: alternates between walking, idling, napping, and curious quips
  useEffect(() => {
    const pickNextHabit = () => {
      if (draggingRef.current) return;
      const r = Math.random();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (r < 0.56) {
        const nx = 44 + Math.random() * Math.max(120, vw - 140);
        const ny = Math.max(80, vh - 220 + Math.random() * 80);
        targetRef.current = { x: nx, y: ny };
        setDir(nx >= posRef.current.x ? 1 : -1);
        setHabit('walk');
      } else if (r < 0.76) {
        setHabit('idle');
        if (Math.random() < 0.55) {
          showBubble(CAT_QUIPS[Math.floor(Math.random() * CAT_QUIPS.length)], 2200);
        }
      } else if (r < 0.9) {
        setHabit('curious');
        showBubble(CAT_QUIPS[Math.floor(Math.random() * CAT_QUIPS.length)], 2200);
      } else {
        setHabit('nap');
        showBubble('Zzz...', 3200);
      }
    };

    const id = window.setInterval(pickNextHabit, 3800);
    return () => clearInterval(id);
  }, []);

  // Smooth walking animation loop
  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!draggingRef.current && habitRef.current === 'walk') {
        const cur = posRef.current;
        const tgt = targetRef.current;
        const dx = tgt.x - cur.x;
        const dy = tgt.y - cur.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 6) {
          setHabit('idle');
        } else {
          const speed = 58;
          const vx = (dx / dist) * speed * dt;
          const vy = (dy / dist) * speed * dt;
          setDir(dx >= 0 ? 1 : -1);
          setPos({ x: cur.x + vx, y: cur.y + vy });
          setStepPhase((p) => p + dt * 9);
        }
      } else if (bassActive && !draggingRef.current) {
        setStepPhase((p) => p + dt * 6);
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [bassActive]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    const startX = e.clientX;
    const startY = e.clientY;
    const origX = pos.x;
    const origY = pos.y;
    let moved = false;

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (!moved && Math.hypot(dx, dy) > 6) {
        moved = true;
        setDragging(true);
        setHabit('curious');
        showBubble('wheee!', 1400);
      }
      if (moved) {
        setPos({
          x: Math.max(12, Math.min(window.innerWidth - 84, origX + dx)),
          y: Math.max(40, Math.min(window.innerHeight - 120, origY + dy)),
        });
      }
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      if (moved) {
        setDragging(false);
        setHabit('idle');
      } else {
        // Pet the cat!
        if (!muted) soundFx.playMeow();
        setHabit('happy');
        showBubble('♥ purrr!', 2000);
        window.setTimeout(() => {
          setHabit((h) => (h === 'happy' ? 'idle' : h));
        }, 900);
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const legSwing = habit === 'walk' ? Math.sin(stepPhase) * 14 : 0;
  const bounceY =
    habit === 'happy'
      ? -6
      : habit === 'walk'
        ? Math.abs(Math.sin(stepPhase)) * -3
        : bassActive
          ? Math.abs(Math.sin(stepPhase)) * -4
          : 0;

  return (
    <div
      onPointerDown={handlePointerDown}
      title="Toro — Desktop Cat Buddy (Click to pet, drag to move)"
      style={{
        position: 'fixed',
        left: pos.x,
        top: pos.y,
        zIndex: dragging ? 930 : 12,
        cursor: dragging ? 'grabbing' : 'pointer',
        userSelect: 'none',
        touchAction: 'none',
        transform: `translateY(${bounceY}px)`,
        transition: habit === 'happy' ? 'transform 0.16s ease' : 'none',
      }}
    >
      {/* Speech Bubble */}
      {bubble && (
        <div
          style={{
            position: 'absolute',
            bottom: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            marginBottom: '4px',
            background: 'rgba(255, 255, 255, 0.94)',
            color: '#18181b',
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '10px',
            fontWeight: 700,
            padding: '3px 8px',
            borderRadius: '999px',
            whiteSpace: 'nowrap',
            boxShadow: '0 4px 12px rgba(0,0,0,0.28)',
            pointerEvents: 'none',
          }}
        >
          {bubble}
        </div>
      )}

      {/* Cute White Cat SVG (Toro-inspired) */}
      <svg
        width="64"
        height="72"
        viewBox="0 0 64 72"
        style={{
          display: 'block',
          transform: `scaleX(${dir})`,
          filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.42))',
        }}
      >
        {/* Tail */}
        <path
          d={
            habit === 'nap'
              ? 'M 22 58 Q 10 60 12 52'
              : 'M 22 55 Q 10 50 13 38'
          }
          stroke="#e9edf2"
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Slim Body */}
        <path
          d="M 24 38 L 40 38 L 42 58 Q 32 61 22 58 Z"
          fill="#f8fafc"
          stroke="#d7dee6"
          strokeWidth="1"
        />

        {/* Legs */}
        {habit === 'nap' ? (
          <>
            <ellipse cx="26" cy="60" rx="5" ry="3" fill="#f8fafc" />
            <ellipse cx="38" cy="60" rx="5" ry="3" fill="#f8fafc" />
          </>
        ) : (
          <>
            <line
              x1="27"
              y1="57"
              x2="25"
              y2="68"
              stroke="#f8fafc"
              strokeWidth="4.5"
              strokeLinecap="round"
              transform={`rotate(${legSwing} 27 57)`}
            />
            <line
              x1="37"
              y1="57"
              x2="39"
              y2="68"
              stroke="#f8fafc"
              strokeWidth="4.5"
              strokeLinecap="round"
              transform={`rotate(${-legSwing} 37 57)`}
            />
          </>
        )}

        {/* Arms */}
        <line
          x1="24"
          y1="40"
          x2={habit === 'happy' ? '14' : '17'}
          y2={habit === 'happy' ? '30' : '51'}
          stroke="#f1f5f9"
          strokeWidth="4"
          strokeLinecap="round"
          transform={`rotate(${-legSwing * 0.7} 24 40)`}
        />
        <line
          x1="40"
          y1="40"
          x2={habit === 'happy' ? '50' : '47'}
          y2={habit === 'happy' ? '30' : '51'}
          stroke="#f1f5f9"
          strokeWidth="4"
          strokeLinecap="round"
          transform={`rotate(${legSwing * 0.7} 40 40)`}
        />

        {/* Pointed Ears */}
        <polygon points="16,18 20,3 29,15" fill="#f8fafc" stroke="#dce2ea" strokeWidth="0.8" />
        <polygon points="48,18 44,3 35,15" fill="#f8fafc" stroke="#dce2ea" strokeWidth="0.8" />
        <polygon points="18.5,16 21,6.5 27,15" fill="#fbe2b4" />
        <polygon points="45.5,16 43,6.5 37,15" fill="#fbe2b4" />

        {/* Rounded-Trapezoid Head */}
        <path
          d="M 16 17 Q 32 13 48 17 L 51 33 Q 51 39 32 39 Q 13 39 13 33 Z"
          fill="#ffffff"
          stroke="#dce2ea"
          strokeWidth="1"
        />

        {/* Straight Deadpan Eyebrows */}
        <line x1="18" y1="21.5" x2="26" y2="21.5" stroke="#18181b" strokeWidth="1.9" strokeLinecap="round" />
        <line x1="38" y1="21.5" x2="46" y2="21.5" stroke="#18181b" strokeWidth="1.9" strokeLinecap="round" />

        {/* Eyes (Blinking / Napping / Open) */}
        {habit === 'nap' || blink ? (
          <>
            <path d="M 19 26 Q 22 28.5 25 26" stroke="#18181b" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            <path d="M 39 26 Q 42 28.5 45 26" stroke="#18181b" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          </>
        ) : (
          <>
            <circle cx="22" cy="26" r="2.8" fill="#111111" />
            <circle cx="42" cy="26" r="2.8" fill="#111111" />
          </>
        )}

        {/* Rosy Cheeks */}
        <ellipse cx="19" cy="31.5" rx="3.8" ry="2.2" fill="#f4a8b8" opacity="0.85" />
        <ellipse cx="45" cy="31.5" rx="3.8" ry="2.2" fill="#f4a8b8" opacity="0.85" />

        {/* :3 Mouth */}
        <path
          d="M 27 33.5 Q 29.5 35.5 32 33 Q 34.5 35.5 37 33.5"
          stroke="#18181b"
          strokeWidth="1.7"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
