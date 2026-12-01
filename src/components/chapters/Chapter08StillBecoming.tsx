import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Copy, Mail, RotateCcw } from 'lucide-react';
import { STORY_VIDEOS } from '../../config/assets.config';
import { ProjectWorld, STORY_CONTENT } from '../../config/story.config';
import { useIsMobile } from '../../hooks/useIsMobile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { CinematicVideo } from '../CinematicVideo';

gsap.registerPlugin(ScrollTrigger);

interface Chapter08StillBecomingProps {
  isActive: boolean;
  soundEnabled: boolean;
  onSelectProject: (project: ProjectWorld) => void;
  onReplayOpening: () => void;
}

/**
 * Chapter 08 — Still Becoming
 * Sunrise horizon finale flowing naturally into credits, works index, and open conversation.
 */
export const Chapter08StillBecoming: React.FC<Chapter08StillBecomingProps> = ({
  isActive,
  soundEnabled,
  onSelectProject,
  onReplayOpening,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lineRefs = useRef<Array<HTMLParagraphElement | null>>([]);
  const [noteText, setNoteText] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      lineRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.05,
            delay: idx * 0.06,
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

  const { identity } = STORY_CONTENT;

  const handleCopyNote = async () => {
    const content =
      noteText.trim() ||
      'Hi Surya — I just experienced your story portfolio and would love to connect.';
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Ignore if clipboard permission denied
    }
  };

  const mailtoHref = identity.email
    ? `mailto:${identity.email}?subject=${encodeURIComponent(
        'Continuing the conversation — SURYA V M'
      )}&body=${encodeURIComponent(noteText.trim())}`
    : undefined;

  return (
    <section
      id="chapter-08"
      ref={sectionRef}
      aria-label="Chapter 08 — Still Becoming"
      className="relative w-full overflow-hidden bg-[#050506]"
    >
      {/* Horizon Sunrise Sequence */}
      <div className="relative flex min-h-[95svh] w-full items-center overflow-hidden px-6 py-24 sm:min-h-[115svh] sm:px-12 sm:py-36 lg:px-20">
        <div className="pointer-events-none absolute inset-0 opacity-64">
          <CinematicVideo
            asset={STORY_VIDEOS.future}
            isActive={isActive}
            soundEnabled={soundEnabled}
            objectPosition={isMobile ? '42% 40%' : '50% 42%'}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #050506 0%, rgba(16, 13, 10, 0.3) 34%, rgba(12, 10, 8, 0.78) 82%, #050506 100%)',
            }}
          />
        </div>

        <div className="cinema-container relative z-10">
          <p className="font-mono-cue mb-10 text-[10px] tracking-[0.36em] text-[#d4a96a] uppercase">
            {STORY_CONTENT.chapter08.eyebrow}
          </p>

          <h2 className="font-editorial max-w-4xl text-[clamp(2.6rem,6.4vw,5.6rem)] leading-[0.98] tracking-[-0.015em] text-[#f2ede4]">
            {STORY_CONTENT.chapter08.headline}
          </h2>

          <div className="mt-16 space-y-3 sm:space-y-4">
            {STORY_CONTENT.chapter08.sequence.map((phrase, idx) => {
              const isFinal = idx === STORY_CONTENT.chapter08.sequence.length - 1;
              return (
                <p
                  key={phrase}
                  ref={(el) => {
                    lineRefs.current[idx] = el;
                  }}
                  className={`font-editorial ${
                    isFinal
                      ? 'pt-4 text-[clamp(2.4rem,5.8vw,4.8rem)] italic text-[#d4a96a]'
                      : 'text-[clamp(1.65rem,3.6vw,2.75rem)] text-[#f2ede4]/78'
                  }`}
                >
                  {phrase}
                </p>
              );
            })}
          </div>
        </div>
      </div>

      {/* End Credits & Natural Conversation */}
      <div className="relative z-10 border-t border-[#f2ede4]/12 bg-[#050506] px-6 py-28 sm:px-12 lg:px-20">
        <div className="cinema-container">
          <div className="grid gap-16 lg:grid-cols-12">
            {/* Credits & Works Index */}
            <div className="space-y-12 lg:col-span-6">
              <div>
                <span className="font-mono-cue text-[10px] tracking-[0.34em] text-[#d4a96a] uppercase">
                  CREDITS
                </span>
                <h3 className="font-sans-clean mt-4 text-2xl font-light tracking-[0.3em] text-[#f2ede4] uppercase sm:text-3xl">
                  {identity.name}
                </h3>
                <p className="mt-2 text-sm text-[#928d84]">{identity.currentIdentity}</p>
              </div>

              <div className="space-y-3">
                <p className="font-mono-cue text-[10px] tracking-[0.28em] text-[#928d84] uppercase">
                  INDEX OF WORLDS
                </p>
                <div className="divide-y divide-[#f2ede4]/10 border-y border-[#f2ede4]/10">
                  {STORY_CONTENT.projects.map((project, index) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="group flex w-full items-center justify-between py-4 text-left transition-colors"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono-cue text-[10px] text-[#928d84]">
                          0{index + 1}
                        </span>
                        <span className="font-editorial text-2xl text-[#f2ede4] transition-colors group-hover:text-[#d4a96a]">
                          {project.title}
                        </span>
                        <span className="hidden text-xs text-[#928d84] sm:inline">
                          {project.subtitle}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#928d84] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#d4a96a]" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-7">
                {identity.githubUrl && (
                  <a
                    href={identity.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link font-mono-cue text-[11px] tracking-[0.24em] text-[#f2ede4]/85 uppercase hover:text-[#d4a96a]"
                  >
                    GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {identity.linkedinUrl && (
                  <a
                    href={identity.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link font-mono-cue text-[11px] tracking-[0.24em] text-[#f2ede4]/85 uppercase hover:text-[#d4a96a]"
                  >
                    LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                {identity.otherLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link font-mono-cue text-[11px] tracking-[0.24em] text-[#f2ede4]/85 uppercase hover:text-[#d4a96a]"
                  >
                    {link.label} <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
                <button
                  type="button"
                  onClick={onReplayOpening}
                  className="editorial-link font-mono-cue text-[11px] tracking-[0.24em] text-[#928d84] uppercase hover:text-[#f2ede4]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Replay Film
                </button>
              </div>
            </div>

            {/* Borderless Hairline Note Composer */}
            <div className="space-y-8 lg:col-span-6 lg:pl-8">
              <div>
                <p className="font-mono-cue text-[10px] tracking-[0.34em] text-[#d4a96a] uppercase">
                  OPEN CONVERSATION
                </p>
                <p className="font-editorial mt-4 text-3xl leading-[1.18] text-[#f2ede4]/92 sm:text-4xl">
                  {STORY_CONTENT.chapter08.connectionLead}
                </p>
              </div>

              <div className="space-y-6 pt-2">
                <div>
                  <label
                    htmlFor="story-note"
                    className="font-mono-cue block text-[10px] tracking-[0.24em] text-[#928d84] uppercase"
                  >
                    Leave a note
                  </label>
                  <textarea
                    id="story-note"
                    rows={3}
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Write a message about SignBridge, engineering, or an idea worth building..."
                    className="mt-3 w-full resize-none border-b border-[#f2ede4]/20 bg-transparent py-3 text-sm text-[#f2ede4] placeholder-[#928d84]/60 focus:border-[#d4a96a] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-8">
                  {mailtoHref && (
                    <a
                      href={mailtoHref}
                      className="editorial-link font-mono-cue text-[11px] tracking-[0.24em] text-[#d4a96a] uppercase hover:text-[#f2ede4]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Send Email
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => void handleCopyNote()}
                    className="editorial-link font-mono-cue text-[11px] tracking-[0.24em] text-[#f2ede4]/85 uppercase hover:text-[#d4a96a]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-[#43d99d]" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Copied' : 'Copy Note'}
                  </button>
                </div>

                {!identity.email && !identity.githubUrl && !identity.linkedinUrl && (
                  <p className="font-mono-cue text-[10px] leading-relaxed text-[#928d84]/75">
                    Configure email, GitHub, and LinkedIn URLs inside{' '}
                    <span className="text-[#d4a96a]/90">src/config/story.config.ts</span>.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-[#f2ede4]/10 pt-8">
            <span className="font-mono-cue text-[10px] tracking-[0.26em] text-[#928d84] uppercase">
              SURYA V M — THE STORY IS STILL BEING WRITTEN
            </span>
            <span className="font-mono-cue text-[10px] tracking-[0.18em] text-[#928d84]/70">
              CURIOUS → LEARNING → BUILDING → BECOMING
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
