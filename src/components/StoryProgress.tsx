import React, { useEffect, useRef, useState } from 'react';
import { STORY_CHAPTERS } from '../config/story.config';

interface StoryProgressProps {
  visible: boolean;
  activeChapterId: string;
  onJumpToChapter: (chapterId: string) => void;
}

/**
 * Minimal Floating Film Index & Progress Rail.
 * Updates scroll percentage & bar height via direct DOM refs (zero React re-renders during scroll).
 */
export const StoryProgress: React.FC<StoryProgressProps> = ({
  visible,
  activeChapterId,
  onJumpToChapter,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pctLabelRef = useRef<HTMLSpanElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!visible) return;

    let rafId = 0;
    const updateProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const pct = Math.round(ratio * 100);

      if (pctLabelRef.current) {
        pctLabelRef.current.textContent = `${String(pct).padStart(2, '0')}%`;
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleY(${ratio.toFixed(4)})`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [visible]);

  if (!visible) return null;

  const currentChapter =
    STORY_CHAPTERS.find((c) => c.id === activeChapterId) ?? STORY_CHAPTERS[0];

  return (
    <>
      {/* Top-Left Minimal Film Identity & Active Chapter Timecode */}
      <div className="pointer-events-none fixed left-6 top-6 z-30 hidden items-center gap-4 mix-blend-difference sm:flex lg:left-10 lg:top-8">
        <span className="font-mono-cue text-[10px] tracking-[0.32em] text-[#f2ede4]/75 uppercase">
          SURYA V M
        </span>
        <span className="h-px w-5 bg-[#f2ede4]/30" />
        <span className="font-mono-cue text-[10px] tracking-[0.26em] text-[#f2ede4]/55 uppercase">
          {currentChapter.number} / 08 — {currentChapter.label}
        </span>
      </div>

      {/* Desktop Right-Edge Hairline Progression Rail */}
      <aside
        aria-label="Chapter Navigation"
        className="fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex lg:right-9"
      >
        <div className="flex flex-col items-end gap-3">
          {STORY_CHAPTERS.map((chapter) => {
            const isActive = chapter.id === activeChapterId;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onJumpToChapter(chapter.id)}
                aria-label={`Jump to Chapter ${chapter.number}: ${chapter.label}`}
                className="group flex items-center gap-3 py-0.5 focus:outline-none"
              >
                <span
                  className={`font-mono-cue text-[9px] tracking-[0.24em] uppercase transition-all duration-300 ${
                    isActive
                      ? 'translate-x-0 text-[#f2ede4]/85 opacity-100'
                      : 'translate-x-2 text-[#f2ede4]/45 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                  }`}
                >
                  {chapter.number} · {chapter.label}
                </span>
                <span
                  className="block transition-all duration-300"
                  style={{
                    width: isActive ? '24px' : '9px',
                    height: '1px',
                    backgroundColor: isActive ? chapter.accent : 'rgba(242, 237, 228, 0.25)',
                  }}
                />
              </button>
            );
          })}
        </div>

        {/* GPU-composited scaleY vertical timecode bar */}
        <div className="mt-3 flex items-center gap-2">
          <span
            ref={pctLabelRef}
            className="font-mono-cue text-[9px] tracking-[0.2em] text-[#f2ede4]/40"
          >
            00%
          </span>
          <div className="h-12 w-px overflow-hidden bg-[#f2ede4]/15">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-top will-change-transform"
              style={{
                transform: 'scaleY(0)',
                backgroundColor: currentChapter.accent,
              }}
            />
          </div>
        </div>
      </aside>

      {/* Mobile Compact Chapter Selector */}
      <div className="fixed bottom-[max(1.15rem,env(safe-area-inset-bottom))] right-5 z-30 md:hidden">
        <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          aria-expanded={drawerOpen}
          className="flex min-h-[40px] items-center gap-2.5 border-b border-[#f2ede4]/25 bg-[#050506]/80 px-3 py-1.5 backdrop-blur-sm"
        >
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: currentChapter.accent }}
          />
          <span className="font-mono-cue text-[10px] tracking-[0.22em] text-[#f2ede4]/88 uppercase">
            {currentChapter.number} · {currentChapter.label}
          </span>
        </button>

        {drawerOpen && (
          <div className="absolute bottom-10 right-0 w-56 border border-[#f2ede4]/14 bg-[#08080a]/96 p-2 backdrop-blur-md">
            {STORY_CHAPTERS.map((chapter) => {
              const isActive = chapter.id === activeChapterId;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => {
                    onJumpToChapter(chapter.id);
                    setDrawerOpen(false);
                  }}
                  className={`flex min-h-[40px] w-full items-center justify-between px-3 py-2 text-left transition ${
                    isActive
                      ? 'text-[#f2ede4]'
                      : 'text-[#f2ede4]/55 hover:text-[#f2ede4]'
                  }`}
                >
                  <span className="font-mono-cue text-[10px] tracking-[0.18em] uppercase">
                    {chapter.number} · {chapter.label}
                  </span>
                  <span
                    className="h-px w-3"
                    style={{
                      backgroundColor: isActive ? chapter.accent : 'transparent',
                    }}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
};
