import { useEffect, useRef, useState } from 'react';
import { soundFx } from '../utils/soundFx';

type CatHabit = 'walk' | 'sit' | 'sleep' | 'laptop' | 'juice' | 'lean' | 'happy';

const HABIT_REACTIONS: Record<Exclude<CatHabit, 'happy'>, string[]> = {
  walk: [
    'off to patrol the desktop!',
    '*pat pat pat* checking icons...',
    'walking my daily 10,000 pixels~',
  ],
  sit: [
    '*polite cat loaf*',
    'just sitting here judging your tabs',
    '*swishes tail calmly*',
  ],
  sleep: [
    'Zzz... dreaming of tuna',
    '5 more minutes... *tiny snore*',
    'power-saving sleep mode ON',
  ],
  laptop: [
    'debugging your CSS... *tap tap*',
    'training a 560KB cat-classifier',
    '*furiously types* git push --force',
  ],
  juice: [
    '*slurp* mango juice box!',
    'hydrating for frugal AI research',
    '*sips straw* ahh, refreshing~',
  ],
  lean: [
    '*leans casually on this icon*',
    'just chilling here~',
    'this icon makes a great pillow',
  ],
};

const TRASH_PANIC_LINES = [
  "nooo don't leave me here!!",
  "i'll be good! not the trash can!!",
  'help!! nooo not here!!',
];

const PET_REACTIONS: { text: string; soundFreq: number; anim: 'hop' | 'wiggle' | 'stretch' }[] = [
  { text: '♥ purrr! more pets!', soundFreq: 660, anim: 'hop' },
  { text: 'nya~! right behind the ears!', soundFreq: 780, anim: 'wiggle' },
  { text: '*big stretch* 10/10 human', soundFreq: 560, anim: 'stretch' },
];

const DRAG_REACTIONS = [
  'wheee! flying cat mode!',
  'hey! put my paws back down!',
  'do NOT drop me in Trash!!',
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
    y: typeof window !== 'undefined' ? Math.max(120, window.innerHeight - 160) : 540,
  }));
  const [dir, setDir] = useState<1 | -1>(1);
  const [habit, setHabit] = useState<CatHabit>('walk');
  const [stepPhase, setStepPhase] = useState(0);
  const [blink, setBlink] = useState(false);
  const [bubble, setBubble] = useState<string | null>('meow~ tap me!');
  const [dragging, setDragging] = useState(false);
  const [showActions, setShowActions] = useState(false);
  const [petAnim, setPetAnim] = useState<'none' | 'hop' | 'wiggle' | 'stretch'>('none');
  const [nearTrash, setNearTrash] = useState(false);

  const reactionIdxRef = useRef<Record<string, number>>({});
  const targetRef = useRef<{ x: number; y: number; iconLabel?: string; arriveHabit?: CatHabit }>({ x: 460, y: pos.y });
  const habitRef = useRef<CatHabit>(habit);
  habitRef.current = habit;
  const draggingRef = useRef(dragging);
  draggingRef.current = dragging;
  const posRef = useRef(pos);
  posRef.current = pos;

  const nextReaction = (key: string, pool: string[]) => {
    const idx = (reactionIdxRef.current[key] ?? 0) % pool.length;
    reactionIdxRef.current[key] = idx + 1;
    return pool[idx];
  };

  const showBubble = (msg: string, ms = 2500) => {
    setBubble(msg);
    window.setTimeout(() => {
      setBubble((cur) => (cur === msg ? null : cur));
    }, ms);
  };

  // Periodic blinking
  useEffect(() => {
    const id = window.setInterval(() => {
      if (habitRef.current === 'sleep') return;
      setBlink(true);
      window.setTimeout(() => setBlink(false), 140);
    }, 3100);
    return () => clearInterval(id);
  }, []);

  const isPointNearTrash = (cx: number, cy: number) => {
    const trashEl = document.querySelector('[data-trash-zone="true"]');
    if (!trashEl) return false;
    const r = trashEl.getBoundingClientRect();
    return cx >= r.left - 70 && cx <= r.right + 70 && cy >= r.top - 75 && cy <= r.bottom + 40;
  };

  // Autonomous personality loop cycling through walk, sit, sleep, laptop, juice, and icon-chilling
  useEffect(() => {
    const pickNextHabit = () => {
      if (draggingRef.current || nearTrash) return;
      const r = Math.random();
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      if (r < 0.34) {
        // Walk to a desktop icon & stand, lean, or sleep on/beside it!
        const icons = Array.from(document.querySelectorAll<HTMLElement>('[data-icon-label]'));
        if (icons.length > 0) {
          const chosen = icons[Math.floor(Math.random() * icons.length)];
          const rect = chosen.getBoundingClientRect();
          const label = chosen.dataset.iconLabel || 'icon';
          const arriveChoices: CatHabit[] = ['sit', 'lean', 'sleep'];
          const arriveHabit = arriveChoices[Math.floor(Math.random() * arriveChoices.length)];
          const nx = Math.max(16, Math.min(vw - 92, rect.left + rect.width / 2 - 40));
          const ny = Math.max(44, Math.min(vh - 140, rect.top - 18));
          targetRef.current = { x: nx, y: ny, iconLabel: label, arriveHabit };
          setDir(nx >= posRef.current.x ? 1 : -1);
          setHabit('walk');
          return;
        }
      }

      if (r < 0.56) {
        const nx = 44 + Math.random() * Math.max(120, vw - 145);
        const ny = Math.max(84, vh - 220 + Math.random() * 80);
        targetRef.current = { x: nx, y: ny };
        setDir(nx >= posRef.current.x ? 1 : -1);
        setHabit('walk');
      } else if (r < 0.68) {
        setHabit('sit');
        if (Math.random() < 0.65) showBubble(nextReaction('sit', HABIT_REACTIONS.sit));
      } else if (r < 0.8) {
        setHabit('laptop');
        showBubble(nextReaction('laptop', HABIT_REACTIONS.laptop));
      } else if (r < 0.9) {
        setHabit('juice');
        showBubble(nextReaction('juice', HABIT_REACTIONS.juice));
      } else {
        setHabit('sleep');
        showBubble(nextReaction('sleep', HABIT_REACTIONS.sleep), 3200);
      }
    };

    const id = window.setInterval(pickNextHabit, 4500);
    return () => clearInterval(id);
  }, [nearTrash]);

  // Smooth walking & typing/sipping animation loop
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
          const nextH = tgt.arriveHabit ?? 'sit';
          setHabit(nextH);
          if (tgt.iconLabel) {
            const msg =
              nextH === 'sleep'
                ? `*naps on ${tgt.iconLabel}* Zzz...`
                : nextH === 'lean'
                  ? `*leans on ${tgt.iconLabel}*`
                  : `chilling at ${tgt.iconLabel}~`;
            showBubble(msg, 2600);
          }
          targetRef.current = { x: tgt.x, y: tgt.y };
        } else {
          const speed = 56;
          setDir(dx >= 0 ? 1 : -1);
          setPos({ x: cur.x + (dx / dist) * speed * dt, y: cur.y + (dy / dist) * speed * dt });
          setStepPhase((p) => p + dt * 9);
        }
      } else if (
        !draggingRef.current &&
        (habitRef.current === 'laptop' || habitRef.current === 'juice' || bassActive)
      ) {
        setStepPhase((p) => p + dt * 7);
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [bassActive]);

  const triggerHabit = (next: Exclude<CatHabit, 'happy'>) => {
    if (!muted) soundFx.playClick(next === 'sleep' ? 420 : next === 'juice' ? 680 : 580);
    if (next === 'walk') {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const nx = 44 + Math.random() * Math.max(120, vw - 145);
      const ny = Math.max(84, vh - 220 + Math.random() * 80);
      targetRef.current = { x: nx, y: ny };
      setDir(nx >= posRef.current.x ? 1 : -1);
    }
    setHabit(next);
    showBubble(nextReaction(next, HABIT_REACTIONS[next]));
  };

  const triggerPet = () => {
    const idx = (reactionIdxRef.current['pet'] ?? 0) % PET_REACTIONS.length;
    reactionIdxRef.current['pet'] = idx + 1;
    const rx = PET_REACTIONS[idx];
    if (!muted) soundFx.playMeow();
    setHabit('happy');
    setPetAnim(rx.anim);
    showBubble(rx.text, 2200);
    window.setTimeout(() => {
      setPetAnim('none');
      setHabit((h) => (h === 'happy' ? 'sit' : h));
    }, 950);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button')) return;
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
        setHabit('sit');
        showBubble(nextReaction('drag', DRAG_REACTIONS), 1800);
      }
      if (moved) {
        const nx = Math.max(12, Math.min(window.innerWidth - 90, origX + dx));
        const ny = Math.max(40, Math.min(window.innerHeight - 130, origY + dy));
        setPos({ x: nx, y: ny });
        const trashClose = isPointNearTrash(ev.clientX, ev.clientY);
        setNearTrash((prev) => {
          if (trashClose && !prev) {
            showBubble(nextReaction('trash', TRASH_PANIC_LINES), 2400);
          }
          return trashClose;
        });
      }
    };

    const onUp = (ev: PointerEvent) => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      if (moved) {
        setDragging(false);
        if (isPointNearTrash(ev.clientX, ev.clientY)) {
          if (!muted) soundFx.playTrashRefuse();
          setNearTrash(false);
          const safeX = Math.max(80, posRef.current.x - 140);
          const safeY = Math.max(100, window.innerHeight - 210);
          targetRef.current = { x: safeX, y: safeY };
          setDir(-1);
          setHabit('walk');
          showBubble("nooo don't leave me here!!", 2600);
        }
      } else {
        triggerPet();
        setShowActions((v) => !v);
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const legSwing = habit === 'walk' ? Math.sin(stepPhase) * 14 : 0;
  const typeArm = habit === 'laptop' ? Math.sin(stepPhase * 2) * 3 : 0;
  const sipBob = habit === 'juice' ? Math.sin(stepPhase) * 2 : 0;
  const bounceY =
    petAnim === 'hop'
      ? -8
      : habit === 'walk'
        ? Math.abs(Math.sin(stepPhase)) * -3
        : bassActive
          ? Math.abs(Math.sin(stepPhase)) * -4
          : 0;
  const bodyRotate = nearTrash ? -6 : habit === 'lean' ? -10 : petAnim === 'wiggle' ? 6 : 0;
  const bodyScaleX = petAnim === 'stretch' ? 1.12 : 1;

  return (
    <div
      onPointerDown={handlePointerDown}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => {
        if (!dragging) setShowActions(false);
      }}
      title="Desktop Cat Buddy (Click to pet & open habits, drag to move)"
      style={{
        position: 'fixed',
        left: pos.x,
        top: pos.y,
        zIndex: dragging ? 930 : 14,
        cursor: dragging ? 'grabbing' : 'pointer',
        userSelect: 'none',
        touchAction: 'none',
        transform: `translateY(${bounceY}px) rotate(${bodyRotate}deg) scaleX(${bodyScaleX})`,
        transition: petAnim !== 'none' ? 'transform 0.16s ease' : 'none',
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
            marginBottom: showActions ? '32px' : '4px',
            background: 'rgba(255, 255, 255, 0.95)',
            color: '#18181b',
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '10px',
            fontWeight: 700,
            padding: '3px 9px',
            borderRadius: '999px',
            whiteSpace: 'nowrap',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            pointerEvents: 'none',
            transition: 'margin-bottom 0.14s ease',
          }}
        >
          {bubble}
        </div>
      )}

      {/* Interactive Habit Pill Bar (Each action has 3+ rotating reactions!) */}
      {showActions && !dragging && (
        <div
          style={{
            position: 'absolute',
            bottom: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            marginBottom: '4px',
            display: 'flex',
            gap: '3px',
            background: 'rgba(14, 22, 36, 0.88)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '999px',
            padding: '3px 5px',
            boxShadow: '0 8px 20px rgba(0,0,0,0.45)',
          }}
        >
          {(
            [
              ['walk', 'Walk'],
              ['sit', 'Sit'],
              ['lean', 'Lean'],
              ['sleep', 'Nap'],
              ['laptop', 'Code'],
              ['juice', 'Juice'],
            ] as [Exclude<CatHabit, 'happy'>, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={(e) => {
                e.stopPropagation();
                triggerHabit(id);
              }}
              style={{
                background: habit === id ? '#7ec8e3' : 'transparent',
                color: habit === id ? '#0e1622' : '#e6edf6',
                border: 'none',
                borderRadius: '999px',
                padding: '2px 6px',
                fontSize: '9.5px',
                fontWeight: 700,
                fontFamily: '"JetBrains Mono", monospace',
                cursor: 'pointer',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}

      {/* Cute White Cat SVG with 5 Habit Poses */}
      <svg
        width="82"
        height="76"
        viewBox="0 0 82 76"
        style={{
          display: 'block',
          transform: `scaleX(${dir})`,
          filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.42))',
        }}
      >
        {/* Tail */}
        <path
          d={
            habit === 'sleep'
              ? 'M 22 60 Q 10 62 12 54'
              : habit === 'sit' || habit === 'laptop' || habit === 'juice'
                ? 'M 23 58 Q 10 56 14 44'
                : 'M 22 55 Q 10 50 13 38'
          }
          stroke="#e9edf2"
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Body */}
        {habit === 'sleep' ? (
          <ellipse cx="34" cy="56" rx="16" ry="10" fill="#f8fafc" stroke="#d7dee6" strokeWidth="1" />
        ) : (
          <path
            d="M 24 38 L 40 38 L 42 58 Q 32 61 22 58 Z"
            fill="#f8fafc"
            stroke="#d7dee6"
            strokeWidth="1"
          />
        )}

        {/* Legs (Walk vs Sit vs Sleep) */}
        {habit === 'sleep' ? (
          <>
            <ellipse cx="24" cy="63" rx="4.5" ry="2.5" fill="#f1f5f9" />
            <ellipse cx="42" cy="63" rx="4.5" ry="2.5" fill="#f1f5f9" />
          </>
        ) : habit === 'sit' || habit === 'laptop' || habit === 'juice' ? (
          <>
            <ellipse cx="26" cy="60" rx="5.5" ry="3.5" fill="#f8fafc" stroke="#d7dee6" strokeWidth="0.8" />
            <ellipse cx="38" cy="60" rx="5.5" ry="3.5" fill="#f8fafc" stroke="#d7dee6" strokeWidth="0.8" />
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
        {habit !== 'sleep' && (
          <>
            <line
              x1="24"
              y1="40"
              x2={habit === 'happy' ? '14' : habit === 'laptop' ? '34' : '17'}
              y2={habit === 'happy' ? '30' : habit === 'laptop' ? `${52 + typeArm}` : '51'}
              stroke="#f1f5f9"
              strokeWidth="4"
              strokeLinecap="round"
              transform={`rotate(${-legSwing * 0.7} 24 40)`}
            />
            <line
              x1="40"
              y1="40"
              x2={habit === 'happy' ? '50' : habit === 'laptop' ? '48' : habit === 'juice' ? '52' : '47'}
              y2={habit === 'happy' ? '30' : habit === 'laptop' ? `${52 - typeArm}` : habit === 'juice' ? `${44 + sipBob}` : '51'}
              stroke="#f1f5f9"
              strokeWidth="4"
              strokeLinecap="round"
              transform={`rotate(${legSwing * 0.7} 40 40)`}
            />
          </>
        )}

        {/* Mini Glowing Laptop Prop */}
        {habit === 'laptop' && (
          <g>
            <polygon points="44,58 66,58 70,42 48,42" fill="#334155" stroke="#94a3b8" strokeWidth="1" />
            <polygon points="49,44 68,44 65,56 46,56" fill="#38bdf8" opacity="0.85" />
            <rect x="38" y="58" width="28" height="3" rx="1" fill="#475569" />
          </g>
        )}

        {/* Cute Juice Box Prop */}
        {habit === 'juice' && (
          <g transform={`translate(0, ${sipBob})`}>
            <rect x="49" y="39" width="11" height="15" rx="2" fill="#fb923c" stroke="#fff" strokeWidth="0.9" />
            <rect x="49" y="44" width="11" height="5" fill="#fde047" />
            <path d="M 54 39 L 52 33 L 41 33" stroke="#f8fafc" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          </g>
        )}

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

        {/* Eyes */}
        {habit === 'sleep' || blink ? (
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
