import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STORY_VIDEOS } from '../../config/assets.config';
import { STORY_CONTENT } from '../../config/story.config';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { CinematicVideo } from '../CinematicVideo';

gsap.registerPlugin(ScrollTrigger);

interface Chapter03TechnologyProps {
  isActive: boolean;
  soundEnabled: boolean;
}

/**
 * Chapter 03 — Discovering Technology
 * Architectural 50/50 split composition: stark typographic syntax on left,
 * raw uncropped clean coding film on right.
 */
export const Chapter03Technology: React.FC<Chapter03TechnologyProps> = ({
  isActive,
  soundEnabled,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const motifRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const ruleRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      motifRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.95,
            delay: idx * 0.08,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      if (ruleRef.current) {
        gsap.fromTo(
          ruleRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ruleRef.current,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="chapter-03"
      ref={sectionRef}
      aria-label="Chapter 03 — Discovering Technology"
      className="relative w-full overflow-hidden bg-[#050506]"
    >
      <div className="grid min-h-[115svh] w-full lg:grid-cols-12">
        {/* Left Architectural Typography Curtain */}
        <div className="relative z-10 order-2 flex flex-col justify-between px-6 py-20 sm:px-12 lg:order-1 lg:col-span-6 lg:px-16 lg:py-32">
          <div>
            <p className="font-mono-cue mb-8 text-[10px] tracking-[0.36em] text-[#8eaed8] uppercase">
              {STORY_CONTENT.chapter03.eyebrow}
            </p>

            <h2 className="font-editorial max-w-xl text-[clamp(2.2rem,4.6vw,4.1rem)] leading-[1.03] tracking-[-0.015em] text-[#f2ede4]">
              {STORY_CONTENT.chapter03.headline}
            </h2>

            {/* Stacked monumental cadence */}
            <div className="mt-14 space-y-2 border-l border-[#f2ede4]/14 pl-6">
              {STORY_CONTENT.chapter03.motifs.map((word, index) => (
                <div key={word} className="overflow-hidden">
                  <span
                    ref={(el) => {
                      motifRefs.current[index] = el;
                    }}
                    className={`font-editorial block leading-[1.08] ${
                      index === STORY_CONTENT.chapter03.motifs.length - 1
                        ? 'italic text-[#f2ede4]'
                        : 'text-[#f2ede4]/72'
                    } text-[clamp(1.85rem,3.6vw,3.1rem)]`}
                  >
                    {word}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 space-y-10">
            <p className="max-w-lg text-sm leading-[1.9] text-[#928d84] sm:text-[15px]">
              {STORY_CONTENT.chapter03.narrative}
            </p>

            <div
              ref={ruleRef}
              aria-hidden="true"
              className="h-px w-full origin-left bg-[#f2ede4]/14"
            />

            <div className="grid grid-cols-2 gap-x-8 gap-y-5">
              {STORY_CONTENT.chapter03.wovenDisciplines.map((item) => (
                <div key={item.label}>
                  <p className="text-[11px] font-medium tracking-[0.18em] text-[#f2ede4]/90 uppercase">
                    {item.label}
                  </p>
                  <p className="font-mono-cue mt-1 text-[10px] leading-relaxed text-[#928d84]">
                    {item.context}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Edge-to-Edge Clean Coding Film */}
        <div className="relative order-1 aspect-[16/10] w-full overflow-hidden lg:order-2 lg:col-span-6 lg:aspect-auto lg:min-h-[115svh]">
          <CinematicVideo
            asset={STORY_VIDEOS.technology}
            isActive={isActive}
            soundEnabled={soundEnabled}
            objectPosition="40% 35%"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050506] via-transparent to-transparent opacity-80 lg:opacity-90"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#050506] via-transparent to-[#050506] opacity-70"
          />
        </div>
      </div>
    </section>
  );
};
