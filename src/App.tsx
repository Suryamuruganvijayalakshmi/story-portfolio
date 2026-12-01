import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { SoundSceneId, soundEngine } from './audio/soundEngine';
import { OpeningSequence } from './components/OpeningSequence';
import { ProjectDossierModal } from './components/ProjectDossierModal';
import { SoundToggle } from './components/SoundToggle';
import { StoryProgress } from './components/StoryProgress';
import { Chapter01Beginning } from './components/chapters/Chapter01Beginning';
import { Chapter02Curiosity } from './components/chapters/Chapter02Curiosity';
import { Chapter03Technology } from './components/chapters/Chapter03Technology';
import { Chapter04BuilderAndWorlds } from './components/chapters/Chapter04BuilderAndWorlds';
import { Chapter05Founder } from './components/chapters/Chapter05Founder';
import { Chapter06Experiences } from './components/chapters/Chapter06Experiences';
import { Chapter07Reflection } from './components/chapters/Chapter07Reflection';
import { Chapter08StillBecoming } from './components/chapters/Chapter08StillBecoming';
import { ProjectWorld, STORY_CHAPTERS, STORY_CONTENT } from './config/story.config';
import { useReducedMotion } from './hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ force3D: true });
ScrollTrigger.config({ ignoreMobileResize: true });

const CHAPTER_TO_SOUND: Record<string, SoundSceneId> = {
  'chapter-01': 'opening',
  'chapter-02': 'curiosity',
  'chapter-03': 'technology',
  'chapter-04': 'builder',
  'chapter-05': 'founder',
  'chapter-06': 'experiences',
  'chapter-07': 'reflection',
  'chapter-08': 'future',
};

export const App: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [hasEnteredStory, setHasEnteredStory] = useState<boolean>(false);
  const [openingReplayKey, setOpeningReplayKey] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [activeChapterId, setActiveChapterId] = useState<string>('chapter-01');
  const [selectedProject, setSelectedProject] = useState<ProjectWorld | null>(null);

  const lenisRef = useRef<Lenis | null>(null);
  const storyMainRef = useRef<HTMLElement | null>(null);
  const pendingEnterScrollRef = useRef<boolean>(false);

  // Tuned Lenis smooth scroll synced cleanly to GSAP ticker (60/120fps)
  useEffect(() => {
    if (!hasEnteredStory) return;

    if (reducedMotion) {
      if (pendingEnterScrollRef.current) {
        pendingEnterScrollRef.current = false;
        document.getElementById('chapter-01')?.scrollIntoView({ behavior: 'auto' });
      }
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.15,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 260);

    if (pendingEnterScrollRef.current) {
      pendingEnterScrollRef.current = false;
      window.requestAnimationFrame(() => {
        const ch1 = document.getElementById('chapter-01');
        if (ch1) {
          lenis.scrollTo(ch1, {
            duration: 1.5,
            easing: (t) => 1 - Math.pow(1 - t, 4),
          });
        }
      });
    }

    return () => {
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [hasEnteredStory, reducedMotion]);

  // Pause background smooth scroll while Project Dossier modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedProject) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedProject]);

  // Track active chapter cleanly without per-pixel React state updates
  useEffect(() => {
    if (!hasEnteredStory) return;

    const elements = STORY_CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let topCandidate: { id: string; ratio: number } | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (!topCandidate || entry.intersectionRatio > topCandidate.ratio) {
              topCandidate = { id: entry.target.id, ratio: entry.intersectionRatio };
            }
          }
        }
        if (topCandidate) {
          setActiveChapterId(topCandidate.id);
          soundEngine.setScene(CHAPTER_TO_SOUND[topCandidate.id] ?? 'opening');
        }
      },
      {
        threshold: [0.15, 0.35, 0.6],
        rootMargin: '-12% 0px -12% 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [hasEnteredStory]);

  const handleToggleSound = useCallback(async () => {
    const next = await soundEngine.toggle();
    setSoundEnabled(next);
  }, []);

  const handleJumpToChapter = useCallback(
    (chapterId: string) => {
      const target = document.getElementById(chapterId);
      if (!target) return;
      soundEngine.playTransitionCue();

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, {
          duration: 1.4,
          easing: (t) => 1 - Math.pow(1 - t, 4),
        });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  const handleEnterStory = useCallback(() => {
    pendingEnterScrollRef.current = true;
    setHasEnteredStory(true);
    soundEngine.playTransitionCue();
  }, []);

  const handleReplayOpening = useCallback(() => {
    setHasEnteredStory(false);
    setOpeningReplayKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleNavigateProject = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedProject) return;
      const list = STORY_CONTENT.projects;
      const currentIndex = list.findIndex((p) => p.id === selectedProject.id);
      if (currentIndex === -1) return;
      const nextIndex =
        direction === 'next'
          ? (currentIndex + 1) % list.length
          : (currentIndex - 1 + list.length) % list.length;
      setSelectedProject(list[nextIndex]);
    },
    [selectedProject]
  );

  return (
    <div className="relative min-h-screen bg-[#050506] text-[#f2ede4]">
      <div aria-hidden="true" className="cinema-grain" />

      {/* Film Opening + SURYA V M Title Reveal */}
      <OpeningSequence
        key={openingReplayKey}
        soundEnabled={soundEnabled}
        hasEntered={hasEnteredStory}
        onEnterStory={handleEnterStory}
      />

      {/* Eight Connected Narrative Chapters */}
      {hasEnteredStory && (
        <main ref={storyMainRef} className="relative">
          <Chapter01Beginning isActive={activeChapterId === 'chapter-01'} />
          <Chapter02Curiosity
            isActive={activeChapterId === 'chapter-02'}
            soundEnabled={soundEnabled}
          />
          <Chapter03Technology
            isActive={activeChapterId === 'chapter-03'}
            soundEnabled={soundEnabled}
          />
          <Chapter04BuilderAndWorlds
            isActive={activeChapterId === 'chapter-04'}
            soundEnabled={soundEnabled}
            onSelectProject={setSelectedProject}
          />
          <Chapter05Founder
            isActive={activeChapterId === 'chapter-05'}
            soundEnabled={soundEnabled}
          />
          <Chapter06Experiences />
          <Chapter07Reflection
            isActive={activeChapterId === 'chapter-07'}
            soundEnabled={soundEnabled}
          />
          <Chapter08StillBecoming
            isActive={activeChapterId === 'chapter-08'}
            soundEnabled={soundEnabled}
            onSelectProject={setSelectedProject}
            onReplayOpening={handleReplayOpening}
          />
        </main>
      )}

      {/* Minimal Cinematic Progress Indicator */}
      <StoryProgress
        visible={hasEnteredStory}
        activeChapterId={activeChapterId}
        onJumpToChapter={handleJumpToChapter}
      />

      {/* Persistent Audio Toggle */}
      <SoundToggle enabled={soundEnabled} onToggle={() => void handleToggleSound()} />

      {/* Architectural Project World Dossier */}
      <ProjectDossierModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={handleNavigateProject}
      />
    </div>
  );
};

export default App;
