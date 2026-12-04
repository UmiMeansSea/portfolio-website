import { useState } from 'react';
import { ArrowLeft, Bookmark, BookOpen, ExternalLink, Heart, Home, Moon, Search, Sun, User } from 'lucide-react';
import { soundFx } from '../utils/soundFx';

interface LiteraryPost {
  id: string;
  title: string;
  author: string;
  handle: string;
  category: string;
  readTime: string;
  excerpt: string;
  body: string[];
}

const SAMPLE_POSTS: LiteraryPost[] = [
  {
    id: 'p1',
    title: 'Notes on Digital Sobriety and Slow Rain',
    author: 'Aniket Karjee',
    handle: '@aniket',
    category: 'Essays',
    readTime: '4 min read',
    excerpt: 'Why small, intentional software outlives loud architectures—and why poetry still belongs in terminals.',
    body: [
      'Every era invents a louder machine, yet the sentences we return to are almost always quiet. Between late-night compiles in Bhubaneswar and monsoon trains out of Kolkata, the best tools felt like notebooks rather than billboards.',
      'To build frugally is not to build less; it is to care about every byte, every watt, and every reader who opens a page on an aging screen.',
    ],
  },
  {
    id: 'p2',
    title: 'Three Nocturnes for Four Strings',
    author: 'Aniket Karjee',
    handle: '@aniket',
    category: 'Poetry',
    readTime: '2 min read',
    excerpt: 'The fan clicks in 3/4 time, quantizing the dark into smaller floats.',
    body: [
      'The fan clicks in 3/4 time,\nquantizing the dark into smaller floats.\nOutside, a train forgets its weight\nand leaves only static on the rails.',
      'We tuned the low E down a half-step\njust to hear the room breathe back.',
    ],
  },
  {
    id: 'p3',
    title: 'Letters from the Second-Floor Library',
    author: 'A. Sen',
    handle: '@asen',
    category: 'Short Fiction',
    readTime: '6 min read',
    excerpt: 'Someone kept leaving underlined paperbacks on the radiator every Tuesday before dusk.',
    body: [
      'By November the margins had become a dialogue between two strangers who never shared a table.',
      'One wrote in pencil, the other in faded burgundy ink—each defending a different ending to the same winter.',
    ],
  },
];

export function RomanticistsApp() {
  const [dark, setDark] = useState(true); // Romantic Dark (#420C14) default matching screenshot
  const [tab, setTab] = useState<'home' | 'bookmarks' | 'profile'>('home');
  const [selectedPost, setSelectedPost] = useState<LiteraryPost | null>(null);
  const [category, setCategory] = useState('All');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [liked, setLiked] = useState<string[]>(['p2']);
  const [bookmarked, setBookmarked] = useState<string[]>(['p1', 'p2']);
  const [readerFontSize, setReaderFontSize] = useState(13.5);
  const [profileTab, setProfileTab] = useState<'Published' | 'Drafts' | 'Collections'>('Published');

  const theme = dark
    ? {
        bg: '#420C14',
        surfaceLow: '#5A161E',
        card: '#732C2C',
        text: '#EFF7CF',
        muted: '#BAD9B5',
        primary: '#BAD9B5',
        onPrimary: '#420C14',
        border: 'rgba(186, 217, 181, 0.22)',
      }
    : {
        bg: '#EFF7CF',
        surfaceLow: '#E5EFD3',
        card: '#FFFFFF',
        text: '#420C14',
        muted: '#7E766D',
        primary: '#732C2C',
        onPrimary: '#EFF7CF',
        border: 'rgba(171, 163, 97, 0.32)',
      };

  const toggleLike = (id: string) => {
    soundFx.playClick(620);
    setLiked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleBookmark = (id: string) => {
    soundFx.playClick(580);
    setBookmarked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const filteredPosts = SAMPLE_POSTS.filter((p) => {
    const matchCat = category === 'All' || p.category === category;
    const matchQ =
      !query.trim() ||
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', height: isMobile ? '100%' : 'auto' }}>
      {/* Sleek Phone Chassis (Desktop) / Full-bleed App (Mobile) */}
      <div
        style={{
          width: isMobile ? '100%' : '320px',
          height: isMobile ? 'calc(100% - 26px)' : '520px',
          borderRadius: isMobile ? '14px' : '34px',
          background: isMobile ? 'transparent' : '#111113',
          padding: isMobile ? '0' : '10px',
          boxShadow: isMobile ? 'none' : '0 22px 48px rgba(0, 0, 0, 0.55), inset 0 0 0 2px #2c2c32',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Phone Screen */}
        <div
          style={{
            flex: 1,
            borderRadius: isMobile ? '12px' : '25px',
            background: theme.bg,
            color: theme.text,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            fontFamily: '"Inter", sans-serif',
            transition: 'background 0.2s ease, color 0.2s ease',
          }}
        >
          {!isMobile && (
            <div
              style={{
                height: '26px',
                padding: '0 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '10px',
                fontWeight: 600,
                flexShrink: 0,
              }}
            >
              <span>9:41</span>
              <div style={{ width: '68px', height: '14px', borderRadius: '999px', background: '#09090b' }} />
              <span>5G</span>
            </div>
          )}

          {/* AppBar */}
          <div
            style={{
              height: '42px',
              padding: '0 12px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: `1px solid ${theme.border}`,
              flexShrink: 0,
            }}
          >
            {selectedPost ? (
              <button
                onClick={() => setSelectedPost(null)}
                style={{ background: 'none', border: 'none', color: theme.primary, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}
              >
                <ArrowLeft size={16} /> Back
              </button>
            ) : (
              <button
                onClick={() => setSearchOpen((s) => !s)}
                style={{ background: 'none', border: 'none', color: theme.primary, cursor: 'pointer', display: 'flex' }}
                title="Search"
              >
                <Search size={16} />
              </button>
            )}

            <span
              style={{
                fontFamily: '"EB Garamond", Georgia, serif',
                fontSize: '18px',
                fontWeight: 600,
                color: dark ? '#EFF7CF' : '#732C2C',
                letterSpacing: '-0.3px',
              }}
            >
              The 21st Romanticists
            </span>

            <button
              onClick={() => {
                soundFx.playClick(540);
                setDark((d) => !d);
              }}
              title={dark ? 'Switch to Sage Light' : 'Switch to Romantic Dark'}
              style={{ background: 'none', border: 'none', color: theme.primary, cursor: 'pointer', display: 'flex' }}
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>

          {/* Search Bar */}
          {searchOpen && !selectedPost && (
            <div style={{ padding: '6px 12px', borderBottom: `1px solid ${theme.border}` }}>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search poems, essays, authors..."
                style={{
                  width: '100%',
                  background: theme.surfaceLow,
                  border: `1px solid ${theme.border}`,
                  borderRadius: '8px',
                  padding: '5px 10px',
                  fontSize: '11.5px',
                  color: theme.text,
                  outline: 'none',
                }}
              />
            </div>
          )}

          {/* Screen Body */}
          <div className="os-scroll" style={{ flex: 1, overflowY: 'auto', padding: '12px' }}>
            {selectedPost ? (
              /* Immersive Reading Mode (post_detail.dart) */
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.8px', color: theme.muted }}>
                    {selectedPost.category} · {selectedPost.readTime}
                  </span>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <button onClick={() => setReaderFontSize((s) => Math.max(11.5, s - 1))} style={readerBtn(theme)}>
                      A-
                    </button>
                    <button onClick={() => setReaderFontSize((s) => Math.min(18, s + 1))} style={readerBtn(theme)}>
                      A+
                    </button>
                  </div>
                </div>

                <h2 style={{ fontFamily: '"EB Garamond", Georgia, serif', fontSize: '21px', lineHeight: 1.2, fontWeight: 600 }}>
                  {selectedPost.title}
                </h2>
                <div style={{ fontSize: '11px', color: theme.muted }}>
                  By {selectedPost.author} ({selectedPost.handle})
                </div>

                <div
                  style={{
                    fontFamily: '"EB Garamond", Georgia, serif',
                    fontSize: `${readerFontSize}px`,
                    lineHeight: 1.65,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    marginTop: '4px',
                  }}
                >
                  {selectedPost.body.map((para, idx) => (
                    <p key={idx} style={{ whiteSpace: 'pre-line' }}>
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            ) : tab === 'home' ? (
              /* Home Feed (home_screen.dart) */
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '2px' }}>
                  {['All', 'Poetry', 'Essays', 'Short Fiction'].map((c) => (
                    <button
                      key={c}
                      onClick={() => setCategory(c)}
                      style={{
                        background: category === c ? theme.primary : theme.surfaceLow,
                        color: category === c ? theme.onPrimary : theme.text,
                        border: `1px solid ${theme.border}`,
                        borderRadius: '999px',
                        padding: '3px 10px',
                        fontSize: '10.5px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        flexShrink: 0,
                      }}
                    >
                      {c}
                    </button>
                  ))}
                </div>

                {filteredPosts.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      soundFx.playClick(580);
                      setSelectedPost(p);
                    }}
                    style={{
                      background: dark ? theme.surfaceLow : theme.card,
                      border: `1px solid ${theme.border}`,
                      borderRadius: '14px',
                      padding: '12px',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: theme.muted, marginBottom: '4px' }}>
                      <span>{p.category}</span>
                      <span>{p.readTime}</span>
                    </div>
                    <h3 style={{ fontFamily: '"EB Garamond", Georgia, serif', fontSize: '17px', fontWeight: 600, lineHeight: 1.2, marginBottom: '4px' }}>
                      {p.title}
                    </h3>
                    <p style={{ fontSize: '11.5px', opacity: 0.85, lineHeight: 1.45, marginBottom: '8px' }}>{p.excerpt}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '10.5px', color: theme.muted }}>{p.author}</span>
                      <div style={{ display: 'flex', gap: '10px' }} onClick={(e) => e.stopPropagation()}>
                        <button onClick={() => toggleLike(p.id)} style={{ background: 'none', border: 'none', color: liked.includes(p.id) ? '#fb7185' : theme.muted, cursor: 'pointer', display: 'flex' }}>
                          <Heart size={14} fill={liked.includes(p.id) ? '#fb7185' : 'none'} />
                        </button>
                        <button onClick={() => toggleBookmark(p.id)} style={{ background: 'none', border: 'none', color: bookmarked.includes(p.id) ? theme.primary : theme.muted, cursor: 'pointer', display: 'flex' }}>
                          <Bookmark size={14} fill={bookmarked.includes(p.id) ? theme.primary : 'none'} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : tab === 'bookmarks' ? (
              /* Bookmarks Screen (bookmarks_screen.dart) */
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ fontFamily: '"EB Garamond", Georgia, serif', fontSize: '18px', fontWeight: 600 }}>
                  Saved Bookmarks ({bookmarked.length})
                </div>
                {SAMPLE_POSTS.filter((p) => bookmarked.includes(p.id)).map((p) => (
                  <div
                    key={p.id}
                    onClick={() => setSelectedPost(p)}
                    style={{
                      background: dark ? theme.surfaceLow : theme.card,
                      border: `1px solid ${theme.border}`,
                      borderRadius: '12px',
                      padding: '10px 12px',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ fontFamily: '"EB Garamond", Georgia, serif', fontSize: '16px', fontWeight: 600 }}>{p.title}</div>
                    <div style={{ fontSize: '10.5px', color: theme.muted }}>{p.author} · {p.readTime}</div>
                  </div>
                ))}
              </div>
            ) : (
              /* Profile Screen (profile_screen.dart — matches screenshot 1:1!) */
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', paddingTop: '6px' }}>
                <img
                  src="/assets/bass-cutout.png"
                  alt="Aniket Karjee"
                  style={{
                    width: '66px',
                    height: '66px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: `2px solid ${theme.primary}`,
                    background: theme.surfaceLow,
                  }}
                />
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: '"EB Garamond", Georgia, serif', fontSize: '20px', fontWeight: 600 }}>
                    Aniket Karjee
                  </div>
                  <div style={{ fontSize: '11px', color: theme.muted }}>@aniket</div>
                </div>

                <button
                  onClick={() => soundFx.playClick(600)}
                  style={{
                    width: '100%',
                    background: theme.primary,
                    color: theme.onPrimary,
                    border: 'none',
                    borderRadius: '6px',
                    padding: '7px',
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.8px',
                    cursor: 'pointer',
                  }}
                >
                  EDIT PROFILE
                </button>

                {/* Profile Tabs */}
                <div style={{ display: 'flex', width: '100%', borderBottom: `1px solid ${theme.border}` }}>
                  {(['Published', 'Drafts', 'Collections'] as const).map((pt) => (
                    <button
                      key={pt}
                      onClick={() => setProfileTab(pt)}
                      style={{
                        flex: 1,
                        background: 'none',
                        border: 'none',
                        borderBottom: profileTab === pt ? `2px solid ${theme.primary}` : '2px solid transparent',
                        color: profileTab === pt ? theme.text : theme.muted,
                        padding: '6px 0',
                        fontSize: '11px',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {pt}
                    </button>
                  ))}
                </div>

                <div style={{ width: '100%', fontSize: '11.5px', opacity: 0.9 }}>
                  {profileTab === 'Published' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {SAMPLE_POSTS.slice(0, 2).map((p) => (
                        <div
                          key={p.id}
                          onClick={() => setSelectedPost(p)}
                          style={{ background: theme.surfaceLow, padding: '8px 10px', borderRadius: '8px', cursor: 'pointer' }}
                        >
                          <div style={{ fontFamily: '"EB Garamond", Georgia, serif', fontSize: '14.5px', fontWeight: 600 }}>{p.title}</div>
                          <div style={{ fontSize: '10px', color: theme.muted }}>{p.category} · {p.readTime}</div>
                        </div>
                      ))}
                    </div>
                  )}
                  {profileTab === 'Drafts' && <div style={{ textAlign: 'center', padding: '16px', color: theme.muted }}>1 draft saved offline</div>}
                  {profileTab === 'Collections' && <div style={{ textAlign: 'center', padding: '16px', color: theme.muted }}>Midnight Reads · Sobriété</div>}
                </div>
              </div>
            )}
          </div>

          {/* Flutter NavigationBar */}
          <nav
            style={{
              height: '52px',
              background: theme.surfaceLow,
              borderTop: `1px solid ${theme.border}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-around',
              flexShrink: 0,
            }}
          >
            {[
              { id: 'home', label: 'Home', icon: <Home size={16} /> },
              { id: 'bookmarks', label: 'Saved', icon: <BookOpen size={16} /> },
              { id: 'profile', label: 'Profile', icon: <User size={16} /> },
            ].map((item) => {
              const active = tab === item.id && !selectedPost;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    soundFx.playClick(560);
                    setSelectedPost(null);
                    setTab(item.id as 'home' | 'bookmarks' | 'profile');
                  }}
                  style={{
                    background: active ? `${theme.primary}26` : 'transparent',
                    border: 'none',
                    borderRadius: '12px',
                    padding: '4px 14px',
                    color: active ? theme.primary : theme.muted,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '2px',
                    fontSize: '10px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Home Indicator */}
          <div style={{ height: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: theme.surfaceLow }}>
            <div style={{ width: '90px', height: '3.5px', borderRadius: '999px', background: theme.muted, opacity: 0.45 }} />
          </div>
        </div>
      </div>

      <a
        href="https://github.com/UmiMeansSea/21stRomanticists"
        target="_blank"
        rel="noreferrer"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '5px',
          fontSize: '11.5px',
          color: '#cfe0f5',
          textDecoration: 'underline',
        }}
      >
        View Flutter Source on GitHub <ExternalLink size={11} />
      </a>
    </div>
  );
}

const readerBtn = (theme: { surfaceLow: string; border: string; text: string }): React.CSSProperties => ({
  background: theme.surfaceLow,
  border: `1px solid ${theme.border}`,
  color: theme.text,
  borderRadius: '5px',
  padding: '2px 7px',
  fontSize: '11px',
  fontWeight: 700,
  cursor: 'pointer',
});
