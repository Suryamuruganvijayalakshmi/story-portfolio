import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STORY_VIDEOS } from '../../config/assets.config';
import { STORY_CONTENT } from '../../config/story.config';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { CinematicVideo } from '../CinematicVideo';

gsap.registerPlugin(ScrollTrigger);

interface Chapter07ReflectionProps {
  isActive: boolean;
  soundEnabled: boolean;
}

/**
 * Chapter 07 — Reflection
 * Quiet, slow-paced rain-lit pause before the final horizon.
 */
export const Chapter07Reflection: React.FC<Chapter07ReflectionProps> = ({
  isActive,
  soundEnabled,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const beatRefs = useRef<Array<HTMLParagraphElement | null>>([]);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      beatRefs.current.forEach((el) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 1.45,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="chapter-07"
      ref={sectionRef}
      aria-label="Chapter 07 — Reflection"
      className="relative flex min-h-[95svh] w-full items-center overflow-hidden bg-[#050506] px-6 py-24 sm:min-h-[125svh] sm:px-12 sm:py-36"
    >
      <div className="pointer-events-none absolute inset-0 opacity-44">
        <CinematicVideo
          asset={STORY_VIDEOS.reflection}
          isActive={isActive}
          soundEnabled={soundEnabled}
          objectPosition="62% 40%"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #08080a 0%, rgba(5, 5, 6, 0.55) 35%, rgba(5, 5, 6, 0.7) 75%, #050506 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <p className="font-mono-cue mb-16 text-[10px] tracking-[0.38em] text-[#928d84] uppercase">
          {STORY_CONTENT.chapter07.eyebrow}
        </p>

        <div className="space-y-12 sm:space-y-16">
          {STORY_CONTENT.chapter07.beats.map((line, index) => (
            <p
              key={line}
              ref={(el) => {
                beatRefs.current[index] = el;
              }}
              className={`font-editorial leading-[1.12] ${
                index === STORY_CONTENT.chapter07.beats.length - 1
                  ? 'text-[clamp(2.4rem,5.4vw,4.6rem)] text-[#f2ede4]'
                  : 'text-[clamp(1.85rem,4vw,3.3rem)] italic text-[#f2ede4]/68'
              }`}
            >
              {line}
            </p>
          ))}
        </div>

        <p className="font-editorial mx-auto mt-16 max-w-lg text-lg italic leading-relaxed text-[#928d84] sm:text-xl">
          {STORY_CONTENT.chapter07.closingWhisper}
        </p>
      </div>
    </section>
  );
};
