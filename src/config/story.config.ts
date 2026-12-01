/**
 * Editable Storytelling Configuration
 * Update personal details, project links, photography frames, and chapter copy here.
 * No fabricated metrics, awards, or placeholder external URLs are included by default.
 */

export interface ChapterMeta {
  id: string;
  number: string;
  label: string;
  stageWord: string;
  accent: string;
}

export interface ProjectWorld {
  id: 'signbridge' | 'signtap' | 'ecoclamp' | 'farmcargo' | 'sentinel';
  index: string;
  title: string;
  subtitle: string;
  atmosphereTag: string;
  story: string;
  problem: string;
  purpose: string;
  whatIBuilt: string;
  technologies: string[];
  challenges: string;
  status: string;
  demoUrl?: string;
  githubUrl?: string;
}

export interface ExperienceFrame {
  id: string;
  category: string;
  title: string;
  reflection: string;
  /** Optional relative path inside /public when real photographs are added (e.g. '/story/experiences/hackathon.jpg') */
  photoPath?: string;
  photoAlt?: string;
}

export const STORY_CHAPTERS: ChapterMeta[] = [
  { id: 'chapter-01', number: '01', label: 'The Beginning', stageWord: 'CURIOUS', accent: '#d8b47c' },
  { id: 'chapter-02', number: '02', label: 'Curiosity', stageWord: 'LEARNING', accent: '#e3be84' },
  { id: 'chapter-03', number: '03', label: 'Technology', stageWord: 'EXPERIMENTING', accent: '#7fb4ff' },
  { id: 'chapter-04', number: '04', label: 'The Builder', stageWord: 'BUILDING', accent: '#5cd6e8' },
  { id: 'chapter-05', number: '05', label: 'SignBridge', stageWord: 'LEADING', accent: '#dca963' },
  { id: 'chapter-06', number: '06', label: 'People & Moments', stageWord: 'EXPERIENCING', accent: '#c9b8a3' },
  { id: 'chapter-07', number: '07', label: 'Reflection', stageWord: 'REFLECTING', accent: '#94a8c4' },
  { id: 'chapter-08', number: '08', label: 'Still Becoming', stageWord: 'BECOMING', accent: '#f0c076' },
];

export const STORY_CONTENT = {
  identity: {
    name: 'SURYA V M',
    tagline: 'THE STORY IS STILL BEING WRITTEN.',
    enterPrompt: 'ENTER THE STORY',
    currentIdentity: 'Builder · Founder at SignBridge · Technologist',
    location: 'India',
    // Populate your real email and profile URLs below when ready to publish live links.
    email: '',
    githubUrl: 'https://github.com/Suryamuruganvijayalakshmi',
    linkedinUrl: '',
    otherLinks: [] as Array<{ label: string; url: string }>,
  },

  chapter01: {
    eyebrow: 'PROLOGUE · CHAPTER 01',
    beats: [
      'Every journey starts somewhere.',
      "Mine wasn't a straight line.",
      'It was a collection of questions.',
      'Things I wanted to understand.',
      'Things I wanted to build.',
    ],
  },

  chapter02: {
    eyebrow: 'CHAPTER 02 · CURIOSITY',
    headline: 'Before I knew where I was going, I wanted to understand how things worked.',
    paragraphs: [
      'Long before titles, roadmaps, or codebases, there was quiet observation — watching how systems behave, why tools feel natural or frustrating, and what sits beneath the surface of everyday things.',
      'Curiosity was never loud. It lived in notebooks, late mornings, open questions, and the habit of pulling an idea apart just to see how its pieces fit together.',
    ],
    editableNote:
      'Add a specific personal memory or milestone here in story.config.ts whenever you want to anchor this chapter further.',
  },

  chapter03: {
    eyebrow: 'CHAPTER 03 · DISCOVERING TECHNOLOGY',
    headline: 'Somewhere along the way, curiosity found a language.',
    motifs: ['Code.', 'Technology.', 'Experimentation.', 'Creation.'],
    narrative:
      'Code turned abstract questions into things you could test, break, and rebuild in an evening. Every discipline — interfaces, systems, embedded telemetry, forecasting, orbital logic — became another vocabulary for turning thought into form.',
    wovenDisciplines: [
      { label: 'Product Interfaces', context: 'React · TypeScript · Motion Architecture' },
      { label: 'Connected Systems', context: 'IoT Telemetry · NFC Interaction · Edge Logic' },
      { label: 'Applied Intelligence', context: 'Forecasting · Operational Data · Simulation' },
      { label: 'Venture Engineering', context: 'Full-Stack Architecture · Rapid Prototyping' },
    ],
  },

  chapter04: {
    eyebrow: 'CHAPTER 04 · THE BUILDER',
    beats: ['I stopped only learning about things.', 'I started making them.'],
    transitionLead:
      'Each problem pulled me into a different world — from how teams communicate and exchange identity, to industrial energy floors, harvest supply corridors, and orbital trajectories.',
  },

  projects: [
    {
      id: 'signbridge',
      index: 'WORLD 01',
      title: 'SignBridge',
      subtitle: 'Startup & Digital Communication Platform',
      atmosphereTag: 'Communication · Collaboration · Product Systems',
      story:
        'SignBridge began as a venture focused on bridging friction in modern communication, collaboration, and shared digital workflows.',
      problem:
        'Ideas and collaboration often stall between fragmented channels, misaligned tools, and disconnected conversations across teams and products.',
      purpose:
        'To design an intentional communication and product environment where ideas move clearly between people without unnecessary friction.',
      whatIBuilt:
        'Shaped the product vision, core communication architecture, collaborative interface concepts, and venture direction for SignBridge.',
      technologies: ['TypeScript', 'React', 'Product Architecture', 'Real-Time Workflows', 'UI Systems'],
      challenges:
        'Balancing clarity with depth — designing a communication product that stays fast and intuitive while growing with real team workflows.',
      status: 'Active Startup Venture',
      demoUrl: '',
      githubUrl: '',
    },
    {
      id: 'signtap',
      index: 'WORLD 02',
      title: 'SignTap',
      subtitle: 'NFC Identity & Instant Connection',
      atmosphereTag: 'NFC Hardware · Digital Identity · Interaction',
      story:
        'SignTap explores how physical presence meets digital identity — replacing static paper exchanges with a single deliberate tap.',
      problem:
        'First impressions and contact exchanges still rely on disposable cards or manual typing that quickly lose context after an encounter.',
      purpose:
        'To turn a physical NFC interaction into a calm, customizable digital profile experience that opens instantly in any modern smartphone browser.',
      whatIBuilt:
        'Designed the NFC-to-web profile flow, responsive digital identity presentation, and clean interaction loop between physical hardware and mobile screens.',
      technologies: ['NFC / NDEF', 'Web Standards', 'Responsive UI', 'Identity Profiles'],
      challenges:
        'Making the tap-to-open interaction feel instantaneous across diverse mobile devices while keeping profile customization clean and reliable.',
      status: 'Product Prototype',
      demoUrl: '',
      githubUrl: '',
    },
    {
      id: 'ecoclamp',
      index: 'WORLD 03',
      title: 'EcoClamp',
      subtitle: 'Industrial Energy & IoT Conservation',
      atmosphereTag: 'Industrial IoT · Sensors · Energy Intelligence',
      story:
        'EcoClamp looks at the hidden energy signature of industrial machinery, turning passive power lines into legible operational insight.',
      problem:
        'Many industrial setups lack granular visibility into equipment-level energy consumption without disruptive rewiring or downtime.',
      purpose:
        'To enable non-invasive clamp-based monitoring that surfaces real-time consumption patterns and supports practical resource conservation.',
      whatIBuilt:
        'Architected the clamp-sensor telemetry concept, industrial monitoring interface, and resource-usage analysis workflow.',
      technologies: ['IoT Sensors', 'Current Telemetry', 'Embedded Data', 'Monitoring Dashboard'],
      challenges:
        'Interpreting noisy industrial power signals cleanly and translating raw sensor streams into clear conservation decisions.',
      status: 'Hardware & Software Concept',
      demoUrl: '',
      githubUrl: '',
    },
    {
      id: 'farmcargo',
      index: 'WORLD 04',
      title: 'FarmCargo',
      subtitle: 'Agricultural Procurement & Supply Logistics',
      atmosphereTag: 'Agri-Logistics · Forecasting · Supply Chain',
      story:
        'FarmCargo focuses on the journey between harvest fields, storage facilities, and procurement corridors where timing shapes value.',
      problem:
        'Agricultural procurement and movement frequently suffer from fragmented demand visibility, storage bottlenecks, and reactive transport planning.',
      purpose:
        'To bring operational clarity to agricultural procurement, storage coordination, forecasting, and cargo movement across supply routes.',
      whatIBuilt:
        'Designed procurement and logistics coordination flows integrating harvest supply tracking, forecasting signals, and transport routing concepts.',
      technologies: ['Supply Chain Modeling', 'Forecasting Workflows', 'Full-Stack Web', 'Operational Analytics'],
      challenges:
        'Accounting for seasonal variability, storage constraints, and real-world rural transport coordination within a clear operational tool.',
      status: 'Operational Prototype',
      demoUrl: '',
      githubUrl: '',
    },
    {
      id: 'sentinel',
      index: 'WORLD 05',
      title: 'SENTINEL',
      subtitle: 'Orbital Awareness & Satellite Safety',
      atmosphereTag: 'Orbital Mechanics · Space Debris · Safety',
      story:
        'SENTINEL explores how increasingly crowded Low Earth Orbit environments can be observed and reasoned about for satellite safety.',
      problem:
        'Growing orbital congestion and tracked debris objects create collision risks that demand clear trajectory visualization and situational awareness.',
      purpose:
        'To model and visualize satellite orbits alongside debris trajectories so orbital movement and proximity considerations remain intelligible.',
      whatIBuilt:
        'Built an orbital awareness and trajectory visualization concept grounded in spacecraft movement and debris proximity tracking.',
      technologies: ['Orbital Visualization', 'Spatial Simulation', 'Telemetry Concepts', 'Web Graphics'],
      challenges:
        'Keeping orbital representation scientifically grounded and visually legible without exaggerating predictive certainty.',
      status: 'Research & Visualization Build',
      demoUrl: '',
      githubUrl: '',
    },
  ] as ProjectWorld[],

  chapter05: {
    eyebrow: 'CHAPTER 05 · BUILDING SOMETHING BIGGER',
    beats: [
      'Eventually, I wanted to build more than projects.',
      'I wanted to build something that could grow with people.',
    ],
    founderLabel: 'SIGNBRIDGE · THE FOUNDER CHAPTER',
    pillars: [
      {
        title: 'Starting SignBridge',
        text: 'Stepping beyond standalone prototypes into the responsibility of shaping a company, a product direction, and a shared vision.',
      },
      {
        title: 'Building With People',
        text: 'Learning that great products are rarely built in isolation — they emerge through alignment, honest conversations, whiteboards, and shared ownership.',
      },
      {
        title: 'Leading & Learning',
        text: 'Discovering that leadership means listening closely, making clear decisions under uncertainty, and owning mistakes early so the team can move forward.',
      },
      {
        title: 'Growing Through Iteration',
        text: 'Every prototype, pitch, architecture revision, and user conversation reshaped how I think about building things that endure.',
      },
    ],
  },

  chapter06: {
    eyebrow: 'CHAPTER 06 · THE PEOPLE & EXPERIENCES',
    headline: 'The journey was never only about what I built.',
    subline:
      'It was shaped in rooms full of builders, late-night hackathons, campus collaborations, technical communities, and conversations that challenged how I think.',
    frames: [
      {
        id: 'hackathons',
        category: 'HACKATHONS & SPRINTS',
        title: 'Building under pressure with strangers who became teammates',
        reflection:
          'Turning raw ideas into working prototypes inside tight windows taught speed, clarity, and calm triage when things break.',
      },
      {
        id: 'college',
        category: 'CAMPUS & COMMUNITIES',
        title: 'Learning alongside peers and technology communities',
        reflection:
          'Shared study sessions, technical circles, and open critiques expanded curiosity far beyond individual projects.',
      },
      {
        id: 'presentations',
        category: 'PRESENTATIONS & COMPETITIONS',
        title: 'Standing behind ideas and defending why they matter',
        reflection:
          'Explaining complex engineering clearly to rooms of mentors, peers, and evaluators sharpened both storytelling and conviction.',
      },
      {
        id: 'leadership',
        category: 'LEADERSHIP & COLLABORATION',
        title: 'Coordinating teams where everyone brings a distinct lens',
        reflection:
          'Organizing people around a common craft meant creating space for others to experiment, lead, and build together.',
      },
    ] as ExperienceFrame[],
    photoSlotNote:
      'Drop real photographs into /public/story/experiences/ and reference them in story.config.ts to render your authentic documentary stills here.',
  },

  chapter07: {
    eyebrow: 'CHAPTER 07 · REFLECTION',
    beats: [
      'Not every step was easy.',
      'Not every idea worked.',
      'But every attempt changed something.',
    ],
    closingWhisper:
      'The quiet nights after a failed build often teach more than the moments everything works on the first try.',
  },

  chapter08: {
    eyebrow: 'CHAPTER 08 · STILL BECOMING',
    headline: "Everything I've built so far is only the beginning.",
    sequence: ["I'm still learning.", "I'm still exploring.", "I'm still building.", "I'm still becoming."],
    connectionLead:
      'If our paths intersect — through technology, building products, SignBridge, or a conversation worth having — the story is open.',
  },
};
