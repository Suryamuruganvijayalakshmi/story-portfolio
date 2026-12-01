import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { STORY_CONTENT } from '../../config/story.config';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Chapter 06 — Experiences
 * Minimal horizontal documentary reel switcher with smooth dissolve + wide architectural film plate.
 * Renders real photos from story.config.ts when added; never fabricates AI people.
 */
export const Chapter06Experiences: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const plateRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  const frames = STORY_CONTENT.chapter06.frames;
  const currentFrame = frames[activeIndex] ?? frames[0];

  useEffect(() => {
    if (reducedMotion || !plateRef.current) return;
    gsap.fromTo(
      plateRef.current,
      { opacity: 0.35, y: 10 },
      { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }
    );
  }, [activeIndex, reducedMotion]);

  return (
    <section
      id="chapter-06"
      aria-label="Chapter 06 — Experiences"
      className="chapter-seam relative w-full overflow-hidden bg-[#08080a] px-6 py-28 sm:px-12 lg:px-20 lg:py-36"
    >
      <div className="cinema-container">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-cue mb-6 text-[10px] tracking-[0.36em] text-[#c9b8a3] uppercase">
              {STORY_CONTENT.chapter06.eyebrow}
            </p>
            <h2 className="font-editorial text-[clamp(2.4rem,5.8vw,4.9rem)] leading-[1.01] tracking-[-0.015em] text-[#f2ede4]">
              {STORY_CONTENT.chapter06.headline}
            </h2>
          </div>
          <p className="text-sm leading-[1.85] text-[#928d84] lg:col-span-5">
            {STORY_CONTENT.chapter06.subline}
          </p>
        </div>

        {/* Horizontal Documentary Index Strip */}
        <div
          role="tablist"
          aria-label="Experience Reels"
          className="mt-16 grid grid-cols-2 border-y border-[#f2ede4]/14 sm:grid-cols-4"
        >
          {frames.map((frame, index) => {
            const selected = index === activeIndex;
            return (
              <button
                key={frame.id}
                role="tab"
                aria-selected={selected}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`border-b border-r border-[#f2ede4]/10 px-4 py-4 text-left transition-colors duration-300 even:border-r-0 sm:border-b-0 sm:px-6 sm:py-5 sm:even:border-r sm:last:border-r-0 ${
                  selected ? 'bg-[#f2ede4]/[0.04]' : 'hover:bg-[#f2ede4]/[0.02]'
                }`}
              >
                <span
                  className={`font-mono-cue block text-[10px] tracking-[0.26em] uppercase transition-colors duration-300 ${
                    selected ? 'text-[#d4a96a]' : 'text-[#928d84]'
                  }`}
                >
                  0{index + 1} · {frame.category}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Documentary Plate */}
        <div ref={plateRef} className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            {currentFrame.photoPath ? (
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#050506]">
                <img
                  src={currentFrame.photoPath}
                  alt={currentFrame.photoAlt ?? currentFrame.title}
                  loading="lazy"
                  decoding="async"
                  className="media-4k h-full w-full object-cover transition-transform duration-1000"
                />
              </div>
            ) : (
              <div
                aria-hidden="true"
                className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden border border-[#f2ede4]/10 p-8 sm:p-12"
                style={{
                  background:
                    'radial-gradient(circle at 20% 25%, rgba(212, 169, 106, 0.08), #050506 72%)',
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-cue text-[10px] tracking-[0.3em] text-[#d4a96a]/85 uppercase">
                    REEL 0{activeIndex + 1} // {currentFrame.category}
                  </span>
                  <span className="font-mono-cue text-[10px] tracking-[0.24em] text-[#928d84] uppercase">
                    ARCHIVE FRAME
                  </span>
                </div>
                <p className="font-editorial max-w-xl text-[clamp(1.7rem,3.4vw,2.9rem)] italic leading-[1.15] text-[#f2ede4]/88">
                  “{currentFrame.title}”
                </p>
                <div className="h-px w-24 bg-[#d4a96a]/45" />
              </div>
            )}
          </div>

          <div className="space-y-6 lg:col-span-5 lg:pl-6">
            <span className="font-mono-cue text-[10px] tracking-[0.28em] text-[#928d84] uppercase">
              {currentFrame.category}
            </span>
            <h3 className="font-editorial text-3xl leading-[1.12] text-[#f2ede4] sm:text-4xl">
              {currentFrame.title}
            </h3>
            <p className="text-sm leading-[1.9] text-[#f2ede4]/78 sm:text-[15px]">
              {currentFrame.reflection}
            </p>
            <p className="font-mono-cue border-t border-[#f2ede4]/10 pt-5 text-[10px] leading-relaxed text-[#928d84]/75">
              {STORY_CONTENT.chapter06.photoSlotNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
