import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STORY_VIDEOS } from '../../config/assets.config';
import { STORY_CONTENT } from '../../config/story.config';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { CinematicVideo } from '../CinematicVideo';

gsap.registerPlugin(ScrollTrigger);

interface Chapter05FounderProps {
  isActive: boolean;
  soundEnabled: boolean;
}

/**
 * Chapter 05 — Building Something Bigger
 * Full-bleed 21:9 studio cinema band followed by an asymmetric 12-column editorial essay.
 */
export const Chapter05Founder: React.FC<Chapter05FounderProps> = ({
  isActive,
  soundEnabled,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      itemRefs.current.forEach((el) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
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
      id="chapter-05"
      ref={sectionRef}
      aria-label="Chapter 05 — Building Something Bigger"
      className="relative w-full overflow-hidden bg-[#050506] py-28 sm:py-36"
    >
      <div className="cinema-container px-6 sm:px-12 lg:px-20">
        <p className="font-mono-cue mb-6 text-[10px] tracking-[0.36em] text-[#d4a96a] uppercase">
          {STORY_CONTENT.chapter05.eyebrow}
        </p>
        <h2 className="font-editorial max-w-5xl text-[clamp(2.5rem,6.2vw,5.4rem)] leading-[0.99] tracking-[-0.015em] text-[#f2ede4]">
          {STORY_CONTENT.chapter05.beats[0]}{' '}
          <span className="italic text-[#f2ede4]/78">{STORY_CONTENT.chapter05.beats[1]}</span>
        </h2>
      </div>

      {/* Edge-to-Edge Unbordered Cinema Band */}
      <div className="relative mt-12 aspect-[4/3] w-full overflow-hidden sm:mt-14 sm:aspect-[21/9]">
        <CinematicVideo
          asset={STORY_VIDEOS.founder}
          isActive={isActive}
          soundEnabled={soundEnabled}
          objectPosition="50% 34%"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050506]/60 via-transparent to-[#050506]/75"
        />
      </div>

      {/* Asymmetric Editorial Manifesto */}
      <div className="cinema-container mt-20 grid gap-12 px-6 sm:px-12 lg:grid-cols-12 lg:px-20">
        <div className="lg:col-span-4">
          <span className="font-mono-cue block text-[10px] tracking-[0.32em] text-[#d4a96a] uppercase">
            {STORY_CONTENT.chapter05.founderLabel}
          </span>
          <p className="font-editorial mt-4 text-3xl leading-snug text-[#f2ede4]/90">
            From solo prototypes to shared conviction.
          </p>
        </div>

        <div className="divide-y divide-[#f2ede4]/12 border-y border-[#f2ede4]/12 lg:col-span-8">
          {STORY_CONTENT.chapter05.pillars.map((pillar, index) => (
            <div
              key={pillar.title}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className="grid gap-4 py-8 sm:grid-cols-12 sm:items-baseline"
            >
              <span className="font-mono-cue text-[10px] tracking-[0.26em] text-[#928d84] sm:col-span-2">
                0{index + 1}
              </span>
              <h3 className="font-editorial text-2xl text-[#f2ede4] sm:col-span-4">
                {pillar.title}
              </h3>
              <p className="text-sm leading-[1.85] text-[#928d84] sm:col-span-6">{pillar.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
