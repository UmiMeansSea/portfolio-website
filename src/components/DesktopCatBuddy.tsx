import { useEffect, useRef, useState } from 'react';
import { soundFx } from '../utils/soundFx';

type CatHabit =
  | 'walk'
  | 'sit'
  | 'sleep'
  | 'laptop'
  | 'juice'
  | 'lean'
  | 'music'
  | 'bored'
  | 'shocked'
  | 'blast'
  | 'happy';

export interface CatCommand {
  action: string;
  arg?: string;
  nonce: number;
}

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
    '*lounges lazily on icon*',
    'this icon is my sofa now',
    'just chilling~',
  ],
  music: [
    '♪ vibing to the bassline~',
    'hatsune toro mode ON ♪',
    '10/10 headphones, 10/10 groove',
  ],
  bored: [
    'sooo bored...',
    '*stares blankly* nothing to do...',
    'entertain me, human...',
  ],
  shocked: [
    "nooo don't leave me here!!",
    'WHAT WAS THAT?!',
    'my whiskers are tingling!!',
  ],
  blast: [
    'KABOOM!! TOO MUCH LOVE!!',
    'OVERPETTING CRITICAL!! >◡<',
    '*NUCLEAR PURR EXPLOSION*',
  ],
};

const PET_REACTIONS: { text: string; anim: 'hop' | 'wiggle' | 'stretch' }[] = [
  { text: '♥ purrr! more pets!', anim: 'hop' },
  { text: 'nya~! right behind the ears!', anim: 'wiggle' },
  { text: '*big stretch* 10/10 human', anim: 'stretch' },
];

const DRAG_REACTIONS = [
  'wheee! flying cat mode!',
  'hey! put my paws back down!',
  'do NOT drop me in Trash!!',
];

export function DesktopCatBuddy({
  muted,
  bassActive,
  command,
}: {
  muted: boolean;
  bassActive: boolean;
  command?: CatCommand | null;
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
  const [petAnim, setPetAnim] = useState<'none' | 'hop' | 'wiggle' | 'stretch'>('none');
  const [nearTrash, setNearTrash] = useState(false);

  const petStreakRef = useRef<{ count: number; lastAt: number }>({ count: 0, lastAt: 0 });
  const reactionIdxRef = useRef<Record<string, number>>({});
  const targetRef = useRef<{ x: number; y: number; iconLabel?: string; arriveHabit?: CatHabit }>({
    x: 460,
    y: pos.y,
  });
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

  const triggerBlast = () => {
    if (!muted) soundFx.playCatBlast();
    setHabit('blast');
    setPetAnim('none');
    showBubble(nextReaction('blast', HABIT_REACTIONS.blast), 2400);
    window.setTimeout(() => {
      setHabit((h) => (h === 'blast' ? 'bored' : h));
    }, 2400);
  };

  const triggerHabit = (next: Exclude<CatHabit, 'happy'>) => {
    if (next === 'blast') {
      triggerBlast();
      return;
    }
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
    if (habitRef.current === 'blast') return;
    const now = performance.now();
    if (now - petStreakRef.current.lastAt < 5000) {
      petStreakRef.current.count += 1;
    } else {
      petStreakRef.current.count = 1;
    }
    petStreakRef.current.lastAt = now;

    if (petStreakRef.current.count >= 5) {
      petStreakRef.current.count = 0;
      triggerBlast();
      return;
    }

    const idx = (reactionIdxRef.current['pet'] ?? 0) % PET_REACTIONS.length;
    reactionIdxRef.current['pet'] = idx + 1;
    const rx = PET_REACTIONS[idx];
    if (!muted) soundFx.playMeow();
    setHabit('happy');
    setPetAnim(rx.anim);
    const remaining = 5 - petStreakRef.current.count;
    showBubble(
      petStreakRef.current.count >= 3 ? `${rx.text} (${remaining}...)` : rx.text,
      2000
    );
    window.setTimeout(() => {
      setPetAnim('none');
      setHabit((h) => (h === 'happy' ? 'sit' : h));
    }, 950);
  };

  useEffect(() => {
    if (!command) return;
    const act = command.action.toLowerCase();
    if (act === 'walk') triggerHabit('walk');
    else if (act === 'sit') triggerHabit('sit');
    else if (act === 'lean') triggerHabit('lean');
    else if (act === 'sleep' || act === 'nap') triggerHabit('sleep');
    else if (act === 'laptop' || act === 'code') triggerHabit('laptop');
    else if (act === 'juice') triggerHabit('juice');
    else if (act === 'music') triggerHabit('music');
    else if (act === 'bored') triggerHabit('bored');
    else if (act === 'shocked') triggerHabit('shocked');
    else if (act === 'blast') triggerHabit('blast');
    else if (act === 'pet') triggerPet();
    else if (act === 'say' && command.arg) {
      if (!muted) soundFx.playMeow();
      showBubble(command.arg, 3200);
    }
  }, [command]);

  // Switch to music mode automatically when bass groove is active
  useEffect(() => {
    if (bassActive && habitRef.current !== 'blast') {
      setHabit('music');
      showBubble(nextReaction('music', HABIT_REACTIONS.music), 2400);
    }
  }, [bassActive]);

  // Periodic blinking
  useEffect(() => {
    const id = window.setInterval(() => {
      if (habitRef.current === 'sleep' || habitRef.current === 'bored' || habitRef.current === 'blast') return;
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

  // Autonomous personality loop
  useEffect(() => {
    const pickNextHabit = () => {
      if (draggingRef.current || nearTrash || habitRef.current === 'blast') return;
      const r = Math.random();
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      if (r < 0.3) {
        // Walk to a desktop icon & lounge/lean, sit, or nap against it!
        const icons = Array.from(document.querySelectorAll<HTMLElement>('[data-icon-label]'));
        if (icons.length > 0) {
          const chosen = icons[Math.floor(Math.random() * icons.length)];
          const rect = chosen.getBoundingClientRect();
          const label = chosen.dataset.iconLabel || 'icon';
          const arriveChoices: CatHabit[] = ['lean', 'sit', 'sleep'];
          const arriveHabit = arriveChoices[Math.floor(Math.random() * arriveChoices.length)];
          const nx = Math.max(16, Math.min(vw - 92, rect.left + rect.width / 2 - 40));
          const ny = Math.max(44, Math.min(vh - 140, rect.top - 14));
          targetRef.current = { x: nx, y: ny, iconLabel: label, arriveHabit };
          setDir(nx >= posRef.current.x ? 1 : -1);
          setHabit('walk');
          return;
        }
      }

      if (r < 0.48) {
        const nx = 44 + Math.random() * Math.max(120, vw - 145);
        const ny = Math.max(84, vh - 220 + Math.random() * 80);
        targetRef.current = { x: nx, y: ny };
        setDir(nx >= posRef.current.x ? 1 : -1);
        setHabit('walk');
      } else if (r < 0.6) {
        setHabit('music');
        showBubble(nextReaction('music', HABIT_REACTIONS.music));
      } else if (r < 0.72) {
        setHabit('laptop');
        showBubble(nextReaction('laptop', HABIT_REACTIONS.laptop));
      } else if (r < 0.84) {
        setHabit('juice');
        showBubble(nextReaction('juice', HABIT_REACTIONS.juice));
      } else if (r < 0.92) {
        setHabit('bored');
        showBubble(nextReaction('bored', HABIT_REACTIONS.bored));
      } else {
        setHabit('sleep');
        showBubble(nextReaction('sleep', HABIT_REACTIONS.sleep), 3200);
      }
    };

    const id = window.setInterval(pickNextHabit, 4500);
    return () => clearInterval(id);
  }, [nearTrash]);

  // Smooth animation loop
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
                  ? `*lounges on ${tgt.iconLabel}*`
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
        (habitRef.current === 'laptop' ||
          habitRef.current === 'juice' ||
          habitRef.current === 'music' ||
          bassActive)
      ) {
        setStepPhase((p) => p + dt * 7);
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
            setHabit('shocked');
            showBubble("nooo don't leave me here!!", 2400);
          } else if (!trashClose && prev) {
            setHabit('sit');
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
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const legSwing = habit === 'walk' || habit === 'music' ? Math.sin(stepPhase) * 14 : 0;
  const typeArm = habit === 'laptop' ? Math.sin(stepPhase * 2) * 3 : 0;
  const sipBob = habit === 'juice' ? Math.sin(stepPhase) * 2 : 0;
  const bounceY =
    petAnim === 'hop'
      ? -8
      : habit === 'walk' || habit === 'music'
        ? Math.abs(Math.sin(stepPhase)) * -3.5
        : bassActive
          ? Math.abs(Math.sin(stepPhase)) * -4
          : 0;
  const bodyRotate = habit === 'shocked' || nearTrash ? -4 : petAnim === 'wiggle' ? 6 : 0;
  const bodyScaleX = petAnim === 'stretch' ? 1.12 : 1;

  return (
    <div
      onPointerDown={handlePointerDown}
      title="Desktop Cat Buddy (Click to pet, drag to move)"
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
            marginBottom: '4px',
            background: habit === 'blast' ? '#fef08a' : 'rgba(255, 255, 255, 0.95)',
            color: '#18181b',
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '10px',
            fontWeight: 700,
            padding: '3px 9px',
            borderRadius: '999px',
            whiteSpace: 'nowrap',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
            pointerEvents: 'none',
          }}
        >
          {bubble}
        </div>
      )}

      {/* Cat Blast Mushroom Cloud (Ref #5) */}
      {habit === 'blast' ? (
        <svg
          width="96"
          height="88"
          viewBox="0 0 96 88"
          style={{ display: 'block', filter: 'drop-shadow(0 0 18px rgba(251, 146, 60, 0.85))' }}
        >
          <defs>
            <radialGradient id="blastGlow" cx="50%" cy="40%" r="55%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#fef08a" />
              <stop offset="100%" stopColor="#fb923c" />
            </radialGradient>
          </defs>
          {/* Base ground ring */}
          <ellipse cx="48" cy="78" rx="40" ry="7" fill="#ea580c" opacity="0.8" />
          {/* Stem */}
          <path d="M 38 76 Q 41 56 36 46 L 60 46 Q 55 56 58 76 Z" fill="#fed7aa" />
          {/* Cat-ear mushroom cloud */}
          <path
            d="M 16 42 Q 10 24 22 18 L 28 4 L 40 16 Q 48 14 56 16 L 68 4 L 74 18 Q 86 24 80 42 Q 74 54 48 54 Q 22 54 16 42 Z"
            fill="url(#blastGlow)"
          />
          {/* > ◡ < eyes */}
          <path d="M 30 27 L 39 31 L 30 35" stroke="#18181b" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 66 27 L 57 31 L 66 35" stroke="#18181b" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          {/* Blush squiggles */}
          <path d="M 22 38 L 27 36 L 29 39 L 33 37" stroke="#dc2626" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M 63 37 L 67 39 L 69 36 L 74 38" stroke="#dc2626" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* Happy open :D mouth */}
          <path d="M 41 37 Q 45 40 48 37 Q 51 40 55 37" stroke="#18181b" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M 43 38 Q 48 51 53 38 Z" fill="#fca5a5" stroke="#18181b" strokeWidth="2" />
        </svg>
      ) : (
        /* Cute White Cat SVG */
        <svg
          width="86"
          height="78"
          viewBox="0 0 86 78"
          style={{
            display: 'block',
            transform: `scaleX(${dir})`,
            filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.42))',
          }}
        >
          {/* Shocked Yellow Comic Burst (Ref #4) */}
          {(habit === 'shocked' || nearTrash) && (
            <polygon
              points="16,26 2,14 14,16 6,2 20,12 22,0 26,14"
              fill="#facc15"
              stroke="#ca8a04"
              strokeWidth="1"
            />
          )}

          {/* Tail */}
          <path
            d={
              habit === 'sleep'
                ? 'M 22 60 Q 10 62 12 54'
                : habit === 'lean'
                  ? 'M 22 60 Q 10 62 12 52'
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
          ) : habit === 'lean' ? (
            /* Lounging leaned-back body (Ref #2) */
            <path
              d="M 24 38 L 39 36 L 45 57 Q 33 62 22 57 Z"
              fill="#f8fafc"
              stroke="#d7dee6"
              strokeWidth="1"
            />
          ) : (
            <path
              d="M 24 38 L 40 38 L 42 58 Q 32 61 22 58 Z"
              fill="#f8fafc"
              stroke="#d7dee6"
              strokeWidth="1"
            />
          )}

          {/* Miku-inspired Outfit for Listening to Music (Ref #1) */}
          {habit === 'music' && (
            <g>
              <path d="M 23 39 L 41 39 L 43 53 L 21 53 Z" fill="#4b5563" stroke="#2dd4bf" strokeWidth="1.1" />
              <polygon points="31,39 33,39 34,49 32,51 30,49" fill="#2dd4bf" />
              <path d="M 21 52 L 43 52 L 45 59 L 19 59 Z" fill="#1e293b" stroke="#2dd4bf" strokeWidth="1" />
            </g>
          )}

          {/* Legs */}
          {habit === 'sleep' ? (
            <>
              <ellipse cx="24" cy="63" rx="4.5" ry="2.5" fill="#f1f5f9" />
              <ellipse cx="42" cy="63" rx="4.5" ry="2.5" fill="#f1f5f9" />
            </>
          ) : habit === 'lean' ? (
            /* Stretched-out lounging legs (Ref #2) */
            <>
              <line x1="33" y1="56" x2="49" y2="65" stroke="#f8fafc" strokeWidth="4.8" strokeLinecap="round" />
              <line x1="39" y1="54" x2="54" y2="62" stroke="#f1f5f9" strokeWidth="4.8" strokeLinecap="round" />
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
                x2={
                  habit === 'happy'
                    ? '14'
                    : habit === 'laptop'
                      ? '34'
                      : habit === 'shocked' || nearTrash
                        ? '15'
                        : habit === 'lean'
                          ? '20'
                          : '17'
                }
                y2={
                  habit === 'happy'
                    ? '30'
                    : habit === 'laptop'
                      ? `${52 + typeArm}`
                      : habit === 'shocked' || nearTrash
                        ? '49'
                        : habit === 'lean'
                          ? '54'
                          : '51'
                }
                stroke="#f1f5f9"
                strokeWidth="4"
                strokeLinecap="round"
                transform={`rotate(${-legSwing * 0.7} 24 40)`}
              />
              <line
                x1="40"
                y1="40"
                x2={
                  habit === 'happy'
                    ? '50'
                    : habit === 'laptop'
                      ? '48'
                      : habit === 'juice'
                        ? '52'
                        : habit === 'shocked' || nearTrash
                          ? '37'
                          : habit === 'lean'
                            ? '49'
                            : '47'
                }
                y2={
                  habit === 'happy'
                    ? '30'
                    : habit === 'laptop'
                      ? `${52 - typeArm}`
                      : habit === 'juice'
                        ? `${44 + sipBob}`
                        : habit === 'shocked' || nearTrash
                          ? '34'
                          : habit === 'lean'
                            ? '51'
                            : '51'
                }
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

          {/* Head Group (tilts back slightly when leaning) */}
          <g transform={habit === 'lean' ? 'rotate(-8 32 30)' : undefined}>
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

            {/* Pink & Black Studio Headphones for Music Mode (Ref #1) */}
            {habit === 'music' && (
              <g>
                <path d="M 13 26 Q 32 5 51 26" stroke="#374151" strokeWidth="3.2" fill="none" />
                <rect x="8" y="21" width="7" height="14" rx="3" fill="#27272a" />
                <rect x="9" y="23" width="4" height="10" rx="2" fill="#ec4899" />
                <rect x="49" y="21" width="7" height="14" rx="3" fill="#27272a" />
                <rect x="51" y="23" width="4" height="10" rx="2" fill="#ec4899" />
              </g>
            )}

            {/* Facial Expressions */}
            {habit === 'shocked' || nearTrash ? (
              /* Shocked Face (Ref #4) */
              <>
                <ellipse cx="22" cy="24.5" rx="4.2" ry="3.2" fill="#fff" stroke="#18181b" strokeWidth="2" />
                <ellipse cx="42" cy="24.5" rx="4.2" ry="3.2" fill="#fff" stroke="#18181b" strokeWidth="2" />
                <rect x="27" y="30" width="9" height="7" rx="1.5" fill="#fff" stroke="#18181b" strokeWidth="2" />
              </>
            ) : habit === 'bored' ? (
              /* Bored Face (Ref #3) */
              <>
                <line x1="17" y1="21.5" x2="26" y2="21.5" stroke="#18181b" strokeWidth="1.6" strokeLinecap="round" />
                <line x1="38" y1="21.5" x2="47" y2="21.5" stroke="#18181b" strokeWidth="1.6" strokeLinecap="round" />
                <line x1="18" y1="25" x2="26" y2="25" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="38" y1="25" x2="46" y2="25" stroke="#18181b" strokeWidth="2.8" strokeLinecap="round" />
                <rect x="27" y="31.5" width="10" height="4.5" rx="1" fill="none" stroke="#18181b" strokeWidth="1.9" />
              </>
            ) : (
              /* Classic Toro Face */
              <>
                <line x1="18" y1="21.5" x2="26" y2="21.5" stroke="#18181b" strokeWidth="1.9" strokeLinecap="round" />
                <line x1="38" y1="21.5" x2="46" y2="21.5" stroke="#18181b" strokeWidth="1.9" strokeLinecap="round" />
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
                <ellipse cx="19" cy="31.5" rx="3.8" ry="2.2" fill="#f4a8b8" opacity="0.85" />
                <ellipse cx="45" cy="31.5" rx="3.8" ry="2.2" fill="#f4a8b8" opacity="0.85" />
                <path
                  d="M 27 33.5 Q 29.5 35.5 32 33 Q 34.5 35.5 37 33.5"
                  stroke="#18181b"
                  strokeWidth="1.7"
                  fill="none"
                  strokeLinecap="round"
                />
              </>
            )}
          </g>
        </svg>
      )}
    </div>
  );
}
