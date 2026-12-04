import { useEffect, useRef, useState } from 'react';
import { ListMusic, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { soundFx } from '../utils/soundFx';

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  src: string;
  coverColor: string;
}

const SONGS_PLAYLIST: MusicTrack[] = [
  {
    id: 's1',
    title: 'All Flowers in Time (Demo)',
    artist: 'Aniket Karjee',
    src: '/songs/all-flowers-in-time-demo.mp3',
    coverColor: '#3a5a40',
  },
  {
    id: 's2',
    title: 'Project Fantasia',
    artist: 'Aniket Karjee',
    src: '/songs/project%20fantasia.mp3',
    coverColor: '#3d5a80',
  },
  {
    id: 's3',
    title: 'newsong',
    artist: 'Aniket Karjee',
    src: '/songs/newsong.mp3',
    coverColor: '#6d597a',
  },
  {
    id: 's4',
    title: 'idk',
    artist: 'Aniket Karjee',
    src: '/songs/idk.wav',
    coverColor: '#5c4d7d',
  },
  {
    id: 's5',
    title: 'pp',
    artist: 'Aniket Karjee',
    src: '/songs/pp.wav',
    coverColor: '#4a5759',
  },
];

export function IPodApp({ compact = false }: { compact?: boolean }) {
  const [trackIdx, setTrackIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [showList, setShowList] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const track = SONGS_PLAYLIST[trackIdx];

  useEffect(() => {
    const audio = new Audio(track.src);
    audio.volume = muted ? 0 : volume;
    audioRef.current = audio;

    const onLoaded = () => {
      if (Number.isFinite(audio.duration)) setDuration(Math.floor(audio.duration));
    };
    const onTime = () => {
      setElapsed(Math.floor(audio.currentTime));
      if (Number.isFinite(audio.duration)) setDuration(Math.floor(audio.duration));
    };
    const onEnded = () => {
      setTrackIdx((i) => (i + 1) % SONGS_PLAYLIST.length);
      setElapsed(0);
    };

    audio.addEventListener('loadedmetadata', onLoaded);
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('ended', onEnded);

    if (playing) {
      audio.play().catch(() => {});
    }

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', onLoaded);
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('ended', onEnded);
      audioRef.current = null;
    };
  }, [track.src]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = muted ? 0 : volume;
  }, [volume, muted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [playing]);

  const togglePlay = () => {
    soundFx.playClick(620);
    setPlaying((p) => !p);
  };

  const nextTrack = () => {
    soundFx.playClick(580);
    setTrackIdx((i) => (i + 1) % SONGS_PLAYLIST.length);
    setElapsed(0);
  };

  const prevTrack = () => {
    soundFx.playClick(520);
    setTrackIdx((i) => (i - 1 + SONGS_PLAYLIST.length) % SONGS_PLAYLIST.length);
    setElapsed(0);
  };

  const seekTo = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.currentTime = pct * duration;
    setElapsed(Math.floor(audio.currentTime));
  };

  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const pct = duration > 0 ? Math.min(100, (elapsed / duration) * 100) : 0;

  return (
    <div
      style={{
        width: compact ? '216px' : '260px',
        background:
          'repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, transparent 1px, transparent 3px), linear-gradient(180deg, rgba(135, 165, 205, 0.34) 0%, rgba(45, 70, 110, 0.44) 100%)',
        backdropFilter: 'blur(20px) saturate(135%)',
        border: '1px solid rgba(255, 255, 255, 0.32)',
        borderRadius: '18px',
        padding: '12px 14px',
        boxShadow: '0 14px 32px rgba(8, 15, 30, 0.38), inset 0 1px 0 rgba(255,255,255,0.32)',
        color: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
      }}
    >
      {/* Track Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div
          style={{
            width: '40px',
            height: '40px',
            borderRadius: '8px',
            background: `linear-gradient(135deg, ${track.coverColor}, #141c26)`,
            border: '1px solid rgba(255,255,255,0.28)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '17px',
            flexShrink: 0,
          }}
        >
          ♫
        </div>
        <div style={{ flex: 1, overflow: 'hidden' }}>
          <div style={{ fontSize: '12px', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {track.title}
          </div>
          <div style={{ fontSize: '10.5px', color: '#cfe0f5' }}>{track.artist}</div>
        </div>
        <button
          onClick={() => {
            soundFx.playClick(540);
            setShowList((s) => !s);
          }}
          title="Playlist"
          style={{
            background: showList ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '6px',
            color: '#fff',
            padding: '5px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <ListMusic size={13} />
        </button>
      </div>

      {/* Expandable Playlist */}
      {showList && (
        <div
          className="os-scroll"
          style={{
            maxHeight: '112px',
            overflowY: 'auto',
            background: 'rgba(10, 16, 26, 0.5)',
            borderRadius: '8px',
            padding: '4px',
            border: '1px solid rgba(255,255,255,0.14)',
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
          }}
        >
          {SONGS_PLAYLIST.map((t, i) => (
            <button
              key={t.id}
              onClick={() => {
                soundFx.playClick(640);
                setTrackIdx(i);
                setElapsed(0);
                setPlaying(true);
              }}
              style={{
                background: i === trackIdx ? 'rgba(126, 200, 227, 0.25)' : 'transparent',
                border: 'none',
                borderRadius: '5px',
                padding: '4px 7px',
                color: i === trackIdx ? '#fff' : '#cbd9e8',
                fontSize: '11px',
                textAlign: 'left',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {i + 1}. {t.title}
            </button>
          ))}
        </div>
      )}

      {/* Progress Scrubber */}
      <div>
        <div
          onPointerDown={(e) => e.stopPropagation()}
          onClick={seekTo}
          style={{
            height: '6px',
            background: 'rgba(255,255,255,0.18)',
            borderRadius: '999px',
            overflow: 'hidden',
            cursor: 'pointer',
            marginBottom: '4px',
          }}
        >
          <div style={{ width: `${pct}%`, height: '100%', background: '#7ec8e3', borderRadius: '999px' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9.5px', fontFamily: '"JetBrains Mono", monospace', color: '#cfe0f5' }}>
          <span>{fmt(elapsed)}</span>
          <span>{trackIdx + 1}/{SONGS_PLAYLIST.length}</span>
          <span>{duration > 0 ? `-${fmt(Math.max(0, duration - elapsed))}` : '--:--'}</span>
        </div>
      </div>

      {/* Transport Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px' }}>
        <button onClick={prevTrack} style={ctrlBtnStyle} title="Previous">
          <SkipBack size={16} />
        </button>
        <button
          onClick={togglePlay}
          title={playing ? 'Pause' : 'Play'}
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            background: '#ffffff',
            color: '#172538',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(0,0,0,0.28)',
          }}
        >
          {playing ? <Pause size={16} fill="#172538" /> : <Play size={16} fill="#172538" style={{ marginLeft: '2px' }} />}
        </button>
        <button onClick={nextTrack} style={ctrlBtnStyle} title="Next">
          <SkipForward size={16} />
        </button>
      </div>

      {/* Sleek Volume Bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <button
          onClick={() => {
            soundFx.playClick(540);
            setMuted((m) => !m);
          }}
          title={muted ? 'Unmute' : 'Mute'}
          style={{
            background: 'none',
            border: 'none',
            color: '#dbe8f7',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            padding: 0,
          }}
        >
          {muted || volume === 0 ? <VolumeX size={13} /> : <Volume2 size={13} />}
        </button>
        <div
          onPointerDown={(e) => {
            e.stopPropagation();
            const bar = e.currentTarget;
            const update = (clientX: number) => {
              const rect = bar.getBoundingClientRect();
              const v = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
              setVolume(v);
              if (v > 0 && muted) setMuted(false);
            };
            update(e.clientX);
            const onMove = (ev: PointerEvent) => update(ev.clientX);
            const onUp = () => {
              window.removeEventListener('pointermove', onMove);
              window.removeEventListener('pointerup', onUp);
            };
            window.addEventListener('pointermove', onMove);
            window.addEventListener('pointerup', onUp);
          }}
          style={{
            flex: 1,
            height: '8px',
            borderRadius: '999px',
            background: 'rgba(255,255,255,0.2)',
            position: 'relative',
            cursor: 'pointer',
          }}
        >
          <div style={{ width: `${(muted ? 0 : volume) * 100}%`, height: '100%', borderRadius: '999px', background: '#7ec8e3' }} />
          <div
            style={{
              position: 'absolute',
              top: '50%',
              left: `${(muted ? 0 : volume) * 100}%`,
              transform: 'translate(-50%, -50%)',
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: '#ffffff',
              boxShadow: '0 1px 3px rgba(0,0,0,0.35)',
            }}
          />
        </div>
        <span style={{ fontSize: '9.5px', fontFamily: '"JetBrains Mono", monospace', color: '#cfe0f5', minWidth: '26px', textAlign: 'right' }}>
          {muted ? '0%' : `${Math.round(volume * 100)}%`}
        </span>
      </div>
    </div>
  );
}

const ctrlBtnStyle: React.CSSProperties = {
  background: 'rgba(255,255,255,0.1)',
  border: '1px solid rgba(255,255,255,0.18)',
  borderRadius: '50%',
  width: '28px',
  height: '28px',
  color: '#fff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
};
