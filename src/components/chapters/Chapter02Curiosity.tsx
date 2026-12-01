import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STORY_VIDEOS } from '../../config/assets.config';
import { STORY_CONTENT } from '../../config/story.config';
import { useIsMobile } from '../../hooks/useIsMobile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { CinematicVideo } from '../CinematicVideo';

gsap.registerPlugin(ScrollTrigger);

interface Chapter02CuriosityProps {
  isActive: boolean;
  soundEnabled: boolean;
}

/**
 * Chapter 02 — Curiosity
 * Full-bleed widescreen cinema environment with asymmetric top-left display type
 * and quiet lower-right narrative counterpoint. No framed boxes.
 */
export const Chapter02Curiosity: React.FC<Chapter02CuriosityProps> = ({
  isActive,
  soundEnabled,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoLayerRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      if (videoLayerRef.current && !isMobile) {
        gsap.fromTo(
          videoLayerRef.current,
          { scale: 1.09 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2,
            },
          }
        );
      }

      if (headingRef.current) {
        gsap.fromTo(
          headingRef.current,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      if (bodyRef.current) {
        gsap.fromTo(
          bodyRef.current,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: bodyRef.current,
              start: 'top 88%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, isMobile]);

  return (
    <section
      id="chapter-02"
      ref={sectionRef}
      aria-label="Chapter 02 — Curiosity"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#050506] px-6 py-24 sm:min-h-[125svh] sm:px-12 sm:py-28 lg:px-20 lg:py-36"
    >
      {/* Full-bleed edge-to-edge warm desk video with seamless vertical melts */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div ref={videoLayerRef} className="h-full w-full opacity-55 will-change-transform sm:opacity-58">
          <CinematicVideo
            asset={STORY_VIDEOS.curiosity}
            isActive={isActive}
            soundEnabled={soundEnabled}
            objectPosition={isMobile ? '74% 36%' : '66% 42%'}
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #050506 0%, rgba(12, 9, 6, 0.35) 26%, rgba(12, 9, 6, 0.42) 72%, #050506 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(5, 5, 6, 0.72) 0%, rgba(5, 5, 6, 0.22) 50%, rgba(5, 5, 6, 0.65) 100%)',
          }}
        />
      </div>

      {/* Upper-left Monumental Editorial Statement */}
      <div className="cinema-container relative z-10 pt-6">
        <p className="font-mono-cue mb-6 text-[10px] tracking-[0.36em] text-[#d4a96a] uppercase">
          {STORY_CONTENT.chapter02.eyebrow}
        </p>
        <h2
          ref={headingRef}
          className="font-editorial max-w-4xl text-[clamp(2.5rem,6.4vw,5.4rem)] leading-[0.98] tracking-[-0.015em] text-[#f2ede4]"
        >
          {STORY_CONTENT.chapter02.headline}
        </h2>
      </div>

      {/* Lower-right Quiet Reflective Observation */}
      <div className="cinema-container relative z-10 mt-20 flex justify-end pt-8 sm:mt-36 sm:pt-12">
        <div
          ref={bodyRef}
          className="max-w-lg space-y-5 border-l border-[#d4a96a]/35 pl-6 sm:pl-8"
        >
          {STORY_CONTENT.chapter02.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-sm leading-[1.9] text-[#f2ede4]/78 sm:text-[15px]"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
};
