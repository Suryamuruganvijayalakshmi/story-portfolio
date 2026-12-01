import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { STORY_VIDEOS } from '../config/assets.config';
import { STORY_CONTENT } from '../config/story.config';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ParticleField } from './ParticleField';

interface OpeningSequenceProps {
  soundEnabled: boolean;
  onEnterStory: () => void;
  hasEntered: boolean;
}

type OpeningPhase = 'playing' | 'autoplay-blocked' | 'revealed';

/**
 * Film Opening Sequence & Title Card:
 * 1. Full-screen opening film with zero name, logo, title, or navbar clutter.
 * 2. Transitions on native `ended` event (with error, stall, autoplay, and reduced-motion fallbacks).
 * 3. Dissolves into pure cinema darkness -> reveals SURYA V M -> supporting line -> ENTER THE STORY.
 */
export const OpeningSequence: React.FC<OpeningSequenceProps> = ({
  soundEnabled,
  onEnterStory,
  hasEntered,
}) => {
  const reducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<OpeningPhase>(reducedMotion ? 'revealed' : 'playing');
  const [showSkipHint, setShowSkipHint] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const revealStageRef = useRef<HTMLDivElement | null>(null);
  const charRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const ruleRef = useRef<HTMLDivElement | null>(null);
  const taglineRef = useRef<HTMLParagraphElement | null>(null);
  const enterRef = useRef<HTMLButtonElement | null>(null);
  const completedRef = useRef<boolean>(false);

  const triggerNameReveal = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setPhase('revealed');
  };

  useEffect(() => {
    if (reducedMotion || hasEntered) {
      triggerNameReveal();
      return;
    }

    const video = videoRef.current;
    if (!video) return;

    const hintTimer = window.setTimeout(() => setShowSkipHint(true), 2800);
    const stallFallback = window.setTimeout(() => {
      if (!completedRef.current && video.currentTime === 0 && video.readyState < 2) {
        triggerNameReveal();
      }
    }, 6500);

    const attemptPlay = async () => {
      try {
        video.muted = true;
        await video.play();
      } catch {
        setPhase('autoplay-blocked');
      }
    };
    void attemptPlay();

    return () => {
      window.clearTimeout(hintTimer);
      window.clearTimeout(stallFallback);
    };
  }, [reducedMotion, hasEntered]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || phase !== 'playing') return;
    if (soundEnabled) {
      video.muted = false;
      video.volume = 0.34;
    } else {
      video.muted = true;
    }
  }, [soundEnabled, phase]);

  // Choreographed title-card reveal AFTER opening film finishes
  useEffect(() => {
    if (phase !== 'revealed') return;
    const stage = revealStageRef.current;
    if (!stage) return;

    if (reducedMotion) {
      gsap.set(stage, { opacity: 1 });
      return;
    }

    const chars = charRefs.current.filter(Boolean);
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(stage, { opacity: 0 }, { opacity: 1, duration: 1.3 })
      .fromTo(
        chars,
        { yPercent: 110, opacity: 0, scale: 1.05 },
        {
          yPercent: 0,
          opacity: 1,
          scale: 1,
          duration: 1.35,
          stagger: 0.055,
          ease: 'power4.out',
        },
        '-=0.65'
      )
      .fromTo(
        ruleRef.current,
        { scaleX: 0, opacity: 0 },
        { scaleX: 1, opacity: 1, duration: 0.95, ease: 'power2.inOut' },
        '-=0.65'
      )
      .fromTo(
        taglineRef.current,
        { y: 10, opacity: 0, letterSpacing: '0.42em' },
        { y: 0, opacity: 1, letterSpacing: '0.3em', duration: 1.2 },
        '-=0.45'
      )
      .fromTo(
        enterRef.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0 },
        '-=0.55'
      );

    return () => {
      tl.kill();
    };
  }, [phase, reducedMotion]);

  // Enter via scroll, touch swipe, or keyboard once name is revealed
  useEffect(() => {
    if (phase !== 'revealed' || hasEntered) return;

    let touchStartY = 0;

    const handleWheel = (e: WheelEvent) => {
      if (e.deltaY > 18) onEnterStory();
    };
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? 0;
    };
    const handleTouchMove = (e: TouchEvent) => {
      const currentY = e.touches[0]?.clientY ?? touchStartY;
      if (touchStartY - currentY > 28) onEnterStory();
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') onEnterStory();
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('keydown', handleKey);
    };
  }, [phase, hasEntered, onEnterStory]);

  const chars = STORY_CONTENT.identity.name.split('');

  return (
    <section
      id="opening-sequence"
      aria-label="Opening Film"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#050506]"
    >
      {/* Part I: Uninterrupted Full-Screen Opening Film */}
      <div
        className={`absolute inset-0 transition-opacity duration-[1500ms] ease-out ${
          phase === 'revealed' ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
        style={{ background: STORY_VIDEOS.opening.fallbackGradient }}
      >
        {!reducedMotion && phase !== 'revealed' && (
          <video
            ref={videoRef}
            src={STORY_VIDEOS.opening.encodedPath}
            playsInline
            muted
            preload="auto"
            aria-label={STORY_VIDEOS.opening.depiction}
            onEnded={triggerNameReveal}
            onError={triggerNameReveal}
            className="h-full w-full object-cover object-center"
          />
        )}

        {/* Subtle cinema vignette framing — zero titles, logos, or chrome */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(5,5,6,0.42) 0%, transparent 18%, transparent 80%, rgba(5,5,6,0.58) 100%)',
          }}
        />

        {phase === 'autoplay-blocked' && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#050506]/65">
            <button
              type="button"
              onClick={() => {
                const v = videoRef.current;
                if (v) {
                  v.muted = true;
                  setPhase('playing');
                  void v.play().catch(triggerNameReveal);
                } else {
                  triggerNameReveal();
                }
              }}
              className="editorial-link font-mono-cue text-[11px] tracking-[0.34em] text-[#f2ede4] uppercase"
            >
              Play Opening Film
            </button>
          </div>
        )}

        {phase === 'playing' && showSkipHint && (
          <button
            type="button"
            onClick={triggerNameReveal}
            className="font-mono-cue absolute bottom-6 right-6 z-20 text-[10px] tracking-[0.32em] text-[#f2ede4]/35 uppercase transition-colors duration-300 hover:text-[#f2ede4]/85 sm:bottom-8 sm:right-10"
          >
            Skip
          </button>
        )}
      </div>

      {/* Part II: Darkness & SURYA V M Film Title Card */}
      {phase === 'revealed' && (
        <div
          ref={revealStageRef}
          className="relative z-10 flex min-h-[100svh] w-full flex-col items-center justify-center px-6 text-center"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(212, 169, 106, 0.09) 0%, rgba(16, 13, 10, 0.25) 36%, #050506 76%)',
            }}
          />
          <ParticleField active={phase === 'revealed'} density={32} tint="212, 169, 106" />

          <div className="relative z-10 flex max-w-5xl flex-col items-center">
            <h1
              aria-label={STORY_CONTENT.identity.name}
              className="font-sans-clean flex flex-nowrap items-center justify-center whitespace-nowrap text-[clamp(1.65rem,6.4vw,5.4rem)] font-light leading-none tracking-[0.24em] text-[#f2ede4] sm:tracking-[0.42em]"
            >
              {chars.map((char, index) => (
                <span key={`${char}-${index}`} className="inline-block overflow-hidden py-2">
                  <span
                    ref={(el) => {
                      charRefs.current[index] = el;
                    }}
                    className="inline-block will-change-transform"
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                </span>
              ))}
            </h1>

            <div
              ref={ruleRef}
              aria-hidden="true"
              className="mt-8 h-px w-20 origin-center bg-[#d4a96a]/65 sm:w-28"
            />

            <p
              ref={taglineRef}
              className="font-mono-cue mt-7 text-[10px] font-light tracking-[0.3em] text-[#928d84] uppercase sm:text-[11px]"
            >
              {STORY_CONTENT.identity.tagline}
            </p>

            <button
              ref={enterRef}
              type="button"
              onClick={onEnterStory}
              className="group mt-16 flex flex-col items-center gap-4 focus:outline-none"
            >
              <span className="editorial-link font-mono-cue text-[10px] tracking-[0.36em] text-[#f2ede4]/80 uppercase transition-colors duration-500 group-hover:text-[#d4a96a] sm:text-[11px]">
                {STORY_CONTENT.identity.enterPrompt}
              </span>
              <span
                aria-hidden="true"
                className="block h-10 w-px bg-gradient-to-b from-[#d4a96a]/70 to-transparent transition-all duration-500 group-hover:h-14"
              />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
