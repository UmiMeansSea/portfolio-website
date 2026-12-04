import { useEffect, useRef, useState } from 'react';
import { AppId, PROJECTS_DATA } from '../data/osData';
import { soundFx } from '../utils/soundFx';

interface TermLine {
  id: number;
  kind: 'cmd' | 'out' | 'accent';
  text: string;
}

const APP_ALIASES: Record<string, AppId> = {
  about: 'readme',
  'about_me.md': 'readme',
  readme: 'readme',
  cv: 'cv',
  resume: 'cv',
  projects: 'projects',
  research: 'frugal',
  ecoaware: 'ecoaware',
  bmo: 'bmo',
  music: 'ipod',
  ipod: 'ipod',
  survivors: 'survivors',
  game: 'survivors',
  poems: 'poems',
  photos: 'photos',
  camera: 'photos',
  videos: 'camcorder',
  bass: 'bass',
  club: 'french',
  lumiere: 'french',
  calendar: 'calendar',
  browser: 'browser',
  wallpaper: 'wallpaper',
  trash: 'trash',
};

export function TerminalApp({
  onOpenApp,
  onToggleCrt,
  onCatCommand,
}: {
  onOpenApp: (id: AppId) => void;
  onToggleCrt: () => void;
  onCatCommand?: (action: string, arg?: string) => void;
}) {
  const [lines, setLines] = useState<TermLine[]>([
    { id: 1, kind: 'accent', text: 'Umi_OS Shell v2.6 — Type "help" to see available commands.' },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(2);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const pushLines = (entries: { kind: TermLine['kind']; text: string }[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((e) => ({ id: idRef.current++, kind: e.kind, text: e.text })),
    ]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    setHistory((prev) => [trimmed, ...prev]);
    setHistIdx(-1);

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(' ');

    const out: { kind: TermLine['kind']; text: string }[] = [
      { kind: 'cmd', text: `umi@desktop:~$ ${trimmed}` },
    ];

    if (cmd === 'help') {
      out.push({
        kind: 'out',
        text: [
          'Commands:',
          '  neofetch        System & Aniket Karjee specs',
          '  whoami          Short bio',
          '  ls              List desktop apps & projects',
          '  open <app>      Launch app (cv, projects, bmo, bass, survivors, photos, videos...)',
          '  cat about.md    Read quick summary',
          '  cowsay <text>   Make the hill cow speak',
          '  bass            Pluck a 4-string bass note',
          '  crt             Toggle retro CRT scanline mode',
          '  clear           Clear terminal',
        ].join('\n'),
      });
    } else if (cmd === 'clear') {
      setLines([]);
      return;
    } else if (cmd === 'whoami') {
      out.push({
        kind: 'out',
        text: 'Aniket Karjee — CS Undergrad @ KIIT | Frugal AI, Model Compression & Full-Stack Systems | Bassist @ Mercury in Retrograde',
      });
    } else if (cmd === 'neofetch') {
      out.push({
        kind: 'accent',
        text: [
          '  _   _           _    ___  ____  ',
          ' | | | |_ __ ___ (_)  / _ \\/ ___| ',
          ' | | | | \'_ ` _ \\| | | | | \\___ \\ ',
          ' | |_| | | | | | | | | |_| |___) |',
          '  \\___/|_| |_| |_|_|  \\___/|____/ ',
          '----------------------------------',
          'OS:       Umi_OS v2.6 (React + Three.js)',
          'Host:     KIIT, Bhubaneswar / Kolkata',
          'Focus:    Frugal AI, INT8 QAT, Full-Stack',
          'Projects: ' + PROJECTS_DATA.map((p) => p.name).join(', '),
          'Band:     Mercury in Retrograde (4-string bass)',
          'Club:     Club Lumière (Vice President)',
        ].join('\n'),
      });
    } else if (cmd === 'ls') {
      out.push({
        kind: 'out',
        text: 'About_me.md  CV_Aniket_2026.pdf  Projects_&_Work/  research_papers/  Club_Lumiere/  Camera_Roll/  Videos/  Bass_Rig.app  BMO.app  BINARY_SURVIVORS.exe  Poems.txt  Trash/',
      });
    } else if (cmd === 'cat' && arg.toLowerCase().includes('about')) {
      out.push({
        kind: 'out',
        text: 'Hey, I\'m Aniket! I bridge full-stack systems (React, Node, PostgreSQL, MongoDB) with Frugal AI & edge deployment.',
      });
    } else if (cmd === 'cowsay') {
      const msg = arg || 'moo! check out EcoAware-Classifier!';
      const border = '-'.repeat(msg.length + 2);
      out.push({
        kind: 'out',
        text: ` ${border}\n< ${msg} >\n ${border}\n        \\   ^__^\n         \\  (oo)\\_______\n            (__)\\       )\\/\\\n                ||----w |\n                ||     ||`,
      });
      soundFx.playMoo();
    } else if (cmd === 'bass') {
      const notes = [82.4, 98.0, 110.0, 146.8];
      soundFx.playBassNote(notes[Math.floor(Math.random() * notes.length)] * 2);
      out.push({ kind: 'accent', text: '♪ Twang! Plucked a bass note.' });
    } else if (cmd === 'crt') {
      onToggleCrt();
      out.push({ kind: 'accent', text: 'Toggled CRT / Night Scanline mode.' });
    } else if (cmd === 'open') {
      const target = APP_ALIASES[arg.toLowerCase()];
      if (target) {
        onOpenApp(target);
        out.push({ kind: 'accent', text: `Launching ${target}...` });
      } else {
        out.push({ kind: 'out', text: `Unknown app "${arg}". Try: open projects, open cv, open bmo, open bass` });
      }
    } else if (cmd === 'nekodev') {
      const subParts = arg.trim().split(/\s+/);
      const sub = (subParts[0] || '').toLowerCase();
      const rest = subParts.slice(1).join(' ');
      const valid = ['walk', 'sit', 'lean', 'nap', 'sleep', 'code', 'laptop', 'juice', 'music', 'bored', 'shocked', 'blast', 'pet', 'say'];
      if (valid.includes(sub) && onCatCommand) {
        onCatCommand(sub, rest || undefined);
        out.push({ kind: 'accent', text: `[DEV] Cat state -> ${sub}${rest ? ` ("${rest}")` : ''}` });
      } else {
        out.push({
          kind: 'accent',
          text: '[DEV] Usage: nekodev <walk|sit|lean|nap|code|juice|music|bored|shocked|blast|pet|say <msg>>',
        });
      }
    } else if (cmd === 'sudo') {
      out.push({ kind: 'out', text: 'Nice try! Only Toes the cat has root access here.' });
    } else {
      out.push({ kind: 'out', text: `Command not found: ${cmd}. Type "help" for commands.` });
    }

    pushLines(out);
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        background: '#090e14',
        borderRadius: '8px',
        padding: '12px',
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '12px',
        color: '#d4e2f0',
      }}
    >
      <div className="os-scroll" style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {lines.map((l) => (
          <pre
            key={l.id}
            style={{
              margin: 0,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              fontFamily: 'inherit',
              lineHeight: 1.5,
              color: l.kind === 'cmd' ? '#81b29a' : l.kind === 'accent' ? '#7ec8e3' : '#d4e2f0',
            }}
          >
            {l.text}
          </pre>
        ))}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          soundFx.playClick(520);
          runCommand(input);
          setInput('');
        }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          borderTop: '1px solid rgba(255,255,255,0.1)',
          paddingTop: '8px',
          marginTop: '8px',
        }}
      >
        <span style={{ color: '#81b29a', fontWeight: 700 }}>umi@desktop:~$</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowUp' && history.length > 0) {
              e.preventDefault();
              const nextIdx = Math.min(history.length - 1, histIdx + 1);
              setHistIdx(nextIdx);
              setInput(history[nextIdx]);
            } else if (e.key === 'ArrowDown') {
              e.preventDefault();
              const nextIdx = histIdx - 1;
              if (nextIdx < 0) {
                setHistIdx(-1);
                setInput('');
              } else {
                setHistIdx(nextIdx);
                setInput(history[nextIdx]);
              }
            }
          }}
          placeholder="type 'help' or 'neofetch'..."
          autoFocus
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: '#fff',
            fontFamily: 'inherit',
            fontSize: '12px',
          }}
        />
      </form>
    </div>
  );
}
