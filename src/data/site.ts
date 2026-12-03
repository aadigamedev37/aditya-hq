export type Project = {
  slug: string;
  number: string;
  title: string;
  discipline: string;
  engine: string;
  status: string;
  summary: string;
  role: string;
  overview: string;
  systems: string[];
  notes: { title: string; body: string }[];
};

export const identity = {
  name: 'Aditya Dange',
  shortName: 'Aditya',
  title: 'Game developer, builder, curious by default.',
  location: 'Mumbai, India',
  email: 'aadi.gamedev@gmail.com',
  github: 'https://github.com/aadigamedev37',
  linkedin: 'https://linkedin.com/in/adityadange-dev',
  portfolio: 'https://github.com/aadigamedev37/aditya-portfolio',
} as const;

export const projects: Project[] = [
  {
    slug: 'project-vanguard',
    number: '01',
    title: 'Project Vanguard',
    discipline: 'Combat systems / procedural worlds',
    engine: 'Unity 6 · C#',
    status: 'In development',
    summary: 'A third-person action framework built around modular combat, responsive controls, and rooms assembled at runtime.',
    role: 'Gameplay programmer & systems designer',
    overview: 'Vanguard is a place to test how small systems combine into satisfying play. Weapon behavior is data-driven, projectiles are pooled, and modular rooms create a fresh path through each run.',
    systems: ['Data-driven weapon definitions', 'Pooled projectile pipeline', 'Runtime room stitching', 'Aim, recoil, and hit feedback'],
    notes: [
      { title: 'Design question', body: 'How can combat feel responsive while the underlying systems stay easy to tune?' },
      { title: 'Current focus', body: 'Improving the moment-to-moment feel of aiming, movement, and room transitions.' },
      { title: 'Tools', body: 'Unity 6, C#, ScriptableObjects, Cinemachine, and Animation Rigging.' },
    ],
  },
  {
    slug: 'anuja-ka-badla',
    number: '02',
    title: 'Anuja Ka Badla',
    discipline: 'Quest logic / narrative action',
    engine: 'Unreal Engine 5 · Blueprints',
    status: 'Prototype',
    summary: 'A narrative action prototype exploring quest states, interactive triggers, and cinematic handoffs.',
    role: 'Gameplay programmer & quest designer',
    overview: 'This prototype connects objectives, world interactions, cinematics, and HUD feedback into one readable flow. The goal is to let a scene move from authored story beat back into player control without losing momentum.',
    systems: ['Blueprint quest states', 'World interaction triggers', 'Sequencer camera direction', 'Data-bound HUD feedback'],
    notes: [
      { title: 'Design question', body: 'How can a cinematic beat return to play without making the player feel like a spectator?' },
      { title: 'Current focus', body: 'Keeping objectives clear while the story moves through interactive spaces.' },
      { title: 'Tools', body: 'Unreal Engine 5, Blueprints, Sequencer, and UMG.' },
    ],
  },
  {
    slug: 'the-hollow-veil',
    number: '03',
    title: 'The Hollow Veil',
    discipline: 'Atmosphere / encounter design',
    engine: 'Unreal Engine 5',
    status: 'Prototype',
    summary: 'A dark-fantasy encounter prototype built around silhouette, environmental events, and spatial sound.',
    role: 'Gameplay & environment systems',
    overview: 'The Hollow Veil is an experiment in letting the environment carry tension. Lighting shifts, trigger-driven events, and spatial audio shape the player’s reading of an encounter before the action begins.',
    systems: ['Dynamic lighting changes', 'Traversal-linked event triggers', 'Spatial audio cues', 'Encounter flow'],
    notes: [
      { title: 'Design question', body: 'What can a player understand from a silhouette before they understand the threat?' },
      { title: 'Current focus', body: 'Tuning the rhythm between exploration, anticipation, and encounter.' },
      { title: 'Tools', body: 'Unreal Engine 5, level scripting, lighting, and spatial audio.' },
    ],
  },
  {
    slug: '2d-platformer',
    number: '04',
    title: '2D Platformer',
    discipline: 'Movement / game feel',
    engine: 'Unity · C#',
    status: 'Prototype',
    summary: 'A movement study focused on crisp acceleration, readable jumps, and a satisfying recovery after mistakes.',
    role: 'Gameplay programmer & level designer',
    overview: 'This small project treats movement as the main event. Input timing, jump arcs, wall interactions, and obstacle spacing are tuned together so a player can read and trust every move.',
    systems: ['Input buffering', 'Jump-arc tuning', 'Wall-jump transitions', 'Hazard rhythm'],
    notes: [
      { title: 'Design question', body: 'How much control should a player keep at the top of a jump?' },
      { title: 'Current focus', body: 'Balancing predictability and expressive movement.' },
      { title: 'Tools', body: 'Unity, C#, 2D physics, and rapid playtesting.' },
    ],
  },
];

export const lifeLanes = [
  { number: '01', title: 'Build', detail: 'Game systems, mechanics, and playable worlds.', mark: 'GAMES' },
  { number: '02', title: 'Share', detail: 'Conversations, videos, and lessons from the process.', mark: 'WORDS + VIDEO' },
  { number: '03', title: 'Move', detail: 'Fitness, routines, and the life outside the editor.', mark: 'OFFSCREEN' },
] as const;

export const milestones = [
  { period: '2026', title: 'Unity Developer Lead', place: 'Rural Games', detail: 'Production work, team delivery, and gameplay systems.' },
  { period: '2026', title: 'Game Tester Intern', place: 'GlobalStep', detail: 'Functional, regression, and build verification testing.' },
  { period: 'Education', title: 'BCA · Game Development', place: 'Alliance University', detail: 'A foundation in software, interactive media, and game production.' },
] as const;
