export type WatermarkStatus = 'clean' | 'source-corner-mark';

export interface VideoAssetConfig {
  id: string;
  chapter: string;
  path: string;
  encodedPath: string;
  depiction: string;
  durationApproxSec: number;
  watermarkStatus: WatermarkStatus;
  loop: boolean;
  fallbackGradient: string;
}

export interface ProjectVisualConfig {
  id: string;
  imagePath: string;
  alt: string;
  accentColor: string;
  atmosphereGradient: string;
}

/**
 * Verified asset manifest mapped directly from inspecting each file in /public/story and /public/projects.
 * Paths are URI-encoded safely at runtime while keeping the original source filenames intact.
 */
export const STORY_VIDEOS: Record<
  'opening' | 'curiosity' | 'technology' | 'builder' | 'founder' | 'reflection' | 'future',
  VideoAssetConfig
> = {
  opening: {
    id: 'opening',
    chapter: 'Opening Film & Name Reveal',
    path: '/story/opening/WhatsApp Video 2026-12-01 at 5.17.32 PM.mp4',
    encodedPath: encodeURI('/story/opening/WhatsApp Video 2026-12-01 at 5.17.32 PM.mp4'),
    depiction:
      'Subject in dark suit standing facing a luminous golden misty horizon with floating dust particles, slowly turning into warm profile light.',
    durationApproxSec: 14,
    watermarkStatus: 'source-corner-mark',
    loop: false,
    fallbackGradient:
      'radial-gradient(ellipse at 50% 45%, rgba(216, 174, 108, 0.22) 0%, rgba(28, 22, 16, 0.7) 48%, #070709 100%)',
  },
  curiosity: {
    id: 'curiosity',
    chapter: 'Chapter 02 — Curiosity',
    path: '/story/beginning/WhatsApp Video 2026-12-01 at 5.18.47 PM.mp4',
    encodedPath: encodeURI('/story/beginning/WhatsApp Video 2026-12-01 at 5.18.47 PM.mp4'),
    depiction:
      'Seated at a sunlit wooden desk beside a window with a monitor, open notebook, pen, ceramic mug, and warm morning dust motes.',
    durationApproxSec: 14,
    watermarkStatus: 'source-corner-mark',
    loop: true,
    fallbackGradient:
      'radial-gradient(ellipse at 35% 40%, rgba(227, 190, 132, 0.18) 0%, rgba(28, 21, 15, 0.85) 55%, #0c0a08 100%)',
  },
  technology: {
    id: 'technology',
    chapter: 'Chapter 03 — Discovering Technology',
    path: '/story/learning/WhatsApp Video 2026-12-01 at 5.19.16 PM.mp4',
    encodedPath: encodeURI('/story/learning/WhatsApp Video 2026-12-01 at 5.19.16 PM.mp4'),
    depiction:
      'Typing focusedly on a mechanical keyboard at a dark desk in front of code and analytics displays under cool ambient studio light.',
    durationApproxSec: 14,
    watermarkStatus: 'clean',
    loop: true,
    fallbackGradient:
      'radial-gradient(ellipse at 65% 40%, rgba(102, 163, 255, 0.16) 0%, rgba(10, 16, 28, 0.88) 55%, #06080e 100%)',
  },
  builder: {
    id: 'builder',
    chapter: 'Chapter 04 — The Builder',
    path: '/story/building/WhatsApp Video 2026-12-01 at 5.19.41 PM.mp4',
    encodedPath: encodeURI('/story/building/WhatsApp Video 2026-12-01 at 5.19.41 PM.mp4'),
    depiction:
      'Standing inside a dark architectural data-circuit space surrounded by orbital trails and network graphs, holding a glowing energy sphere.',
    durationApproxSec: 9,
    watermarkStatus: 'source-corner-mark',
    loop: true,
    fallbackGradient:
      'radial-gradient(ellipse at 50% 45%, rgba(84, 210, 232, 0.18) 0%, rgba(8, 16, 24, 0.9) 55%, #05080d 100%)',
  },
  founder: {
    id: 'founder',
    chapter: 'Chapter 05 — Building Something Bigger',
    path: '/story/founder/WhatsApp Video 2026-12-01 at 5.20.16 PM.mp4',
    encodedPath: encodeURI('/story/founder/WhatsApp Video 2026-12-01 at 5.20.16 PM.mp4'),
    depiction:
      'Standing in a bright modern startup studio beside a conference table with laptops and wireframes, whiteboard architecture behind and teammates collaborating.',
    durationApproxSec: 9,
    watermarkStatus: 'source-corner-mark',
    loop: true,
    fallbackGradient:
      'radial-gradient(ellipse at 50% 40%, rgba(212, 185, 148, 0.16) 0%, rgba(22, 20, 18, 0.88) 60%, #0b0b0c 100%)',
  },
  reflection: {
    id: 'reflection',
    chapter: 'Chapter 07 — Reflection',
    path: '/story/reflection/WhatsApp Video 2026-12-01 at 5.20.37 PM.mp4',
    encodedPath: encodeURI('/story/reflection/WhatsApp Video 2026-12-01 at 5.20.37 PM.mp4'),
    depiction:
      'Looking thoughtfully out a rain-streaked glass window toward blurred night city lights with soft warm interior shadow.',
    durationApproxSec: 9,
    watermarkStatus: 'source-corner-mark',
    loop: true,
    fallbackGradient:
      'radial-gradient(ellipse at 40% 45%, rgba(120, 146, 178, 0.16) 0%, rgba(11, 15, 22, 0.92) 60%, #05070b 100%)',
  },
  future: {
    id: 'future',
    chapter: 'Chapter 08 — Still Becoming',
    path: '/story/future/WhatsApp Video 2026-12-01 at 5.21.01 PM.mp4',
    encodedPath: encodeURI('/story/future/WhatsApp Video 2026-12-01 at 5.21.01 PM.mp4'),
    depiction:
      'Standing on a mountain overlook at sunrise gazing across a winding river and sunlit city horizon as birds cross the golden sky.',
    durationApproxSec: 9,
    watermarkStatus: 'source-corner-mark',
    loop: true,
    fallbackGradient:
      'radial-gradient(ellipse at 55% 38%, rgba(240, 192, 118, 0.24) 0%, rgba(30, 24, 18, 0.82) 55%, #090a0e 100%)',
  },
};

export const PROJECT_VISUALS: Record<
  'signbridge' | 'signtap' | 'ecoclamp' | 'farmcargo' | 'sentinel',
  ProjectVisualConfig
> = {
  signbridge: {
    id: 'signbridge',
    imagePath: '/projects/signbridge.jpg',
    alt: 'SignBridge — atmospheric architectural workspace with subtle luminous threads of digital collaboration and communication',
    accentColor: '#dca963',
    atmosphereGradient:
      'radial-gradient(circle at 30% 35%, rgba(220, 169, 99, 0.16), rgba(16, 13, 10, 0.94) 70%)',
  },
  signtap: {
    id: 'signtap',
    imagePath: '/projects/signtap.jpg',
    alt: 'SignTap — matte titanium NFC card hovering above a dark smartphone with a contactless interaction ring',
    accentColor: '#67d4f2',
    atmosphereGradient:
      'radial-gradient(circle at 65% 40%, rgba(103, 212, 242, 0.16), rgba(9, 12, 18, 0.95) 70%)',
  },
  ecoclamp: {
    id: 'ecoclamp',
    imagePath: '/projects/ecoclamp.jpg',
    alt: 'EcoClamp — industrial motor equipment fitted with a non-invasive clamp sensor emitting a clean emerald telemetry indicator',
    accentColor: '#43d99d',
    atmosphereGradient:
      'radial-gradient(circle at 45% 45%, rgba(67, 217, 157, 0.15), rgba(8, 15, 13, 0.95) 70%)',
  },
  farmcargo: {
    id: 'farmcargo',
    imagePath: '/projects/farmcargo.jpg',
    alt: 'FarmCargo — misty sunrise rice terraces alongside grain storage silos and cargo logistics transport corridor',
    accentColor: '#e6b84c',
    atmosphereGradient:
      'radial-gradient(circle at 50% 35%, rgba(230, 184, 76, 0.16), rgba(14, 16, 10, 0.94) 70%)',
  },
  sentinel: {
    id: 'sentinel',
    imagePath: '/projects/sentinel.jpg',
    alt: 'SENTINEL — metallic satellite with solar arrays orbiting above Earth curved sapphire horizon and distant orbital debris',
    accentColor: '#6fa8ff',
    atmosphereGradient:
      'radial-gradient(circle at 55% 45%, rgba(111, 168, 255, 0.18), rgba(5, 8, 16, 0.96) 72%)',
  },
};
