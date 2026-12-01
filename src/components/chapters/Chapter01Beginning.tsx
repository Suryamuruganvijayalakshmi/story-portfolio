import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STORY_CONTENT } from '../../config/story.config';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ParticleField } from '../ParticleField';

gsap.registerPlugin(ScrollTrigger);

interface Chapter01BeginningProps {
  isActive: boolean;
}

/**
 * Chapter 01 — The Beginning
 * Asymmetric editorial monologue across vast dark negative space.
 */
export const Chapter01Beginning: React.FC<Chapter01BeginningProps> = ({ isActive }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const beatRefs = useRef<Array<HTMLParagraphElement | null>>([]);
  const ruleRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      beatRefs.current.forEach((el) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.25,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      if (ruleRef.current) {
        gsap.fromTo(
          ruleRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 60%',
              end: 'bottom 55%',
              scrub: 1,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Asymmetric editorial cadence positions
  const alignments = [
    'lg:ml-[4%] max-w-2xl',
    'lg:ml-[24%] max-w-2xl italic text-[#f2ede4]/78',
    'lg:ml-[10%] max-w-3xl',
    'lg:ml-[34%] max-w-2xl text-[#f2ede4]/82',
    'lg:ml-[18%] max-w-4xl text-[#f2ede4]',
  ];

  return (
    <section
      id="chapter-01"
      ref={sectionRef}
      aria-label="Chapter 01 — The Beginning"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#050506] px-6 py-24 sm:min-h-[140svh] sm:px-12 sm:py-36 lg:px-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 45% at 50% 96%, rgba(212, 169, 106, 0.1) 0%, transparent 72%)',
        }}
      />
      <ParticleField active={isActive} density={22} tint="212, 169, 106" />

      {/* Vertical hairline thread tracing narrative progression */}
      <div
        ref={ruleRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-8 top-44 bottom-32 hidden w-px origin-top bg-gradient-to-b from-[#d4a96a]/40 via-[#f2ede4]/12 to-transparent lg:left-20 lg:block"
      />

      <div className="cinema-container relative z-10">
        <p className="font-mono-cue mb-12 text-[10px] tracking-[0.36em] text-[#d4a96a]/85 uppercase sm:mb-20 lg:ml-[4%]">
          {STORY_CONTENT.chapter01.eyebrow}
        </p>

        <div className="space-y-12 sm:space-y-24 lg:space-y-28">
          {STORY_CONTENT.chapter01.beats.map((line, index) => {
            const isClosing = index === STORY_CONTENT.chapter01.beats.length - 1;
            return (
              <div key={line} className={alignments[index] ?? ''}>
                <p
                  ref={(el) => {
                    beatRefs.current[index] = el;
                  }}
                  className={`font-editorial leading-[1.03] tracking-[-0.015em] ${
                    isClosing
                      ? 'text-[clamp(2.8rem,7vw,6.1rem)]'
                      : 'text-[clamp(2.1rem,5.2vw,4.5rem)] text-[#f2ede4]/86'
                  }`}
                >
                  {line}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
