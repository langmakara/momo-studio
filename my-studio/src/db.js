// Mock database using LocalStorage for the Creator's Asset Manager (Momo Dashboard)

const STORAGE_KEYS = {
  PROJECTS: 'momo_projects',
  ASSETS: 'momo_assets',
  CHANNEL_STATS: 'momo_channel_stats',
  CHANNEL_PROFILE: 'momo_channel_profile',
  IS_CONNECTED: 'momo_youtube_connected'
};

const DEFAULT_PROJECTS = [
  {
    id: 'proj-1',
    title: 'I Survived 100 Days on a Deserted Island in Minecraft Hardcore',
    status: 'Uploaded',
    dueDate: '2026-05-15',
    tags: ['Gaming', 'Minecraft', 'Challenge'],
    youtubeId: '8I1fFaXhbF4&t=1s',
    description: 'I spent 100 days alone on a Deserted Island in Minecraft Hardcore. Here is everything that happened.',
    checklist: [
      { id: 'c-1', text: 'Hook: I survived 100 Days on a Deserted Island in Minecraft Hardcore', checked: true },
      { id: 'c-2', text: 'Survival: Built a base, found food, and survived', checked: true },
      { id: 'c-3', text: 'Storytelling: Tell my story and share my experiences', checked: true },
      { id: 'c-4', text: 'Sound Design: Use sound effects and music to enhance the story', checked: true },
      { id: 'c-5', text: 'Coloring: Use color to enhance the story', checked: true },
      { id: 'c-6', text: 'Thumbnail Sync: Create high-contrast red-orange thumbnail', checked: true }
    ]
  },
  {
    id: 'proj-2',
    title: 'How I Edit Videos 10x Faster in DaVinci Resolve 19',
    status: 'Coloring',
    dueDate: '2026-05-28',
    tags: ['Tutorial', 'DaVinci Resolve', 'Productivity'],
    youtubeId: '',
    description: 'A comprehensive guide showing my custom hotkeys, macro pads, and editing templates inside DaVinci Resolve 19. Aimed at intermediate editors.',
    checklist: [
      { id: 'c-7', text: 'Hook: Side-by-side editing speed comparison', checked: true },
      { id: 'c-8', text: 'Subplots: Mentioning the Momo Shortcut script', checked: true },
      { id: 'c-9', text: 'Pacing: Cut out long menu searches (use keystrokes)', checked: true },
      { id: 'c-10', text: 'Sound Design: Soft keyboard clicks + lo-fi background beat', checked: true },
      { id: 'c-11', text: 'Coloring: Clean, bright tech look with nice skin tones', checked: false },
      { id: 'c-12', text: 'Thumbnail Sync: High-quality screenshot of Resolve timeline with bright text', checked: false }
    ]
  },
  {
    id: 'proj-3',
    title: 'Ultimate Desk Setup Tour 2026 (Minimalist & Functional)',
    status: 'Editing',
    dueDate: '2026-06-05',
    tags: ['Vlog', 'Tech', 'Desk Setup'],
    youtubeId: '',
    description: 'A detailed walkthrough of my workspace setup. Showcasing my monitor arm, custom mechanical keyboard, studio lighting, and editing machine specifications.',
    checklist: [
      { id: 'c-13', text: 'Hook: Cinematic B-roll montage with custom transitions', checked: true },
      { id: 'c-14', text: 'Subplots: Hidden cable management tutorial', checked: true },
      { id: 'c-15', text: 'Pacing: Keep gear specs fast-paced with overlay graphics', checked: false },
      { id: 'c-16', text: 'Sound Design: Custom riser sound effects + deep bass drops', checked: false },
      { id: 'c-17', text: 'Coloring: Moody teal and orange cinematic LUTs', checked: false },
      { id: 'c-18', text: 'Thumbnail Sync: High-contrast desk shot with neon purple backlighting', checked: false }
    ]
  },
  {
    id: 'proj-4',
    title: 'React for Video Editors - Automated Asset Renderers',
    status: 'Raw',
    dueDate: '2026-06-15',
    tags: ['Dev', 'React', 'Automation'],
    youtubeId: '',
    description: 'Writing custom Node.js and React scripts to automate B-roll rendering, XML parsing for DaVinci Resolve timelines, and asset file organization.',
    checklist: [
      { id: 'c-19', text: 'Hook: Showing the button click that exports 100 assets in 1 sec', checked: true },
      { id: 'c-20', text: 'Subplots: Explain how Prisma links files to assets', checked: false },
      { id: 'c-21', text: 'Pacing: Skip long coding pauses, speed up typing scenes', checked: false },
      { id: 'c-22', text: 'Sound Design: Computer boot sounds + digital notification pings', checked: false },
      { id: 'c-23', text: 'Coloring: Clean terminal window, high text legibility', checked: false },
      { id: 'c-24', text: 'Thumbnail Sync: Terminal code overlapping DaVinci Resolve logo', checked: false }
    ]
  },
  {
    id: 'proj-5',
    title: 'Valorant Clutch Moments - MomoZ01 Shorts Series',
    status: 'Scripting',
    dueDate: '2026-05-25',
    tags: ['Gaming', 'Shorts', 'Valorant'],
    youtubeId: '',
    description: 'A compilation of my best clutch rounds in Valorant. Will edit these specifically for vertical format (9:16) with large subtitles and zoom-ins.',
    checklist: [
      { id: 'c-25', text: 'Hook: First clutch in the first 2 seconds with immediate headshot', checked: true },
      { id: 'c-26', text: 'Subplots: Reaction facecam overlays', checked: false },
      { id: 'c-27', text: 'Pacing: Keep dead space between rounds completely cut out', checked: false },
      { id: 'c-28', text: 'Sound Design: Bass-boosted gun sounds + meme audio cues', checked: false },
      { id: 'c-29', text: 'Coloring: High contrast gaming filter', checked: false },
      { id: 'c-30', text: 'Thumbnail Sync: Shocked emoji overlay on Valorant splash art', checked: false }
    ]
  },
  {
    id: 'proj-6',
    title: 'The Rise of AI in Video Editing (Video Essay)',
    status: 'Idea',
    dueDate: '2026-06-30',
    tags: ['Video Essay', 'AI', 'Analysis'],
    youtubeId: '',
    description: 'An analytical deep dive into how generative video models and AI tools are changing the landscape of professional video production, and what editors need to survive.',
    checklist: [
      { id: 'c-31', text: 'Hook: Creepy AI-generated video showing realistic humans', checked: false },
      { id: 'c-32', text: 'Subplots: Interview with professional DaVinci Resolve editors', checked: false },
      { id: 'c-33', text: 'Pacing: Slow, documentary-style builds', checked: false },
      { id: 'c-34', text: 'Sound Design: Orchestral synth music + atmospheric drones', checked: false },
      { id: 'c-35', text: 'Coloring: Desaturated cyberpunk neon color grade', checked: false },
      { id: 'c-36', text: 'Thumbnail Sync: Futuristic eye reflecting a timeline', checked: false }
    ]
  }
];

const DEFAULT_ASSETS = [
  {
    id: 'asset-1',
    projectId: 'proj-3',
    name: 'Desk cinematic pan 60fps.mp4',
    type: 'B-Roll',
    size: '124.5 MB',
    url: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=800&auto=format&fit=crop&q=60', // Mock representation
    createdAt: '2026-05-20'
  },
  {
    id: 'asset-2',
    projectId: 'proj-2',
    name: 'Clicky Mechanical Keyboard ASMR.wav',
    type: 'Sound Effect',
    size: '12.3 MB',
    url: '',
    createdAt: '2026-05-21'
  },
  {
    id: 'asset-3',
    projectId: 'proj-2',
    name: 'Tech Cinematic LUT - Moody Teal.cube',
    type: 'Asset',
    size: '4.8 MB',
    url: '',
    createdAt: '2026-05-22'
  },
  {
    id: 'asset-4',
    projectId: 'proj-1',
    name: 'Minecraft Lava Floor thumbnail concept.png',
    type: 'Thumbnail',
    size: '15.2 MB',
    url: 'https://images.unsplash.com/photo-1608112693094-94e5088f1a1d?w=800&auto=format&fit=crop&q=60',
    createdAt: '2026-05-12'
  },
  {
    id: 'asset-5',
    projectId: 'proj-3',
    name: 'LED backlighting ambient zoom.mov',
    type: 'B-Roll',
    size: '284.1 MB',
    url: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?w=800&auto=format&fit=crop&q=60',
    createdAt: '2026-05-20'
  },
  {
    id: 'asset-6',
    projectId: 'proj-4',
    name: 'Script execution demo.mp4',
    type: 'B-Roll',
    size: '45.1 MB',
    url: '',
    createdAt: '2026-05-22'
  },
  {
    id: 'asset-7',
    projectId: 'proj-5',
    name: '1v4 Icebox Clutch Clip.mp4',
    type: 'B-Roll',
    size: '78.9 MB',
    url: '',
    createdAt: '2026-05-23'
  }
];

const DEFAULT_CHANNEL_PROFILE = {
  channelName: 'MomoZ01',
  handle: '@momoz01',
  avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
  subscribers: 124500,
  totalViews: 8459200,
  videoCount: 142
};

const DEFAULT_ANALYTICS = {
  summary: {
    viewsLast30Days: 452800,
    subscribersGainLast30Days: 8400,
    watchTimeHoursLast30Days: 32400,
    estimatedRevenue: 1245.80
  },
  history: [
    { date: 'Apr 24', views: 12000, watchTime: 850, subs: 180, rev: 33 },
    { date: 'Apr 27', views: 14500, watchTime: 1020, subs: 220, rev: 40 },
    { date: 'Apr 30', views: 13200, watchTime: 920, subs: 190, rev: 36 },
    { date: 'May 03', views: 15800, watchTime: 1150, subs: 250, rev: 44 },
    { date: 'May 06', views: 18400, watchTime: 1300, subs: 310, rev: 51 },
    { date: 'May 09', views: 22100, watchTime: 1620, subs: 450, rev: 61 },
    { date: 'May 12', views: 24500, watchTime: 1800, subs: 520, rev: 67 },
    { date: 'May 15', views: 31000, watchTime: 2200, subs: 780, rev: 85 }, // Minecraft Lava uploaded!
    { date: 'May 18', views: 28900, watchTime: 2050, subs: 640, rev: 79 },
    { date: 'May 21', views: 25400, watchTime: 1780, subs: 490, rev: 70 },
    { date: 'May 23', views: 27100, watchTime: 1900, subs: 510, rev: 75 }
  ]
};

// Database functions
export const getProjects = () => {
  const data = localStorage.getItem(STORAGE_KEYS.PROJECTS);
  if (!data) {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(DEFAULT_PROJECTS));
    return DEFAULT_PROJECTS;
  }
  return JSON.parse(data);
};

export const saveProjects = (projects) => {
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
};

export const getAssets = () => {
  const data = localStorage.getItem(STORAGE_KEYS.ASSETS);
  if (!data) {
    localStorage.setItem(STORAGE_KEYS.ASSETS, JSON.stringify(DEFAULT_ASSETS));
    return DEFAULT_ASSETS;
  }
  return JSON.parse(data);
};

export const saveAssets = (assets) => {
  localStorage.setItem(STORAGE_KEYS.ASSETS, JSON.stringify(assets));
};

export const getChannelProfile = () => {
  const data = localStorage.getItem(STORAGE_KEYS.CHANNEL_PROFILE);
  if (!data) {
    localStorage.setItem(STORAGE_KEYS.CHANNEL_PROFILE, JSON.stringify(DEFAULT_CHANNEL_PROFILE));
    return DEFAULT_CHANNEL_PROFILE;
  }
  return JSON.parse(data);
};

export const saveChannelProfile = (profile) => {
  localStorage.setItem(STORAGE_KEYS.CHANNEL_PROFILE, JSON.stringify(profile));
};

export const getChannelStats = () => {
  const data = localStorage.getItem(STORAGE_KEYS.CHANNEL_STATS);
  if (!data) {
    localStorage.setItem(STORAGE_KEYS.CHANNEL_STATS, JSON.stringify(DEFAULT_ANALYTICS));
    return DEFAULT_ANALYTICS;
  }
  return JSON.parse(data);
};

export const saveChannelStats = (stats) => {
  localStorage.setItem(STORAGE_KEYS.CHANNEL_STATS, JSON.stringify(stats));
};

export const isYouTubeConnected = () => {
  const connected = localStorage.getItem(STORAGE_KEYS.IS_CONNECTED);
  return connected === 'true';
};

export const setYouTubeConnected = (connected) => {
  localStorage.setItem(STORAGE_KEYS.IS_CONNECTED, connected ? 'true' : 'false');
};

// Utility CRUD
export const addProject = (project) => {
  const projects = getProjects();
  const newProject = {
    id: `proj-${Date.now()}`,
    title: project.title || 'Untitled Project',
    status: project.status || 'Idea',
    dueDate: project.dueDate || new Date().toISOString().split('T')[0],
    tags: project.tags || [],
    youtubeId: project.youtubeId || '',
    description: project.description || '',
    checklist: project.checklist || [
      { id: `c-${Date.now()}-1`, text: 'Hook: Hook within the first 5 seconds', checked: false },
      { id: `c-${Date.now()}-2`, text: 'Subplots: Entertaining subplots', checked: false },
      { id: `c-${Date.now()}-3`, text: 'Pacing: Cut down dead space', checked: false },
      { id: `c-${Date.now()}-4`, text: 'Sound Design: Sound effects & balance', checked: false },
      { id: `c-${Date.now()}-5`, text: 'Coloring: Polished colors & skin tones', checked: false },
      { id: `c-${Date.now()}-6`, text: 'Thumbnail Sync: Clear visual hook in thumb', checked: false }
    ]
  };
  projects.push(newProject);
  saveProjects(projects);
  return newProject;
};

export const updateProject = (updatedProj) => {
  const projects = getProjects();
  const index = projects.findIndex(p => p.id === updatedProj.id);
  if (index !== -1) {
    projects[index] = updatedProj;
    saveProjects(projects);
    return true;
  }
  return false;
};

export const deleteProject = (id) => {
  const projects = getProjects();
  const filtered = projects.filter(p => p.id !== id);
  saveProjects(filtered);
  // Also delete associated assets
  const assets = getAssets();
  const filteredAssets = assets.filter(a => a.projectId !== id);
  saveAssets(filteredAssets);
};

export const addAsset = (asset) => {
  const assets = getAssets();
  const newAsset = {
    id: `asset-${Date.now()}`,
    projectId: asset.projectId,
    name: asset.name || 'Unnamed Asset',
    type: asset.type || 'Asset',
    size: asset.size || '0.0 MB',
    url: asset.url || '',
    createdAt: new Date().toISOString().split('T')[0]
  };
  assets.push(newAsset);
  saveAssets(assets);
  return newAsset;
};

export const deleteAsset = (id) => {
  const assets = getAssets();
  const filtered = assets.filter(a => a.id !== id);
  saveAssets(filtered);
};
