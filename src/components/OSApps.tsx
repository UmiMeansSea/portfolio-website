import { useEffect, useRef, useState } from 'react';
import {
  AppId,
  CAMERA_ALBUMS,
  CAMERA_ROLL_ITEMS,
  CameraAlbumId,
  CameraPhotoItem,
  CV_DATA,
  INITIAL_POEMS,
  PROJECTS_DATA,
  ProjectEntry,
  TRASH_ITEMS,
} from '../data/osData';
import { WallpaperConfig, WallpaperMode, WallpaperPosition } from './DesktopScene3D';
import { ClapperboardIcon } from './ClapperboardIcon';
import { soundFx } from '../utils/soundFx';

export function ReadmeApp({ onOpenApp }: { onOpenApp: (id: AppId) => void }) {
  const [checkedTodos, setCheckedTodos] = useState<Record<string, boolean>>({});

  const toggleTodo = (id: string) => {
    soundFx.playClick(600);
    setCheckedTodos((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const thingsToDo: { id: string; label: string; app: AppId }[] = [
    { id: 'todo-cv', label: 'Check out my latest CV & Zenodo papers', app: 'cv' },
    { id: 'todo-projects', label: 'Inspect my GitHub projects & live demos', app: 'projects' },
    { id: 'todo-eco', label: 'Drag the EcoAware pruning & QAT trade-off curve', app: 'ecoaware' },
    { id: 'todo-bmo', label: 'Chat in French with BMO offline tutor', app: 'bmo' },
    { id: 'todo-game', label: 'Survive waves in BINARY_SURVIVORS.exe', app: 'survivors' },
  ];

  return (
    <div
      style={{
        borderRadius: '10px',
        overflow: 'hidden',
        border: '1px solid rgba(255,255,255,0.16)',
        boxShadow: '0 10px 28px rgba(0,0,0,0.32)',
        color: '#1b1d21',
        background: '#fbf7f2',
      }}
    >
      {/* Top Editorial Nav */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 18px',
          borderBottom: '1px solid rgba(27, 29, 33, 0.08)',
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '10.5px',
          color: '#3a3d42',
          gap: '8px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', gap: '12px' }}>
          {(
            [
              ['cv', 'cv'],
              ['projects', 'projects'],
              ['frugal', 'research'],
            ] as [AppId, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              onClick={() => {
                soundFx.playClick(560);
                onOpenApp(id);
              }}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                fontFamily: 'inherit',
                fontSize: 'inherit',
                color: '#2b2d31',
                cursor: 'pointer',
                textDecoration: 'underline',
                textUnderlineOffset: '3px',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div style={{ fontFamily: '"DM Sans", sans-serif', fontWeight: 800, fontSize: '14px', letterSpacing: '-0.3px', color: '#18181b' }}>
          Umi<span style={{ color: '#e89ec4' }}>_OS</span>
        </div>

        <button
          onClick={() => {
            soundFx.playClick(560);
            onOpenApp('browser');
          }}
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            fontFamily: 'inherit',
            fontSize: 'inherit',
            color: '#2b2d31',
            cursor: 'pointer',
            textDecoration: 'underline',
            textUnderlineOffset: '3px',
          }}
        >
          demos
        </button>
      </div>

      {/* Cream Hero Section */}
      <div
        style={{
          padding: '22px 20px 24px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))',
          gap: '20px',
          alignItems: 'center',
        }}
      >
        {/* Portrait + Hello Sticker */}
        <div style={{ position: 'relative', maxWidth: '195px', margin: '0 auto', width: '100%' }}>
          <img
            src="/assets/aniket-portrait.jpg"
            alt="Aniket Karjee"
            style={{
              width: '100%',
              aspectRatio: '4 / 4.6',
              objectFit: 'cover',
              objectPosition: 'center top',
              borderRadius: '4px',
              display: 'block',
              boxShadow: '0 8px 20px rgba(24, 24, 27, 0.14)',
            }}
          />
          {/* Circular "HELLO AND WELCOME" Sticker */}
          <svg
            width="64"
            height="64"
            viewBox="0 0 100 100"
            style={{
              position: 'absolute',
              top: '-14px',
              right: '-14px',
              filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.16))',
              transform: 'rotate(10deg)',
            }}
          >
            <circle cx="50" cy="50" r="46" fill="#f5b8da" />
            <defs>
              <path id="helloArcTop" d="M 18,50 A 32,32 0 1,1 82,50" />
              <path id="helloArcBot" d="M 16,52 A 34,34 0 0,0 84,52" />
            </defs>
            <text fill="#1d2b24" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
              <textPath href="#helloArcTop" startOffset="50%" textAnchor="middle">
                HELLO AND
              </textPath>
            </text>
            <text fill="#1d2b24" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">
              <textPath href="#helloArcBot" startOffset="50%" textAnchor="middle">
                WELCOME
              </textPath>
            </text>
            <path
              d="M50 63 C50 63 34 52 34 42 C34 36.5 38.5 33 43 33 C46.5 33 49 35 50 37.5 C51 35 53.5 33 57 33 C61.5 33 66 36.5 66 42 C66 52 50 63 50 63 Z"
              fill="#1b4332"
            />
          </svg>
        </div>

        {/* Bio Copy */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
          <h2
            style={{
              fontFamily: '"Playfair Display", Georgia, serif',
              fontSize: '24px',
              fontWeight: 700,
              color: '#18181b',
              margin: 0,
              lineHeight: 1.15,
            }}
          >
            I&apos;m Aniket
          </h2>
          <p
            style={{
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: '11.5px',
              fontWeight: 700,
              color: '#18181b',
              lineHeight: 1.5,
              margin: 0,
            }}
          >
            CS undergrad at KIIT bridging full-stack engineering with Frugal AI.
          </p>
          <p
            style={{
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: '10.8px',
              color: '#4b4e54',
              lineHeight: 1.55,
              margin: 0,
            }}
          >
            Focused on hardware-aware Deep Learning, model compression, and digital sobriety (<em>sobriété numérique</em>)—taking neural networks from training to lightweight production.
          </p>
          <p
            style={{
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: '10.8px',
              color: '#4b4e54',
              lineHeight: 1.55,
              margin: 0,
            }}
          >
            I also build interactive web systems—from React Flow org maps and SaaS portals to offline French tutors.
          </p>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginTop: '2px' }}>
            <button
              onClick={() => {
                soundFx.playClick(600);
                onOpenApp('projects');
              }}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '11px',
                fontWeight: 700,
                color: '#18181b',
                textDecoration: 'underline',
                textUnderlineOffset: '3px',
                cursor: 'pointer',
              }}
            >
              explore my projects
            </button>
            <button
              onClick={() => {
                soundFx.playClick(600);
                onOpenApp('cv');
              }}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '11px',
                fontWeight: 700,
                color: '#18181b',
                textDecoration: 'underline',
                textUnderlineOffset: '3px',
                cursor: 'pointer',
              }}
            >
              open latest cv
            </button>
          </div>
        </div>
      </div>

      {/* Warm Yellow "some things I do outside of work" Section */}
      <div
        style={{
          background: '#fdf497',
          padding: '22px 18px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: '"DM Sans", sans-serif',
            fontWeight: 800,
            fontSize: '16px',
            color: '#18181b',
            marginBottom: '18px',
            letterSpacing: '-0.2px',
          }}
        >
          some things I do outside of work
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))',
            gap: '16px',
            alignItems: 'start',
          }}
        >
          {/* Item 1: Bass & Band */}
          <button
            onClick={() => {
              soundFx.playClick(580);
              onOpenApp('bass');
            }}
            style={{
              background: 'none',
              border: 'none',
              padding: '4px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
              color: '#18181b',
            }}
          >
            <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
              <path d="M32 6 L37 11 L24 24 L19 19 Z" fill="#e07a5f" stroke="#18181b" strokeWidth="2.2" strokeLinejoin="round" />
              <path d="M12 24 C8 28 8 36 14 40 C20 44 27 40 27 33 C27 29 24 26 21 24 C18 22 14 22 12 24 Z" fill="#2a9d8f" stroke="#18181b" strokeWidth="2.2" />
              <line x1="15" y1="33" x2="35" y2="9" stroke="#18181b" strokeWidth="1.8" />
              <circle cx="15" cy="34" r="2.2" fill="#18181b" />
            </svg>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, fontSize: '11.5px' }}>
              bass &amp; band
            </div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '10px', lineHeight: 1.5, color: '#3b3c36' }}>
              4-string bassist for Mercury in Retrograde &amp; 3x KIIT winner. Always chasing tight grooves.
            </div>
          </button>

          {/* Item 2: Club Lumière */}
          <button
            onClick={() => {
              soundFx.playClick(580);
              onOpenApp('french');
            }}
            style={{
              background: 'none',
              border: 'none',
              padding: '4px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
              color: '#18181b',
            }}
          >
            <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
              <path d="M11 21 H32 V33 C32 37.5 28 41 21.5 41 C15 41 11 37.5 11 33 Z" fill="#e05a2b" stroke="#18181b" strokeWidth="2.2" strokeLinejoin="round" />
              <path d="M32 24 H36 C38.5 24 40 26 40 28.5 C40 31 38.5 33 36 33 H32" stroke="#18181b" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M17 15 Q16 11 18 9 M22 15 Q21 11 23 9 M27 15 Q26 11 28 9" stroke="#18181b" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, fontSize: '11.5px' }}>
              club lumière &amp; french
            </div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '10px', lineHeight: 1.5, color: '#3b3c36' }}>
              VP of KIIT French Club—hosting Francophone nights, debates, and building offline French tutors.
            </div>
          </button>

          {/* Item 3: Videos & Poems */}
          <button
            onClick={() => {
              soundFx.playClick(580);
              onOpenApp('camcorder');
            }}
            style={{
              background: 'none',
              border: 'none',
              padding: '4px',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
              color: '#18181b',
            }}
          >
            <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
              <rect x="8" y="18" width="32" height="21" rx="3" fill="#b497d6" stroke="#18181b" strokeWidth="2.2" />
              <path d="M8 18 L11 10 L38 14 L36 18" fill="#f8fafc" stroke="#18181b" strokeWidth="2.2" strokeLinejoin="round" />
              <line x1="17" y1="11" x2="15" y2="18" stroke="#18181b" strokeWidth="2.2" />
              <line x1="27" y1="12.5" x2="25" y2="18" stroke="#18181b" strokeWidth="2.2" />
              <polygon points="21,24 21,34 30,29" fill="#18181b" />
            </svg>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, fontSize: '11.5px' }}>
              videos &amp; poems
            </div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '10px', lineHeight: 1.5, color: '#3b3c36' }}>
              Shooting camcorder tapes, cutting music video edits, and jotting late-night poems.
            </div>
          </button>
        </div>
      </div>

      {/* Interactive "Things to Do" Checklist */}
      <div
        style={{
          background: '#f5efe6',
          borderTop: '1px solid rgba(27, 29, 33, 0.1)',
          padding: '14px 20px',
        }}
      >
        <div
          style={{
            fontFamily: '"JetBrains Mono", monospace',
            fontWeight: 700,
            fontSize: '11px',
            color: '#18181b',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            marginBottom: '8px',
          }}
        >
          Things to do in Umi_OS
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          {thingsToDo.map((item) => {
            const done = !!checkedTodos[item.id];
            return (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: '11px',
                }}
              >
                <button
                  onClick={() => toggleTodo(item.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '7px',
                    cursor: 'pointer',
                    color: done ? '#7a7d85' : '#18181b',
                    textDecoration: done ? 'line-through' : 'none',
                    textAlign: 'left',
                    fontFamily: 'inherit',
                    fontSize: 'inherit',
                  }}
                >
                  <span
                    style={{
                      width: '13px',
                      height: '13px',
                      borderRadius: '3px',
                      border: '1.5px solid #18181b',
                      background: done ? '#18181b' : 'transparent',
                      color: '#fff',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '9px',
                      flexShrink: 0,
                    }}
                  >
                    {done ? '✓' : ''}
                  </span>
                  {item.label}
                </button>
                <button
                  onClick={() => {
                    soundFx.playClick(620);
                    onOpenApp(item.app);
                  }}
                  style={{
                    background: '#18181b',
                    color: '#fbf7f2',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '2px 8px',
                    fontSize: '10px',
                    fontFamily: 'inherit',
                    fontWeight: 600,
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  Open →
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function CVApp() {
  return (
    <div
      style={{
        background: '#ffffff',
        color: '#171717',
        padding: '24px 28px',
        borderRadius: '6px',
        fontFamily: '"EB Garamond", Georgia, serif',
        lineHeight: 1.32,
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '14px', marginBottom: '10px' }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700 }}>{CV_DATA.name}</h1>
          <div style={{ fontSize: '11.5px', fontStyle: 'italic', marginBottom: '3px' }}>{CV_DATA.tagline}</div>
          <div style={{ fontSize: '11px' }}>{CV_DATA.location}</div>
          <div style={{ fontSize: '11px' }}>
            {CV_DATA.phone} |{' '}
            <a href={`mailto:${CV_DATA.email}`} style={{ color: '#1b4f9c' }}>
              {CV_DATA.email}
            </a>
          </div>
          <div style={{ fontSize: '11px' }}>
            <a href={`https://${CV_DATA.linkedin}`} target="_blank" rel="noreferrer" style={{ color: '#1b4f9c' }}>
              {CV_DATA.linkedin}
            </a>{' '}
            |{' '}
            <a href={`https://${CV_DATA.github}`} target="_blank" rel="noreferrer" style={{ color: '#1b4f9c' }}>
              {CV_DATA.github}
            </a>
          </div>
        </div>
      </div>

      <CVSection title="PROFILE" />
      <p style={{ fontSize: '11.5px', marginBottom: '8px' }}>{CV_DATA.profile}</p>

      <CVSection title="INDEPENDENT RESEARCH & OPEN-SOURCE" />
      {CV_DATA.research.map((r) => (
        <div key={r.doi} style={{ fontSize: '11.2px', marginBottom: '3px' }}>
          {r.citation}{' '}
          <a href={r.url} target="_blank" rel="noreferrer" style={{ color: '#1b4f9c' }}>
            {r.doi}
          </a>
        </div>
      ))}

      <CVSection title="EDUCATION" />
      {CV_DATA.education.map((e) => (
        <div key={e.school} style={{ fontSize: '11.2px', marginBottom: '4px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
            <span>{e.school}</span>
            <span style={{ fontWeight: 400 }}>{e.period}</span>
          </div>
          {e.detail && <div>{e.detail}</div>}
        </div>
      ))}

      <CVSection title="TECHNICAL SKILLS" />
      {CV_DATA.skills.map((s) => (
        <div key={s.group} style={{ fontSize: '11.2px', marginBottom: '2px' }}>
          <strong>{s.group}:</strong> {s.items}
        </div>
      ))}

      <CVSection title="INTERNSHIPS" />
      {CV_DATA.internships.map((i) => (
        <div key={i.role} style={{ fontSize: '11.2px', marginBottom: '5px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
            <span>{i.role}</span>
            <span style={{ fontWeight: 400 }}>{i.period}</span>
          </div>
          <ul style={{ paddingLeft: '16px', marginTop: '2px' }}>
            {i.bullets.map((b, idx) => (
              <li key={idx}>{b}</li>
            ))}
          </ul>
        </div>
      ))}

      <CVSection title="LEADERSHIP & HOBBIES" />
      <div style={{ fontSize: '11.2px', marginBottom: '3px' }}>
        <strong>{CV_DATA.leadership.role}</strong> ({CV_DATA.leadership.period}) — {CV_DATA.leadership.detail}
      </div>
      <div style={{ fontSize: '11.2px' }}>
        <strong>Hobbies:</strong> {CV_DATA.hobbies}
      </div>
    </div>
  );
}

function CVSection({ title }: { title: string }) {
  return (
    <div
      style={{
        fontSize: '11px',
        fontWeight: 700,
        borderBottom: '1px solid #222',
        marginTop: '8px',
        marginBottom: '4px',
        paddingBottom: '1px',
      }}
    >
      {title}
    </div>
  );
}

export function FrugalAILabApp() {
  const [pruning, setPruning] = useState(70);
  const [quant, setQuant] = useState<'FP32' | 'INT8'>('INT8');

  const sizeKB = Math.round(2085.93 * (1 - pruning * 0.0046) * (quant === 'INT8' ? 0.395 : 1) * 100) / 100;
  const accuracy = (76.15 - (pruning / 100) * 0.55 - (quant === 'INT8' ? 0.28 : 0)).toFixed(2);
  const co2 = (12.006 * (0.4 + (100 - pruning) * 0.0085)).toFixed(3);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '13px' }}>
      <div style={{ background: 'rgba(129, 178, 154, 0.1)', border: '1px solid rgba(129, 178, 154, 0.3)', borderRadius: '8px', padding: '14px' }}>
        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', color: '#81b29a', marginBottom: '4px' }}>
          PROJECT 01 // PY-TORCH + CODECARBON
        </div>
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#fff', marginBottom: '8px' }}>
          Eco-Aware CIFAR-10 Classifier (Pruning + Mixed-Precision QAT)
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '12px' }}>
          <MetricBox label="Model Size" value={`${sizeKB} KB`} sub="Baseline: 2085.93 KB" />
          <MetricBox label="Test Accuracy" value={`${accuracy}%`} sub="Within 0.67% margin" />
          <MetricBox label="CO2e Budget" value={`${co2} g`} sub="Tracked via CodeCarbon" />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <label style={{ fontSize: '12px', color: '#c8d6e5', flex: 1 }}>
            Magnitude Pruning: <strong>{pruning}%</strong>
            <input
              type="range"
              min={0}
              max={85}
              value={pruning}
              onChange={(e) => setPruning(Number(e.target.value))}
              style={{ width: '100%', accentColor: '#81b29a', marginTop: '4px' }}
            />
          </label>
          <button
            onClick={() => {
              soundFx.playClick(620);
              setQuant((q) => (q === 'INT8' ? 'FP32' : 'INT8'));
            }}
            style={{
              background: quant === 'INT8' ? '#81b29a' : '#354656',
              color: quant === 'INT8' ? '#0d1512' : '#e8eef4',
              border: 'none',
              borderRadius: '6px',
              padding: '7px 12px',
              fontSize: '12px',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            Precision: {quant}
          </button>
        </div>
      </div>

      <div style={{ background: 'rgba(126, 200, 227, 0.08)', border: '1px solid rgba(126, 200, 227, 0.25)', borderRadius: '8px', padding: '14px' }}>
        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', color: '#7ec8e3', marginBottom: '4px' }}>
          PROJECT 02 // EDGE VOICE-TO-VOICE AGENT
        </div>
        <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#fff', marginBottom: '6px' }}>
          BMO: Offline French Language Tutor (&lt;4 GB RAM, CPU-only)
        </h3>
        <p style={{ fontSize: '12.5px', color: '#b8c8d8', lineHeight: 1.5, marginBottom: '10px' }}>
          French-locked Whisper + quantized llama.cpp + async ONNX TTS. Engineered a compressed AUX/COD/ACCORD grammar
          engine and 3-tier adaptive scaffolding (0.70x hesitation recovery).
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
          <MetricBox label="Energy / Turn" value="0.0305 Wh" sub="Sovereign Utility" />
          <MetricBox label="TTFT (3.4B)" value="0.179 s" sub="S = 352.5" />
          <MetricBox label="F0.5 (7.6B)" value="0.909" sub="Zero cloud calls" />
        </div>
      </div>
    </div>
  );
}

function MetricBox({ label, value, sub }: { label: string; value: string; sub: string }) {
  return (
    <div style={{ background: 'rgba(10, 15, 22, 0.7)', padding: '9px 10px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.07)' }}>
      <div style={{ fontSize: '10.5px', color: '#8ba0b5', textTransform: 'uppercase' }}>{label}</div>
      <div style={{ fontSize: '16px', fontWeight: 700, color: '#fff', fontFamily: '"JetBrains Mono", monospace' }}>{value}</div>
      <div style={{ fontSize: '10.5px', color: '#7b92a8' }}>{sub}</div>
    </div>
  );
}

function OrgMapMiniSandbox() {
  const initialNodes = [
    { id: 'lead', label: 'Aniket · Lead', role: 'Architect', x: 165, y: 16, color: '#f2cc8f' },
    { id: 'fe', label: 'React Flow UI', role: 'Frontend', x: 34, y: 108, color: '#7ec8e3' },
    { id: 'be', label: 'Express + JWT', role: 'Backend', x: 175, y: 118, color: '#81b29a' },
    { id: 'db', label: 'MongoDB Bulk', role: 'Storage', x: 315, y: 108, color: '#e5989b' },
  ];
  const [nodes, setNodes] = useState(initialNodes);
  const boxRef = useRef<HTMLDivElement>(null);

  const startDrag = (id: string, e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const startX = e.clientX;
    const startY = e.clientY;
    const node = nodes.find((n) => n.id === id);
    if (!node) return;
    const origX = node.x;
    const origY = node.y;

    const onMove = (ev: PointerEvent) => {
      const box = boxRef.current?.getBoundingClientRect();
      const maxX = (box?.width ?? 440) - 114;
      const maxY = (box?.height ?? 185) - 46;
      const nx = Math.max(8, Math.min(maxX, origX + (ev.clientX - startX)));
      const ny = Math.max(8, Math.min(maxY, origY + (ev.clientY - startY)));
      setNodes((prev) => prev.map((n) => (n.id === id ? { ...n, x: nx, y: ny } : n)));
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const lead = nodes[0];

  return (
    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(242, 204, 143, 0.25)', borderRadius: '8px', padding: '10px 12px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
        <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#f2cc8f', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Interactive OrgMap Sandbox (Drag Nodes)
        </div>
        <button
          onClick={() => setNodes(initialNodes)}
          style={{
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.14)',
            color: '#d8e3ee',
            borderRadius: '4px',
            padding: '2px 8px',
            fontSize: '10.5px',
            cursor: 'pointer',
          }}
        >
          Auto-Align
        </button>
      </div>
      <div
        ref={boxRef}
        style={{
          position: 'relative',
          height: '185px',
          background: 'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px) 0 0 / 16px 16px, #0a1017',
          borderRadius: '6px',
          border: '1px solid rgba(255,255,255,0.08)',
          overflow: 'hidden',
        }}
      >
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
          {nodes.slice(1).map((child) => (
            <line
              key={child.id}
              x1={lead.x + 54}
              y1={lead.y + 38}
              x2={child.x + 54}
              y2={child.y + 4}
              stroke="rgba(242, 204, 143, 0.45)"
              strokeWidth="1.6"
              strokeDasharray="4 3"
            />
          ))}
        </svg>
        {nodes.map((node) => (
          <div
            key={node.id}
            onPointerDown={(e) => startDrag(node.id, e)}
            style={{
              position: 'absolute',
              left: node.x,
              top: node.y,
              width: '108px',
              padding: '6px 8px',
              borderRadius: '7px',
              background: 'rgba(17, 25, 36, 0.92)',
              border: `1.5px solid ${node.color}`,
              cursor: 'grab',
              userSelect: 'none',
              boxShadow: '0 6px 14px rgba(0,0,0,0.4)',
            }}
          >
            <div style={{ fontSize: '11px', fontWeight: 700, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {node.label}
            </div>
            <div style={{ fontSize: '9.5px', color: node.color, fontFamily: '"JetBrains Mono", monospace' }}>
              {node.role}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectDetailView({
  project,
  onBack,
  onOpenInBrowser,
}: {
  project: ProjectEntry;
  onBack: () => void;
  onOpenInBrowser?: (projectId: string) => void;
}) {
  const [activeShot, setActiveShot] = useState(0);
  const [failedShots, setFailedShots] = useState<Record<number, boolean>>({});
  const currentShot = project.screenshots[activeShot];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '13px', color: '#d8e3ee' }}>
      {/* Top Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
        <button
          onClick={() => {
            soundFx.playClick(520);
            onBack();
          }}
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.14)',
            color: '#e6edf6',
            borderRadius: '6px',
            padding: '5px 10px',
            fontSize: '12px',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          ← Back to Projects_&_Work
        </button>
        <span
          style={{
            fontFamily: '"JetBrains Mono", monospace',
            fontSize: '11px',
            color: project.accent,
            background: `${project.accent}18`,
            border: `1px solid ${project.accent}44`,
            padding: '3px 9px',
            borderRadius: '999px',
          }}
        >
          {project.category}
        </span>
      </div>

      {/* Hero Header + Links */}
      <div
        style={{
          background: `linear-gradient(135deg, ${project.accent}14 0%, rgba(255,255,255,0.03) 100%)`,
          border: `1px solid ${project.accent}38`,
          borderRadius: '10px',
          padding: '14px',
        }}
      >
        <div style={{ fontSize: '18px', fontWeight: 700, color: '#fff', marginBottom: '2px' }}>
          {project.name}
        </div>
        <div style={{ fontSize: '12px', color: project.accent, fontWeight: 500, marginBottom: '10px' }}>
          {project.subtitle}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => soundFx.playClick(620)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#1f2937',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#fff',
              padding: '6px 12px',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            GitHub Repository ↗
          </a>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => soundFx.playClick(660)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: `${project.accent}24`,
                border: `1px solid ${project.accent}66`,
                color: project.accent,
                padding: '6px 12px',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Live Project ↗
            </a>
          ) : (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.1)',
                color: '#8da2b8',
                padding: '6px 10px',
                borderRadius: '6px',
                fontSize: '11.5px',
              }}
            >
              Repo / Local Deployment
            </span>
          )}
        </div>
      </div>

      {/* Screenshots */}
      <div>
        <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#8fa4ba', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '6px' }}>
          Screenshots
        </div>
        {project.screenshots.length > 0 && currentShot && !failedShots[activeShot] ? (
          <div style={{ background: '#0e141b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', overflow: 'hidden' }}>
            <div
              onClick={() => {
                soundFx.playClick(640);
                onOpenInBrowser?.(project.id);
              }}
              title="Click to open in Browser — Project Demos"
              style={{ cursor: onOpenInBrowser ? 'pointer' : 'default', position: 'relative' }}
            >
              <img
                src={currentShot.src}
                alt={currentShot.caption}
                onError={() => setFailedShots((prev) => ({ ...prev, [activeShot]: true }))}
                style={{ width: '100%', maxHeight: '220px', objectFit: 'contain', display: 'block', background: '#0b1016' }}
              />
              {onOpenInBrowser && (
                <div
                  style={{
                    position: 'absolute',
                    right: '8px',
                    bottom: '8px',
                    background: 'rgba(12, 20, 32, 0.85)',
                    border: '1px solid rgba(255,255,255,0.22)',
                    color: '#e6edf6',
                    fontSize: '10.5px',
                    padding: '3px 8px',
                    borderRadius: '999px',
                    pointerEvents: 'none',
                  }}
                >
                  Click image to open in Browser — Project Demos ↗
                </div>
              )}
            </div>
            <div
              style={{
                padding: '6px 10px',
                fontSize: '11.5px',
                color: '#9db1c5',
                borderTop: '1px solid rgba(255,255,255,0.08)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <span>{currentShot.caption}</span>
              {project.screenshots.length > 1 && (
                <div style={{ display: 'flex', gap: '4px' }}>
                  {project.screenshots.map((shot, idx) => (
                    <button
                      key={shot.src}
                      onClick={() => setActiveShot(idx)}
                      style={{
                        background: idx === activeShot ? project.accent : 'rgba(255,255,255,0.08)',
                        color: idx === activeShot ? '#10161d' : '#cbd8e6',
                        border: 'none',
                        borderRadius: '4px',
                        padding: '2px 7px',
                        fontSize: '11px',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px dashed rgba(255,255,255,0.16)',
              borderRadius: '8px',
              padding: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              flexWrap: 'wrap',
            }}
          >
            <div style={{ fontSize: '12px', color: '#9ab0c4' }}>
              No static screenshot bundled in repo — preview the live deployed interface directly.
            </div>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: project.accent,
                  fontSize: '12px',
                  fontWeight: 600,
                  textDecoration: 'none',
                  border: `1px solid ${project.accent}55`,
                  padding: '4px 10px',
                  borderRadius: '5px',
                }}
              >
                Open Live Preview ↗
              </a>
            )}
          </div>
        )}
      </div>

      {/* Interactive OrgMap Sandbox for SAMS */}
      {project.id === 'sams' && <OrgMapMiniSandbox />}

      {/* What it is & About */}
      <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '12px' }}>
        <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#8fa4ba', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '6px' }}>
          What It Is &amp; About
        </div>
        <p style={{ color: '#cdd9e5', lineHeight: 1.55, marginBottom: '10px', fontSize: '12.5px' }}>
          {project.about}
        </p>
        <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '4px', color: '#b4c5d6', fontSize: '12px' }}>
          {project.features.map((feat) => (
            <li key={feat}>{feat}</li>
          ))}
        </ul>
      </div>

      {/* Requirements & Stack */}
      <div className="os-grid-2">
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '12px' }}>
          <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#8fa4ba', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
            Requirements
          </div>
          <ul style={{ margin: 0, paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '5px', color: '#b9cadb', fontSize: '12px' }}>
            {project.requirements.map((req) => (
              <li key={req}>{req}</li>
            ))}
          </ul>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '8px', padding: '12px' }}>
          <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#8fa4ba', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
            What Was Used
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {project.stack.map((grp) => (
              <div key={grp.layer}>
                <div style={{ fontSize: '11px', color: project.accent, fontWeight: 600, marginBottom: '4px' }}>
                  {grp.layer}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                  {grp.items.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        fontSize: '11px',
                        color: '#dce6f2',
                        background: 'rgba(255,255,255,0.07)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        borderRadius: '4px',
                        padding: '2px 6px',
                        fontFamily: '"JetBrains Mono", monospace',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectsApp({
  movedItems = [],
  onOpenItem,
  onMoveToDesktop,
  onOpenInBrowser,
  renderIcon,
}: {
  movedItems?: FolderItemEntry[];
  onOpenItem?: (id: string) => void;
  onMoveToDesktop?: (id: string) => void;
  onOpenInBrowser?: (projectId: string) => void;
  renderIcon?: (kind: string, thumb?: string) => React.ReactNode;
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = PROJECTS_DATA.find((p) => p.id === selectedId) ?? null;

  if (selected) {
    return (
      <ProjectDetailView
        project={selected}
        onBack={() => setSelectedId(null)}
        onOpenInBrowser={onOpenInBrowser}
      />
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          paddingBottom: '8px',
          gap: '8px',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <div style={{ fontWeight: 700, color: '#fff', fontSize: '14px' }}>Projects_&_Work</div>
          <div style={{ fontSize: '11.5px', color: '#8fa4ba' }}>
            Click any project to inspect overview, live &amp; GitHub links, screenshots, requirements, and stack
          </div>
        </div>
        <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', color: '#9ab0c4' }}>
          {PROJECTS_DATA.length + movedItems.length} items
        </span>
      </div>

      {movedItems.length > 0 && onOpenItem && onMoveToDesktop && (
        <FolderMovedItemsSection
          items={movedItems}
          onOpenItem={onOpenItem}
          onMoveToDesktop={onMoveToDesktop}
          renderIcon={renderIcon}
        />
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {PROJECTS_DATA.map((proj) => {
          const thumb = proj.screenshots[0]?.src;
          const allTech = proj.stack.flatMap((s) => s.items).slice(0, 5);
          return (
            <button
              key={proj.id}
              onClick={() => {
                soundFx.playClick(640);
                setSelectedId(proj.id);
              }}
              style={{
                textAlign: 'left',
                width: '100%',
                background: 'rgba(255,255,255,0.035)',
                border: `1px solid ${proj.accent}33`,
                borderRadius: '10px',
                padding: '10px 12px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                color: '#e6edf6',
                transition: 'background 0.15s ease, border-color 0.15s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `${proj.accent}12`;
                e.currentTarget.style.borderColor = `${proj.accent}77`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.035)';
                e.currentTarget.style.borderColor = `${proj.accent}33`;
              }}
            >
              {/* Thumbnail */}
              <div
                onClick={(e) => {
                  if (!onOpenInBrowser) return;
                  e.stopPropagation();
                  soundFx.playClick(660);
                  onOpenInBrowser(proj.id);
                }}
                title={onOpenInBrowser ? 'Open in Browser — Project Demos' : undefined}
                style={{
                  width: '84px',
                  height: '62px',
                  flexShrink: 0,
                  borderRadius: '7px',
                  overflow: 'hidden',
                  background: '#0e141b',
                  border: `1px solid ${proj.accent}44`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {thumb ? (
                  <img
                    src={thumb}
                    alt={proj.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : (
                  <span
                    style={{
                      fontFamily: '"JetBrains Mono", monospace',
                      fontWeight: 700,
                      fontSize: '14px',
                      color: proj.accent,
                    }}
                  >
                    {proj.name.slice(0, 2).toUpperCase()}
                  </span>
                )}
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '2px' }}>
                  <span style={{ fontWeight: 700, fontSize: '14px', color: '#fff' }}>{proj.name}</span>
                  <span
                    style={{
                      fontSize: '10.5px',
                      fontFamily: '"JetBrains Mono", monospace',
                      color: proj.accent,
                      background: `${proj.accent}18`,
                      padding: '1px 7px',
                      borderRadius: '999px',
                    }}
                  >
                    {proj.category}
                  </span>
                  {proj.liveUrl && (
                    <span
                      style={{
                        fontSize: '10px',
                        color: '#8ce99a',
                        background: 'rgba(140, 233, 154, 0.12)',
                        padding: '1px 6px',
                        borderRadius: '999px',
                      }}
                    >
                      Live
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '12px', color: '#adc0d4', marginBottom: '6px', lineHeight: 1.4 }}>
                  {proj.tagline}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                  {allTech.map((t) => (
                    <span
                      key={t}
                      style={{
                        fontSize: '10.5px',
                        color: '#c9d7e6',
                        background: 'rgba(255,255,255,0.06)',
                        borderRadius: '4px',
                        padding: '1px 6px',
                        fontFamily: '"JetBrains Mono", monospace',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ fontSize: '14px', color: proj.accent, fontWeight: 700, flexShrink: 0 }}>
                →
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function PoemsApp() {
  const [text, setText] = useState(() => localStorage.getItem('aniket_poems') ?? INITIAL_POEMS);
  const [saved, setSaved] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11.5px', color: '#9cb0c4' }}>
        <span>Notepad — editable (saved in browser)</span>
        <button
          onClick={() => {
            localStorage.setItem('aniket_poems', text);
            soundFx.playClick(640);
            setSaved(true);
            setTimeout(() => setSaved(false), 1600);
          }}
          style={{
            background: '#2a3a4a',
            color: '#e8eef4',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '5px',
            padding: '4px 10px',
            fontSize: '11.5px',
            cursor: 'pointer',
          }}
        >
          {saved ? 'Saved!' : 'Save Notes'}
        </button>
      </div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{
          flex: 1,
          minHeight: '280px',
          background: 'rgba(8, 12, 18, 0.75)',
          color: '#e5edf5',
          border: '1px solid rgba(170, 190, 210, 0.16)',
          borderRadius: '6px',
          padding: '12px',
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '12.5px',
          lineHeight: 1.6,
          resize: 'none',
          outline: 'none',
        }}
      />
    </div>
  );
}

const CAMERA_USER_PHOTOS_KEY = 'aniket_os_camera_user_photos_v1';

function loadCameraUserPhotos(): CameraPhotoItem[] {
  try {
    const raw = localStorage.getItem(CAMERA_USER_PHOTOS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((p) =>
      (p.albumId === 'edits' || p.albumId === 'mvs' ? { ...p, albumId: 'edits-mvs' } : p)
    );
  } catch {
    return [];
  }
}

export function PhotosApp({
  initialAlbumId = null,
  initialPhotoIndex = null,
}: {
  initialAlbumId?: CameraAlbumId | 'all' | null;
  initialPhotoIndex?: number | null;
} = {}) {
  const [userPhotos, setUserPhotos] = useState<CameraPhotoItem[]>(loadCameraUserPhotos);
  const [activeAlbumId, setActiveAlbumId] = useState<CameraAlbumId | 'all' | null>(initialAlbumId);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(initialPhotoIndex);
  const [zoom, setZoom] = useState(1);
  const viewportRef = useRef<HTMLDivElement>(null);
  const panStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    scrollLeft: number;
    scrollTop: number;
  } | null>(null);

  const allPhotos = [...CAMERA_ROLL_ITEMS, ...userPhotos];
  const visiblePhotos =
    activeAlbumId === null || activeAlbumId === 'all'
      ? allPhotos
      : allPhotos.filter((p) => p.albumId === activeAlbumId);

  const selected = selectedIndex !== null ? visiblePhotos[selectedIndex] ?? null : null;

  const openPhoto = (idx: number) => {
    soundFx.playClick(600);
    setSelectedIndex(idx);
    setZoom(1);
  };

  const stepPhoto = (dir: -1 | 1) => {
    if (selectedIndex === null || visiblePhotos.length === 0) return;
    soundFx.playClick(560);
    const next = (selectedIndex + dir + visiblePhotos.length) % visiblePhotos.length;
    setSelectedIndex(next);
    setZoom(1);
  };

  const adjustZoom = (delta: number) => {
    setZoom((prev) => Math.min(4, Math.max(1, Number((prev + delta).toFixed(2)))));
  };

  const handleAddToAlbum = (albumId: CameraAlbumId, e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          const albumName = CAMERA_ALBUMS.find((a) => a.id === albumId)?.name ?? albumId;
          const entry: CameraPhotoItem = {
            id: `cam_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            albumId,
            title: file.name,
            caption: `Added to ${albumName}`,
            src: reader.result,
            userAdded: true,
          };
          setUserPhotos((prev) => {
            const next = [...prev, entry];
            try {
              localStorage.setItem(CAMERA_USER_PHOTOS_KEY, JSON.stringify(next));
            } catch {
              // ignore
            }
            return next;
          });
        }
      };
      reader.readAsDataURL(file);
    });
    soundFx.playClick(640);
    e.target.value = '';
  };

  const removeUserPhoto = (id: string) => {
    setUserPhotos((prev) => {
      const next = prev.filter((p) => p.id !== id);
      try {
        localStorage.setItem(CAMERA_USER_PHOTOS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    setSelectedIndex(null);
    setZoom(1);
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const len = visiblePhotos.length;
    if (len === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % len));
        setZoom(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + len) % len));
        setZoom(1);
      } else if (e.key === 'Escape') {
        setSelectedIndex(null);
        setZoom(1);
      } else if (e.key === '+' || e.key === '=') {
        adjustZoom(0.25);
      } else if (e.key === '-') {
        adjustZoom(-0.25);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, visiblePhotos.length]);

  const activeAlbumMeta = CAMERA_ALBUMS.find((a) => a.id === activeAlbumId);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {selected && selectedIndex !== null ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', height: '100%' }}>
          {/* Toolbar */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
            <button
              onClick={() => {
                setSelectedIndex(null);
                setZoom(1);
              }}
              style={{
                background: '#253342',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '5px',
                padding: '4px 10px',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              ← {activeAlbumMeta ? activeAlbumMeta.name : 'All Photos'}
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
              <button
                onClick={() => stepPhoto(-1)}
                title="Previous photo (Left Arrow)"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.14)',
                  borderRadius: '5px',
                  padding: '4px 9px',
                  fontSize: '12px',
                  cursor: 'pointer',
                }}
              >
                ‹ Prev
              </button>
              <span style={{ fontSize: '11px', color: '#9ab0c4', fontFamily: '"JetBrains Mono", monospace', minWidth: '42px', textAlign: 'center' }}>
                {selectedIndex + 1}/{visiblePhotos.length}
              </span>
              <button
                onClick={() => stepPhoto(1)}
                title="Next photo (Right Arrow)"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.14)',
                  borderRadius: '5px',
                  padding: '4px 9px',
                  fontSize: '12px',
                  cursor: 'pointer',
                }}
              >
                Next ›
              </button>
            </div>

            {selected.mediaType !== 'video' && selected.mediaType !== 'youtube' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <button
                  onClick={() => adjustZoom(-0.25)}
                  disabled={zoom <= 1}
                  title="Zoom Out"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    color: zoom <= 1 ? '#5d7084' : '#fff',
                    border: '1px solid rgba(255,255,255,0.14)',
                    borderRadius: '5px',
                    padding: '3px 8px',
                    fontSize: '12px',
                    cursor: zoom <= 1 ? 'default' : 'pointer',
                  }}
                >
                  −
                </button>
                <span style={{ fontSize: '11px', color: '#cfe0f5', fontFamily: '"JetBrains Mono", monospace', minWidth: '42px', textAlign: 'center' }}>
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  onClick={() => adjustZoom(0.25)}
                  disabled={zoom >= 4}
                  title="Zoom In"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    color: zoom >= 4 ? '#5d7084' : '#fff',
                    border: '1px solid rgba(255,255,255,0.14)',
                    borderRadius: '5px',
                    padding: '3px 8px',
                    fontSize: '12px',
                    cursor: zoom >= 4 ? 'default' : 'pointer',
                  }}
                >
                  +
                </button>
                {zoom > 1 && (
                  <button
                    onClick={() => setZoom(1)}
                    style={{
                      background: 'rgba(126, 200, 227, 0.16)',
                      color: '#7ec8e3',
                      border: '1px solid rgba(126, 200, 227, 0.35)',
                      borderRadius: '5px',
                      padding: '3px 7px',
                      fontSize: '11px',
                      cursor: 'pointer',
                    }}
                  >
                    Reset
                  </button>
                )}
                {selected.userAdded && (
                  <button
                    onClick={() => removeUserPhoto(selected.id)}
                    style={{
                      background: 'rgba(224, 122, 95, 0.2)',
                      color: '#f4a28c',
                      border: '1px solid rgba(224,122,95,0.35)',
                      borderRadius: '5px',
                      padding: '3px 7px',
                      fontSize: '11px',
                      cursor: 'pointer',
                    }}
                  >
                    Remove
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Scrollable & Zoomable Viewport (or Video / YouTube Player) */}
          {selected.mediaType === 'youtube' && selected.youtubeId ? (
            <div
              style={{
                width: '100%',
                height: '245px',
                background: '#090d12',
                borderRadius: '6px',
                border: '1px solid rgba(255,255,255,0.08)',
                overflow: 'hidden',
              }}
            >
              <iframe
                key={selected.youtubeId}
                src={`https://www.youtube.com/embed/${selected.youtubeId}?autoplay=1&rel=0&playsinline=1`}
                title={selected.title}
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
              />
            </div>
          ) : selected.mediaType === 'video' ? (
            <div
              style={{
                width: '100%',
                height: '245px',
                background: '#090d12',
                borderRadius: '6px',
                border: '1px solid rgba(255,255,255,0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
              }}
            >
              <video
                key={selected.src}
                src={selected.src}
                controls
                autoPlay
                playsInline
                style={{ width: '100%', height: '100%', maxHeight: '245px', objectFit: 'contain', display: 'block' }}
              />
            </div>
          ) : (
            <div
              ref={viewportRef}
              onWheel={(e) => {
                if (e.ctrlKey || zoom > 1 || e.deltaY < 0) {
                  e.preventDefault();
                  adjustZoom(e.deltaY < 0 ? 0.2 : -0.2);
                }
              }}
              onDoubleClick={() => setZoom((z) => (z > 1 ? 1 : 2))}
              onPointerDown={(e) => {
                if (zoom <= 1 || !viewportRef.current) return;
                panStateRef.current = {
                  active: true,
                  startX: e.clientX,
                  startY: e.clientY,
                  scrollLeft: viewportRef.current.scrollLeft,
                  scrollTop: viewportRef.current.scrollTop,
                };
              }}
              onPointerMove={(e) => {
                if (!panStateRef.current?.active || !viewportRef.current) return;
                viewportRef.current.scrollLeft = panStateRef.current.scrollLeft - (e.clientX - panStateRef.current.startX);
                viewportRef.current.scrollTop = panStateRef.current.scrollTop - (e.clientY - panStateRef.current.startY);
              }}
              onPointerUp={() => {
                panStateRef.current = null;
              }}
              onPointerLeave={() => {
                panStateRef.current = null;
              }}
              style={{
                position: 'relative',
                width: '100%',
                height: '245px',
                overflow: 'auto',
                background: '#090d12',
                borderRadius: '6px',
                border: '1px solid rgba(255,255,255,0.08)',
                display: 'flex',
                alignItems: zoom > 1 ? 'flex-start' : 'center',
                justifyContent: zoom > 1 ? 'flex-start' : 'center',
                cursor: zoom > 1 ? 'grab' : 'zoom-in',
                userSelect: 'none',
              }}
            >
              <img
                src={selected.src}
                alt={selected.title}
                draggable={false}
                style={{
                  width: zoom === 1 ? '100%' : `${zoom * 100}%`,
                  height: zoom === 1 ? '100%' : 'auto',
                  maxHeight: zoom === 1 ? '245px' : 'none',
                  objectFit: 'contain',
                  display: 'block',
                  transition: 'width 0.12s ease',
                }}
              />
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '13px' }}>{selected.title}</div>
              <div style={{ fontSize: '11.5px', color: '#9ab0c4' }}>
                {selected.caption}
                {selected.mediaType !== 'video' && selected.mediaType !== 'youtube' && (
                  <> · <span style={{ color: '#6e8499' }}>Scroll wheel or double-click to zoom</span></>
                )}
              </div>
            </div>
            {selected.mediaType === 'youtube' && selected.youtubeId && (
              <a
                href={`https://www.youtube.com/watch?v=${selected.youtubeId}`}
                target="_blank"
                rel="noreferrer"
                style={{
                  fontSize: '11.5px',
                  color: '#ff8a8a',
                  background: 'rgba(255, 68, 68, 0.14)',
                  border: '1px solid rgba(255, 68, 68, 0.35)',
                  borderRadius: '5px',
                  padding: '4px 9px',
                  textDecoration: 'none',
                  fontWeight: 600,
                }}
              >
                Watch on YouTube ↗
              </a>
            )}
          </div>

          {/* Scrollable Thumbnail Strip */}
          <div
            onWheel={(e) => {
              if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                e.preventDefault();
                e.currentTarget.scrollLeft += e.deltaY;
              }
            }}
            style={{
              display: 'flex',
              gap: '6px',
              overflowX: 'auto',
              paddingBottom: '4px',
              borderTop: '1px solid rgba(255,255,255,0.08)',
              paddingTop: '6px',
            }}
          >
            {visiblePhotos.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => openPhoto(idx)}
                style={{
                  flexShrink: 0,
                  position: 'relative',
                  padding: 0,
                  width: '48px',
                  height: '38px',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  border: idx === selectedIndex ? '2px solid #7ec8e3' : '1px solid rgba(255,255,255,0.14)',
                  background: '#090d12',
                }}
              >
                {item.mediaType === 'video' ? (
                  <video
                    src={item.src}
                    muted
                    playsInline
                    preload="metadata"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={item.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                )}
                {(item.mediaType === 'video' || item.mediaType === 'youtube') && (
                  <div
                    style={{
                      position: 'absolute',
                      right: '2px',
                      bottom: '2px',
                      filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.9))',
                      pointerEvents: 'none',
                    }}
                  >
                    <ClapperboardIcon size={16} />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      ) : activeAlbumId === null ? (
        /* Albums Overview */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '8px' }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: '14px', color: '#fff' }}>Camera Roll — Albums</div>
              <div style={{ fontSize: '11.5px', color: '#8fa4ba' }}>Select an album to browse or add pictures</div>
            </div>
            <button
              onClick={() => {
                soundFx.playClick(580);
                setActiveAlbumId('all');
              }}
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.16)',
                color: '#e6edf6',
                borderRadius: '6px',
                padding: '4px 10px',
                fontSize: '11.5px',
                cursor: 'pointer',
              }}
            >
              All Photos ({allPhotos.length})
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(145px, 1fr))', gap: '10px' }}>
            {CAMERA_ALBUMS.map((album) => {
              const items = allPhotos.filter((p) => p.albumId === album.id);
              const cover = items[0]?.src;
              return (
                <button
                  key={album.id}
                  onClick={() => {
                    soundFx.playClick(620);
                    setActiveAlbumId(album.id);
                  }}
                  style={{
                    textAlign: 'left',
                    background: 'rgba(255,255,255,0.04)',
                    border: `1px solid ${album.accent}44`,
                    borderRadius: '9px',
                    padding: '8px',
                    cursor: 'pointer',
                    color: '#fff',
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      height: '96px',
                      borderRadius: '6px',
                      overflow: 'hidden',
                      background: '#0b1016',
                      marginBottom: '7px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {cover ? (
                      <img src={cover} alt={album.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <span style={{ fontSize: '11px', color: '#6e8499' }}>Empty</span>
                    )}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '13px', color: album.accent }}>{album.name}</div>
                  <div style={{ fontSize: '11px', color: '#9ab0c4' }}>
                    {items.length} {items.length === 1 ? 'picture' : 'pictures'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* Single Album (or All Photos) Grid */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                onClick={() => {
                  soundFx.playClick(520);
                  setActiveAlbumId(null);
                }}
                style={{
                  background: '#253342',
                  color: '#fff',
                  border: '1px solid rgba(255,255,255,0.14)',
                  borderRadius: '5px',
                  padding: '4px 9px',
                  fontSize: '11.5px',
                  cursor: 'pointer',
                }}
              >
                ← Albums
              </button>
              <span style={{ fontWeight: 700, fontSize: '14px', color: activeAlbumMeta?.accent || '#fff' }}>
                {activeAlbumMeta ? activeAlbumMeta.name : 'All Photos'}
              </span>
              <span style={{ fontSize: '11px', color: '#8fa4ba', fontFamily: '"JetBrains Mono", monospace' }}>
                ({visiblePhotos.length})
              </span>
            </div>

            {activeAlbumMeta && (
              <label
                style={{
                  background: activeAlbumMeta.accent,
                  color: '#10161d',
                  borderRadius: '6px',
                  padding: '4px 10px',
                  fontWeight: 700,
                  fontSize: '11.5px',
                  cursor: 'pointer',
                }}
              >
                + Add Pictures
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => handleAddToAlbum(activeAlbumMeta.id, e)}
                  style={{ display: 'none' }}
                />
              </label>
            )}
          </div>

          {visiblePhotos.length === 0 ? (
            <div style={{ padding: '28px 16px', textAlign: 'center', color: '#8397ab', border: '1px dashed rgba(255,255,255,0.14)', borderRadius: '8px', fontSize: '12.5px' }}>
              No pictures in this album yet. Click &ldquo;+ Add Pictures&rdquo; to upload.
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(105px, 1fr))', gap: '10px' }}>
              {visiblePhotos.map((item, idx) => (
                <div
                  key={item.id}
                  onClick={() => openPhoto(idx)}
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    borderRadius: '6px',
                    padding: '6px',
                    cursor: 'pointer',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  <div style={{ position: 'relative', width: '100%', height: '92px', marginBottom: '5px' }}>
                    {item.mediaType === 'video' ? (
                      <>
                        <video
                          src={item.src}
                          muted
                          playsInline
                          preload="metadata"
                          style={{ width: '100%', height: '92px', objectFit: 'cover', borderRadius: '4px', display: 'block' }}
                        />
                        <div
                          style={{
                            position: 'absolute',
                            right: '4px',
                            bottom: '4px',
                            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.9))',
                            pointerEvents: 'none',
                          }}
                        >
                          <ClapperboardIcon size={24} />
                        </div>
                      </>
                    ) : item.mediaType === 'youtube' ? (
                      <>
                        <img
                          src={item.src}
                          alt={item.title}
                          style={{ width: '100%', height: '92px', objectFit: 'cover', borderRadius: '4px', display: 'block' }}
                        />
                        <div
                          style={{
                            position: 'absolute',
                            right: '4px',
                            bottom: '4px',
                            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.9))',
                            pointerEvents: 'none',
                          }}
                        >
                          <ClapperboardIcon size={24} />
                        </div>
                      </>
                    ) : (
                      <img
                        src={item.src}
                        alt={item.title}
                        style={{ width: '100%', height: '92px', objectFit: 'cover', borderRadius: '4px', display: 'block' }}
                      />
                    )}
                  </div>
                  <div style={{ fontSize: '11px', fontFamily: '"JetBrains Mono", monospace', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {item.title}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function CamcorderApp() {
  const allVideos = [
    ...CAMERA_ROLL_ITEMS.filter((item) => item.mediaType === 'youtube'),
    ...CAMERA_ROLL_ITEMS.filter((item) => item.mediaType === 'video'),
  ];
  const [activeIdx, setActiveIdx] = useState(0);
  const current = allVideos[activeIdx] ?? allVideos[0];

  const stepVideo = (dir: -1 | 1) => {
    if (allVideos.length === 0) return;
    soundFx.playClick(520);
    setActiveIdx((prev) => (prev + dir + allVideos.length) % allVideos.length);
  };

  if (!current) {
    return <div style={{ color: '#9ab0c4', fontSize: '13px' }}>No videos found.</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', height: '100%' }}>
      {/* Main Widescreen Video Stage */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          minHeight: '220px',
          background: '#05070a',
          borderRadius: '10px',
          overflow: 'hidden',
          boxShadow: '0 12px 28px rgba(0, 0, 0, 0.45)',
        }}
      >
        {current.mediaType === 'youtube' && current.youtubeId ? (
          <iframe
            key={current.youtubeId}
            src={`https://www.youtube.com/embed/${current.youtubeId}?autoplay=1&rel=0&playsinline=1`}
            title={current.title}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
          />
        ) : (
          <video
            key={current.src}
            src={current.src}
            controls
            autoPlay
            playsInline
            style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', background: '#05070a' }}
          />
        )}
      </div>

      {/* Clean Player Transport & Title Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 700, fontSize: '14px', color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {current.title}
          </div>
          <div style={{ fontSize: '11.5px', color: '#93a8be' }}>
            {current.caption} · {activeIdx + 1} of {allVideos.length}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <button
            onClick={() => stepVideo(-1)}
            style={{
              background: 'rgba(255,255,255,0.08)',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.14)',
              borderRadius: '999px',
              padding: '5px 12px',
              fontSize: '11.5px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            ‹ Prev
          </button>
          <button
            onClick={() => stepVideo(1)}
            style={{
              background: 'rgba(255,255,255,0.08)',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.14)',
              borderRadius: '999px',
              padding: '5px 12px',
              fontSize: '11.5px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Next ›
          </button>
          {current.mediaType === 'youtube' && current.youtubeId && (
            <a
              href={`https://www.youtube.com/watch?v=${current.youtubeId}`}
              target="_blank"
              rel="noreferrer"
              style={{
                fontSize: '11.5px',
                color: '#ffb4b4',
                background: 'rgba(255, 68, 68, 0.16)',
                border: '1px solid rgba(255, 68, 68, 0.35)',
                borderRadius: '999px',
                padding: '5px 11px',
                textDecoration: 'none',
                fontWeight: 600,
              }}
            >
              YouTube ↗
            </a>
          )}
        </div>
      </div>

      {/* Horizontal Up-Next Video Strip */}
      <div
        className="os-scroll"
        onWheel={(e) => {
          if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
            e.preventDefault();
            e.currentTarget.scrollLeft += e.deltaY;
          }
        }}
        style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '4px',
          flexShrink: 0,
        }}
      >
        {allVideos.map((vid, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={vid.id}
              onClick={() => {
                soundFx.playClick(540);
                setActiveIdx(idx);
              }}
              style={{
                flexShrink: 0,
                width: '126px',
                textAlign: 'left',
                padding: '5px',
                borderRadius: '8px',
                cursor: 'pointer',
                background: active ? 'rgba(126, 200, 227, 0.16)' : 'rgba(255,255,255,0.04)',
                border: active ? '1.5px solid #7ec8e3' : '1px solid rgba(255,255,255,0.08)',
                color: '#fff',
              }}
            >
              <div style={{ position: 'relative', width: '100%', height: '66px', borderRadius: '5px', overflow: 'hidden', marginBottom: '5px', background: '#0b1016' }}>
                {vid.mediaType === 'video' ? (
                  <video src={vid.src} muted playsInline preload="metadata" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                ) : (
                  <img src={vid.src} alt={vid.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                )}
                <div style={{ position: 'absolute', right: '4px', bottom: '4px', filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.9))' }}>
                  <ClapperboardIcon size={16} />
                </div>
              </div>
              <div style={{ fontSize: '11px', fontWeight: active ? 700 : 500, color: active ? '#7ec8e3' : '#e6edf6', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {vid.title}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function BassRigApp({
  bassActive,
  onToggleBass,
}: {
  bassActive: boolean;
  onToggleBass: (playing: boolean) => void;
}) {
  const [drumsActive, setDrumsActive] = useState(false);
  const [activeFret, setActiveFret] = useState<string | null>(null);

  const strings = [
    { name: 'G2', freq: 98.0, keys: ['1', '2', '3', '4', '5'], notes: ['G', 'G#', 'A', 'A#', 'B'] },
    { name: 'D2', freq: 73.42, keys: ['q', 'w', 'e', 'r', 't'], notes: ['D', 'D#', 'E', 'F', 'F#'] },
    { name: 'A1', freq: 55.0, keys: ['a', 's', 'd', 'f', 'g'], notes: ['A', 'A#', 'B', 'C', 'C#'] },
    { name: 'E1', freq: 41.2, keys: ['z', 'x', 'c', 'v', 'b'], notes: ['E', 'F', 'F#', 'G', 'G#'] },
  ];

  const pluck = (sIdx: number, fret: number) => {
    const base = strings[sIdx].freq * 2;
    const freq = base * Math.pow(2, fret / 12);
    soundFx.playBassNote(freq);
    const key = `${sIdx}-${fret}`;
    setActiveFret(key);
    setTimeout(() => setActiveFret((cur) => (cur === key ? null : cur)), 160);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === 'INPUT' || (e.target as HTMLElement)?.tagName === 'TEXTAREA') return;
      const k = e.key.toLowerCase();
      for (let sIdx = 0; sIdx < strings.length; sIdx++) {
        const fIdx = strings[sIdx].keys.indexOf(k);
        if (fIdx !== -1) {
          pluck(sIdx, fIdx);
          return;
        }
      }
      if (k === ' ') {
        e.preventDefault();
        soundFx.playDrum('kick');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: '15px' }}>4-String Bass Jam Rig</div>
          <div style={{ fontSize: '11.5px', color: '#9ab0c4' }}>3x KIIT Winner · Click frets or use keys 1-5 / Q-T / A-G / Z-B</div>
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            onClick={() => {
              const next = soundFx.toggleDrums();
              setDrumsActive(next);
            }}
            style={{
              background: drumsActive ? '#f2cc8f' : 'rgba(255,255,255,0.1)',
              color: drumsActive ? '#1b1408' : '#e6edf6',
              border: '1px solid rgba(255,255,255,0.14)',
              borderRadius: '6px',
              padding: '6px 10px',
              fontWeight: 700,
              fontSize: '11.5px',
              cursor: 'pointer',
            }}
          >
            {drumsActive ? 'Drums: ON' : 'Drums: OFF'}
          </button>
          <button
            onClick={() => {
              const next = soundFx.toggleGroove();
              onToggleBass(next);
              if (!next) setDrumsActive(false);
            }}
            style={{
              background: bassActive ? '#e07a5f' : '#81b29a',
              color: '#0e1318',
              border: 'none',
              borderRadius: '6px',
              padding: '6px 12px',
              fontWeight: 700,
              fontSize: '11.5px',
              cursor: 'pointer',
            }}
          >
            {bassActive ? 'Stop Groove' : 'Auto Groove'}
          </button>
        </div>
      </div>

      {/* Playable 4x5 Fretboard */}
      <div style={{ background: '#181412', borderRadius: '8px', padding: '10px', border: '1px solid #3c322c', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {strings.map((s, sIdx) => (
          <div key={s.name} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '24px', fontFamily: '"JetBrains Mono", monospace', fontSize: '11.5px', color: '#f2cc8f', fontWeight: 700 }}>
              {s.name}
            </span>
            <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '4px', position: 'relative' }}>
              {[0, 1, 2, 3, 4].map((fret) => {
                const isActive = activeFret === `${sIdx}-${fret}`;
                return (
                  <button
                    key={fret}
                    onClick={() => pluck(sIdx, fret)}
                    style={{
                      position: 'relative',
                      padding: '6px 4px',
                      borderRadius: '4px',
                      border: isActive ? '1px solid #f2cc8f' : '1px solid rgba(255,255,255,0.08)',
                      background: isActive ? 'rgba(242, 204, 143, 0.25)' : 'rgba(255,255,255,0.04)',
                      color: isActive ? '#fff' : '#b7c4d1',
                      fontSize: '10.5px',
                      fontFamily: '"JetBrains Mono", monospace',
                      cursor: 'pointer',
                    }}
                  >
                    {s.notes[fret]} <span style={{ opacity: 0.45, fontSize: '9px' }}>[{s.keys[fret].toUpperCase()}]</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Drum Pads */}
      <div style={{ display: 'flex', gap: '6px' }}>
        {(['kick', 'snare', 'hat'] as const).map((pad) => (
          <button
            key={pad}
            onClick={() => soundFx.playDrum(pad)}
            style={{
              flex: 1,
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: '#dbe6f2',
              borderRadius: '6px',
              padding: '5px 8px',
              fontSize: '11px',
              fontFamily: '"JetBrains Mono", monospace',
              cursor: 'pointer',
              textTransform: 'uppercase',
            }}
          >
            {pad}
          </button>
        ))}
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          background: 'rgba(229, 152, 155, 0.1)',
          border: '1px solid rgba(229, 152, 155, 0.3)',
          borderRadius: '8px',
          padding: '9px 12px',
        }}
      >
        <div>
          <div style={{ fontWeight: 700, fontSize: '12.5px', color: '#f4c2c4' }}>Mercury in Retrograde</div>
          <div style={{ fontSize: '11px', color: '#b4c5d6' }}>@_.mercury_in_retrograde on Instagram</div>
        </div>
        <a
          href="https://www.instagram.com/_.mercury_in_retrograde"
          target="_blank"
          rel="noreferrer"
          style={{
            background: '#e5989b',
            color: '#1b0f10',
            padding: '5px 11px',
            borderRadius: '6px',
            fontWeight: 700,
            fontSize: '11.5px',
            textDecoration: 'none',
            flexShrink: 0,
          }}
        >
          Instagram ↗
        </a>
      </div>
    </div>
  );
}

interface ClubLumierePhoto {
  id: string;
  title: string;
  caption: string;
  src: string;
  userAdded?: boolean;
}

const CLUB_LUMIERE_STORAGE_KEY = 'aniket_os_club_lumiere_photos_v1';

const DEFAULT_CLUB_LUMIERE_PHOTOS: ClubLumierePhoto[] = [
  { id: 'cl-8', title: '8.jpeg', caption: 'Club Lumière', src: '/assets/club-lumiere/8.jpeg' },
  { id: 'cl-16', title: '16.jpeg', caption: 'Club Lumière', src: '/assets/club-lumiere/16.jpeg' },
  { id: 'cl-23', title: '23.jpeg', caption: 'Club Lumière', src: '/assets/club-lumiere/23.jpeg' },
  { id: 'cl-0821', title: 'IMG_0821.jpg', caption: 'Club Lumière', src: '/assets/club-lumiere/IMG_0821.jpg' },
  { id: 'cl-0982', title: 'IMG_0982.jpg', caption: 'Club Lumière', src: '/assets/club-lumiere/IMG_0982.jpg' },
  { id: 'cl-7994', title: 'IMG_7994.jpg', caption: 'Club Lumière', src: '/assets/club-lumiere/IMG_7994.jpg' },
  { id: 'cl-9042', title: 'IMG_9042.jpg', caption: 'Club Lumière', src: '/assets/club-lumiere/IMG_9042.jpg' },
];

function loadClubLumierePhotos(): ClubLumierePhoto[] {
  try {
    const raw = localStorage.getItem(CLUB_LUMIERE_STORAGE_KEY);
    if (!raw) return DEFAULT_CLUB_LUMIERE_PHOTOS;
    const parsed = JSON.parse(raw) as ClubLumierePhoto[];
    const userAdded = Array.isArray(parsed) ? parsed.filter((p) => p.userAdded) : [];
    return [...DEFAULT_CLUB_LUMIERE_PHOTOS, ...userAdded];
  } catch {
    return DEFAULT_CLUB_LUMIERE_PHOTOS;
  }
}

export function FrenchClubApp({
  movedItems = [],
  onOpenItem,
  onMoveToDesktop,
  renderIcon,
}: {
  movedItems?: FolderItemEntry[];
  onOpenItem?: (id: string) => void;
  onMoveToDesktop?: (id: string) => void;
  renderIcon?: (kind: string, thumb?: string) => React.ReactNode;
}) {
  const [photos, setPhotos] = useState<ClubLumierePhoto[]>(loadClubLumierePhotos);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  const savePhotos = (next: ClubLumierePhoto[]) => {
    setPhotos(next);
    try {
      localStorage.setItem(CLUB_LUMIERE_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleAddPictures = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          const entry: ClubLumierePhoto = {
            id: `cl_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
            title: file.name,
            caption: 'Added to Club Lumière',
            src: reader.result,
            userAdded: true,
          };
          setPhotos((prev) => {
            const next = [...prev, entry];
            try {
              localStorage.setItem(CLUB_LUMIERE_STORAGE_KEY, JSON.stringify(next));
            } catch {
              // ignore
            }
            return next;
          });
        }
      };
      reader.readAsDataURL(file);
    });
    soundFx.playClick(640);
    e.target.value = '';
  };

  const activePhoto = selectedIdx !== null ? photos[selectedIdx] : null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px', lineHeight: 1.55 }}>
      {movedItems.length > 0 && onOpenItem && onMoveToDesktop && (
        <FolderMovedItemsSection
          items={movedItems}
          onOpenItem={onOpenItem}
          onMoveToDesktop={onMoveToDesktop}
          renderIcon={renderIcon}
        />
      )}

      {/* Folder Header + Add Pictures */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: '16px', color: '#b5c99a' }}>
            Club Lumière — KIIT, Bhubaneswar
          </div>
          <div style={{ fontSize: '11.5px', color: '#9ab0c4' }}>
            ~/desktop/Club Lumière · {photos.length} {photos.length === 1 ? 'picture' : 'pictures'}
          </div>
        </div>
        <label
          style={{
            background: '#b5c99a',
            color: '#131a10',
            borderRadius: '6px',
            padding: '5px 11px',
            fontWeight: 700,
            fontSize: '12px',
            cursor: 'pointer',
          }}
        >
          + Add Pictures
          <input type="file" accept="image/*" multiple onChange={handleAddPictures} style={{ display: 'none' }} />
        </label>
      </div>

      {/* Picture Viewer or Grid */}
      {activePhoto && selectedIdx !== null ? (
        <div style={{ background: 'rgba(8, 13, 20, 0.65)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', padding: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', gap: '8px' }}>
            <button
              onClick={() => setSelectedIdx(null)}
              style={{
                background: '#253342',
                color: '#fff',
                border: 'none',
                borderRadius: '5px',
                padding: '4px 10px',
                fontSize: '11.5px',
                cursor: 'pointer',
              }}
            >
              ← Back to Folder
            </button>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              {photos.length > 1 && (
                <>
                  <button
                    onClick={() => setSelectedIdx((selectedIdx - 1 + photos.length) % photos.length)}
                    style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', border: 'none', borderRadius: '4px', padding: '3px 8px', cursor: 'pointer', fontSize: '11.5px' }}
                  >
                    ‹ Prev
                  </button>
                  <button
                    onClick={() => setSelectedIdx((selectedIdx + 1) % photos.length)}
                    style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', border: 'none', borderRadius: '4px', padding: '3px 8px', cursor: 'pointer', fontSize: '11.5px' }}
                  >
                    Next ›
                  </button>
                </>
              )}
              {activePhoto.userAdded && (
                <button
                  onClick={() => {
                    const next = photos.filter((p) => p.id !== activePhoto.id);
                    savePhotos(next);
                    setSelectedIdx(null);
                  }}
                  style={{ background: 'rgba(224, 122, 95, 0.2)', color: '#f4a28c', border: '1px solid rgba(224,122,95,0.35)', borderRadius: '4px', padding: '3px 8px', cursor: 'pointer', fontSize: '11px' }}
                >
                  Remove
                </button>
              )}
            </div>
          </div>
          <img
            src={activePhoto.src}
            alt={activePhoto.title}
            style={{ width: '100%', maxHeight: '230px', objectFit: 'contain', background: '#090d12', borderRadius: '6px' }}
          />
          <div style={{ marginTop: '6px', fontWeight: 600, fontSize: '12.5px' }}>{activePhoto.title}</div>
          <div style={{ fontSize: '11.5px', color: '#9ab0c4' }}>{activePhoto.caption}</div>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: '8px' }}>
          {photos.map((photo, idx) => (
            <div
              key={photo.id}
              onClick={() => {
                soundFx.playClick(600);
                setSelectedIdx(idx);
              }}
              style={{
                background: 'rgba(255,255,255,0.04)',
                borderRadius: '7px',
                padding: '6px',
                cursor: 'pointer',
                border: '1px solid rgba(181, 201, 154, 0.25)',
              }}
            >
              <img
                src={photo.src}
                alt={photo.title}
                style={{ width: '100%', height: '84px', objectFit: 'cover', borderRadius: '4px', marginBottom: '4px' }}
              />
              <div style={{ fontSize: '11px', fontFamily: '"JetBrains Mono", monospace', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {photo.title}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Club Info & Grammar Quick Check */}
      <div style={{ background: 'rgba(181, 201, 154, 0.08)', border: '1px solid rgba(181, 201, 154, 0.25)', borderRadius: '8px', padding: '10px 12px' }}>
        <p style={{ color: '#c4d2df', marginBottom: '8px', fontSize: '12.5px' }}>
          Vice President — Led campus-wide Francophone cultural events, Bastille Day celebrations, and debates (+25% membership growth).
        </p>
        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '10.5px', color: '#b5c99a', marginBottom: '4px' }}>
          BMO GRAMMAR ENGINE TEST (AUX / COD / ACCORD)
        </div>
        <div style={{ fontSize: '12.5px', marginBottom: '6px' }}>
          &ldquo;Les chansons que j&apos;ai ______ étaient incroyables.&rdquo; (écrire)
        </div>
        <button
          onClick={() => {
            soundFx.playClick(640);
            setRevealed((r) => !r);
          }}
          style={{
            background: '#b5c99a',
            color: '#131a10',
            border: 'none',
            borderRadius: '5px',
            padding: '4px 10px',
            fontWeight: 700,
            fontSize: '11.5px',
            cursor: 'pointer',
          }}
        >
          {revealed ? 'écrites (COD "que" precedes avoir!)' : 'Check BMO Answer'}
        </button>
      </div>
    </div>
  );
}

export function CalendarApp() {
  const today = new Date();
  const [viewDate, setViewDate] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedDay, setSelectedDay] = useState<number>(today.getDate());

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  const monthName = viewDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cvTimeline = [
    { label: "Aniket's Birthday", dateText: 'Oct 2 (Yearly)', year: year, month: 9, day: 2, tag: 'Birthday', color: '#facc15' },
    { label: 'B.Tech Graduation — KIIT, Bhubaneswar', dateText: 'May 2027 (2023 - 2027)', year: 2027, month: 4, day: 15, tag: 'Graduation', color: '#4ade80' },
    { label: 'VP, French Club — KIIT, Bhubaneswar', dateText: 'Jun 2026 - Present', year: 2026, month: 5, day: 1, tag: 'Leadership', color: '#b5c99a' },
    { label: 'Full Stack Intern — White & Box (ArukuX)', dateText: 'Apr 2026 - Jun 2026', year: 2026, month: 3, day: 1, tag: 'Internship', color: '#7ec8e3' },
    { label: 'Front End Intern — IGeeks Technologies', dateText: 'Dec 2025 - Jan 2026', year: 2025, month: 11, day: 1, tag: 'Internship', color: '#7ec8e3' },
    { label: 'DS & ML Intern — Cranes Varsity', dateText: 'May 2025 - Jul 2025', year: 2025, month: 4, day: 1, tag: 'Internship', color: '#7ec8e3' },
    { label: 'Class 12 Passout — Apeejay School Park Street', dateText: 'May 2023 (2021 - 2023)', year: 2023, month: 4, day: 15, tag: 'Passout', color: '#fb923c' },
  ];

  const getDayEvent = (y: number, m: number, d: number): string | null => {
    if (m === 9 && d === 2) return "🎂 Aniket's Birthday!";
    if (y === today.getFullYear() && m === today.getMonth() && d === today.getDate()) {
      return 'Today — Umi_OS v2.6 Workspace';
    }
    const found = cvTimeline.find((ev) => ev.tag !== 'Birthday' && ev.year === y && ev.month === m && ev.day === d);
    return found ? `${found.label} (${found.dateText})` : null;
  };

  const cells: (number | null)[] = [
    ...Array(firstDayOfWeek).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const selectedEvent = getDayEvent(year, month, selectedDay);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '11px', fontSize: '13px', color: '#e6eff8' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button
          onClick={() => {
            soundFx.playClick(520);
            setViewDate(new Date(year, month - 1, 1));
          }}
          style={calNavBtn}
        >
          ‹
        </button>
        <div style={{ fontWeight: 700, fontSize: '15px', color: '#fff' }}>{monthName}</div>
        <button
          onClick={() => {
            soundFx.playClick(560);
            setViewDate(new Date(year, month + 1, 1));
          }}
          style={calNavBtn}
        >
          ›
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', textAlign: 'center' }}>
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => (
          <div key={d} style={{ fontSize: '11px', fontWeight: 700, color: '#9ab0c4', paddingBottom: '4px' }}>
            {d}
          </div>
        ))}
        {cells.map((day, idx) => {
          if (day === null) return <div key={`empty-${idx}`} />;
          const isToday =
            day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
          const isBirthday = month === 9 && day === 2;
          const hasEvent = getDayEvent(year, month, day) !== null;
          const isSelected = day === selectedDay;
          return (
            <button
              key={day}
              onClick={() => {
                soundFx.playClick(600);
                setSelectedDay(day);
              }}
              style={{
                position: 'relative',
                padding: '6px 0',
                borderRadius: '7px',
                border: isSelected ? '1px solid #7ec8e3' : isBirthday ? '1px solid #facc15' : '1px solid transparent',
                background: isToday
                  ? '#7ec8e3'
                  : isBirthday
                  ? 'rgba(250, 204, 21, 0.24)'
                  : isSelected
                  ? 'rgba(126, 200, 227, 0.22)'
                  : 'rgba(255,255,255,0.04)',
                color: isToday ? '#0c1824' : isBirthday ? '#fde047' : '#fff',
                fontWeight: isToday || isSelected || isBirthday ? 700 : 500,
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              {day}
              {hasEvent && !isToday && (
                <span
                  style={{
                    position: 'absolute',
                    bottom: '2px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '4px',
                    height: '4px',
                    borderRadius: '50%',
                    background: isBirthday ? '#facc15' : '#4ade80',
                  }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Day Info */}
      <div
        style={{
          background: 'rgba(8, 13, 20, 0.55)',
          borderRadius: '8px',
          padding: '8px 11px',
          border: '1px solid rgba(255,255,255,0.1)',
          fontSize: '12px',
          color: '#cbdbe9',
        }}
      >
        <div style={{ fontWeight: 700, color: '#7ec8e3', marginBottom: '2px' }}>
          {new Date(year, month, selectedDay).toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          })}
        </div>
        <div>{selectedEvent ?? 'No scheduled events.'}</div>
      </div>

      {/* Events & CV Milestones Section */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
        <div style={{ fontSize: '11px', fontWeight: 700, color: '#9ab0c4', fontFamily: '"JetBrains Mono", monospace' }}>
          EVENTS &amp; CV TIMELINE (CLICK TO JUMP)
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', maxHeight: '135px', overflowY: 'auto' }} className="os-scroll">
          {cvTimeline.map((ev) => (
            <button
              key={ev.label}
              onClick={() => {
                soundFx.playClick(620);
                setViewDate(new Date(ev.year, ev.month, 1));
                setSelectedDay(ev.day);
              }}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '6px',
                padding: '6px 9px',
                color: '#e6eff8',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <div>
                <div style={{ fontSize: '11.5px', fontWeight: 600 }}>{ev.label}</div>
                <div style={{ fontSize: '10.5px', color: '#9ab0c4' }}>{ev.dateText}</div>
              </div>
              <span
                style={{
                  fontSize: '9.5px',
                  fontFamily: '"JetBrains Mono", monospace',
                  fontWeight: 700,
                  color: ev.color,
                  background: 'rgba(10, 16, 26, 0.6)',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  flexShrink: 0,
                }}
              >
                {ev.tag}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const calNavBtn: React.CSSProperties = {
  background: 'rgba(255,255,255,0.1)',
  border: '1px solid rgba(255,255,255,0.2)',
  color: '#fff',
  borderRadius: '6px',
  width: '28px',
  height: '28px',
  fontSize: '16px',
  cursor: 'pointer',
};

export interface TrashedDesktopItem {
  id: string;
  label: string;
}

export function TrashApp({
  trashedDesktop = [],
  onRestoreDesktopItem,
  onRestoreAllDesktop,
}: {
  trashedDesktop?: TrashedDesktopItem[];
  onRestoreDesktopItem?: (id: string) => void;
  onRestoreAllDesktop?: () => void;
}) {
  const [selected, setSelected] = useState<(typeof TRASH_ITEMS)[number] | null>(TRASH_ITEMS[0]);
  const [refusal, setRefusal] = useState<string | null>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '12.5px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
        <span style={{ color: '#9db0c4' }}>
          {TRASH_ITEMS.length + trashedDesktop.length} items inside ({trashedDesktop.length} from desktop)
        </span>
        <div style={{ display: 'flex', gap: '6px' }}>
          {trashedDesktop.length > 0 && onRestoreAllDesktop && (
            <button
              onClick={() => {
                soundFx.playClick(640);
                onRestoreAllDesktop();
              }}
              style={{
                background: 'rgba(129, 178, 154, 0.22)',
                color: '#a3e4c1',
                border: '1px solid rgba(129, 178, 154, 0.45)',
                borderRadius: '5px',
                padding: '4px 10px',
                fontSize: '11.5px',
                cursor: 'pointer',
              }}
            >
              Restore All
            </button>
          )}
          <button
            onClick={() => {
              soundFx.playTrashRefuse();
              setRefusal('Refused: These bad takes are load-bearing personality traits.');
            }}
            style={{
              background: 'rgba(224, 122, 95, 0.18)',
              color: '#f4a28c',
              border: '1px solid rgba(224, 122, 95, 0.35)',
              borderRadius: '5px',
              padding: '4px 10px',
              fontSize: '11.5px',
              cursor: 'pointer',
            }}
          >
            Empty Trash
          </button>
        </div>
      </div>

      {refusal && (
        <div style={{ background: 'rgba(224, 122, 95, 0.14)', padding: '7px 10px', borderRadius: '5px', color: '#f7b7a3', fontSize: '12px' }}>
          {refusal}
        </div>
      )}

      {trashedDesktop.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', background: 'rgba(255,255,255,0.04)', padding: '8px', borderRadius: '7px', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ fontSize: '11px', color: '#9ec5e8', fontFamily: '"JetBrains Mono", monospace', marginBottom: '2px' }}>
            DELETED FROM DESKTOP
          </div>
          {trashedDesktop.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '5px 8px',
                borderRadius: '5px',
                background: 'rgba(10, 16, 26, 0.55)',
              }}
            >
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11.5px' }}>
                {item.label.replace('\n', ' ')}
              </span>
              {onRestoreDesktopItem && (
                <button
                  onClick={() => {
                    soundFx.playClick(660);
                    onRestoreDesktopItem(item.id);
                  }}
                  style={{
                    background: '#7ec8e3',
                    color: '#0b1824',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '3px 9px',
                    fontSize: '11px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Restore
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        {TRASH_ITEMS.map((item) => (
          <div
            key={item.id}
            onClick={() => {
              soundFx.playClick(480);
              setSelected(item);
            }}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '7px 10px',
              borderRadius: '5px',
              cursor: 'pointer',
              background: selected?.id === item.id ? 'rgba(126, 200, 227, 0.16)' : 'rgba(255,255,255,0.03)',
            }}
          >
            <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11.5px' }}>{item.name}</span>
            <span style={{ color: '#8397ab', fontSize: '11px' }}>{item.kind}</span>
          </div>
        ))}
      </div>

      {selected && (
        <div style={{ background: 'rgba(8, 12, 18, 0.7)', padding: '12px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.08)' }}>
          {selected.image && (
            <img
              src={selected.image}
              alt={selected.name}
              style={{ width: '100%', maxHeight: '130px', objectFit: 'contain', marginBottom: '8px', borderRadius: '4px' }}
            />
          )}
          <pre style={{ whiteSpace: 'pre-wrap', fontFamily: '"JetBrains Mono", monospace', fontSize: '11.5px', color: '#d0dce8' }}>
            {selected.preview}
          </pre>
        </div>
      )}
    </div>
  );
}

export interface FolderItemEntry {
  id: string;
  label: string;
  kind: string;
  thumb?: string;
}

export function FolderMovedItemsSection({
  items,
  onOpenItem,
  onMoveToDesktop,
  renderIcon,
}: {
  items: FolderItemEntry[];
  onOpenItem: (id: string) => void;
  onMoveToDesktop: (id: string) => void;
  renderIcon?: (kind: string, thumb?: string) => React.ReactNode;
}) {
  if (items.length === 0) return null;
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
        padding: '4px 0 8px',
      }}
    >
      {items.map((item) => (
        <div
          key={item.id}
          style={{
            position: 'relative',
            width: '104px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px',
            padding: '10px 6px 8px',
            borderRadius: '10px',
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMoveToDesktop(item.id);
            }}
            title="Move back to Desktop"
            style={{
              position: 'absolute',
              top: '4px',
              right: '4px',
              background: 'rgba(15, 23, 36, 0.78)',
              border: '1px solid rgba(255,255,255,0.18)',
              color: '#cfe0f5',
              borderRadius: '5px',
              padding: '1px 5px',
              fontSize: '10px',
              cursor: 'pointer',
              lineHeight: 1.3,
            }}
          >
            ↩
          </button>
          <button
            onClick={() => onOpenItem(item.id)}
            style={{
              background: 'none',
              border: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
              color: '#fff',
              padding: 0,
              width: '100%',
            }}
          >
            {renderIcon ? (
              <div style={{ transform: 'scale(0.88)', transformOrigin: 'center' }}>
                {renderIcon(item.kind, item.thumb)}
              </div>
            ) : null}
            <span
              style={{
                fontSize: '11px',
                fontWeight: 600,
                lineHeight: 1.2,
                textAlign: 'center',
                wordBreak: 'break-word',
              }}
            >
              {item.label.replace('\n', ' ')}
            </span>
          </button>
        </div>
      ))}
    </div>
  );
}

export function CustomFolderApp({
  folderName,
  items,
  onOpenItem,
  onMoveToDesktop,
  onRenameFolder,
  renderIcon,
}: {
  folderName: string;
  items: FolderItemEntry[];
  onOpenItem: (id: string) => void;
  onMoveToDesktop: (id: string) => void;
  onRenameFolder: (nextName: string) => void;
  renderIcon?: (kind: string, thumb?: string) => React.ReactNode;
}) {
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(folderName);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13px', color: '#d8e3ee' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          paddingBottom: '8px',
          gap: '8px',
        }}
      >
        {editingName ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const trimmed = draftName.trim();
              if (trimmed) onRenameFolder(trimmed);
              setEditingName(false);
            }}
            style={{ display: 'flex', gap: '6px', flex: 1 }}
          >
            <input
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              autoFocus
              style={{
                flex: 1,
                background: '#0f1620',
                color: '#fff',
                border: '1px solid #7ec8e3',
                borderRadius: '5px',
                padding: '4px 8px',
                fontSize: '12.5px',
              }}
            />
            <button
              type="submit"
              style={{
                background: '#2a4a68',
                color: '#fff',
                border: 'none',
                borderRadius: '5px',
                padding: '4px 10px',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              Save
            </button>
          </form>
        ) : (
          <>
            <div>
              <div style={{ fontWeight: 700, color: '#fff', fontSize: '14px' }}>{folderName}</div>
              <div style={{ fontSize: '11.5px', color: '#8fa4ba' }}>
                Drag any desktop file onto this folder icon to store it here.
              </div>
            </div>
            <button
              onClick={() => {
                setDraftName(folderName);
                setEditingName(true);
              }}
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.14)',
                color: '#e6edf6',
                borderRadius: '5px',
                padding: '4px 9px',
                fontSize: '11.5px',
                cursor: 'pointer',
              }}
            >
              Rename
            </button>
          </>
        )}
      </div>

      {items.length === 0 ? (
        <div
          style={{
            padding: '28px 16px',
            textAlign: 'center',
            color: '#8397ab',
            border: '1px dashed rgba(255,255,255,0.14)',
            borderRadius: '8px',
            fontSize: '12.5px',
          }}
        >
          This folder is empty. Drag files from the desktop onto "{folderName}" to move them here.
        </div>
      ) : (
        <FolderMovedItemsSection
          items={items}
          onOpenItem={onOpenItem}
          onMoveToDesktop={onMoveToDesktop}
          renderIcon={renderIcon}
        />
      )}
    </div>
  );
}

export function CustomTxtFileApp({
  fileName,
  content,
  onSaveContent,
  onRenameFile,
}: {
  fileName: string;
  content: string;
  onSaveContent: (nextContent: string) => void;
  onRenameFile: (nextName: string) => void;
}) {
  const [text, setText] = useState(content);
  const [saved, setSaved] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(fileName);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', fontSize: '11.5px', color: '#9cb0c4' }}>
        {editingName ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const trimmed = draftName.trim();
              if (trimmed) {
                onRenameFile(trimmed.endsWith('.txt') ? trimmed : `${trimmed}.txt`);
              }
              setEditingName(false);
            }}
            style={{ display: 'flex', gap: '6px', flex: 1 }}
          >
            <input
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              autoFocus
              style={{
                flex: 1,
                background: '#0f1620',
                color: '#fff',
                border: '1px solid #7ec8e3',
                borderRadius: '5px',
                padding: '3px 8px',
                fontSize: '12px',
              }}
            />
            <button
              type="submit"
              style={{ background: '#2a4a68', color: '#fff', border: 'none', borderRadius: '5px', padding: '3px 9px', cursor: 'pointer', fontSize: '11.5px' }}
            >
              OK
            </button>
          </form>
        ) : (
          <button
            onClick={() => {
              setDraftName(fileName);
              setEditingName(true);
            }}
            title="Click to rename"
            style={{ background: 'none', border: 'none', color: '#cfe0f5', cursor: 'pointer', fontSize: '12px', fontFamily: '"JetBrains Mono", monospace', padding: 0 }}
          >
            {fileName} (rename)
          </button>
        )}
        <button
          onClick={() => {
            onSaveContent(text);
            soundFx.playClick(640);
            setSaved(true);
            setTimeout(() => setSaved(false), 1500);
          }}
          style={{
            background: '#2a3a4a',
            color: '#e8eef4',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: '5px',
            padding: '4px 10px',
            fontSize: '11.5px',
            cursor: 'pointer',
          }}
        >
          {saved ? 'Saved!' : 'Save'}
        </button>
      </div>
      <textarea
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          onSaveContent(e.target.value);
        }}
        placeholder="Type your notes here..."
        style={{
          flex: 1,
          minHeight: '240px',
          background: '#0e141b',
          color: '#e6edf6',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '6px',
          padding: '12px',
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '12.5px',
          lineHeight: 1.55,
          resize: 'none',
          outline: 'none',
        }}
      />
    </div>
  );
}

const WALLPAPER_PRESETS: { label: string; src: string; bgColor?: string }[] = [
  { label: 'Moo Meadow (Default)', src: '/assets/wallpaper-moo.png', bgColor: '#213a66' },
  { label: 'Moo Warm', src: '/assets/wallpaper-moo.jpg', bgColor: '#213a66' },
  { label: 'Band Show', src: '/assets/photo-band-show.png', bgColor: '#0e141b' },
  { label: 'Hir Sunset', src: '/assets/photo-hir.png', bgColor: '#161b26' },
  { label: 'Midnight Slate', src: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0b1320 100%)' },
  { label: 'Nordic Aurora', src: 'linear-gradient(135deg, #102a43 0%, #2b6cb0 50%, #2c7a7b 100%)' },
];

const WALLPAPER_MODES: { value: WallpaperMode; label: string; desc: string }[] = [
  { value: 'auto', label: 'Auto (Every Screen)', desc: 'Fills desktop; uses blurred ambient fit on mismatched screens' },
  { value: 'cover', label: 'Fill Screen (No Stretch)', desc: 'Fills screen while keeping aspect ratio' },
  { value: 'contain', label: 'Fit in Screen', desc: 'Shows the entire image without cropping' },
  { value: 'stretch', label: 'Stretch to Fit', desc: 'Stretches image to exact screen dimensions' },
  { value: 'original', label: 'Original Size', desc: 'Displays image at 1:1 native pixel size' },
  { value: 'tile', label: 'Tile', desc: 'Repeats image across the desktop' },
];

const WALLPAPER_POSITIONS: { value: WallpaperPosition; label: string }[] = [
  { value: 'center', label: 'Center' },
  { value: 'top', label: 'Top' },
  { value: 'bottom', label: 'Bottom' },
  { value: 'left', label: 'Left' },
  { value: 'right', label: 'Right' },
];

export function WallpaperApp({
  wallpaper,
  onChangeWallpaper,
}: {
  wallpaper: WallpaperConfig;
  onChangeWallpaper: (next: WallpaperConfig) => void;
}) {
  const [urlInput, setUrlInput] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChangeWallpaper({ ...wallpaper, src: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '13px', color: '#d8e3ee' }}>
      <div>
        <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#8fa4ba', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
          Display Mode (Aspect &amp; Scaling)
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))', gap: '6px' }}>
          {WALLPAPER_MODES.map((m) => {
            const active = wallpaper.mode === m.value;
            return (
              <button
                key={m.value}
                onClick={() => {
                  soundFx.playClick(600);
                  onChangeWallpaper({ ...wallpaper, mode: m.value });
                }}
                style={{
                  textAlign: 'left',
                  padding: '8px 10px',
                  borderRadius: '7px',
                  cursor: 'pointer',
                  background: active ? 'rgba(126, 200, 227, 0.18)' : 'rgba(255,255,255,0.04)',
                  border: active ? '1px solid #7ec8e3' : '1px solid rgba(255,255,255,0.1)',
                  color: '#fff',
                }}
              >
                <div style={{ fontWeight: 600, fontSize: '12px', color: active ? '#7ec8e3' : '#fff' }}>{m.label}</div>
                <div style={{ fontSize: '10.5px', color: '#9ab0c4', marginTop: '2px' }}>{m.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#8fa4ba', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
          Focal Alignment
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {WALLPAPER_POSITIONS.map((p) => {
            const active = (wallpaper.position ?? 'center') === p.value;
            return (
              <button
                key={p.value}
                onClick={() => {
                  soundFx.playClick(580);
                  onChangeWallpaper({ ...wallpaper, position: p.value });
                }}
                style={{
                  padding: '5px 11px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '11.5px',
                  fontWeight: 600,
                  background: active ? 'rgba(126, 200, 227, 0.2)' : 'rgba(255,255,255,0.04)',
                  border: active ? '1px solid #7ec8e3' : '1px solid rgba(255,255,255,0.1)',
                  color: active ? '#7ec8e3' : '#d8e3ee',
                }}
              >
                {p.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#8fa4ba', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
          Preset Wallpapers
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(135px, 1fr))', gap: '8px' }}>
          {WALLPAPER_PRESETS.map((preset) => {
            const active = wallpaper.src === preset.src;
            const isGrad = preset.src.startsWith('linear-gradient');
            return (
              <button
                key={preset.label}
                onClick={() => {
                  soundFx.playClick(620);
                  onChangeWallpaper({ ...wallpaper, src: preset.src, bgColor: preset.bgColor });
                }}
                style={{
                  padding: '5px',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  background: 'rgba(255,255,255,0.04)',
                  border: active ? '2px solid #7ec8e3' : '1px solid rgba(255,255,255,0.12)',
                  color: '#e6edf6',
                  textAlign: 'left',
                }}
              >
                <div
                  style={{
                    width: '100%',
                    height: '62px',
                    borderRadius: '5px',
                    marginBottom: '5px',
                    backgroundColor: preset.bgColor || '#152236',
                    backgroundImage: isGrad ? preset.src : `url(${preset.src})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />
                <div style={{ fontSize: '11px', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {preset.label}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', background: 'rgba(255,255,255,0.03)', padding: '10px 12px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#8fa4ba', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          Custom Image
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
          <label
            style={{
              background: '#2a4a68',
              color: '#fff',
              padding: '6px 12px',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Upload Image File
            <input type="file" accept="image/*" onChange={handleFileUpload} style={{ display: 'none' }} />
          </label>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!urlInput.trim()) return;
              onChangeWallpaper({ ...wallpaper, src: urlInput.trim() });
              setUrlInput('');
            }}
            style={{ display: 'flex', gap: '6px', flex: 1, minWidth: '180px' }}
          >
            <input
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="Or paste image URL..."
              style={{
                flex: 1,
                background: '#0e141b',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.14)',
                borderRadius: '6px',
                padding: '6px 8px',
                fontSize: '12px',
              }}
            />
            <button
              type="submit"
              style={{
                background: 'rgba(255,255,255,0.1)',
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.16)',
                borderRadius: '6px',
                padding: '6px 10px',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              Apply
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
