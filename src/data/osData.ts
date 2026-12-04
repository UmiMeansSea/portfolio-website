export type AppId =
  | 'readme'
  | 'cv'
  | 'frugal'
  | 'ecoaware'
  | 'bmo'
  | 'ipod'
  | 'survivors'
  | 'projects'
  | 'poems'
  | 'photos'
  | 'camcorder'
  | 'bass'
  | 'french'
  | 'calendar'
  | 'browser'
  | 'romanticists'
  | 'terminal'
  | 'wallpaper'
  | 'trash';

export interface DesktopShortcut {
  id: AppId;
  label: string;
  sublabel?: string;
  col: number;
  row: number;
  accent: string;
  badge?: string;
}

export const DESKTOP_SHORTCUTS: DesktopShortcut[] = [
  { id: 'readme', label: 'README.md', sublabel: 'start here', col: 0, row: 0, accent: '#7ec8e3' },
  { id: 'cv', label: 'CV_Aniket_2026.pdf', sublabel: 'latest cv', col: 0, row: 1, accent: '#e07a5f', badge: '2026' },
  { id: 'frugal', label: 'Frugal_AI_Lab', sublabel: 'CIFAR-10 & BMO', col: 0, row: 2, accent: '#81b29a', badge: 'ML' },
  { id: 'projects', label: 'Projects_&_Work', sublabel: 'OrgMap · SAMS', col: 0, row: 3, accent: '#f2cc8f' },
  { id: 'poems', label: 'Poems.txt', sublabel: 'notepad', col: 0, row: 4, accent: '#d8e2dc' },

  { id: 'photos', label: 'Camera_Roll', sublabel: 'photos & Toes', col: 1, row: 0, accent: '#a8dadc' },
  { id: 'camcorder', label: 'Videos', sublabel: 'tapes & yt', col: 1, row: 1, accent: '#e5989b', badge: 'REC' },
  { id: 'bass', label: 'Bass_Rig.app', sublabel: '3x KIIT winner', col: 1, row: 2, accent: '#98c1d9' },
  { id: 'french', label: 'Club Lumière', sublabel: 'KIIT VP', col: 1, row: 3, accent: '#b5c99a' },
  { id: 'trash', label: 'Trash', sublabel: '5 cursed items', col: 1, row: 4, accent: '#8d99ae', badge: '5' },
];

export const CV_DATA = {
  name: 'KARJEE Aniket',
  tagline: "Computer Science Student | Frugal AI (IA Frugale) & Eco-Aware Deep Learning | Research Master's Applicant",
  location: 'Kolkata, 700070, West Bengal, India',
  phone: '+91 94777 55010',
  email: 'aniketkarjee0210@gmail.com',
  linkedin: 'linkedin.com/in/aniketkarjee0210',
  github: 'github.com/UmiMeansSea',
  profile:
    'Computer Science undergraduate bridging full-stack systems engineering (Node.js, PostgreSQL, API design) with hardware-aware Deep Learning. Focused on Frugal AI, model compression, and edge deployment, specializing in the MLOps pipeline required to take neural networks from training to lightweight, real-world production. Deeply interested in advancing digital sobriety (sobriété numérique) and éco-conception and spreading awareness.',
  research: [
    {
      citation: 'Karjee, A. (2026). Frugal AI: Sustainable Deep Learning Compression via Pruning and Mixed-Precision QAT. Zenodo.',
      doi: '10.5281/zenodo.21874629',
      url: 'https://doi.org/10.5281/zenodo.21874629',
    },
    {
      citation:
        'Karjee, A. (2026). Sobriété Numérique and the Frugal Tutor: Environmental Justice, Accessibility, and the Cognitive Floor of Edge-Deployed Language Tutoring.',
      doi: '10.5281/zenodo.22651206',
      url: 'https://doi.org/10.5281/zenodo.22651206',
    },
  ],
  education: [
    {
      school: 'B.Tech in Computer Science and Systems Engineering, KIIT, Bhubaneswar',
      period: '2023 - 2027',
      detail: 'Current CGPA: 7.06/10 | Latest Semester SGPA: 8.04/10',
    },
    {
      school: 'Class 12 (Higher Secondary), Apeejay School Park Street, Kolkata',
      period: '2021 - 2023',
      detail: '',
    },
  ],
  skills: [
    {
      group: 'Machine Learning & MLOps Pipelines',
      items:
        'PyTorch (torch, torchvision, torch.quantization), Convolutional Neural Networks, post-training dynamic quantization, sparse computing, Scikit-learn, NumPy',
    },
    {
      group: 'Sustainable & Embedded Systems',
      items: 'CodeCarbon (carbon-footprint auditing), edge deployment, éco-conception, memory-footprint reduction, CPU/GPU inference profiling',
    },
    {
      group: 'Full-Stack Architecture & Cloud Deployment',
      items: 'Python, JavaScript/TypeScript, React, Next.js, Node.js, PostgreSQL, MongoDB, ChromaDB, Git/GitHub, Vercel, Railway',
    },
    {
      group: 'Languages',
      items: 'English (MOI), French (B1-actively studying), Hindi (Native), Bengali (Native), Bodo (Mother Tongue)',
    },
  ],
  internships: [
    {
      role: 'Full Stack Web Development Intern — White and Box (ArukuX Group)',
      period: 'Apr 2026 - Jun 2026',
      bullets: [
        'Engineered OrgMap, a client-reporting dashboard featuring a dynamic React Flow visualization canvas integrated with a Node.js/Express backend.',
        'Architected client-side batch data parsers and optimized MongoDB bulk-write operations, reducing manual data-entry time by 20% and improving overall application load times by 30%.',
      ],
    },
    {
      role: 'Front End Web Development Intern — IGeeks Technologies',
      period: 'Dec 2025 - Jan 2026',
      bullets: [
        'Built responsive interfaces for client websites in React, establishing a reusable component library that cut feature turnaround time by 25%.',
        'Integrated front-end architecture with RESTful back-end APIs, reducing client-side rendering errors by 15%.',
      ],
    },
    {
      role: 'Data Science & Machine Learning Intern — Cranes Varsity',
      period: 'May 2025 - Jul 2025',
      bullets: [
        'Engineered automated Python pipelines (Pandas, NumPy) for dataset cleaning and preprocessing, cutting data-preparation time by 30%.',
        'Designed and evaluated supervised learning models (regression/classification) on real-world data, achieving 85% accuracy.',
      ],
    },
  ],
  leadership: {
    role: 'Vice President, French Club — KIIT, Bhubaneswar',
    period: 'Jun 2026 - Present',
    detail:
      'Led campus-wide Francophone cultural events, Bastille Day celebrations, and debates to drive a 25% surge in membership, while coordinating guest-lecture initiatives with French academic faculty and university.',
  },
  hobbies:
    'Musician — performed in a band as a Bassist, with three-time competition wins at KIIT University and an honorable mention at IIT Kharagpur.',
};

export const INITIAL_POEMS = `# POEMS & LATE-NIGHT FRAGMENTS
# (Replace or add your own poems directly here — edits save locally!)

[01 // 2:14 AM, Bhubaneswar]
The fan clicks in 3/4 time,
quantizing the dark into smaller floats.
Outside, a train forgets its weight
and leaves only static on the rails.

[02 // Sobriété]
Not everything needs a cathedral of GPUs.
Sometimes a quiet four-string hum
and a model small enough to fit in pocket RAM
is enough to say what you meant.

[03 // Camcorder Tape #04]
Paste your next poem here...
`;

export type CameraAlbumId = 'club-lumiere' | 'performance' | 'edits-mvs' | 'others';

export interface CameraPhotoItem {
  id: string;
  albumId: CameraAlbumId;
  title: string;
  caption: string;
  src: string;
  mediaType?: 'image' | 'video' | 'youtube';
  youtubeId?: string;
  userAdded?: boolean;
}

export const CAMERA_ALBUMS: { id: CameraAlbumId; name: string; accent: string }[] = [
  { id: 'club-lumiere', name: 'Club Lumiere', accent: '#b5c99a' },
  { id: 'performance', name: 'Performance', accent: '#e07a5f' },
  { id: 'edits-mvs', name: 'Edits & MVs', accent: '#7ec8e3' },
  { id: 'others', name: 'Others', accent: '#f2cc8f' },
];

export const CAMERA_ROLL_ITEMS: CameraPhotoItem[] = [
  { id: 'cl-8', albumId: 'club-lumiere', title: '8.jpeg', caption: 'Club Lumière', src: '/assets/club-lumiere/8.jpeg' },
  { id: 'cl-16', albumId: 'club-lumiere', title: '16.jpeg', caption: 'Club Lumière', src: '/assets/club-lumiere/16.jpeg' },
  { id: 'cl-23', albumId: 'club-lumiere', title: '23.jpeg', caption: 'Club Lumière', src: '/assets/club-lumiere/23.jpeg' },
  { id: 'cl-0821', albumId: 'club-lumiere', title: 'IMG_0821.jpg', caption: 'Club Lumière', src: '/assets/club-lumiere/IMG_0821.jpg' },
  { id: 'cl-0982', albumId: 'club-lumiere', title: 'IMG_0982.jpg', caption: 'Club Lumière', src: '/assets/club-lumiere/IMG_0982.jpg' },
  { id: 'cl-7994', albumId: 'club-lumiere', title: 'IMG_7994.jpg', caption: 'Club Lumière', src: '/assets/club-lumiere/IMG_7994.jpg' },
  { id: 'cl-9042', albumId: 'club-lumiere', title: 'IMG_9042.jpg', caption: 'Club Lumière', src: '/assets/club-lumiere/IMG_9042.jpg' },
  { id: 'perf-img-1', albumId: 'performance', title: 'performance_1.jpeg', caption: 'Live Performance', src: '/assets/performance/perf-img-1.jpeg' },
  { id: 'perf-img-2', albumId: 'performance', title: 'performance_2.jpeg', caption: 'Live Performance', src: '/assets/performance/perf-img-2.jpeg' },
  { id: 'perf-img-3', albumId: 'performance', title: 'performance_3.jpeg', caption: 'Live Performance', src: '/assets/performance/perf-img-3.jpeg' },
  { id: 'perf-img-4', albumId: 'performance', title: 'performance_4.jpeg', caption: 'Live Performance', src: '/assets/performance/perf-img-4.jpeg' },
  { id: 'perf-img-5', albumId: 'performance', title: 'performance_5.jpeg', caption: 'Live Performance', src: '/assets/performance/perf-img-5.jpeg' },
  { id: 'perf-vid-1', albumId: 'performance', title: 'performance_clip_1.mp4', caption: 'Live Performance Video', src: '/assets/performance/perf-vid-1.mp4', mediaType: 'video' },
  { id: 'perf-vid-2', albumId: 'performance', title: 'performance_clip_2.mp4', caption: 'Live Performance Video', src: '/assets/performance/perf-vid-2.mp4', mediaType: 'video' },
  { id: 'perf-vid-3', albumId: 'performance', title: 'performance_clip_3.mp4', caption: 'Live Performance Video', src: '/assets/performance/perf-vid-3.mp4', mediaType: 'video' },
  { id: 'perf-vid-4', albumId: 'performance', title: 'cover_lover_someday.mp4', caption: 'Maybe we should cover Lover properly someday (also fire the bassist)', src: '/assets/performance/perf-vid-4.mp4', mediaType: 'video' },
  {
    id: 'yt-edit-1',
    albumId: 'edits-mvs',
    title: 'Edit_01 // YouTube',
    caption: 'Video Edit #1',
    src: 'https://img.youtube.com/vi/GcWwA3OhCew/hqdefault.jpg',
    mediaType: 'youtube',
    youtubeId: 'GcWwA3OhCew',
  },
  {
    id: 'yt-edit-2',
    albumId: 'edits-mvs',
    title: 'Edit_02 // YouTube',
    caption: 'Video Edit #2',
    src: 'https://img.youtube.com/vi/X5uXmxc5tHM/hqdefault.jpg',
    mediaType: 'youtube',
    youtubeId: 'X5uXmxc5tHM',
  },
  {
    id: 'yt-edit-3',
    albumId: 'edits-mvs',
    title: 'Edit_03 // YouTube',
    caption: 'Video Edit #3',
    src: 'https://img.youtube.com/vi/OxVgv1j_X8Y/hqdefault.jpg',
    mediaType: 'youtube',
    youtubeId: 'OxVgv1j_X8Y',
  },
  {
    id: 'yt-edit-4',
    albumId: 'edits-mvs',
    title: 'Edit_04 // YouTube',
    caption: 'Video Edit #4',
    src: 'https://img.youtube.com/vi/fWhhftLHc5s/hqdefault.jpg',
    mediaType: 'youtube',
    youtubeId: 'fWhhftLHc5s',
  },
  { id: 'others-vid-1', albumId: 'others', title: 'Family trip, autumn of 2026.mp4', caption: 'Family trip — Autumn 2026', src: '/assets/others/others-vid-1.mp4', mediaType: 'video' },
  { id: 'others-vid-2', albumId: 'others', title: 'clip_1.mp4', caption: 'Others Video Clip #1', src: '/assets/others/others-vid-2.mp4', mediaType: 'video' },
  { id: 'others-vid-3', albumId: 'others', title: 'clip_2.mp4', caption: 'Others Video Clip #2', src: '/assets/others/others-vid-3.mp4', mediaType: 'video' },
  { id: 'others-vid-4', albumId: 'others', title: 'clip_3.mp4', caption: 'Others Video Clip #3', src: '/assets/others/others-vid-4.mp4', mediaType: 'video' },
];

export const TRASH_ITEMS = [
  {
    id: 'poem_cringe',
    name: 'poem_draft_v0_DO_NOT_READ.txt',
    kind: 'Scrapped Poem',
    size: '2 KB',
    preview:
      '"Your eyes are like an unpruned ResNet-152, consuming 400 Watts of my soul..."\n\n[Note to self: NEVER write metaphors about thermal throttling again.]',
  },
  {
    id: 'bad_pic_1',
    name: 'accidental_front_cam_03am.png',
    kind: 'Cursed Photo',
    size: '1.4 MB',
    image: '/assets/bass-green.png',
    preview: 'Tried to take a cool bass selfie, accidentally applied radioactive green channel.',
  },
  {
    id: 'bad_pic_2',
    name: 'toes_judging_my_code.png',
    kind: 'Cursed Photo',
    size: '890 KB',
    image: '/assets/cat-toes.png',
    preview: 'Toes staring directly at a segmentation fault at 4:00 AM.',
  },
  {
    id: 'overfit',
    name: 'cifar10_epoch_999_overfit.pt',
    kind: 'Failed Checkpoint',
    size: '999 MB',
    preview: '100% train accuracy, 11% test accuracy, 4.2 kg CO2e wasted. Deleted for digital sobriety.',
  },
  {
    id: 'bass_take',
    name: 'bass_take_47_out_of_tune.wav',
    kind: 'Audio Disaster',
    size: '6.8 MB',
    preview: 'Played the entire chorus a half-step flat while the drummer stared at me.',
  },
];

export interface ProjectScreenshot {
  src: string;
  caption: string;
}

export interface ProjectStackGroup {
  layer: string;
  items: string[];
}

export interface ProjectEntry {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  accent: string;
  tagline: string;
  about: string;
  features: string[];
  githubUrl: string;
  liveUrl?: string;
  screenshots: ProjectScreenshot[];
  requirements: string[];
  stack: ProjectStackGroup[];
}

export const PROJECTS_DATA: ProjectEntry[] = [
  {
    id: 'sams',
    name: 'OrgMap (SAMS)',
    subtitle: 'Enterprise Personnel & Hierarchy Mapping',
    category: 'MERN + Canvas',
    accent: '#f2cc8f',
    tagline:
      'Dynamic React Flow org-chart canvas with multi-project workspaces, Excel/CSV bulk import, 2FA OTP, and Google SSO.',
    about:
      'OrgMap (Structural Authority Mapping System) is an enterprise personnel and hierarchy visualization tool built for White and Box. It enables teams to drag-and-drop personnel nodes, draw reporting lines, auto-align hierarchy trees, isolate division workspaces, and bulk-import employee rosters from spreadsheets.',
    features: [
      'Interactive React Flow canvas with drag-and-drop placement, relationship drawing, and autoAlign tree layout',
      'Multi-project workspace isolation with smooth division switching',
      'Client-side .xlsx / .csv spreadsheet parsing via SheetJS with MongoDB bulk-write upserts',
      '6-digit email OTP Two-Factor Authentication (Nodemailer) + Google OAuth2 SSO',
      'Role-Based Access Control (Admin/Leader/Manager vs read-only Employee) & Cloudinary profile avatars',
    ],
    githubUrl: 'https://github.com/UmiMeansSea/SAMS',
    screenshots: [
      {
        src: '/assets/proj-sams.png',
        caption: 'OrgMap interactive hierarchy canvas',
      },
      {
        src: 'https://raw.githubusercontent.com/UmiMeansSea/SAMS/main/design_mockups/OrgMap_Full_System_Mockup.png',
        caption: 'Full system architecture & workspace mockup',
      },
      {
        src: 'https://raw.githubusercontent.com/UmiMeansSea/SAMS/main/design_mockups/OrgMap_Final_Vertical_Spanning_Design.png',
        caption: 'Vertical spanning hierarchy layout design',
      },
    ],
    requirements: [
      'Node.js 18+ & npm',
      'MongoDB database instance (local or Atlas)',
      'Cloudinary account for profile image CDN',
      'SMTP credentials (Nodemailer 2FA OTP) & Google OAuth2 Client ID',
    ],
    stack: [
      { layer: 'Frontend', items: ['React 18', 'Vite', 'React Flow', 'Tailwind CSS', 'SheetJS (xlsx)', 'Lucide React', 'Axios'] },
      { layer: 'Backend', items: ['Node.js', 'Express', 'JWT', 'Nodemailer', 'Multer'] },
      { layer: 'Database & Cloud', items: ['MongoDB', 'Mongoose', 'Cloudinary'] },
    ],
  },
  {
    id: 'mentorpath',
    name: 'MentorPath',
    subtitle: 'Mentor-Mentee Communication Platform',
    category: 'Full-Stack SaaS',
    accent: '#7ec8e3',
    tagline:
      'University mentorship hub with invite-code matching, Socket.io real-time chat, goal approvals, and FullCalendar scheduling.',
    about:
      'MentorPath connects university students with mentors via unique invite codes. It provides real-time messaging with typing indicators and read receipts, a structured goal approval workflow, mentor-assigned task tracking, session scheduling, and an SAP Fiori-inspired Admin Portal.',
    features: [
      'Invite-code joining: mentors generate unique codes and mentees connect (up to 2 mentors)',
      'Real-time WebSocket chat via Socket.io with typing indicators and read receipts',
      'Goal approval workflow (mentee submits -> mentor approves/rejects with feedback notes)',
      'Task assignment & progress tracking plus FullCalendar.io session scheduling',
      'Role-guarded routes and an SAP Fiori-style Admin Portal for platform oversight',
    ],
    githubUrl: 'https://github.com/UmiMeansSea/Mentor_Mentee_Portal',
    liveUrl: 'https://mentor-mentee-portal.vercel.app',
    screenshots: [
      {
        src: '/assets/proj-mentorpath.png',
        caption: 'MentorPath dashboard & mentorship workspace',
      },
    ],
    requirements: [
      'Node.js 18+ & npm',
      'PostgreSQL 15+ (or Neon.tech cloud PostgreSQL)',
      'Environment variables: DATABASE_URL and JWT_SECRET',
      'Prisma migrations & seed script (npx prisma migrate dev && npm run db:seed)',
    ],
    stack: [
      { layer: 'Frontend', items: ['React 18', 'Vite', 'React Router', 'Socket.io Client', 'FullCalendar.io', 'Axios'] },
      { layer: 'Backend', items: ['Node.js', 'Express', 'Socket.io', 'JWT', 'bcryptjs'] },
      { layer: 'Database & ORM', items: ['PostgreSQL', 'Prisma ORM'] },
    ],
  },
  {
    id: 'thriftly',
    name: 'Thriftly',
    subtitle: 'Thrift Shop Directory & Marketplace',
    category: 'MERN + Realtime',
    accent: '#81b29a',
    tagline:
      'Discover local thrift shops, crop & upload listing photos to Cloudinary, and chat in real time with sellers.',
    about:
      'Thriftly is a full-stack thrift shop directory and secondhand marketplace platform. Users can browse curated thrift shops, crop and upload product photos directly to Cloudinary, authenticate via email/session, and communicate in real time over Socket.io.',
    features: [
      'Browse Shops directory with responsive hero, how-it-works, and shop discovery views',
      'Dedicated Login / Register flow with smooth tab switching and session persistence',
      'Built-in image cropping (react-easy-crop) backed by Multer + Cloudinary storage',
      'Real-time buyer/seller messaging powered by Socket.io',
      'Hardened Express API with Helmet, rate-limiting, MongoDB session store, and Resend email',
    ],
    githubUrl: 'https://github.com/UmiMeansSea/Thrfitly',
    liveUrl: 'https://thrfitly.vercel.app',
    screenshots: [],
    requirements: [
      'Node.js 18+ & npm',
      'MongoDB database (with connect-mongo session store)',
      'Cloudinary credentials for image uploads',
      'Resend API key for transactional email',
    ],
    stack: [
      { layer: 'Frontend', items: ['React 18', 'Vite', 'react-easy-crop', 'Socket.io Client', 'CSS3'] },
      { layer: 'Backend', items: ['Node.js', 'Express', 'Socket.io', 'Helmet', 'express-rate-limit', 'bcryptjs', 'Resend'] },
      { layer: 'Database & Storage', items: ['MongoDB', 'Mongoose', 'connect-mongo', 'Cloudinary', 'Multer'] },
    ],
  },
  {
    id: 'romanticists',
    name: 'The 21st Romanticists',
    subtitle: 'Literary Blogging Platform for Poets & Authors',
    category: 'Flutter + Firebase',
    accent: '#e5989b',
    tagline:
      'Paper-like literary feed with EB Garamond & Literata typography, reading progress, Firestore bookmarks, and FCM alerts.',
    about:
      'The 21st Romanticists is a literary blogging platform built in Flutter for poets, authors, and readers (200+ active readers). It pairs WordPress REST content with Firebase Auth, Firestore-synced bookmarks, and push notifications in a warm, paper-inspired reading interface.',
    features: [
      'Curated literary feed styled with EB Garamond & Literata typography',
      'Immersive reading mode with reading progress tracking and estimated reading time',
      'Personal bookmarks library synced across devices via Firebase Firestore',
      'Push notifications via Firebase Cloud Messaging (FCM) for new poems & prose',
      'Google & Email sign-in via Firebase Auth with GoRouter navigation',
    ],
    githubUrl: 'https://github.com/UmiMeansSea/21stRomanticists',
    liveUrl: 'https://21st-romanticists.vercel.app',
    screenshots: [
      {
        src: '/assets/proj-romanticists.png',
        caption: 'The 21st Romanticists editorial reading experience',
      },
    ],
    requirements: [
      'Flutter SDK (>= 3.2.0) & Dart',
      'Android Studio or VS Code with Flutter extension',
      'Firebase project configured with google-services.json & firestore.rules',
      'WordPress REST API endpoint for literary content',
    ],
    stack: [
      { layer: 'App Framework', items: ['Flutter 3.x', 'Dart', 'Provider', 'GoRouter'] },
      { layer: 'Backend & Auth', items: ['Firebase Auth', 'Cloud Firestore', 'Firebase Cloud Messaging', 'WordPress REST API'] },
      { layer: 'Design', items: ['EB Garamond', 'Literata', 'Custom Paper Theme'] },
    ],
  },
  {
    id: 'research-assistant',
    name: 'Switch Lit — AI Research Assistant',
    subtitle: 'Multi-Agent Autonomous Research & Academic RAG',
    category: 'CrewAI + FastAPI',
    accent: '#c792ea',
    tagline:
      'CrewAI multi-agent pipeline (Researcher, Analyst, Writer) with Groq LLM, Serper search, ChromaDB RAG, and React UI.',
    about:
      'Switch Lit (research_assistant2) is an AI-powered multi-agent research assistant that orchestrates three specialized CrewAI agents — Research Specialist, Data Analyst, and Content Writer — to autonomously search the web, parse PDFs/YouTube transcripts, retrieve context via RAG, and generate structured markdown & DOCX reports.',
    features: [
      'CrewAI multi-agent orchestration: Research Specialist -> Data Analyst -> Content Writer',
      'Real-time web search via Serper API + Groq / LiteLLM high-speed inference',
      'Academic RAG pipeline backed by ChromaDB, LanceDB, PyMuPDF, pdfplumber, and youtube-transcript-api',
      'FastAPI + Uvicorn backend paired with a React 19 + TypeScript + Framer Motion frontend',
      'Automated markdown report rendering (react-markdown + remark-gfm) and DOCX export',
    ],
    githubUrl: 'https://github.com/HeimerHart/research_assistant2',
    screenshots: [
      {
        src: 'https://raw.githubusercontent.com/HeimerHart/research_assistant2/main/report_assets/multi_agent_flow.png',
        caption: 'Multi-agent CrewAI collaboration flow',
      },
      {
        src: 'https://raw.githubusercontent.com/HeimerHart/research_assistant2/main/report_assets/rag_architecture.png',
        caption: 'Academic RAG & vector retrieval architecture',
      },
      {
        src: 'https://raw.githubusercontent.com/HeimerHart/research_assistant2/main/report_assets/process_flow.png',
        caption: 'End-to-end research & report generation pipeline',
      },
    ],
    requirements: [
      'Python 3.10+ (pip install -r requirements.txt)',
      'Node.js 18+ for the React + Vite frontend',
      'Groq API key & Serper API key configured in .env',
      'Optional: ChromaDB / LanceDB local storage for academic RAG',
    ],
    stack: [
      { layer: 'AI & Agents', items: ['CrewAI', 'Groq LLM', 'LiteLLM', 'Serper API', 'ChromaDB', 'LanceDB'] },
      { layer: 'Backend & Parsing', items: ['Python', 'FastAPI', 'Uvicorn', 'PyMuPDF', 'pdfplumber', 'python-docx'] },
      { layer: 'Frontend', items: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'react-markdown'] },
    ],
  },
];
