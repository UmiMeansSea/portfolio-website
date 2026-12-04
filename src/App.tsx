import { useEffect, useRef, useState } from 'react';
import { CloudLightning, Compass, Monitor, Search, Volume2, VolumeX } from 'lucide-react';
import { DesktopScene3D, WallpaperConfig } from './components/DesktopScene3D';
import { ClapperboardIcon } from './components/ClapperboardIcon';
import { BootSplash } from './components/BootSplash';
import { CatCommand, DesktopCatBuddy } from './components/DesktopCatBuddy';
import { LockScreen } from './components/LockScreen';
import { TerminalApp } from './components/TerminalApp';
import { OSWindow } from './components/OSWindow';
import {
  BassRigApp,
  CalendarApp,
  CamcorderApp,
  CustomFolderApp,
  CustomTxtFileApp,
  CVApp,
  FolderItemEntry,
  FrenchClubApp,
  PhotosApp,
  PoemsApp,
  ProjectsApp,
  ReadmeApp,
  TrashApp,
  WallpaperApp,
} from './components/OSApps';
import { EcoAwareClassifierApp, GreenAIProjectsFolder } from './components/GreenAIApps';
import { BMOApp } from './components/BMOApp';
import { IPodApp } from './components/IPodApp';
import { BinarySurvivorsApp } from './components/BinarySurvivorsApp';
import { BrowserApp, BrowserTabId } from './components/BrowserApp';
import { RomanticistsApp } from './components/RomanticistsApp';
import { MobilePhoneHome } from './components/MobilePhoneHome';
import { AppId, CAMERA_ROLL_ITEMS, PROJECTS_DATA } from './data/osData';
import { soundFx } from './utils/soundFx';

interface WindowState {
  id: string;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  minimized: boolean;
}

const APP_CONFIG: Record<AppId, { title: string; width: number; height: number }> = {
  readme: { title: 'About me', width: 620, height: 530 },
  cv: { title: 'CV_Aniket_2026.pdf', width: 650, height: 550 },
  frugal: { title: 'research papers', width: 540, height: 360 },
  ecoaware: { title: 'EcoAware-Classifier', width: 660, height: 600 },
  bmo: { title: 'BMO — Offline French Tutor', width: 580, height: 540 },
  ipod: { title: 'Music Player', width: 320, height: 320 },
  survivors: { title: 'BINARY_SURVIVORS.exe', width: 720, height: 560 },
  projects: { title: 'Projects_&_Work', width: 680, height: 520 },
  poems: { title: 'Poems.txt', width: 470, height: 410 },
  photos: { title: 'Camera_Roll', width: 540, height: 450 },
  camcorder: { title: 'Videos', width: 640, height: 470 },
  bass: { title: 'Bass_Rig.app', width: 520, height: 390 },
  french: { title: 'Club Lumière', width: 540, height: 460 },
  calendar: { title: 'Calendar', width: 410, height: 510 },
  browser: { title: 'Browser — Project Demos', width: 700, height: 520 },
  romanticists: { title: 'The 21st Romanticists', width: 375, height: 615 },
  terminal: { title: 'umi_term.exe', width: 560, height: 400 },
  wallpaper: { title: 'Wallpaper Settings', width: 540, height: 470 },
  trash: { title: 'Trash', width: 480, height: 460 },
};

type ShortcutId = AppId | 'github';

const SCATTERED_SHORTCUTS: {
  id: ShortcutId;
  label: string;
  leftPct: number;
  topPct: number;
  kind: 'folder' | 'doc-red' | 'doc-blue' | 'doc-yellow' | 'photo' | 'video' | 'cloud' | 'smiley' | 'github' | 'bmo' | 'survivors' | 'browser' | 'romanticists' | 'terminal';
  thumb?: string;
}[] = [
  { id: 'frugal', label: 'research papers', leftPct: 0.16, topPct: 0.14, kind: 'folder' },
  { id: 'projects', label: 'Projects_&_Work', leftPct: 0.56, topPct: 0.12, kind: 'folder' },
  { id: 'cv', label: 'CV_Aniket_2026.pdf', leftPct: 0.08, topPct: 0.36, kind: 'doc-red' },
  { id: 'french', label: 'Club Lumière', leftPct: 0.28, topPct: 0.40, kind: 'folder' },
  { id: 'poems', label: 'Poems.txt', leftPct: 0.46, topPct: 0.28, kind: 'doc-yellow' },
  { id: 'bass', label: 'Bass_Rig.app', leftPct: 0.56, topPct: 0.36, kind: 'cloud' },
  { id: 'photos', label: 'Camera_Roll', leftPct: 0.10, topPct: 0.62, kind: 'photo', thumb: '/assets/photo-band-show.png' },
  { id: 'camcorder', label: 'Videos', leftPct: 0.36, topPct: 0.14, kind: 'video' },
  { id: 'readme', label: 'About_me.md', leftPct: 0.26, topPct: 0.64, kind: 'doc-blue' },
  { id: 'browser', label: 'Browser', leftPct: 0.18, topPct: 0.48, kind: 'browser' },
  { id: 'romanticists', label: '21st Romanticists', leftPct: 0.38, topPct: 0.66, kind: 'romanticists' },
  { id: 'bmo', label: 'BMO.app', leftPct: 0.64, topPct: 0.56, kind: 'bmo' },
  { id: 'survivors', label: 'BINARY_SURVIVORS.exe', leftPct: 0.44, topPct: 0.52, kind: 'survivors' },
  { id: 'terminal', label: 'umi_term.exe', leftPct: 0.72, topPct: 0.44, kind: 'terminal' },
  { id: 'github', label: 'GitHub\nUmiMeansSea', leftPct: 0.66, topPct: 0.22, kind: 'github' },
  { id: 'trash', label: 'Totally not a virus.\nTrust me... i am an angel', leftPct: 0.72, topPct: 0.66, kind: 'smiley' },
];

// ==================== TILE GRID SYSTEM ====================
const ORIGIN_X = 18;
const ORIGIN_Y = 42;
const CELL_W = 128;
const CELL_H = 108;

type TileCoord = { col: number; row: number };
type ShortcutTiles = Record<ShortcutId, TileCoord>;
type WidgetKey = 'clock' | 'ipod';

interface WidgetTiles {
  clock: TileCoord; // 2x1 tiles
  ipod: TileCoord;  // 2x2 tiles
}

const WIDGET_SPAN: Record<WidgetKey, { cols: number; rows: number }> = {
  clock: { cols: 2, rows: 1 },
  ipod: { cols: 2, rows: 2 },
};

const STORAGE_KEY = 'aniket_os_tiles_v3';
const TRASH_STORAGE_KEY = 'aniket_os_trashed_v1';
const WIDGET_STORAGE_KEY = 'aniket_os_widget_tiles_v2';
const WALLPAPER_STORAGE_KEY = 'aniket_os_wallpaper_v1';
const CUSTOM_ITEMS_STORAGE_KEY = 'aniket_os_custom_items_v1';
const FOLDER_MAP_STORAGE_KEY = 'aniket_os_folder_map_v1';
const STICKY_STORAGE_KEY = 'umi_os_sticky_notes_v2';
const CRT_STORAGE_KEY = 'umi_os_crt_v1';

interface StickyNote {
  id: string;
  x: number;
  y: number;
  color: string;
  text: string;
}

const STICKY_COLORS = ['#fef08a', '#fbcfe8', '#bbf7d0', '#bae6fd'];

const STICKY_TODO_ITEMS: { app: AppId; label: string }[] = [
  { app: 'cv', label: 'Latest CV & Zenodo papers' },
  { app: 'projects', label: 'GitHub projects & demos' },
  { app: 'ecoaware', label: 'EcoAware pruning curve' },
  { app: 'bmo', label: 'BMO offline French tutor' },
  { app: 'survivors', label: 'BINARY_SURVIVORS.exe' },
];

function getDefaultStickyNotes(): StickyNote[] {
  const defaultX =
    typeof window !== 'undefined'
      ? Math.max(520, Math.min(window.innerWidth - 520, 760))
      : 760;
  return [
    {
      id: 'sticky_welcome',
      x: defaultX,
      y: 96,
      color: '#fef08a',
      text: "Hi! nice to see you\nif this is your first time here\nHere's a to-do list:",
    },
  ];
}

function loadStickyNotes(): StickyNote[] {
  try {
    const raw = localStorage.getItem(STICKY_STORAGE_KEY);
    if (!raw) return getDefaultStickyNotes();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : getDefaultStickyNotes();
  } catch {
    return getDefaultStickyNotes();
  }
}

interface CustomDesktopItem {
  id: string;
  type: 'folder' | 'txt';
  label: string;
  content?: string;
  tile: TileCoord;
}

const DEFAULT_WALLPAPER: WallpaperConfig = {
  src: '/assets/wallpaper-moo.png',
  mode: 'auto',
  position: 'bottom',
  bgColor: '#213a66',
};

function loadWallpaper(): WallpaperConfig {
  try {
    const raw = localStorage.getItem(WALLPAPER_STORAGE_KEY);
    if (!raw) return DEFAULT_WALLPAPER;
    const parsed = JSON.parse(raw) as Partial<WallpaperConfig>;
    return {
      src: parsed.src || DEFAULT_WALLPAPER.src,
      mode: parsed.mode || 'auto',
      position: parsed.position || (parsed.src?.includes('wallpaper-moo') ? 'bottom' : 'center'),
      bgColor: parsed.bgColor || DEFAULT_WALLPAPER.bgColor,
    };
  } catch {
    return DEFAULT_WALLPAPER;
  }
}

function loadCustomItems(): CustomDesktopItem[] {
  try {
    const raw = localStorage.getItem(CUSTOM_ITEMS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadFolderMap(): Record<string, string> {
  try {
    const raw = localStorage.getItem(FOLDER_MAP_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function getGridBounds() {
  const w = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const h = typeof window !== 'undefined' ? window.innerHeight : 720;
  const cols = Math.max(4, Math.floor((w - ORIGIN_X * 2) / CELL_W));
  const rows = Math.max(4, Math.floor((h - ORIGIN_Y - 96) / CELL_H));
  return { cols, rows };
}

function tileToPx(t: TileCoord): { x: number; y: number } {
  return { x: ORIGIN_X + t.col * CELL_W, y: ORIGIN_Y + t.row * CELL_H };
}

function pxToTile(x: number, y: number, spanCols = 1, spanRows = 1): TileCoord {
  const { cols, rows } = getGridBounds();
  const c = Math.round((x - ORIGIN_X) / CELL_W);
  const r = Math.round((y - ORIGIN_Y) / CELL_H);
  return {
    col: Math.max(0, Math.min(cols - spanCols, c)),
    row: Math.max(0, Math.min(rows - spanRows, r)),
  };
}

function buildOccupiedSet(
  shortcuts: ShortcutTiles,
  widgets: WidgetTiles,
  trashed: string[],
  excludeItemId?: string,
  excludeWidget?: WidgetKey,
  customItems: CustomDesktopItem[] = [],
  folderMap: Record<string, string> = {}
): Set<string> {
  const occ = new Set<string>();
  for (const sc of SCATTERED_SHORTCUTS) {
    if (sc.id === excludeItemId || trashed.includes(sc.id) || folderMap[sc.id]) continue;
    const t = shortcuts[sc.id];
    if (t) occ.add(`${t.col},${t.row}`);
  }
  for (const ci of customItems) {
    if (ci.id === excludeItemId || trashed.includes(ci.id) || folderMap[ci.id]) continue;
    occ.add(`${ci.tile.col},${ci.tile.row}`);
  }
  (['clock', 'ipod'] as WidgetKey[]).forEach((wk) => {
    if (wk === excludeWidget) return;
    const t = widgets[wk];
    const sp = WIDGET_SPAN[wk];
    for (let dc = 0; dc < sp.cols; dc++) {
      for (let dr = 0; dr < sp.rows; dr++) {
        occ.add(`${t.col + dc},${t.row + dr}`);
      }
    }
  });
  return occ;
}

function isRectFree(col: number, row: number, spanCols: number, spanRows: number, occ: Set<string>): boolean {
  const { cols, rows } = getGridBounds();
  if (col < 0 || row < 0 || col + spanCols > cols || row + spanRows > rows) return false;
  for (let dc = 0; dc < spanCols; dc++) {
    for (let dr = 0; dr < spanRows; dr++) {
      if (occ.has(`${col + dc},${row + dr}`)) return false;
    }
  }
  return true;
}

function findNearestFreeTile(
  target: TileCoord,
  spanCols: number,
  spanRows: number,
  occ: Set<string>
): TileCoord {
  if (isRectFree(target.col, target.row, spanCols, spanRows, occ)) return target;
  const { cols, rows } = getGridBounds();
  let best: TileCoord | null = null;
  let bestDist = Infinity;
  for (let c = 0; c <= cols - spanCols; c++) {
    for (let r = 0; r <= rows - spanRows; r++) {
      if (!isRectFree(c, r, spanCols, spanRows, occ)) continue;
      const d = Math.hypot(c - target.col, r - target.row);
      if (d < bestDist) {
        bestDist = d;
        best = { col: c, row: r };
      }
    }
  }
  return best ?? target;
}

function getDefaultWidgetTiles(): WidgetTiles {
  const { cols, rows } = getGridBounds();
  const rightCol = Math.max(0, cols - 2);
  return {
    clock: { col: rightCol, row: 0 },
    ipod: { col: rightCol, row: Math.min(Math.max(1, rows - 2), 1) },
  };
}

function getArrangedShortcutTiles(widgets: WidgetTiles, trashed: ShortcutId[] = []): ShortcutTiles {
  const { cols, rows } = getGridBounds();
  const occ = new Set<string>();
  (['clock', 'ipod'] as WidgetKey[]).forEach((wk) => {
    const t = widgets[wk];
    const sp = WIDGET_SPAN[wk];
    for (let dc = 0; dc < sp.cols; dc++) {
      for (let dr = 0; dr < sp.rows; dr++) {
        occ.add(`${t.col + dc},${t.row + dr}`);
      }
    }
  });

  const map = {} as ShortcutTiles;
  const visible = SCATTERED_SHORTCUTS.filter((sc) => !trashed.includes(sc.id));
  const hidden = SCATTERED_SHORTCUTS.filter((sc) => trashed.includes(sc.id));
  let idx = 0;
  for (let c = 0; c < cols && idx < visible.length; c++) {
    for (let r = 0; r < rows && idx < visible.length; r++) {
      if (occ.has(`${c},${r}`)) continue;
      map[visible[idx].id] = { col: c, row: r };
      occ.add(`${c},${r}`);
      idx++;
    }
  }
  for (const sc of hidden) {
    const free = findNearestFreeTile({ col: 0, row: 0 }, 1, 1, occ);
    map[sc.id] = free;
    occ.add(`${free.col},${free.row}`);
  }
  return map;
}

function loadWidgetTiles(): WidgetTiles {
  const defaults = getDefaultWidgetTiles();
  try {
    const raw = localStorage.getItem(WIDGET_STORAGE_KEY);
    if (!raw) return defaults;
    const p = JSON.parse(raw) as Partial<WidgetTiles>;
    const { cols, rows } = getGridBounds();
    return {
      clock: p.clock ? { col: Math.max(0, Math.min(cols - 2, p.clock.col)), row: Math.max(0, Math.min(rows - 1, p.clock.row)) } : defaults.clock,
      ipod: p.ipod ? { col: Math.max(0, Math.min(cols - 2, p.ipod.col)), row: Math.max(0, Math.min(rows - 2, p.ipod.row)) } : defaults.ipod,
    };
  } catch {
    return defaults;
  }
}

function loadShortcutTiles(widgets: WidgetTiles, trashed: ShortcutId[]): ShortcutTiles {
  const defaults = getArrangedShortcutTiles(widgets, trashed);
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<ShortcutTiles>;
    const occ = new Set<string>();
    (['clock', 'ipod'] as WidgetKey[]).forEach((wk) => {
      const t = widgets[wk];
      const sp = WIDGET_SPAN[wk];
      for (let dc = 0; dc < sp.cols; dc++) {
        for (let dr = 0; dr < sp.rows; dr++) {
          occ.add(`${t.col + dc},${t.row + dr}`);
        }
      }
    });

    const merged = {} as ShortcutTiles;
    for (const sc of SCATTERED_SHORTCUTS) {
      const candidate = parsed[sc.id] ?? defaults[sc.id];
      const free = findNearestFreeTile(candidate, 1, 1, occ);
      merged[sc.id] = free;
      occ.add(`${free.col},${free.row}`);
    }
    return merged;
  } catch {
    return defaults;
  }
}

function loadTrashedIds(): ShortcutId[] {
  try {
    const raw = localStorage.getItem(TRASH_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function formatMenuClock() {
  const d = new Date();
  const day = d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).replace(',', '');
  const time = d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  return `${day}  ${time}`;
}

export function App() {
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);
  const [locked, setLocked] = useState(true);
  const [windows, setWindows] = useState<WindowState[]>(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) return [];
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 720;
    return [
      {
        id: 'photos',
        title: 'Camera_Roll',
        x: 18,
        y: 44,
        width: 470,
        height: 410,
        zIndex: 9,
        minimized: false,
      },
      {
        id: 'poems',
        title: 'Poems.txt',
        x: Math.max(540, vw - 445),
        y: Math.max(280, vh - 365),
        width: 420,
        height: 310,
        zIndex: 10,
        minimized: false,
      },
      {
        id: 'readme',
        title: 'About me',
        x: Math.max(180, Math.min(260, vw - 660)),
        y: 96,
        width: 580,
        height: 500,
        zIndex: 11,
        minimized: false,
      },
    ];
  });

  const [widgetTiles, setWidgetTiles] = useState<WidgetTiles>(loadWidgetTiles);
  const [trashedIds, setTrashedIds] = useState<string[]>(loadTrashedIds);
  const [customItems, setCustomItems] = useState<CustomDesktopItem[]>(loadCustomItems);
  const [folderMap, setFolderMap] = useState<Record<string, string>>(loadFolderMap);
  const [wallpaper, setWallpaper] = useState<WallpaperConfig>(loadWallpaper);
  const [shortcutTiles, setShortcutTiles] = useState<ShortcutTiles>(() =>
    loadShortcutTiles(loadWidgetTiles(), loadTrashedIds() as ShortcutId[])
  );

  // Free-pixel drag position only while actively dragging a shortcut or custom item
  const [draggingShortcut, setDraggingShortcut] = useState<{ id: string; x: number; y: number } | null>(null);
  const dragMetaRef = useRef<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);

  // Drag-and-drop widget state (just like shortcuts)
  const [selectedWidget, setSelectedWidget] = useState<{ key: WidgetKey; x: number; y: number } | null>(null);

  const [trashHover, setTrashHover] = useState(false);
  const [folderHoverId, setFolderHoverId] = useState<string | null>(null);
  const trashRef = useRef<HTMLDivElement>(null);
  const folderRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; tile: TileCoord; clientX: number; clientY: number } | null>(null);
  const [showBoot, setShowBoot] = useState(() => {
    try {
      return !sessionStorage.getItem('umi_os_booted');
    } catch {
      return false;
    }
  });
  const [showCat, setShowCat] = useState(true);
  const [catCommand, setCatCommand] = useState<CatCommand | null>(null);
  const [crtMode, setCrtMode] = useState(() => {
    try {
      return localStorage.getItem(CRT_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [spotlightQuery, setSpotlightQuery] = useState('');
  const [stickyNotes, setStickyNotes] = useState<StickyNote[]>(loadStickyNotes);
  const [visitedApps, setVisitedApps] = useState<Record<string, boolean>>({});
  const preloadedRef = useRef(false);

  // Preload gallery images & videos in the background as soon as the user unlocks
  useEffect(() => {
    if (locked || preloadedRef.current) return;
    preloadedRef.current = true;

    const preloadImages = () => {
      for (const item of CAMERA_ROLL_ITEMS) {
        if (item.mediaType === 'video') continue;
        const img = new Image();
        img.decoding = 'async';
        img.src = item.src;
      }
      for (const proj of PROJECTS_DATA) {
        for (const shot of proj.screenshots) {
          if (shot.src.startsWith('/')) {
            const img = new Image();
            img.decoding = 'async';
            img.src = shot.src;
          }
        }
      }
    };

    const preloadVideos = () => {
      for (const item of CAMERA_ROLL_ITEMS) {
        if (item.mediaType === 'video') {
          fetch(item.src, { priority: 'low' } as RequestInit).catch(() => {});
        }
      }
    };

    preloadImages();
    const timer = window.setTimeout(preloadVideos, 600);
    return () => clearTimeout(timer);
  }, [locked]);

  const [topZ, setTopZ] = useState(11);
  const [focusedId, setFocusedId] = useState<string>('readme');
  const [browserTarget, setBrowserTarget] = useState<{ tab: BrowserTabId; nonce: number }>({
    tab: 'mentorpath',
    nonce: 0,
  });
  const [bassActive, setBassActive] = useState(false);
  const [muted, setMuted] = useState(false);
  const [clock, setClock] = useState(formatMenuClock);
  const [liveTime, setLiveTime] = useState(() => new Date());
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const onWinResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) {
        const { cols, rows } = getGridBounds();
        setWidgetTiles((prev) => ({
          clock: { col: Math.min(cols - 2, Math.max(0, prev.clock.col)), row: Math.min(rows - 1, Math.max(0, prev.clock.row)) },
          ipod: { col: Math.min(cols - 2, Math.max(0, prev.ipod.col)), row: Math.min(rows - 2, Math.max(0, prev.ipod.row)) },
        }));
      }
    };
    window.addEventListener('resize', onWinResize);
    return () => window.removeEventListener('resize', onWinResize);
  }, []);

  useEffect(() => {
    const t = setInterval(() => {
      setClock(formatMenuClock());
      setLiveTime(new Date());
    }, 1000);
    return () => clearInterval(t);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2400);
  };

  const openApp = (id: AppId) => {
    if (!muted) soundFx.playClick(580);
    setVisitedApps((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setFocusedId(id);

    setWindows((prev) => {
      const exists = prev.find((w) => w.id === id);
      if (exists) {
        return prev.map((w) => (w.id === id ? { ...w, minimized: false, zIndex: nextZ } : w));
      }
      const cfg = APP_CONFIG[id];
      const offset = (prev.length % 5) * 28;
      return [
        ...prev,
        {
          id,
          title: cfg.title,
          x: Math.min(window.innerWidth - 360, 220 + offset),
          y: Math.min(window.innerHeight - 280, 74 + offset),
          width: cfg.width,
          height: cfg.height,
          zIndex: nextZ,
          minimized: false,
        },
      ];
    });
  };

  const openCustomWindow = (item: CustomDesktopItem) => {
    if (!muted) soundFx.playClick(580);
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setFocusedId(item.id);

    setWindows((prev) => {
      const exists = prev.find((w) => w.id === item.id);
      if (exists) {
        return prev.map((w) => (w.id === item.id ? { ...w, title: item.label, minimized: false, zIndex: nextZ } : w));
      }
      const offset = (prev.length % 5) * 28;
      return [
        ...prev,
        {
          id: item.id,
          title: item.label,
          x: Math.min(window.innerWidth - 360, 220 + offset),
          y: Math.min(window.innerHeight - 280, 74 + offset),
          width: item.type === 'folder' ? 460 : 480,
          height: item.type === 'folder' ? 360 : 380,
          zIndex: nextZ,
          minimized: false,
        },
      ];
    });
  };

  const openAnyItem = (id: string) => {
    if (id === 'github') {
      openGitHub();
      return;
    }
    const custom = customItems.find((ci) => ci.id === id);
    if (custom) {
      openCustomWindow(custom);
      return;
    }
    if (id in APP_CONFIG) {
      openApp(id as AppId);
    }
  };

  const openGitHub = () => {
    if (!muted) soundFx.playClick(640);
    showToast('Opening github.com/UmiMeansSea');
    window.open('https://github.com/UmiMeansSea', '_blank', 'noopener,noreferrer');
  };

  const updateWallpaper = (next: WallpaperConfig) => {
    setWallpaper(next);
    try {
      localStorage.setItem(WALLPAPER_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const isOverTrash = (clientX: number, clientY: number) => {
    const el = trashRef.current;
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return clientX >= r.left - 18 && clientX <= r.right + 18 && clientY >= r.top - 18 && clientY <= r.bottom + 18;
  };

  const isFolderItem = (id: string) => {
    if (id === 'frugal' || id === 'projects' || id === 'french') return true;
    return customItems.some((ci) => ci.id === id && ci.type === 'folder');
  };

  const getItemLabel = (id: string) => {
    const custom = customItems.find((ci) => ci.id === id);
    if (custom) return custom.label;
    return SCATTERED_SHORTCUTS.find((s) => s.id === id)?.label.replace('\n', ' ') || id;
  };

  const isOverFolder = (clientX: number, clientY: number, excludeId: string): string | null => {
    for (const [fid, el] of Object.entries(folderRefs.current)) {
      if (!el || fid === excludeId) continue;
      const r = el.getBoundingClientRect();
      if (clientX >= r.left + 8 && clientX <= r.right - 8 && clientY >= r.top + 8 && clientY <= r.bottom - 8) {
        return fid;
      }
    }
    return null;
  };

  const moveItemIntoFolder = (itemId: string, folderId: string) => {
    if (itemId === folderId) return;
    if (!muted) soundFx.playClick(660);
    setFolderMap((prev) => {
      const next = { ...prev, [itemId]: folderId };
      try {
        localStorage.setItem(FOLDER_MAP_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    showToast(`Moved "${getItemLabel(itemId)}" into "${getItemLabel(folderId)}"`);
  };

  const removeItemFromFolder = (itemId: string) => {
    if (!muted) soundFx.playClick(560);
    setFolderMap((prev) => {
      const next = { ...prev };
      delete next[itemId];
      try {
        localStorage.setItem(FOLDER_MAP_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    const occ = buildOccupiedSet(shortcutTiles, widgetTiles, trashedIds, itemId, undefined, customItems, folderMap);
    const custom = customItems.find((ci) => ci.id === itemId);
    if (custom) {
      const free = findNearestFreeTile(custom.tile, 1, 1, occ);
      setCustomItems((prev) => {
        const next = prev.map((ci) => (ci.id === itemId ? { ...ci, tile: free } : ci));
        try {
          localStorage.setItem(CUSTOM_ITEMS_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    } else {
      const sid = itemId as ShortcutId;
      const free = findNearestFreeTile(shortcutTiles[sid] ?? { col: 0, row: 0 }, 1, 1, occ);
      setShortcutTiles((prev) => {
        const next = { ...prev, [sid]: free };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    }
    showToast(`Moved "${getItemLabel(itemId)}" back to Desktop`);
  };

  const getMovedItemsForFolder = (folderId: string): FolderItemEntry[] => {
    return Object.entries(folderMap)
      .filter(([itemId, targetFolder]) => targetFolder === folderId && !trashedIds.includes(itemId))
      .map(([itemId]) => {
        const custom = customItems.find((ci) => ci.id === itemId);
        if (custom) {
          return { id: custom.id, label: custom.label, kind: custom.type === 'folder' ? 'folder' : 'doc-yellow' };
        }
        const sc = SCATTERED_SHORTCUTS.find((s) => s.id === itemId);
        return { id: itemId, label: sc?.label || itemId, kind: sc?.kind || 'doc-blue', thumb: sc?.thumb };
      });
  };

  const createCustomItem = (type: 'folder' | 'txt', desiredTile?: TileCoord) => {
    if (!muted) soundFx.playClick(640);
    const base = type === 'folder' ? 'New Folder' : 'Untitled';
    const ext = type === 'txt' ? '.txt' : '';
    const existingLabels = new Set(customItems.map((ci) => ci.label.toLowerCase()));
    let label = `${base}${ext}`;
    let counter = 2;
    while (existingLabels.has(label.toLowerCase())) {
      label = `${base} ${counter}${ext}`;
      counter++;
    }
    const occ = buildOccupiedSet(shortcutTiles, widgetTiles, trashedIds, undefined, undefined, customItems, folderMap);
    const free = findNearestFreeTile(desiredTile ?? { col: 0, row: 0 }, 1, 1, occ);
    const newItem: CustomDesktopItem = {
      id: `custom_${type}_${Date.now()}`,
      type,
      label,
      content: type === 'txt' ? '' : undefined,
      tile: free,
    };
    setCustomItems((prev) => {
      const next = [...prev, newItem];
      try {
        localStorage.setItem(CUSTOM_ITEMS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    showToast(`Created "${label}"`);
    if (type === 'txt') {
      openCustomWindow(newItem);
    }
  };

  const handleArrangeIcons = () => {
    const arranged = getArrangedShortcutTiles(widgetTiles, trashedIds as ShortcutId[]);
    setShortcutTiles(arranged);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(arranged));
    } catch {
      // ignore
    }
    const occ = buildOccupiedSet(arranged, widgetTiles, trashedIds, undefined, undefined, [], folderMap);
    setCustomItems((prev) => {
      const next = prev.map((ci) => {
        if (trashedIds.includes(ci.id) || folderMap[ci.id]) return ci;
        const free = findNearestFreeTile({ col: 0, row: 0 }, 1, 1, occ);
        occ.add(`${free.col},${free.row}`);
        return { ...ci, tile: free };
      });
      try {
        localStorage.setItem(CUSTOM_ITEMS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    if (!muted) soundFx.playClick(620);
    showToast('Icons arranged neatly on tile grid');
  };

  const moveShortcutToTrash = (id: string) => {
    if (!muted) soundFx.playTrashDrop();
    setTrashedIds((prev) => {
      const next = prev.includes(id) ? prev : [...prev, id];
      try {
        localStorage.setItem(TRASH_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    if (id !== 'github') {
      setWindows((prev) => prev.filter((w) => w.id !== id));
    }
    showToast(`Moved "${getItemLabel(id)}" to Trash`);
  };

  const restoreFromTrash = (id: string) => {
    const nextTrashed = trashedIds.filter((item) => item !== id);
    setTrashedIds(nextTrashed);
    try {
      localStorage.setItem(TRASH_STORAGE_KEY, JSON.stringify(nextTrashed));
    } catch {
      // ignore
    }
    const occ = buildOccupiedSet(shortcutTiles, widgetTiles, nextTrashed, id, undefined, customItems, folderMap);
    const custom = customItems.find((ci) => ci.id === id);
    if (custom) {
      const free = findNearestFreeTile(custom.tile, 1, 1, occ);
      setCustomItems((prev) => {
        const next = prev.map((ci) => (ci.id === id ? { ...ci, tile: free } : ci));
        try {
          localStorage.setItem(CUSTOM_ITEMS_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    } else {
      const sid = id as ShortcutId;
      const free = findNearestFreeTile(shortcutTiles[sid], 1, 1, occ);
      setShortcutTiles((prev) => ({ ...prev, [sid]: free }));
    }
    showToast(`Restored "${getItemLabel(id)}" to Desktop`);
  };

  const restoreAllFromTrash = () => {
    setTrashedIds([]);
    try {
      localStorage.removeItem(TRASH_STORAGE_KEY);
    } catch {
      // ignore
    }
    showToast('Restored all items to Desktop');
  };

  const handleShortcutPointerDown = (id: string, e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 || selectedWidget) return;
    e.preventDefault();
    setContextMenu(null);
    window.getSelection()?.removeAllRanges();
    document.body.classList.add('is-dragging');
    const custom = customItems.find((ci) => ci.id === id);
    const startTile = custom ? custom.tile : shortcutTiles[id as ShortcutId];
    const px = tileToPx(startTile);
    dragMetaRef.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      origX: px.x,
      origY: px.y,
      moved: false,
    };

    const onMove = (ev: PointerEvent) => {
      if (!dragMetaRef.current) return;
      const dx = ev.clientX - dragMetaRef.current.startX;
      const dy = ev.clientY - dragMetaRef.current.startY;
      if (!dragMetaRef.current.moved && Math.hypot(dx, dy) >= 6) {
        dragMetaRef.current.moved = true;
      }
      if (dragMetaRef.current.moved) {
        const overTrash = isOverTrash(ev.clientX, ev.clientY);
        const overFolder = overTrash ? null : isOverFolder(ev.clientX, ev.clientY, id);
        setTrashHover(overTrash);
        setFolderHoverId(overFolder);
        setDraggingShortcut({
          id,
          x: dragMetaRef.current.origX + dx,
          y: dragMetaRef.current.origY + dy,
        });
      }
    };

    const onUp = (ev: PointerEvent) => {
      const meta = dragMetaRef.current;
      dragMetaRef.current = null;
      setDraggingShortcut(null);
      setTrashHover(false);
      setFolderHoverId(null);
      document.body.classList.remove('is-dragging');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);

      if (meta && !meta.moved) {
        openAnyItem(meta.id);
      } else if (meta && meta.moved) {
        if (isOverTrash(ev.clientX, ev.clientY)) {
          moveShortcutToTrash(meta.id);
        } else {
          const targetFolder = isOverFolder(ev.clientX, ev.clientY, meta.id);
          if (targetFolder) {
            moveItemIntoFolder(meta.id, targetFolder);
            return;
          }
          const dropX = meta.origX + (ev.clientX - meta.startX);
          const dropY = meta.origY + (ev.clientY - meta.startY);
          const targetTile = pxToTile(dropX, dropY, 1, 1);
          const occ = buildOccupiedSet(shortcutTiles, widgetTiles, trashedIds, meta.id, undefined, customItems, folderMap);
          const freeTile = findNearestFreeTile(targetTile, 1, 1, occ);
          if (customItems.some((ci) => ci.id === meta.id)) {
            setCustomItems((prev) => {
              const next = prev.map((ci) => (ci.id === meta.id ? { ...ci, tile: freeTile } : ci));
              try {
                localStorage.setItem(CUSTOM_ITEMS_STORAGE_KEY, JSON.stringify(next));
              } catch {
                // ignore
              }
              return next;
            });
          } else {
            setShortcutTiles((prev) => {
              const next = { ...prev, [meta.id as ShortcutId]: freeTile };
              try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
              } catch {
                // ignore
              }
              return next;
            });
          }
        }
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  // Direct drag-and-drop on widget (just like desktop shortcuts)
  const handleWidgetPointerDown = (key: WidgetKey, e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button, input, [data-no-drag="true"]')) return;
    e.preventDefault();
    window.getSelection()?.removeAllRanges();
    document.body.classList.add('is-dragging');

    const startX = e.clientX;
    const startY = e.clientY;
    const px = tileToPx(widgetTiles[key]);
    let moved = false;

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (!moved && Math.hypot(dx, dy) >= 5) {
        moved = true;
      }
      if (moved) {
        setSelectedWidget({ key, x: px.x + dx, y: px.y + dy });
      }
    };

    const onUp = (ev: PointerEvent) => {
      document.body.classList.remove('is-dragging');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);

      if (moved) {
        const dropX = px.x + (ev.clientX - startX);
        const dropY = px.y + (ev.clientY - startY);
        const span = WIDGET_SPAN[key];
        const targetTile = pxToTile(dropX, dropY, span.cols, span.rows);
        const occ = buildOccupiedSet(shortcutTiles, widgetTiles, trashedIds, undefined, key, customItems, folderMap);
        const freeTile = findNearestFreeTile(targetTile, span.cols, span.rows, occ);

        setWidgetTiles((prev) => {
          const next = { ...prev, [key]: freeTile };
          try {
            localStorage.setItem(WIDGET_STORAGE_KEY, JSON.stringify(next));
          } catch {
            // ignore
          }
          return next;
        });
        if (!muted) soundFx.playClick(640);
      }
      setSelectedWidget(null);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const focusWindow = (id: string) => {
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setFocusedId(id);
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, zIndex: nextZ } : w)));
  };

  const dayNum = new Date().getDate();
  const dayShort = new Date().toLocaleDateString('en-US', { weekday: 'short' });

  const clockPx = selectedWidget?.key === 'clock' ? { x: selectedWidget.x, y: selectedWidget.y } : tileToPx(widgetTiles.clock);
  const ipodPx = selectedWidget?.key === 'ipod' ? { x: selectedWidget.x, y: selectedWidget.y } : tileToPx(widgetTiles.ipod);

  const handleDesktopContextMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isMobile) return;
    const target = e.target as HTMLElement;
    if (target.closest('.os-window, .umi-sticky, header, footer')) return;
    e.preventDefault();
    const menuW = 195;
    const menuH = 225;
    const x = Math.min(e.clientX, window.innerWidth - menuW - 8);
    const y = Math.min(e.clientY, window.innerHeight - menuH - 8);
    const tile = pxToTile(e.clientX - CELL_W / 2, e.clientY - CELL_H / 2, 1, 1);
    setContextMenu({ x, y, tile, clientX: e.clientX, clientY: e.clientY });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSpotlightOpen((v) => !v);
        setSpotlightQuery('');
      } else if (e.key === 'Escape' && spotlightOpen) {
        setSpotlightOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [spotlightOpen]);

  const toggleCrtMode = () => {
    setCrtMode((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(CRT_STORAGE_KEY, next ? '1' : '0');
      } catch {
        // ignore
      }
      showToast(next ? 'CRT Scanlines ON' : 'CRT Scanlines OFF');
      return next;
    });
  };

  const saveStickies = (next: StickyNote[]) => {
    setStickyNotes(next);
    try {
      localStorage.setItem(STICKY_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const addStickyNote = (x?: number, y?: number) => {
    soundFx.playClick(640);
    const note: StickyNote = {
      id: `sticky_${Date.now()}`,
      x: Math.min(window.innerWidth - 210, Math.max(24, x ?? 260)),
      y: Math.min(window.innerHeight - 200, Math.max(48, y ?? 120)),
      color: STICKY_COLORS[stickyNotes.length % STICKY_COLORS.length],
      text: '',
    };
    saveStickies([...stickyNotes, note]);
  };

  return (
    <div
      onContextMenu={handleDesktopContextMenu}
      onClick={() => {
        if (contextMenu) setContextMenu(null);
      }}
      style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}
    >
      <DesktopScene3D bassActive={bassActive} wallpaper={wallpaper} />

      {/* Top Menu Bar */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '28px',
          zIndex: 900,
          background: 'rgba(12, 22, 40, 0.42)',
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.14)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 14px',
          fontSize: '12.5px',
          color: '#f4f7fb',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '10px' : '16px' }}>
          <button
            onClick={() => openApp('readme')}
            style={{ background: 'none', border: 'none', color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: '12.5px' }}
          >
            {isMobile ? 'Umi_OS' : 'About'}
          </button>
          {!isMobile && (
            <>
              <button
                onClick={() => showToast('Drag icons or widgets onto any free tile!')}
                style={{ background: 'none', border: 'none', color: '#e6edf6', cursor: 'pointer', fontSize: '12.5px' }}
              >
                Help
              </button>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(window.location.href).catch(() => {});
                  showToast('Workspace link copied!');
                }}
                style={{ background: 'none', border: 'none', color: '#e6edf6', cursor: 'pointer', fontSize: '12.5px' }}
              >
                Share
              </button>
              <button
                onClick={() => openApp('cv')}
                style={{ background: 'none', border: 'none', color: '#e6edf6', cursor: 'pointer', fontSize: '12.5px' }}
              >
                CV
              </button>
              <button
                onClick={handleArrangeIcons}
                style={{ background: 'none', border: 'none', color: '#e6edf6', cursor: 'pointer', fontSize: '11.5px' }}
              >
                Arrange Icons
              </button>
            </>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '12px' }}>
          <button
            onClick={() => {
              soundFx.playClick(580);
              setSpotlightOpen(true);
              setSpotlightQuery('');
            }}
            title="Spotlight Search (Ctrl/Cmd + K)"
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.18)',
              borderRadius: '999px',
              padding: '2px 8px',
              color: '#fff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '11px',
            }}
          >
            <Search size={12} />
            {!isMobile && <span>Search</span>}
          </button>
          <button
            onClick={toggleCrtMode}
            title="Toggle CRT / Night Scanlines"
            style={{
              background: crtMode ? 'rgba(129, 178, 154, 0.25)' : 'none',
              border: crtMode ? '1px solid rgba(129, 178, 154, 0.5)' : 'none',
              borderRadius: '5px',
              padding: '2px 5px',
              color: crtMode ? '#a8f0c6' : '#fff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '11px',
            }}
          >
            <Monitor size={13} />
          </button>
          <button
            onClick={() => {
              const next = !muted;
              setMuted(next);
              if (next) {
                soundFx.stopGroove();
                setBassActive(false);
              }
            }}
            title={muted ? 'Unmute' : 'Mute'}
            style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          >
            {muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
          <span style={{ fontWeight: 500 }}>{clock}</span>
        </div>
      </header>

      {isMobile ? (
        <MobilePhoneHome
          liveTime={liveTime}
          trashedCount={5 + trashedIds.length}
          hiddenIds={[...trashedIds, ...Object.keys(folderMap)]}
          onOpenApp={openApp}
          onOpenGitHub={openGitHub}
          onMoveToFolder={moveItemIntoFolder}
          onMoveToTrash={moveShortcutToTrash}
          renderIcon={(kind, thumb) => (
            <DesktopArtIcon
              kind={kind as Parameters<typeof DesktopArtIcon>[0]['kind']}
              thumb={thumb}
            />
          )}
        />
      ) : (
        <>
          {/* Tile-Snapped Movable & Deletable Desktop Shortcuts */}
          <main style={{ position: 'fixed', inset: 0, zIndex: 5, pointerEvents: 'none' }}>
        {SCATTERED_SHORTCUTS.filter((sc) => !trashedIds.includes(sc.id) && !folderMap[sc.id]).map((sc) => {
          const isDragging = draggingShortcut?.id === sc.id;
          const isFolderTarget = folderHoverId === sc.id;
          const basePx = tileToPx(shortcutTiles[sc.id]);
          const left = isDragging ? draggingShortcut.x : basePx.x;
          const top = isDragging ? draggingShortcut.y : basePx.y;

          return (
            <button
              key={sc.id}
              data-icon-label={sc.label.replace('\n', ' ')}
              ref={(el) => {
                if (isFolderItem(sc.id)) {
                  folderRefs.current[sc.id] = el;
                }
              }}
              onPointerDown={(e) => handleShortcutPointerDown(sc.id, e)}
              style={{
                pointerEvents: 'auto',
                position: 'absolute',
                left,
                top,
                width: `${CELL_W - 8}px`,
                height: `${CELL_H - 6}px`,
                background: isFolderTarget ? 'rgba(126, 200, 227, 0.2)' : 'transparent',
                border: isFolderTarget ? '1px solid #7ec8e3' : 'none',
                borderRadius: '10px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-start',
                paddingTop: '6px',
                gap: '6px',
                cursor: isDragging ? 'grabbing' : 'grab',
                color: '#ffffff',
                textShadow: '0 1px 4px rgba(0,0,0,0.65)',
                filter: isDragging ? 'drop-shadow(0 18px 24px rgba(8, 15, 30, 0.72))' : 'none',
                transform: isDragging
                  ? 'scale(1.1) translateY(-6px)'
                  : isFolderTarget
                    ? 'scale(1.06)'
                    : 'scale(1)',
                zIndex: isDragging ? 920 : 1,
                transition: isDragging ? 'none' : 'left 0.16s ease, top 0.16s ease, transform 0.14s ease',
              }}
            >
              <DesktopArtIcon kind={sc.kind} thumb={sc.thumb} />
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 600,
                  lineHeight: 1.18,
                  textAlign: 'center',
                  whiteSpace: 'pre-line',
                  width: '100%',
                  overflowWrap: 'anywhere',
                }}
              >
                {sc.label}
              </span>
            </button>
          );
        })}

        {customItems
          .filter((ci) => !trashedIds.includes(ci.id) && !folderMap[ci.id])
          .map((ci) => {
            const isDragging = draggingShortcut?.id === ci.id;
            const isFolderTarget = folderHoverId === ci.id;
            const basePx = tileToPx(ci.tile);
            const left = isDragging ? draggingShortcut.x : basePx.x;
            const top = isDragging ? draggingShortcut.y : basePx.y;

            return (
              <button
                key={ci.id}
                ref={(el) => {
                  if (ci.type === 'folder') {
                    folderRefs.current[ci.id] = el;
                  }
                }}
                onPointerDown={(e) => handleShortcutPointerDown(ci.id, e)}
                style={{
                  pointerEvents: 'auto',
                  position: 'absolute',
                  left,
                  top,
                  width: `${CELL_W - 8}px`,
                  height: `${CELL_H - 6}px`,
                  background: isFolderTarget ? 'rgba(126, 200, 227, 0.2)' : 'transparent',
                  border: isFolderTarget ? '1px solid #7ec8e3' : 'none',
                  borderRadius: '10px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  paddingTop: '6px',
                  gap: '6px',
                  cursor: isDragging ? 'grabbing' : 'grab',
                  color: '#ffffff',
                  textShadow: '0 1px 4px rgba(0,0,0,0.65)',
                  filter: isDragging ? 'drop-shadow(0 18px 24px rgba(8, 15, 30, 0.72))' : 'none',
                  transform: isDragging
                    ? 'scale(1.1) translateY(-6px)'
                    : isFolderTarget
                      ? 'scale(1.06)'
                      : 'scale(1)',
                  zIndex: isDragging ? 920 : 1,
                  transition: isDragging ? 'none' : 'left 0.16s ease, top 0.16s ease, transform 0.14s ease',
                }}
              >
                <DesktopArtIcon kind={ci.type === 'folder' ? 'folder' : 'doc-yellow'} />
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    lineHeight: 1.18,
                    textAlign: 'center',
                    whiteSpace: 'pre-line',
                    width: '100%',
                    overflowWrap: 'anywhere',
                  }}
                >
                  {ci.label}
                </span>
              </button>
            );
          })}

        {/* Clickable Cow on the Hill */}
        <button
          onClick={() => {
            if (!muted) soundFx.playMoo();
            showToast('moo!');
          }}
          title="moo"
          style={{
            pointerEvents: 'auto',
            position: 'absolute',
            right: '13%',
            bottom: '10%',
            width: '120px',
            height: '95px',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
          }}
        />
      </main>

      {/* Movable Drag-and-Drop Desktop Widgets */}
      <div
        onPointerDown={(e) => handleWidgetPointerDown('clock', e)}
        title="Drag to move Clock Widget"
        style={{
          position: 'fixed',
          left: clockPx.x,
          top: clockPx.y,
          width: `${CELL_W * 2 - 12}px`,
          zIndex: selectedWidget?.key === 'clock' ? 920 : 6,
          cursor: selectedWidget?.key === 'clock' ? 'grabbing' : 'grab',
          background:
            'repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, transparent 1px, transparent 3px), linear-gradient(180deg, rgba(135, 165, 205, 0.34) 0%, rgba(45, 70, 110, 0.42) 100%)',
          backdropFilter: 'blur(20px) saturate(135%)',
          border: selectedWidget?.key === 'clock' ? '2px solid #7ec8e3' : '1px solid rgba(255, 255, 255, 0.32)',
          borderRadius: '18px',
          padding: '10px 16px',
          boxShadow:
            selectedWidget?.key === 'clock'
              ? '0 26px 60px rgba(8, 15, 30, 0.65)'
              : '0 14px 32px rgba(8, 15, 30, 0.38), inset 0 1px 0 rgba(255,255,255,0.32)',
          transform: selectedWidget?.key === 'clock' ? 'scale(1.04) translateY(-6px)' : 'scale(1)',
          transition: selectedWidget?.key === 'clock' ? 'none' : 'left 0.16s ease, top 0.16s ease, transform 0.16s ease',
          color: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '10px', color: '#cfe0f5', fontFamily: '"JetBrains Mono", monospace', marginBottom: '2px' }}>
          <span>{liveTime.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
          <span>IST</span>
        </div>
        <div style={{ fontSize: '26px', fontWeight: 700, letterSpacing: '-0.5px', lineHeight: 1.1, fontFamily: '"JetBrains Mono", monospace' }}>
          {liveTime.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }).replace(/ AM| PM/, '')}
          <span style={{ fontSize: '12px', fontWeight: 600, marginLeft: '4px', color: '#cfe0f5' }}>
            :{String(liveTime.getSeconds()).padStart(2, '0')} {liveTime.getHours() >= 12 ? 'PM' : 'AM'}
          </span>
        </div>
        <div style={{ fontSize: '10.5px', color: '#b7cbe2', marginTop: '3px' }}>Kolkata · Bhubaneswar</div>
      </div>

      <div
        onPointerDown={(e) => handleWidgetPointerDown('ipod', e)}
        title="Drag to move Music Widget"
        style={{
          position: 'fixed',
          left: ipodPx.x,
          top: ipodPx.y,
          zIndex: selectedWidget?.key === 'ipod' ? 920 : 6,
          cursor: selectedWidget?.key === 'ipod' ? 'grabbing' : 'grab',
          borderRadius: '18px',
          outline: selectedWidget?.key === 'ipod' ? '2px solid #7ec8e3' : 'none',
          boxShadow: selectedWidget?.key === 'ipod' ? '0 26px 60px rgba(8, 15, 30, 0.65)' : 'none',
          transform: selectedWidget?.key === 'ipod' ? 'scale(1.04) translateY(-6px)' : 'scale(1)',
          transition: selectedWidget?.key === 'ipod' ? 'none' : 'left 0.16s ease, top 0.16s ease, transform 0.16s ease',
        }}
      >
        <IPodApp compact />
      </div>
        </>
      )}

      {/* Open Frosted Brushed-Glass Windows */}
      {windows
        .filter((w) => !w.minimized)
        .map((w) => (
          <OSWindow
            key={w.id}
            {...w}
            isFocused={focusedId === w.id}
            onFocus={() => focusWindow(w.id)}
            onClose={() => setWindows((prev) => prev.filter((item) => item.id !== w.id))}
            onMinimize={() => setWindows((prev) => prev.map((item) => (item.id === w.id ? { ...item, minimized: true } : item)))}
            onMove={(nx, ny) => setWindows((prev) => prev.map((item) => (item.id === w.id ? { ...item, x: nx, y: ny } : item)))}
            onResize={(nw, nh) => setWindows((prev) => prev.map((item) => (item.id === w.id ? { ...item, width: nw, height: nh } : item)))}
          >
            {w.id === 'readme' && <ReadmeApp onOpenApp={openApp} />}
            {w.id === 'cv' && <CVApp />}
            {w.id === 'frugal' && (
              <GreenAIProjectsFolder
                onOpenEcoAware={() => openApp('ecoaware')}
                onOpenBMO={() => openApp('bmo')}
                movedItems={getMovedItemsForFolder('frugal')}
                onOpenItem={openAnyItem}
                onMoveToDesktop={removeItemFromFolder}
                renderIcon={(kind, thumb) => (
                  <DesktopArtIcon kind={kind as Parameters<typeof DesktopArtIcon>[0]['kind']} thumb={thumb} />
                )}
              />
            )}
            {w.id === 'ecoaware' && <EcoAwareClassifierApp />}
            {w.id === 'bmo' && <BMOApp />}
            {w.id === 'ipod' && <IPodApp />}
            {w.id === 'survivors' && (
              <BinarySurvivorsApp
                onExit={() => setWindows((prev) => prev.filter((item) => item.id !== 'survivors'))}
              />
            )}
            {w.id === 'projects' && (
              <ProjectsApp
                movedItems={getMovedItemsForFolder('projects')}
                onOpenItem={openAnyItem}
                onMoveToDesktop={removeItemFromFolder}
                renderIcon={(kind, thumb) => (
                  <DesktopArtIcon kind={kind as Parameters<typeof DesktopArtIcon>[0]['kind']} thumb={thumb} />
                )}
                onOpenInBrowser={(projectId) => {
                  const tabMap: Record<string, BrowserTabId> = {
                    sams: 'sams',
                    mentorpath: 'mentorpath',
                    thriftly: 'thriftly',
                    romanticists: 'romanticists',
                    'research-assistant': 'research',
                  };
                  setBrowserTarget({ tab: tabMap[projectId] ?? 'mentorpath', nonce: Date.now() });
                  openApp('browser');
                }}
              />
            )}
            {w.id === 'poems' && <PoemsApp />}
            {w.id === 'photos' && <PhotosApp initialAlbumId="club-lumiere" initialPhotoIndex={4} />}
            {w.id === 'camcorder' && <CamcorderApp />}
            {w.id === 'bass' && <BassRigApp bassActive={bassActive} onToggleBass={setBassActive} />}
            {w.id === 'french' && (
              <FrenchClubApp
                movedItems={getMovedItemsForFolder('french')}
                onOpenItem={openAnyItem}
                onMoveToDesktop={removeItemFromFolder}
                renderIcon={(kind, thumb) => (
                  <DesktopArtIcon kind={kind as Parameters<typeof DesktopArtIcon>[0]['kind']} thumb={thumb} />
                )}
              />
            )}
            {w.id === 'calendar' && <CalendarApp />}
            {w.id === 'browser' && (
              <BrowserApp initialTab={browserTarget.tab} tabNonce={browserTarget.nonce} />
            )}
            {w.id === 'romanticists' && <RomanticistsApp />}
            {w.id === 'terminal' && (
              <TerminalApp
                onOpenApp={openApp}
                onToggleCrt={toggleCrtMode}
                onCatCommand={(action, arg) => {
                  setShowCat(true);
                  setCatCommand({ action, arg, nonce: Date.now() });
                }}
              />
            )}
            {w.id === 'wallpaper' && (
              <WallpaperApp wallpaper={wallpaper} onChangeWallpaper={updateWallpaper} />
            )}
            {(() => {
              const ci = customItems.find((item) => item.id === w.id);
              if (!ci) return null;
              if (ci.type === 'folder') {
                return (
                  <CustomFolderApp
                    folderName={ci.label}
                    items={getMovedItemsForFolder(ci.id)}
                    onOpenItem={openAnyItem}
                    onMoveToDesktop={removeItemFromFolder}
                    renderIcon={(kind, thumb) => (
                      <DesktopArtIcon kind={kind as Parameters<typeof DesktopArtIcon>[0]['kind']} thumb={thumb} />
                    )}
                    onRenameFolder={(nextName) => {
                      setCustomItems((prev) => {
                        const next = prev.map((item) => (item.id === ci.id ? { ...item, label: nextName } : item));
                        try {
                          localStorage.setItem(CUSTOM_ITEMS_STORAGE_KEY, JSON.stringify(next));
                        } catch {
                          // ignore
                        }
                        return next;
                      });
                      setWindows((prev) => prev.map((win) => (win.id === ci.id ? { ...win, title: nextName } : win)));
                    }}
                  />
                );
              }
              return (
                <CustomTxtFileApp
                  fileName={ci.label}
                  content={ci.content ?? ''}
                  onSaveContent={(nextContent) => {
                    setCustomItems((prev) => {
                      const next = prev.map((item) => (item.id === ci.id ? { ...item, content: nextContent } : item));
                      try {
                        localStorage.setItem(CUSTOM_ITEMS_STORAGE_KEY, JSON.stringify(next));
                      } catch {
                        // ignore
                      }
                      return next;
                    });
                  }}
                  onRenameFile={(nextName) => {
                    setCustomItems((prev) => {
                      const next = prev.map((item) => (item.id === ci.id ? { ...item, label: nextName } : item));
                      try {
                        localStorage.setItem(CUSTOM_ITEMS_STORAGE_KEY, JSON.stringify(next));
                      } catch {
                        // ignore
                      }
                      return next;
                    });
                    setWindows((prev) => prev.map((win) => (win.id === ci.id ? { ...win, title: nextName } : win)));
                  }}
                />
              );
            })()}
            {w.id === 'trash' && (
              <TrashApp
                trashedDesktop={trashedIds.map((id) => ({
                  id,
                  label: getItemLabel(id),
                }))}
                onRestoreDesktopItem={restoreFromTrash}
                onRestoreAllDesktop={restoreAllFromTrash}
              />
            )}
          </OSWindow>
        ))}

      {/* Desktop Right-Click Context Menu */}
      {contextMenu && (
        <div
          onClick={(e) => e.stopPropagation()}
          onContextMenu={(e) => e.preventDefault()}
          style={{
            position: 'fixed',
            left: contextMenu.x,
            top: contextMenu.y,
            width: '195px',
            zIndex: 980,
            background: 'rgba(18, 28, 44, 0.92)',
            backdropFilter: 'blur(18px) saturate(140%)',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '10px',
            padding: '5px',
            boxShadow: '0 18px 42px rgba(0,0,0,0.55)',
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
          }}
        >
          {[
            {
              label: 'New Folder',
              action: () => createCustomItem('folder', contextMenu.tile),
            },
            {
              label: 'New Text File (.txt)',
              action: () => createCustomItem('txt', contextMenu.tile),
            },
            {
              label: 'New Sticky Note',
              action: () => addStickyNote(contextMenu.clientX, contextMenu.clientY),
            },
            { divider: true },
            {
              label: 'Refresh',
              action: () => {
                if (!muted) soundFx.playClick(540);
                showToast('Desktop refreshed');
              },
            },
            {
              label: 'Arrange Icons',
              action: handleArrangeIcons,
            },
            { divider: true },
            {
              label: 'Change Wallpaper...',
              action: () => openApp('wallpaper'),
            },
          ].map((entry, idx) =>
            'divider' in entry ? (
              <div key={`div-${idx}`} style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '3px 6px' }} />
            ) : (
              <button
                key={entry.label}
                onClick={() => {
                  entry.action();
                  setContextMenu(null);
                }}
                style={{
                  textAlign: 'left',
                  background: 'transparent',
                  border: 'none',
                  color: '#eef4fb',
                  fontSize: '12.5px',
                  padding: '7px 10px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: 500,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(126, 200, 227, 0.22)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                {entry.label}
              </button>
            )
          )}
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          style={{
            position: 'fixed',
            top: '40px',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 950,
            background: 'rgba(18, 30, 52, 0.84)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.28)',
            color: '#fff',
            padding: '6px 14px',
            borderRadius: '999px',
            fontSize: '12.5px',
            fontWeight: 500,
          }}
        >
          {toast}
        </div>
      )}

      {/* Bottom Frosted Glass Dock */}
      {(() => {
        const hideDock = isMobile && windows.some((w) => !w.minimized);
        return (
      <footer
        style={{
          position: 'fixed',
          bottom: isMobile ? '10px' : '14px',
          left: '50%',
          transform: hideDock ? 'translate(-50%, calc(100% + 28px))' : 'translateX(-50%)',
          opacity: hideDock ? 0 : 1,
          pointerEvents: hideDock ? 'none' : 'auto',
          transition: 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease',
          maxWidth: 'calc(100vw - 16px)',
          zIndex: 900,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: isMobile ? '6px' : '10px',
          padding: isMobile ? '6px 10px' : '8px 16px',
          background:
            'repeating-linear-gradient(0deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, transparent 1px, transparent 3px), rgba(160, 185, 215, 0.22)',
          backdropFilter: 'blur(22px) saturate(140%)',
          border: '1px solid rgba(255, 255, 255, 0.34)',
          borderRadius: isMobile ? '22px' : '26px',
          boxShadow: '0 14px 36px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255,255,255,0.35)',
        }}
      >
        <DockTile onClick={() => openApp('calendar')} title="Calendar" compact={isMobile}>
          <div
            style={{
              width: isMobile ? '34px' : '40px',
              height: isMobile ? '34px' : '40px',
              borderRadius: '10px',
              background: 'linear-gradient(180deg, rgba(220,232,245,0.85), rgba(160,180,205,0.7))',
              color: '#182436',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              lineHeight: 1,
            }}
          >
            <span style={{ fontSize: isMobile ? '8px' : '9px', fontWeight: 700, textTransform: 'uppercase', color: '#455a75' }}>{dayShort}</span>
            <span style={{ fontSize: isMobile ? '15px' : '18px', fontWeight: 700 }}>{dayNum}</span>
          </div>
        </DockTile>

        <DockTile onClick={() => openApp('poems')} title="Poems.txt" badge="NEW" compact={isMobile}>
          <div
            style={{
              width: isMobile ? '34px' : '40px',
              height: isMobile ? '34px' : '40px',
              borderRadius: '10px',
              background: 'linear-gradient(180deg, #ffe066 0%, #f5b700 100%)',
              border: '1px solid rgba(255,255,255,0.45)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: '4px',
              padding: '7px',
            }}
          >
            <span style={{ height: '2px', background: 'rgba(110,80,10,0.45)', borderRadius: '1px' }} />
            <span style={{ height: '2px', background: 'rgba(110,80,10,0.45)', borderRadius: '1px' }} />
            <span style={{ height: '2px', background: 'rgba(110,80,10,0.45)', borderRadius: '1px' }} />
          </div>
        </DockTile>

        <DockTile onClick={() => openApp('photos')} title="Camera_Roll" badge="5" compact={isMobile}>
          <div
            style={{
              width: isMobile ? '34px' : '40px',
              height: isMobile ? '34px' : '40px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #4cc9f0, #4361ee, #3a0ca3)',
              border: '1px solid rgba(255,255,255,0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: isMobile ? '15px' : '18px',
            }}
          >
            🖼
          </div>
        </DockTile>

        <DockTile onClick={() => openApp('camcorder')} title="Videos" badge="1" compact={isMobile}>
          <div
            style={{
              width: isMobile ? '34px' : '40px',
              height: isMobile ? '34px' : '40px',
              borderRadius: '10px',
              background: 'linear-gradient(180deg, rgba(220,232,245,0.22), rgba(40,56,78,0.65))',
              border: '1px solid rgba(255,255,255,0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ClapperboardIcon size={isMobile ? 28 : 34} />
          </div>
        </DockTile>

        <DockTile onClick={() => openApp('browser')} title="Browser (Project Demos)" compact={isMobile}>
          <div
            style={{
              width: isMobile ? '34px' : '40px',
              height: isMobile ? '34px' : '40px',
              borderRadius: '10px',
              background: 'linear-gradient(180deg, #eef6ff 0%, #c6ddf7 100%)',
              border: '1px solid rgba(255,255,255,0.55)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#1b6ef3',
            }}
          >
            <Compass size={isMobile ? 20 : 24} strokeWidth={2} />
          </div>
        </DockTile>

        {!isMobile && (
          <DockTile onClick={openGitHub} title="GitHub (UmiMeansSea)">
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                background: 'linear-gradient(180deg, #24292f 0%, #11161c 100%)',
                border: '1px solid rgba(255,255,255,0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <GitHubMark size={22} />
            </div>
          </DockTile>
        )}

        <div style={{ width: '1px', height: isMobile ? '26px' : '32px', background: 'rgba(255, 255, 255, 0.28)', margin: '0 2px' }} />

        <div ref={trashRef} data-trash-zone="true">
          <DockTile
            onClick={() => openApp('trash')}
            title={`Trash (${5 + trashedIds.length} items — drag icons here to delete)`}
            badge={String(5 + trashedIds.length)}
            compact={isMobile}
          >
            <div
              style={{
                width: isMobile ? '32px' : '36px',
                height: isMobile ? '34px' : '40px',
                borderRadius: '8px',
                background: trashHover
                  ? 'linear-gradient(180deg, #e07a5f 0%, #9b2c2c 100%)'
                  : 'linear-gradient(180deg, #9aa5b1 0%, #4b5563 100%)',
                border: trashHover ? '2px solid #fecaca' : '1px solid rgba(255,255,255,0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: isMobile ? '15px' : '18px',
                color: '#f3f4f6',
                transform: trashHover ? 'scale(1.16)' : 'scale(1)',
                transition: 'transform 0.14s ease, background 0.14s ease',
              }}
            >
              🗑
            </div>
          </DockTile>
        </div>
      </footer>
        );
      })()}

      {/* Desktop Sticky Notes */}
      {!isMobile &&
        stickyNotes.map((note) => (
          <div
            key={note.id}
            className="umi-sticky"
            style={{
              position: 'fixed',
              left: note.x,
              top: note.y,
              width: '220px',
              minHeight: '195px',
              zIndex: 8,
              background: note.color,
              color: '#1e242b',
              borderRadius: '8px',
              boxShadow: '0 14px 30px rgba(0,0,0,0.35)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
            }}
          >
            <div
              onPointerDown={(e) => {
                if ((e.target as HTMLElement).closest('button')) return;
                e.preventDefault();
                const sx = e.clientX;
                const sy = e.clientY;
                const ox = note.x;
                const oy = note.y;
                const onMove = (ev: PointerEvent) => {
                  const nx = Math.max(8, Math.min(window.innerWidth - 204, ox + (ev.clientX - sx)));
                  const ny = Math.max(32, Math.min(window.innerHeight - 170, oy + (ev.clientY - sy)));
                  setStickyNotes((prev) => prev.map((n) => (n.id === note.id ? { ...n, x: nx, y: ny } : n)));
                };
                const onUp = () => {
                  window.removeEventListener('pointermove', onMove);
                  window.removeEventListener('pointerup', onUp);
                  setStickyNotes((prev) => {
                    try {
                      localStorage.setItem(STICKY_STORAGE_KEY, JSON.stringify(prev));
                    } catch {
                      // ignore
                    }
                    return prev;
                  });
                };
                window.addEventListener('pointermove', onMove);
                window.addEventListener('pointerup', onUp);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '5px 8px',
                background: 'rgba(0,0,0,0.08)',
                cursor: 'grab',
              }}
            >
              <div style={{ display: 'flex', gap: '4px' }}>
                {STICKY_COLORS.map((col) => (
                  <button
                    key={col}
                    onClick={() => saveStickies(stickyNotes.map((n) => (n.id === note.id ? { ...n, color: col } : n)))}
                    aria-label="Sticky color"
                    style={{
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      border: note.color === col ? '1.5px solid #18181b' : '1px solid rgba(0,0,0,0.25)',
                      background: col,
                      padding: 0,
                      cursor: 'pointer',
                    }}
                  />
                ))}
              </div>
              <button
                onClick={() => saveStickies(stickyNotes.filter((n) => n.id !== note.id))}
                title="Delete note"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#1e242b',
                  fontWeight: 700,
                  fontSize: '12px',
                  cursor: 'pointer',
                  lineHeight: 1,
                }}
              >
                ×
              </button>
            </div>
            {note.id === 'sticky_welcome' ? (
              <div
                style={{
                  padding: '8px 10px 10px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  fontFamily: '"Caveat", "DM Sans", cursive, sans-serif',
                  fontSize: '15px',
                  lineHeight: 1.25,
                  color: '#1e242b',
                }}
              >
                <div>
                  Hi! nice to see you<br />
                  if this is your first time here<br />
                  Here&apos;s a to-do list:
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '2px' }}>
                  {STICKY_TODO_ITEMS.map((item) => {
                    const done = !!visitedApps[item.app];
                    return (
                      <button
                        key={item.app}
                        onClick={() => openApp(item.app)}
                        style={{
                          background: 'none',
                          border: 'none',
                          padding: 0,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          cursor: 'pointer',
                          textAlign: 'left',
                          fontFamily: '"JetBrains Mono", monospace',
                          fontSize: '10.5px',
                          color: done ? 'rgba(30, 36, 43, 0.5)' : '#1e242b',
                          textDecoration: done ? 'line-through' : 'none',
                        }}
                      >
                        <span
                          style={{
                            width: '12px',
                            height: '12px',
                            borderRadius: '3px',
                            border: '1.5px solid #1e242b',
                            background: done ? '#1e242b' : 'transparent',
                            color: note.color,
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '8.5px',
                            flexShrink: 0,
                          }}
                        >
                          {done ? '✓' : ''}
                        </span>
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <textarea
                value={note.text}
                onChange={(e) => saveStickies(stickyNotes.map((n) => (n.id === note.id ? { ...n, text: e.target.value } : n)))}
                placeholder="Write a sticky note..."
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  resize: 'none',
                  padding: '8px 10px',
                  fontFamily: '"Caveat", "DM Sans", cursive, sans-serif',
                  fontSize: '15px',
                  lineHeight: 1.35,
                  color: '#1e242b',
                }}
              />
            )}
          </div>
        ))}

      {/* Spotlight Search Modal (Ctrl/Cmd + K) */}
      {spotlightOpen && (
        <div
          onClick={() => setSpotlightOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 995,
            background: 'rgba(6, 10, 18, 0.55)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-start',
            paddingTop: '14vh',
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(480px, 92vw)',
              background: 'rgba(18, 28, 44, 0.96)',
              border: '1px solid rgba(255,255,255,0.22)',
              borderRadius: '14px',
              boxShadow: '0 24px 60px rgba(0,0,0,0.65)',
              overflow: 'hidden',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 14px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <Search size={16} color="#7ec8e3" />
              <input
                autoFocus
                value={spotlightQuery}
                onChange={(e) => setSpotlightQuery(e.target.value)}
                placeholder="Search apps, projects, terminal, actions..."
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  color: '#fff',
                  fontSize: '14px',
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') setSpotlightOpen(false);
                }}
              />
              <span style={{ fontSize: '10.5px', color: '#7f94ab', fontFamily: '"JetBrains Mono", monospace' }}>ESC</span>
            </div>
            <div className="os-scroll" style={{ maxHeight: '290px', overflowY: 'auto', padding: '6px' }}>
              {[
                ...(Object.entries(APP_CONFIG) as [AppId, { title: string }][]).map(([id, cfg]) => ({
                  label: cfg.title,
                  hint: 'App',
                  run: () => openApp(id),
                })),
                ...PROJECTS_DATA.map((p) => ({
                  label: `${p.name} — ${p.subtitle}`,
                  hint: 'Project',
                  run: () => openApp('projects'),
                })),
                { label: 'New Sticky Note', hint: 'Action', run: () => addStickyNote() },
                { label: showCat ? 'Hide Cat Buddy' : 'Show Cat Buddy', hint: 'Action', run: () => setShowCat((v) => !v) },
                { label: 'Toggle CRT Scanlines', hint: 'Action', run: toggleCrtMode },
                { label: 'Arrange Desktop Icons', hint: 'Action', run: handleArrangeIcons },
              ]
                .filter((item) => item.label.toLowerCase().includes(spotlightQuery.trim().toLowerCase()))
                .slice(0, 12)
                .map((item) => (
                  <button
                    key={item.label}
                    onClick={() => {
                      item.run();
                      setSpotlightOpen(false);
                    }}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      border: 'none',
                      background: 'transparent',
                      color: '#eef4fb',
                      fontSize: '12.5px',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(126, 200, 227, 0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                    }}
                  >
                    <span>{item.label}</span>
                    <span style={{ fontSize: '10.5px', color: '#8fa4ba', fontFamily: '"JetBrains Mono", monospace' }}>{item.hint}</span>
                  </button>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Retro CRT Scanline & Night Shift Overlay */}
      {crtMode && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 998,
            pointerEvents: 'none',
            background:
              'repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.14) 0px, rgba(0, 0, 0, 0.14) 1px, transparent 1px, transparent 3px)',
            boxShadow: 'inset 0 0 80px rgba(0, 0, 0, 0.45)',
          }}
        />
      )}

      {/* Desktop Cat Buddy */}
      {showCat && !locked && <DesktopCatBuddy muted={muted} bassActive={bassActive} command={catCommand} />}

      {/* Lockscreen (resets on every page load/refresh) */}
      {locked && (
        <LockScreen
          liveTime={liveTime}
          onUnlock={() => setLocked(false)}
        />
      )}

      {/* Skippable Retro Boot Sequence */}
      {showBoot && (
        <BootSplash
          onDone={() => {
            setShowBoot(false);
            try {
              sessionStorage.setItem('umi_os_booted', '1');
            } catch {
              // ignore
            }
          }}
        />
      )}
    </div>
  );
}

function DockTile({
  children,
  onClick,
  title,
  badge,
  compact,
}: {
  children: React.ReactNode;
  onClick: () => void;
  title: string;
  badge?: string;
  compact?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      title={title}
      style={{
        position: 'relative',
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        padding: 0,
        transition: 'transform 0.14s ease',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-4px) scale(1.08)')}
      onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0) scale(1)')}
    >
      {children}
      {badge && (
        <span
          style={{
            position: 'absolute',
            top: '-5px',
            right: '-5px',
            background: '#ef4444',
            color: '#fff',
            fontSize: '9px',
            fontWeight: 700,
            padding: '1px 5px',
            borderRadius: '999px',
            boxShadow: '0 2px 5px rgba(0,0,0,0.4)',
          }}
        >
          {badge}
        </span>
      )}
    </button>
  );
}

function GitHubMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function DesktopArtIcon({
  kind,
  thumb,
}: {
  kind: 'folder' | 'doc-red' | 'doc-blue' | 'doc-yellow' | 'photo' | 'video' | 'cloud' | 'smiley' | 'github' | 'bmo' | 'survivors' | 'browser' | 'romanticists' | 'terminal' | 'calendar';
  thumb?: string;
}) {
  if (kind === 'calendar') {
    const d = new Date();
    return (
      <div
        style={{
          width: '48px',
          height: '48px',
          borderRadius: '12px',
          background: 'linear-gradient(180deg, rgba(220,232,245,0.92), rgba(160,180,205,0.85))',
          color: '#182436',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          lineHeight: 1,
          boxShadow: '0 8px 18px rgba(0,0,0,0.35)',
        }}
      >
        <span style={{ fontSize: '9px', fontWeight: 700, textTransform: 'uppercase', color: '#455a75' }}>
          {d.toLocaleDateString('en-US', { weekday: 'short' })}
        </span>
        <span style={{ fontSize: '20px', fontWeight: 700 }}>{d.getDate()}</span>
      </div>
    );
  }
  if (kind === 'folder') {
    return (
      <div
        style={{
          width: '62px',
          height: '48px',
          borderRadius: '7px',
          background: 'linear-gradient(180deg, rgba(185,205,228,0.45), rgba(110,130,155,0.38))',
          border: '1px solid rgba(255,255,255,0.32)',
          backdropFilter: 'blur(8px)',
          position: 'relative',
          boxShadow: '0 8px 18px rgba(0,0,0,0.28)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-6px',
            left: '0',
            width: '24px',
            height: '8px',
            borderRadius: '4px 4px 0 0',
            background: 'rgba(185,205,228,0.55)',
          }}
        />
      </div>
    );
  }
  if (kind === 'doc-red' || kind === 'doc-blue' || kind === 'doc-yellow') {
    const bg = kind === 'doc-red' ? '#e85d35' : kind === 'doc-blue' ? '#1ba1e2' : '#f5d90a';
    const textCol = kind === 'doc-yellow' ? '#332b00' : '#ffffff';
    return (
      <div
        style={{
          width: '40px',
          height: '50px',
          borderRadius: '5px',
          background: bg,
          padding: '8px 6px',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          boxShadow: '0 6px 14px rgba(0,0,0,0.32)',
        }}
      >
        {[0, 1, 2, 3].map((i) => (
          <span key={i} style={{ height: '2px', background: textCol, opacity: 0.72, borderRadius: '1px' }} />
        ))}
      </div>
    );
  }
  if (kind === 'video') {
    return (
      <div style={{ filter: 'drop-shadow(0 6px 14px rgba(0,0,0,0.45))' }}>
        <ClapperboardIcon size={54} />
      </div>
    );
  }
  if (kind === 'terminal') {
    return (
      <div
        style={{
          width: '54px',
          height: '46px',
          borderRadius: '8px',
          background: '#0a1017',
          border: '1.5px solid rgba(129, 178, 154, 0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: '"JetBrains Mono", monospace',
          fontWeight: 800,
          fontSize: '15px',
          color: '#a8f0c6',
          boxShadow: '0 8px 18px rgba(0,0,0,0.42)',
        }}
      >
        &gt;_
      </div>
    );
  }
  if (kind === 'photo' && thumb) {
    return (
      <img
        src={thumb}
        alt=""
        draggable={false}
        style={{
          width: '62px',
          height: '46px',
          objectFit: 'cover',
          borderRadius: '4px',
          border: '1px solid rgba(255,255,255,0.45)',
          boxShadow: '0 6px 16px rgba(0,0,0,0.38)',
        }}
      />
    );
  }
  if (kind === 'cloud') {
    return (
      <div
        style={{
          width: '56px',
          height: '46px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.35))',
        }}
      >
        <CloudLightning size={40} color="#cbd5e1" fill="#94a3b8" />
      </div>
    );
  }
  if (kind === 'romanticists') {
    return (
      <div
        style={{
          width: '48px',
          height: '52px',
          borderRadius: '11px',
          background: '#420C14',
          border: '1.5px solid #BAD9B5',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: '"EB Garamond", Georgia, serif',
          color: '#EFF7CF',
          boxShadow: '0 8px 18px rgba(0,0,0,0.4)',
        }}
      >
        <span style={{ fontSize: '16px', fontWeight: 700, lineHeight: 1 }}>21st</span>
        <span style={{ fontSize: '8px', color: '#BAD9B5', letterSpacing: '0.4px' }}>ROMANTIC</span>
      </div>
    );
  }
  if (kind === 'browser') {
    return (
      <div
        style={{
          width: '48px',
          height: '48px',
          borderRadius: '12px',
          background: 'linear-gradient(180deg, #eef6ff 0%, #c6ddf7 100%)',
          border: '1px solid rgba(255,255,255,0.65)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#1b6ef3',
          boxShadow: '0 8px 18px rgba(0,0,0,0.35)',
        }}
      >
        <Compass size={28} strokeWidth={2} />
      </div>
    );
  }
  if (kind === 'survivors') {
    return (
      <div
        style={{
          width: '54px',
          height: '48px',
          borderRadius: '8px',
          background: '#0d0b14',
          border: '1.5px solid #facc15',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: '9px',
          lineHeight: 1.05,
          fontWeight: 700,
          boxShadow: '0 8px 18px rgba(0,0,0,0.45)',
        }}
      >
        <span style={{ color: '#facc15' }}>_/^\_</span>
        <span style={{ color: '#38bdf8' }}>(o_o)</span>
        <span style={{ color: '#fb7185' }}>/#~&gt;=</span>
      </div>
    );
  }
  if (kind === 'bmo') {
    return (
      <div
        style={{
          width: '48px',
          height: '52px',
          borderRadius: '8px',
          background: 'linear-gradient(180deg, #6ccbb4 0%, #3d9b87 100%)',
          border: '1.5px solid rgba(255,255,255,0.45)',
          padding: '5px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 8px 18px rgba(0,0,0,0.38)',
        }}
      >
        <div
          style={{
            width: '100%',
            height: '22px',
            borderRadius: '4px',
            background: '#c4f2e2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="28" height="16" viewBox="0 0 32 20" fill="none">
            <path d="M5 10 L8 6 L11 10" stroke="#102a24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M21 10 L24 6 L27 10" stroke="#102a24" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 12 Q16 17 20 12" stroke="#102a24" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </svg>
        </div>
        <div style={{ display: 'flex', gap: '4px', width: '100%', justifyContent: 'space-between', padding: '0 2px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '2px', background: '#facc15' }} />
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }} />
        </div>
      </div>
    );
  }
  if (kind === 'github') {
    return (
      <div
        style={{
          width: '48px',
          height: '48px',
          borderRadius: '12px',
          background: 'linear-gradient(180deg, #24292f 0%, #11161c 100%)',
          border: '1px solid rgba(255,255,255,0.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 18px rgba(0,0,0,0.38)',
        }}
      >
        <GitHubMark size={26} />
      </div>
    );
  }
  return (
    <div
      style={{
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        background: '#facc15',
        color: '#111',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 800,
        fontSize: '20px',
        boxShadow: '0 6px 16px rgba(0,0,0,0.35)',
      }}
    >
      ☺
    </div>
  );
}

export default App;
