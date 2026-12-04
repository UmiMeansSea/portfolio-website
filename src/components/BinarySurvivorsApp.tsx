import { useEffect, useRef, useState } from 'react';
import { soundFx } from '../utils/soundFx';

interface Bullet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  dmg: number;
  pierce: number;
  isEnemy?: boolean;
  sym: string;
}

interface Enemy {
  id: number;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  speed: number;
  kind: 'swarm' | 'eye' | 'golem' | 'boss';
  radius: number;
  shootCd: number;
  hitFlash: number;
}

interface XPOrb {
  x: number;
  y: number;
  val: number;
  sym: '0' | '1';
}

interface FloatingText {
  x: number;
  y: number;
  text: string;
  life: number;
  color: string;
}

interface UpgradeOption {
  id: string;
  title: string;
  desc: string;
  color: string;
  apply: (p: PlayerStats) => void;
}

interface PlayerStats {
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  speed: number;
  fireRateMs: number;
  dmg: number;
  multishot: number;
  pierce: number;
  xp: number;
  xpNext: number;
  level: number;
  kills: number;
  invuln: number;
}

const UPGRADE_POOL: UpgradeOption[] = [
  {
    id: 'multi',
    title: '[+] MULTISHOT',
    desc: '+1 extra bullet in spread fan',
    color: '#fb7185',
    apply: (p) => {
      p.multishot += 1;
    },
  },
  {
    id: 'rate',
    title: '[>>] OVERCLOCK',
    desc: '18% faster fire rate',
    color: '#38bdf8',
    apply: (p) => {
      p.fireRateMs = Math.max(85, Math.round(p.fireRateMs * 0.82));
    },
  },
  {
    id: 'dmg',
    title: '[!] HEAVY BITS',
    desc: '+6 bullet damage',
    color: '#facc15',
    apply: (p) => {
      p.dmg += 6;
    },
  },
  {
    id: 'pierce',
    title: '[->] PIERCE',
    desc: 'Bullets pierce +1 extra enemy',
    color: '#c084fc',
    apply: (p) => {
      p.pierce += 1;
    },
  },
  {
    id: 'speed',
    title: '[~] SWIFT BOOTS',
    desc: '+15% movement speed',
    color: '#4ade80',
    apply: (p) => {
      p.speed = Math.round(p.speed * 1.15);
    },
  },
  {
    id: 'heal',
    title: '[+] PATCH HP',
    desc: '+1 Max HP and heal +2 HP',
    color: '#fb923c',
    apply: (p) => {
      p.maxHp += 1;
      p.hp = Math.min(p.maxHp, p.hp + 2);
    },
  },
];

function pickRandomUpgrades(): UpgradeOption[] {
  const copy = [...UPGRADE_POOL].sort(() => Math.random() - 0.5);
  return copy.slice(0, 3);
}

function makeBitCrushCurve(steps = 12) {
  const n = 1024;
  const curve = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / n - 1;
    curve[i] = Math.round(x * steps) / steps;
  }
  return curve;
}

export function BinarySurvivorsApp({ onExit }: { onExit: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<'title' | 'playing' | 'paused' | 'levelup' | 'gameover'>('title');
  const [upgradeChoices, setUpgradeChoices] = useState<UpgradeOption[]>([]);
  const [hud, setHud] = useState({ time: 0, threat: 1, level: 1, hp: 5, maxHp: 5, kills: 0 });
  const [musicOn, setMusicOn] = useState(true);
  const [showTouchControls, setShowTouchControls] = useState(() =>
    typeof window !== 'undefined' && (window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768)
  );
  const [autoAim, setAutoAim] = useState(false);
  const autoAimRef = useRef(autoAim);
  autoAimRef.current = autoAim;

  const moveStickRef = useRef<{ active: boolean; pointerId: number | null; dx: number; dy: number }>({
    active: false,
    pointerId: null,
    dx: 0,
    dy: 0,
  });
  const aimStickRef = useRef<{ active: boolean; pointerId: number | null; dx: number; dy: number }>({
    active: false,
    pointerId: null,
    dx: 0,
    dy: 0,
  });
  const [moveKnob, setMoveKnob] = useState({ x: 0, y: 0 });
  const [aimKnob, setAimKnob] = useState({ x: 0, y: 0 });

  const bgAudioRef = useRef<HTMLAudioElement | null>(null);
  const bgCtxRef = useRef<AudioContext | null>(null);

  const stateRef = useRef(gameState);
  stateRef.current = gameState;

  const gameRef = useRef<{
    player: PlayerStats;
    bullets: Bullet[];
    enemies: Enemy[];
    orbs: XPOrb[];
    floats: FloatingText[];
    keys: Record<string, boolean>;
    mouse: { x: number; y: number; down: boolean };
    elapsed: number;
    lastShot: number;
    spawnTimer: number;
    nextBossAt: number;
    enemyId: number;
  } | null>(null);

  const resetGameData = () => {
    gameRef.current = {
      player: {
        x: 340,
        y: 230,
        hp: 5,
        maxHp: 5,
        speed: 175,
        fireRateMs: 320,
        dmg: 14,
        multishot: 1,
        pierce: 0,
        xp: 0,
        xpNext: 8,
        level: 1,
        kills: 0,
        invuln: 0,
      },
      bullets: [],
      enemies: [],
      orbs: [],
      floats: [],
      keys: {},
      mouse: { x: 460, y: 230, down: false },
      elapsed: 0,
      lastShot: 0,
      spawnTimer: 0,
      nextBossAt: 45,
      enemyId: 1,
    };
    setHud({ time: 0, threat: 1, level: 1, hp: 5, maxHp: 5, kills: 0 });
  };

  const startGame = () => {
    resetGameData();
    soundFx.playClick(760);
    setGameState('playing');

    const audio = bgAudioRef.current;
    if (audio && musicOn) {
      if (!bgCtxRef.current) {
        try {
          const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          if (Ctx) {
            const ctx = new Ctx();
            const src = ctx.createMediaElementSource(audio);
            const shaper = ctx.createWaveShaper();
            shaper.curve = makeBitCrushCurve(6);
            const lp = ctx.createBiquadFilter();
            lp.type = 'lowpass';
            lp.frequency.value = 3400;
            const gain = ctx.createGain();
            gain.gain.value = 0.95;
            src.connect(shaper);
            shaper.connect(lp);
            lp.connect(gain);
            gain.connect(ctx.destination);
            bgCtxRef.current = ctx;
          }
        } catch {
          // Fallback: plays directly without Web Audio graph
        }
      }
      if (bgCtxRef.current?.state === 'suspended') {
        bgCtxRef.current.resume().catch(() => {});
      }
      audio.currentTime = 0;
      audio.volume = 0.85;
      audio.play().catch(() => {});
    }
  };

  useEffect(() => {
    resetGameData();
  }, []);

  // 8-Bit Bit-Crushed Game Music from /songs/newsong.mp3
  useEffect(() => {
    const audio = new Audio('/songs/newsong.mp3');
    audio.loop = true;
    audio.volume = 0.85;
    bgAudioRef.current = audio;

    return () => {
      audio.pause();
      bgAudioRef.current = null;
      if (bgCtxRef.current) {
        bgCtxRef.current.close().catch(() => {});
        bgCtxRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const audio = bgAudioRef.current;
    if (!audio) return;

    const shouldPlay = musicOn && (gameState === 'playing' || gameState === 'levelup');
    if (shouldPlay) {
      if (bgCtxRef.current?.state === 'suspended') {
        bgCtxRef.current.resume().catch(() => {});
      }
      audio.volume = gameState === 'levelup' ? 0.45 : 0.85;
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [gameState, musicOn]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setGameState((prev) => (prev === 'playing' ? 'paused' : prev === 'paused' ? 'playing' : prev));
        return;
      }
      if (gameRef.current) {
        gameRef.current.keys[e.key.toLowerCase()] = true;
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (gameRef.current) {
        gameRef.current.keys[e.key.toLowerCase()] = false;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  useEffect(() => {
    let raf = 0;
    let lastTs = performance.now();

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      const canvas = canvasRef.current;
      const g = gameRef.current;
      if (!canvas || !g) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const W = canvas.width;
      const H = canvas.height;

      if (stateRef.current === 'playing') {
        g.elapsed += dt;
        const threat = 1 + Math.floor(g.elapsed / 25);
        const p = g.player;
        if (p.invuln > 0) p.invuln -= dt;

        // Movement (WASD / Arrows + Touch Thumbstick)
        let mx = moveStickRef.current.active ? moveStickRef.current.dx : 0;
        let my = moveStickRef.current.active ? moveStickRef.current.dy : 0;
        if (g.keys['w'] || g.keys['arrowup']) my -= 1;
        if (g.keys['s'] || g.keys['arrowdown']) my += 1;
        if (g.keys['a'] || g.keys['arrowleft']) mx -= 1;
        if (g.keys['d'] || g.keys['arrowright']) mx += 1;
        if (mx !== 0 || my !== 0) {
          const len = Math.hypot(mx, my);
          const scale = moveStickRef.current.active && !g.keys['w'] && !g.keys['s'] && !g.keys['a'] && !g.keys['d'] && !g.keys['arrowup'] && !g.keys['arrowdown'] && !g.keys['arrowleft'] && !g.keys['arrowright']
            ? Math.min(1, len)
            : 1;
          p.x = Math.max(20, Math.min(W - 20, p.x + (mx / len) * p.speed * scale * dt));
          p.y = Math.max(24, Math.min(H - 20, p.y + (my / len) * p.speed * scale * dt));
        }

        // Right Aim Thumbstick or Auto-Aim
        let shouldShoot = g.mouse.down;
        if (aimStickRef.current.active && (Math.abs(aimStickRef.current.dx) > 0.12 || Math.abs(aimStickRef.current.dy) > 0.12)) {
          g.mouse.x = p.x + aimStickRef.current.dx * 120;
          g.mouse.y = p.y + aimStickRef.current.dy * 120;
          shouldShoot = true;
        } else if (autoAimRef.current && !g.mouse.down && g.enemies.length > 0) {
          let nearest = g.enemies[0];
          let bestDist = Infinity;
          for (const en of g.enemies) {
            const d = Math.hypot(en.x - p.x, en.y - p.y);
            if (d < bestDist) {
              bestDist = d;
              nearest = en;
            }
          }
          g.mouse.x = nearest.x;
          g.mouse.y = nearest.y;
          shouldShoot = true;
        }

        // Shooting toward aim target
        if (shouldShoot && now - g.lastShot >= p.fireRateMs) {
          g.lastShot = now;
          soundFx.playClick(720);
          const baseAngle = Math.atan2(g.mouse.y - p.y, g.mouse.x - p.x);
          const count = p.multishot;
          const spreadStep = 0.14;
          for (let i = 0; i < count; i++) {
            const offset = (i - (count - 1) / 2) * spreadStep;
            const ang = baseAngle + offset;
            g.bullets.push({
              x: p.x + Math.cos(ang) * 14,
              y: p.y + Math.sin(ang) * 14,
              vx: Math.cos(ang) * 440,
              vy: Math.sin(ang) * 440,
              dmg: p.dmg,
              pierce: p.pierce,
              sym: count >= 3 ? '=>>' : i % 2 === 0 ? '01>' : '•',
            });
          }
        }

        // Spawn Enemies (crowd & HP scale with threat)
        const spawnInterval = Math.max(0.24, 1.15 - threat * 0.11);
        g.spawnTimer += dt;
        if (g.spawnTimer >= spawnInterval && g.enemies.length < 75) {
          g.spawnTimer = 0;
          const batch = threat >= 4 ? 2 : 1;
          for (let b = 0; b < batch; b++) {
            const side = Math.floor(Math.random() * 4);
            let ex = 0;
            let ey = 0;
            if (side === 0) {
              ex = Math.random() * W;
              ey = -20;
            } else if (side === 1) {
              ex = W + 20;
              ey = Math.random() * H;
            } else if (side === 2) {
              ex = Math.random() * W;
              ey = H + 20;
            } else {
              ex = -20;
              ey = Math.random() * H;
            }

            const roll = Math.random();
            let kind: Enemy['kind'] = 'swarm';
            let hp = 16 + threat * 7;
            let speed = 64 + threat * 4;
            let radius = 14;
            if (threat >= 2 && roll > 0.68 && roll <= 0.9) {
              kind = 'eye';
              hp = 30 + threat * 11;
              speed = 50 + threat * 3;
              radius = 16;
            } else if (threat >= 3 && roll > 0.9) {
              kind = 'golem';
              hp = 68 + threat * 18;
              speed = 36 + threat * 2;
              radius = 20;
            }
            g.enemies.push({ id: g.enemyId++, x: ex, y: ey, hp, maxHp: hp, speed, kind, radius, shootCd: 2.5, hitFlash: 0 });
          }
        }

        // Spawn Boss every 45s
        if (g.elapsed >= g.nextBossAt) {
          g.nextBossAt += 45;
          const bossHp = 240 + threat * 85;
          g.enemies.push({
            id: g.enemyId++,
            x: W / 2,
            y: -25,
            hp: bossHp,
            maxHp: bossHp,
            speed: 40 + threat * 2,
            kind: 'boss',
            radius: 26,
            shootCd: 1.8,
            hitFlash: 0,
          });
        }

        // Update Bullets
        for (let i = g.bullets.length - 1; i >= 0; i--) {
          const b = g.bullets[i];
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          if (b.x < -30 || b.x > W + 30 || b.y < -30 || b.y > H + 30) {
            g.bullets.splice(i, 1);
            continue;
          }

          if (b.isEnemy) {
            if (p.invuln <= 0 && Math.hypot(b.x - p.x, b.y - p.y) < 16) {
              p.hp -= 1;
              p.invuln = 0.7;
              soundFx.playTrashRefuse();
              g.bullets.splice(i, 1);
              if (p.hp <= 0) setGameState('gameover');
            }
            continue;
          }

          // Hit Enemies
          for (let j = g.enemies.length - 1; j >= 0; j--) {
            const en = g.enemies[j];
            if (Math.hypot(b.x - en.x, b.y - en.y) <= en.radius + 7) {
              en.hp -= b.dmg;
              en.hitFlash = 0.12;
              g.floats.push({ x: en.x + (Math.random() - 0.5) * 12, y: en.y - 10, text: String(b.dmg), life: 0.45, color: '#ffffff' });
              if (en.hp <= 0) {
                p.kills += 1;
                g.orbs.push({
                  x: en.x,
                  y: en.y,
                  val: en.kind === 'boss' ? 8 : en.kind === 'golem' ? 3 : 1,
                  sym: Math.random() > 0.5 ? '1' : '0',
                });
                g.enemies.splice(j, 1);
              }
              if (b.pierce > 0) {
                b.pierce -= 1;
              } else {
                g.bullets.splice(i, 1);
              }
              break;
            }
          }
        }

        // Update Enemies
        for (const en of g.enemies) {
          if (en.hitFlash > 0) en.hitFlash -= dt;
          const ang = Math.atan2(p.y - en.y, p.x - en.x);
          en.x += Math.cos(ang) * en.speed * dt;
          en.y += Math.sin(ang) * en.speed * dt;

          if (en.kind === 'boss') {
            en.shootCd -= dt;
            if (en.shootCd <= 0) {
              en.shootCd = 2.0;
              for (let k = -1; k <= 1; k++) {
                const a = ang + k * 0.28;
                g.bullets.push({
                  x: en.x,
                  y: en.y,
                  vx: Math.cos(a) * 190,
                  vy: Math.sin(a) * 190,
                  dmg: 1,
                  pierce: 0,
                  isEnemy: true,
                  sym: k === 0 ? '0' : '1',
                });
              }
            }
          }

          if (p.invuln <= 0 && Math.hypot(en.x - p.x, en.y - p.y) < en.radius + 11) {
            p.hp -= 1;
            p.invuln = 0.85;
            soundFx.playTrashRefuse();
            if (p.hp <= 0) setGameState('gameover');
          }
        }

        // Update XP Orbs
        for (let i = g.orbs.length - 1; i >= 0; i--) {
          const o = g.orbs[i];
          const d = Math.hypot(p.x - o.x, p.y - o.y);
          if (d < 95) {
            const ang = Math.atan2(p.y - o.y, p.x - o.x);
            o.x += Math.cos(ang) * 260 * dt;
            o.y += Math.sin(ang) * 260 * dt;
          }
          if (d < 16) {
            p.xp += o.val;
            g.orbs.splice(i, 1);
            if (p.xp >= p.xpNext) {
              p.xp -= p.xpNext;
              p.level += 1;
              p.xpNext = Math.round(p.xpNext * 1.45 + 4);
              soundFx.playClick(820);
              setUpgradeChoices(pickRandomUpgrades());
              setGameState('levelup');
            }
          }
        }

        // Floating Damage Numbers
        for (let i = g.floats.length - 1; i >= 0; i--) {
          g.floats[i].y -= 26 * dt;
          g.floats[i].life -= dt;
          if (g.floats[i].life <= 0) g.floats.splice(i, 1);
        }

        setHud({
          time: Math.floor(g.elapsed),
          threat,
          level: p.level,
          hp: Math.max(0, p.hp),
          maxHp: p.maxHp,
          kills: p.kills,
        });
      }

      // ==================== RENDER ARENA ====================
      ctx.fillStyle = '#0d0b14';
      ctx.fillRect(0, 0, W, H);

      // Subtle binary matrix floor dots
      ctx.fillStyle = 'rgba(130, 110, 175, 0.13)';
      ctx.font = '11px "JetBrains Mono", monospace';
      for (let gx = 24; gx < W; gx += 46) {
        for (let gy = 28; gy < H; gy += 46) {
          ctx.fillText((gx + gy) % 92 === 0 ? '1' : '0', gx, gy);
        }
      }

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // XP Orbs
      for (const o of g.orbs) {
        ctx.save();
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 8;
        ctx.fillStyle = o.sym === '1' ? '#38bdf8' : '#facc15';
        ctx.font = 'bold 13px "JetBrains Mono", monospace';
        ctx.fillText(o.sym, o.x, o.y);
        ctx.restore();
      }

      // Enemies
      for (const en of g.enemies) {
        ctx.save();
        const col =
          en.hitFlash > 0
            ? '#ffffff'
            : en.kind === 'swarm'
            ? '#4ade80'
            : en.kind === 'eye'
            ? '#fb923c'
            : en.kind === 'golem'
            ? '#60a5fa'
            : '#f43f5e';
        ctx.shadowColor = col;
        ctx.shadowBlur = en.kind === 'boss' ? 14 : 9;
        ctx.fillStyle = col;
        ctx.font = en.kind === 'boss' ? 'bold 13px "JetBrains Mono", monospace' : 'bold 12px "JetBrains Mono", monospace';

        if (en.kind === 'swarm') {
          ctx.fillText('01', en.x, en.y - 6);
          ctx.fillText('<*>', en.x, en.y + 6);
        } else if (en.kind === 'eye') {
          ctx.fillText('(@)', en.x, en.y - 6);
          ctx.fillText('/|\\', en.x, en.y + 6);
        } else if (en.kind === 'golem') {
          ctx.fillText('[0#0]', en.x, en.y - 10);
          ctx.fillText('|===|', en.x, en.y);
          ctx.fillText('/_ _\\', en.x, en.y + 10);
        } else {
          ctx.fillText('/\\~/\\', en.x, en.y - 15);
          ctx.fillText('( 0_0 )', en.x, en.y - 4);
          ctx.fillText('/|###|\\', en.x, en.y + 7);
          ctx.fillText('|| ||', en.x, en.y + 18);
        }
        ctx.restore();
      }

      // Bullets
      for (const b of g.bullets) {
        ctx.save();
        const col = b.isEnemy ? '#f43f5e' : '#fb7185';
        ctx.shadowColor = col;
        ctx.shadowBlur = 10;
        ctx.fillStyle = col;
        ctx.font = 'bold 14px "JetBrains Mono", monospace';
        ctx.fillText(b.sym, b.x, b.y);
        ctx.restore();
      }

      // Cowboy Gunslinger Player
      const p = g.player;
      const facingLeft = g.mouse.x < p.x;
      if (p.invuln <= 0 || Math.floor(p.invuln * 14) % 2 === 0) {
        ctx.save();
        ctx.translate(p.x, p.y);
        if (facingLeft) ctx.scale(-1, 1);

        // Gold Cowboy Hat
        ctx.shadowColor = '#facc15';
        ctx.shadowBlur = 10;
        ctx.fillStyle = '#facc15';
        ctx.font = 'bold 12px "JetBrains Mono", monospace';
        ctx.fillText('_/^\\_', 0, -16);

        // Cyan Head & Body + Gun
        ctx.shadowColor = '#38bdf8';
        ctx.fillStyle = '#38bdf8';
        ctx.fillText('(o_o)', 0, -5);
        ctx.fillText('/#~>==', 3, 6);
        ctx.fillText('/ >', 0, 17);
        ctx.restore();
      }

      // Floating Damage Numbers
      for (const f of g.floats) {
        ctx.fillStyle = f.color;
        ctx.font = 'bold 12px "JetBrains Mono", monospace';
        ctx.fillText(f.text, f.x, f.y);
      }

      // Mouse Crosshair
      ctx.save();
      ctx.strokeStyle = '#fb7185';
      ctx.fillStyle = '#fb7185';
      ctx.font = 'bold 14px "JetBrains Mono", monospace';
      ctx.fillText('[+]', g.mouse.x, g.mouse.y);
      ctx.restore();
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const fmtTime = `${String(Math.floor(hud.time / 60)).padStart(2, '0')}:${String(hud.time % 60).padStart(2, '0')}`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', height: '100%' }}>
      {/* ASCII HUD Header */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '11.5px',
          background: 'rgba(13, 11, 20, 0.9)',
          border: '1px solid rgba(250, 204, 21, 0.4)',
          borderRadius: '6px',
          padding: '6px 8px',
          color: '#e6eff8',
          gap: '6px',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
          {Array.from({ length: hud.maxHp }).map((_, idx) => (
            <span
              key={idx}
              style={{
                fontSize: '18px',
                lineHeight: 1,
                color: idx < hud.hp ? '#ff3b6b' : 'rgba(255, 59, 107, 0.25)',
                textShadow: idx < hud.hp ? '0 0 8px rgba(255, 59, 107, 0.85)' : 'none',
              }}
            >
              {idx < hud.hp ? '♥' : '♡'}
            </span>
          ))}
        </span>
        <span style={{ color: '#38bdf8', fontWeight: 700 }}>LV {hud.level}</span>
        <span style={{ color: '#facc15', fontWeight: 700 }}>{fmtTime}</span>
        <span style={{ color: '#fb923c' }}>THREAT {hud.threat}</span>
        <span style={{ color: '#4ade80' }}>KILLS {hud.kills}</span>
        <div style={{ display: 'flex', gap: '5px' }}>
          <button
            onClick={() => setMusicOn((m) => !m)}
            title={musicOn ? 'Mute 8-bit Music' : 'Play 8-bit Music'}
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.25)',
              color: musicOn ? '#facc15' : '#94a3b8',
              borderRadius: '4px',
              padding: '2px 7px',
              fontSize: '11px',
              cursor: 'pointer',
            }}
          >
            {musicOn ? '♪ ON' : '♪ OFF'}
          </button>
          <button
            onClick={() => setAutoAim((v) => !v)}
            style={{
              background: autoAim ? 'rgba(74, 222, 128, 0.22)' : 'rgba(255,255,255,0.1)',
              border: autoAim ? '1px solid rgba(74, 222, 128, 0.5)' : '1px solid rgba(255,255,255,0.2)',
              color: autoAim ? '#4ade80' : '#cbd5e1',
              borderRadius: '4px',
              padding: '2px 7px',
              fontSize: '10.5px',
              cursor: 'pointer',
            }}
          >
            {autoAim ? 'Auto-Aim: ON' : 'Auto-Aim: OFF'}
          </button>
          <button
            onClick={() => setShowTouchControls((v) => !v)}
            style={{
              background: showTouchControls ? 'rgba(56, 189, 248, 0.22)' : 'rgba(255,255,255,0.1)',
              border: showTouchControls ? '1px solid rgba(56, 189, 248, 0.5)' : '1px solid rgba(255,255,255,0.2)',
              color: showTouchControls ? '#38bdf8' : '#cbd5e1',
              borderRadius: '4px',
              padding: '2px 7px',
              fontSize: '10.5px',
              cursor: 'pointer',
            }}
          >
            Touch Pad
          </button>
          <button
            onClick={() => setGameState((s) => (s === 'playing' ? 'paused' : s === 'paused' ? 'playing' : s))}
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.25)',
              color: '#4ade80',
              borderRadius: '4px',
              padding: '2px 7px',
              fontSize: '10.5px',
              cursor: 'pointer',
            }}
          >
            ESC:Menu
          </button>
        </div>
      </div>

      {/* Arena Canvas (locked 680:440 rectangle) */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          minHeight: '180px',
          borderRadius: '8px',
          overflow: 'hidden',
          border: '1px solid rgba(255,255,255,0.18)',
          background: '#0d0b14',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: '100%',
            aspectRatio: '680 / 440',
            maxHeight: '100%',
          }}
        >
          <canvas
            ref={canvasRef}
            width={680}
            height={440}
            onPointerMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              if (gameRef.current && rect.width > 0 && rect.height > 0) {
                gameRef.current.mouse.x = ((e.clientX - rect.left) / rect.width) * 680;
                gameRef.current.mouse.y = ((e.clientY - rect.top) / rect.height) * 440;
              }
            }}
            onPointerDown={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              if (gameRef.current && rect.width > 0 && rect.height > 0) {
                gameRef.current.mouse.x = ((e.clientX - rect.left) / rect.width) * 680;
                gameRef.current.mouse.y = ((e.clientY - rect.top) / rect.height) * 440;
                gameRef.current.mouse.down = true;
              }
            }}
            onPointerUp={() => {
              if (gameRef.current) gameRef.current.mouse.down = false;
            }}
            onPointerCancel={() => {
              if (gameRef.current) gameRef.current.mouse.down = false;
            }}
            onPointerLeave={() => {
              if (gameRef.current) gameRef.current.mouse.down = false;
            }}
            style={{ width: '100%', height: '100%', display: 'block', cursor: 'crosshair', background: '#0d0b14', touchAction: 'none' }}
          />
        </div>

        {/* Title Screen Overlay */}
        {gameState === 'title' && (
          <div style={overlayStyle}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#facc15', fontSize: '18px', fontWeight: 800, marginBottom: '10px', textShadow: '0 0 12px rgba(250,204,21,0.5)' }}>
              +=== BINARY SURVIVORS ===+
            </div>
            <pre
              style={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '14px',
                lineHeight: 1.15,
                textAlign: 'center',
                marginBottom: '14px',
                color: '#38bdf8',
                textShadow: '0 0 8px rgba(56,189,248,0.6)',
              }}
            >
              <span style={{ color: '#facc15' }}>{'  _/^\\_\n'}</span>
              {'  (o_o)\n /#~>==\n  / >'}
            </pre>
            <div
              style={{
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '12px',
                color: '#cbd5e1',
                background: 'rgba(18, 16, 30, 0.85)',
                border: '1px solid rgba(255,255,255,0.16)',
                borderRadius: '8px',
                padding: '10px 16px',
                marginBottom: '16px',
                lineHeight: 1.65,
                textAlign: 'left',
              }}
            >
              <div><strong style={{ color: '#4ade80' }}>Move</strong>    : WASD / Left Touch Stick</div>
              <div><strong style={{ color: '#fb7185' }}>Shoot</strong>   : Mouse / Right Stick / Auto-Aim</div>
              <div><strong style={{ color: '#38bdf8' }}>0 / 1</strong>   : Collect XP Bits to Upgrade</div>
              <div><strong style={{ color: '#facc15' }}>ESC</strong>     : Pause / Restart / Exit</div>
            </div>
            <button onClick={startGame} style={menuBtnStyle('#4ade80')}>
              [ PRESS TO START ]
            </button>
          </div>
        )}

        {/* Level Up Upgrade Overlay */}
        {gameState === 'levelup' && (
          <div style={overlayStyle}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', color: '#facc15', fontSize: '15px', fontWeight: 700, marginBottom: '12px' }}>
              +=== LEVEL UP! CHOOSE UPGRADE ===+
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {upgradeChoices.map((u) => (
                <button
                  key={u.id}
                  onClick={() => {
                    if (gameRef.current) u.apply(gameRef.current.player);
                    soundFx.playClick(760);
                    setGameState('playing');
                  }}
                  style={{
                    width: '175px',
                    background: 'rgba(18, 16, 30, 0.94)',
                    border: `1.5px solid ${u.color}`,
                    borderRadius: '8px',
                    padding: '12px',
                    color: '#fff',
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, color: u.color, fontSize: '12px', marginBottom: '6px' }}>
                    {u.title}
                  </div>
                  <div style={{ fontSize: '11.5px', color: '#cbd5e1' }}>{u.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Pause / Game Over Overlay */}
        {(gameState === 'paused' || gameState === 'gameover') && (
          <div style={overlayStyle}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', color: gameState === 'gameover' ? '#fb7185' : '#38bdf8', fontSize: '16px', fontWeight: 700, marginBottom: '12px' }}>
              {gameState === 'gameover' ? '+=== SYSTEM CRASHED (GAME OVER) ===+' : '+=== PAUSED ===+'}
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              {gameState === 'paused' && (
                <button onClick={() => setGameState('playing')} style={menuBtnStyle('#4ade80')}>
                  Resume
                </button>
              )}
              <button onClick={startGame} style={menuBtnStyle('#facc15')}>
                Restart
              </button>
              <button onClick={onExit} style={menuBtnStyle('#fb7185')}>
                Exit
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Dedicated Twin-Stick Touch Pad Below Arena */}
      {showTouchControls && gameState === 'playing' && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '4px 18px',
            flexShrink: 0,
          }}
        >
          {/* Left Move Joystick */}
          <div
            onPointerDown={(e) => {
              e.stopPropagation();
              e.currentTarget.setPointerCapture(e.pointerId);
              const rect = e.currentTarget.getBoundingClientRect();
              const cx = rect.left + rect.width / 2;
              const cy = rect.top + rect.height / 2;
              const maxR = rect.width / 2 - 14;
              const rawDx = e.clientX - cx;
              const rawDy = e.clientY - cy;
              const dist = Math.hypot(rawDx, rawDy);
              const clamped = dist > maxR ? maxR / dist : 1;
              const kx = rawDx * clamped;
              const ky = rawDy * clamped;
              moveStickRef.current = { active: true, pointerId: e.pointerId, dx: kx / maxR, dy: ky / maxR };
              setMoveKnob({ x: kx, y: ky });
            }}
            onPointerMove={(e) => {
              if (!moveStickRef.current.active || moveStickRef.current.pointerId !== e.pointerId) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const cx = rect.left + rect.width / 2;
              const cy = rect.top + rect.height / 2;
              const maxR = rect.width / 2 - 14;
              const rawDx = e.clientX - cx;
              const rawDy = e.clientY - cy;
              const dist = Math.hypot(rawDx, rawDy);
              const clamped = dist > maxR ? maxR / dist : 1;
              const kx = rawDx * clamped;
              const ky = rawDy * clamped;
              moveStickRef.current.dx = kx / maxR;
              moveStickRef.current.dy = ky / maxR;
              setMoveKnob({ x: kx, y: ky });
            }}
            onPointerUp={(e) => {
              if (moveStickRef.current.pointerId !== e.pointerId) return;
              moveStickRef.current = { active: false, pointerId: null, dx: 0, dy: 0 };
              setMoveKnob({ x: 0, y: 0 });
            }}
            onPointerCancel={() => {
              moveStickRef.current = { active: false, pointerId: null, dx: 0, dy: 0 };
              setMoveKnob({ x: 0, y: 0 });
            }}
            style={{
              position: 'relative',
              width: '92px',
              height: '92px',
              borderRadius: '50%',
              background: 'rgba(18, 26, 40, 0.72)',
              border: '1.5px solid rgba(74, 222, 128, 0.5)',
              touchAction: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'rgba(74, 222, 128, 0.55)',
                border: '1.5px solid #4ade80',
                transform: `translate(${moveKnob.x}px, ${moveKnob.y}px)`,
                pointerEvents: 'none',
              }}
            />
            <span style={{ position: 'absolute', bottom: '4px', fontSize: '9px', color: '#86efac', fontFamily: '"JetBrains Mono", monospace', pointerEvents: 'none' }}>
              MOVE
            </span>
          </div>

          {/* Right Aim & Fire Joystick */}
          <div
            onPointerDown={(e) => {
              e.stopPropagation();
              e.currentTarget.setPointerCapture(e.pointerId);
              const rect = e.currentTarget.getBoundingClientRect();
              const cx = rect.left + rect.width / 2;
              const cy = rect.top + rect.height / 2;
              const maxR = rect.width / 2 - 14;
              const rawDx = e.clientX - cx;
              const rawDy = e.clientY - cy;
              const dist = Math.hypot(rawDx, rawDy);
              const clamped = dist > maxR ? maxR / dist : 1;
              const kx = rawDx * clamped;
              const ky = rawDy * clamped;
              aimStickRef.current = { active: true, pointerId: e.pointerId, dx: kx / maxR, dy: ky / maxR };
              setAimKnob({ x: kx, y: ky });
            }}
            onPointerMove={(e) => {
              if (!aimStickRef.current.active || aimStickRef.current.pointerId !== e.pointerId) return;
              const rect = e.currentTarget.getBoundingClientRect();
              const cx = rect.left + rect.width / 2;
              const cy = rect.top + rect.height / 2;
              const maxR = rect.width / 2 - 14;
              const rawDx = e.clientX - cx;
              const rawDy = e.clientY - cy;
              const dist = Math.hypot(rawDx, rawDy);
              const clamped = dist > maxR ? maxR / dist : 1;
              const kx = rawDx * clamped;
              const ky = rawDy * clamped;
              aimStickRef.current.dx = kx / maxR;
              aimStickRef.current.dy = ky / maxR;
              setAimKnob({ x: kx, y: ky });
            }}
            onPointerUp={(e) => {
              if (aimStickRef.current.pointerId !== e.pointerId) return;
              aimStickRef.current = { active: false, pointerId: null, dx: 0, dy: 0 };
              setAimKnob({ x: 0, y: 0 });
            }}
            onPointerCancel={() => {
              aimStickRef.current = { active: false, pointerId: null, dx: 0, dy: 0 };
              setAimKnob({ x: 0, y: 0 });
            }}
            style={{
              position: 'relative',
              width: '92px',
              height: '92px',
              borderRadius: '50%',
              background: 'rgba(18, 26, 40, 0.72)',
              border: '1.5px solid rgba(251, 113, 133, 0.5)',
              touchAction: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'rgba(251, 113, 133, 0.55)',
                border: '1.5px solid #fb7185',
                transform: `translate(${aimKnob.x}px, ${aimKnob.y}px)`,
                pointerEvents: 'none',
              }}
            />
            <span style={{ position: 'absolute', bottom: '4px', fontSize: '9px', color: '#fda4af', fontFamily: '"JetBrains Mono", monospace', pointerEvents: 'none' }}>
              AIM
            </span>
          </div>
        </div>
      )}

      <div style={{ fontSize: '11px', fontFamily: '"JetBrains Mono", monospace', color: '#9eb2c6', textAlign: 'center' }}>
        {showTouchControls
          ? 'Left Stick: Move · Right Stick / Tap: Aim & Shoot · Auto-Aim supported'
          : 'WASD: Move · Mouse: Aim & Hold Click to Shoot · ESC: Pause / Exit'}
      </div>
    </div>
  );
}

const overlayStyle: React.CSSProperties = {
  position: 'absolute',
  inset: 0,
  background: 'rgba(8, 6, 14, 0.78)',
  backdropFilter: 'blur(4px)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '16px',
};

const menuBtnStyle = (color: string): React.CSSProperties => ({
  background: 'rgba(20, 18, 32, 0.9)',
  border: `1.5px solid ${color}`,
  color,
  borderRadius: '6px',
  padding: '7px 16px',
  fontFamily: '"JetBrains Mono", monospace',
  fontWeight: 700,
  fontSize: '12px',
  cursor: 'pointer',
});
