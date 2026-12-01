import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PROJECT_VISUALS, STORY_VIDEOS } from '../../config/assets.config';
import { ProjectWorld, STORY_CONTENT } from '../../config/story.config';
import { useIsMobile } from '../../hooks/useIsMobile';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { CinematicVideo } from '../CinematicVideo';

gsap.registerPlugin(ScrollTrigger);

interface Chapter04BuilderAndWorldsProps {
  isActive: boolean;
  soundEnabled: boolean;
  onSelectProject: (project: ProjectWorld) => void;
}

const WorldActionBar: React.FC<{
  project: ProjectWorld;
  accentColor: string;
  onSelectProject: (project: ProjectWorld) => void;
}> = ({ project, accentColor, onSelectProject }) => (
  <div className="flex flex-wrap items-center gap-6 pt-2">
    <button
      type="button"
      onClick={() => onSelectProject(project)}
      className="editorial-link font-mono-cue text-[11px] tracking-[0.26em] uppercase transition-colors hover:text-[#f2ede4]"
      style={{ color: accentColor }}
    >
      Explore {project.title} Dossier
      <ArrowUpRight className="h-3.5 w-3.5" />
    </button>

    {project.demoUrl && (
      <a
        href={project.demoUrl}
        target="_blank"
        rel="noreferrer"
        className="editorial-link font-mono-cue text-[10px] tracking-[0.24em] text-[#f2ede4]/75 uppercase hover:text-[#f2ede4]"
      >
        Live Demo
        <ArrowUpRight className="h-3 w-3" />
      </a>
    )}

    {project.githubUrl && (
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noreferrer"
        className="editorial-link font-mono-cue text-[10px] tracking-[0.24em] text-[#f2ede4]/75 uppercase hover:text-[#f2ede4]"
      >
        Repository
        <ArrowUpRight className="h-3 w-3" />
      </a>
    )}
  </div>
);

/**
 * Chapter 04 — The Builder & Five Distinct Project Worlds.
 * Every project occupies its own bespoke architectural layout and atmosphere—no repeated cards.
 */
export const Chapter04BuilderAndWorlds: React.FC<Chapter04BuilderAndWorldsProps> = ({
  isActive,
  soundEnabled,
  onSelectProject,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (!isMobile) {
        const parallaxImages = sectionRef.current?.querySelectorAll('[data-world-parallax]');
        parallaxImages?.forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.09, yPercent: -3 },
            {
              scale: 1,
              yPercent: 3,
              ease: 'none',
              scrollTrigger: {
                trigger: img,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.15,
              },
            }
          );
        });
      }

      const revealBlocks = sectionRef.current?.querySelectorAll('[data-world-text]');
      revealBlocks?.forEach((block) => {
        gsap.fromTo(
          block,
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion, isMobile]);

  const [signbridge, signtap, ecoclamp, farmcargo, sentinel] = STORY_CONTENT.projects;

  return (
    <section
      id="chapter-04"
      ref={sectionRef}
      aria-label="Chapter 04 — The Builder and Project Worlds"
      className="relative w-full overflow-hidden bg-[#050506]"
    >
      {/* Prelude: Awakening as a Builder */}
      <div className="relative flex min-h-[86svh] w-full items-center overflow-hidden px-6 py-24 sm:min-h-[110svh] sm:px-12 sm:py-32 lg:px-20">
        <div className="pointer-events-none absolute inset-0 opacity-52">
          <CinematicVideo
            asset={STORY_VIDEOS.builder}
            isActive={isActive}
            soundEnabled={soundEnabled}
            objectPosition={isMobile ? '48% 28%' : '52% 35%'}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #050506 0%, rgba(5, 5, 6, 0.35) 36%, rgba(5, 5, 6, 0.72) 78%, #050506 100%)',
            }}
          />
        </div>

        <div data-world-text className="relative z-10 mx-auto w-full max-w-[min(92rem,88vw)]">
          <p className="font-mono-cue mb-8 text-[10px] tracking-[0.36em] text-[#d4a96a] uppercase">
            {STORY_CONTENT.chapter04.eyebrow}
          </p>
          <h2 className="font-editorial max-w-5xl text-[clamp(2.8rem,7vw,6.2rem)] leading-[0.98] tracking-[-0.02em] text-[#f2ede4]">
            {STORY_CONTENT.chapter04.beats[0]}{' '}
            <span className="italic text-[#f2ede4]/82">{STORY_CONTENT.chapter04.beats[1]}</span>
          </h2>
          <p className="mt-10 max-w-xl text-sm leading-[1.9] text-[#f2ede4]/74 sm:text-[15px]">
            {STORY_CONTENT.chapter04.transitionLead}
          </p>
        </div>
      </div>

      {/* WORLD 01 — SIGNBRIDGE: Full-Bleed Atmospheric Studio */}
      {signbridge && (
        <article
          aria-label="Project World 01: SignBridge"
          className="relative flex min-h-[82svh] w-full flex-col justify-between overflow-hidden bg-[#080706] px-6 py-20 sm:min-h-[105svh] sm:px-12 sm:py-28 lg:px-20 lg:py-32"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              data-world-parallax
              src={PROJECT_VISUALS.signbridge.imagePath}
              alt={PROJECT_VISUALS.signbridge.alt}
              loading="lazy"
              decoding="async"
              className="media-4k h-full w-full object-cover opacity-48 will-change-transform"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, #050506 0%, rgba(10, 8, 6, 0.32) 32%, rgba(10, 8, 6, 0.78) 82%, #050506 100%)',
              }}
            />
          </div>

          <div data-world-text className="relative z-10 mx-auto w-full max-w-[min(92rem,88vw)]">
            <span className="font-mono-cue text-[10px] tracking-[0.34em] text-[#d4a96a] uppercase">
              {signbridge.index} · {signbridge.status}
            </span>
            <h3 className="font-editorial mt-4 text-[clamp(3.2rem,9vw,8rem)] leading-[0.92] tracking-[-0.02em] text-[#f2ede4]">
              {signbridge.title}
            </h3>
            <p className="font-editorial mt-3 text-xl italic text-[#f2ede4]/75 sm:text-2xl">
              {signbridge.subtitle}
            </p>
          </div>

          <div
            data-world-text
            className="relative z-10 mx-auto mt-16 grid w-full max-w-[min(92rem,88vw)] gap-8 border-t border-[#f2ede4]/16 pt-8 sm:mt-28 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <p className="text-sm leading-[1.85] text-[#f2ede4]/82 sm:text-[15px]">
                {signbridge.story}
              </p>
            </div>
            <div className="lg:col-span-4">
              <p className="font-mono-cue mb-2 text-[10px] tracking-[0.24em] text-[#928d84] uppercase">
                Contribution
              </p>
              <p className="text-xs leading-[1.8] text-[#f2ede4]/74 sm:text-sm">
                {signbridge.whatIBuilt}
              </p>
            </div>
            <div className="flex flex-col justify-between gap-4 lg:col-span-3">
              <p className="font-mono-cue text-[10px] leading-relaxed tracking-[0.14em] text-[#928d84]">
                {signbridge.technologies.join(' · ')}
              </p>
              <WorldActionBar
                project={signbridge}
                accentColor={PROJECT_VISUALS.signbridge.accentColor}
                onSelectProject={onSelectProject}
              />
            </div>
          </div>
        </article>
      )}

      {/* WORLD 02 — SIGNTAP: Panoramic 21:9 Macro Slice + 3-Column Editorial Colophon */}
      {signtap && (
        <article
          aria-label="Project World 02: SignTap"
          className="relative w-full overflow-hidden bg-[#060709] py-28 sm:py-36"
        >
          <div data-world-text className="mx-auto max-w-[min(92rem,88vw)] px-6 sm:px-12 lg:px-20">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <span className="font-mono-cue text-[10px] tracking-[0.34em] text-[#67d4f2] uppercase">
                {signtap.index} · {signtap.atmosphereTag}
              </span>
              <span className="font-mono-cue text-[10px] tracking-[0.24em] text-[#928d84] uppercase">
                {signtap.status}
              </span>
            </div>
            <h3 className="font-editorial mt-4 text-[clamp(3.2rem,8.5vw,7.4rem)] leading-[0.94] tracking-[-0.02em] text-[#f2ede4]">
              {signtap.title}
            </h3>
          </div>

          {/* Full-width zero-radius panoramic visual slice */}
          <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden sm:aspect-[21/8]">
            <img
              data-world-parallax
              src={PROJECT_VISUALS.signtap.imagePath}
              alt={PROJECT_VISUALS.signtap.alt}
              loading="lazy"
              decoding="async"
              className="media-4k h-full w-full object-cover will-change-transform"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#060709]/45 via-transparent to-[#060709]/65"
            />
          </div>

          <div
            data-world-text
            className="mx-auto mt-12 grid max-w-[min(92rem,88vw)] gap-10 px-6 sm:px-12 lg:grid-cols-12 lg:px-20"
          >
            <div className="lg:col-span-4">
              <p className="font-editorial text-2xl italic text-[#f2ede4]">
                {signtap.subtitle}
              </p>
              <p className="mt-3 text-sm leading-[1.85] text-[#928d84]">{signtap.story}</p>
            </div>
            <div className="lg:col-span-4">
              <p className="font-mono-cue mb-2 text-[10px] tracking-[0.24em] text-[#928d84] uppercase">
                Contribution
              </p>
              <p className="text-sm leading-[1.85] text-[#f2ede4]/78">{signtap.whatIBuilt}</p>
            </div>
            <div className="flex flex-col justify-between gap-5 lg:col-span-4">
              <div>
                <p className="font-mono-cue mb-2 text-[10px] tracking-[0.24em] text-[#928d84] uppercase">
                  Architecture
                </p>
                <p className="font-mono-cue text-[11px] leading-relaxed text-[#f2ede4]/72">
                  {signtap.technologies.join(' / ')}
                </p>
              </div>
              <WorldActionBar
                project={signtap}
                accentColor={PROJECT_VISUALS.signtap.accentColor}
                onSelectProject={onSelectProject}
              />
            </div>
          </div>
        </article>
      )}

      {/* WORLD 03 — ECOCLAMP: Asymmetric Right-Bleed Industrial Monolith */}
      {ecoclamp && (
        <article
          aria-label="Project World 03: EcoClamp"
          className="relative w-full overflow-hidden bg-[#060908] py-24 lg:py-0"
        >
          <div className="grid min-h-[100svh] w-full lg:grid-cols-12">
            <div
              data-world-text
              className="order-2 flex flex-col justify-between px-6 py-16 sm:px-12 lg:order-1 lg:col-span-5 lg:px-16 lg:py-28"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#43d99d]" />
                  <span className="font-mono-cue text-[10px] tracking-[0.32em] text-[#43d99d] uppercase">
                    {ecoclamp.index} · {ecoclamp.status}
                  </span>
                </div>
                <h3 className="font-editorial mt-5 text-[clamp(3rem,7.2vw,6rem)] leading-[0.94] text-[#f2ede4]">
                  {ecoclamp.title}
                </h3>
                <p className="font-editorial mt-3 text-xl italic text-[#f2ede4]/75">
                  {ecoclamp.subtitle}
                </p>
              </div>

              <div className="mt-14 space-y-6">
                <p className="text-sm leading-[1.85] text-[#f2ede4]/80">{ecoclamp.story}</p>
                <div className="border-t border-[#f2ede4]/12 pt-5">
                  <p className="font-mono-cue mb-2 text-[10px] tracking-[0.22em] text-[#928d84] uppercase">
                    Built & Engineered
                  </p>
                  <p className="text-xs leading-[1.8] text-[#f2ede4]/72 sm:text-sm">
                    {ecoclamp.whatIBuilt}
                  </p>
                  <p className="font-mono-cue mt-4 text-[10px] tracking-[0.14em] text-[#43d99d]/80">
                    {ecoclamp.technologies.join(' · ')}
                  </p>
                </div>
                <WorldActionBar
                  project={ecoclamp}
                  accentColor={PROJECT_VISUALS.ecoclamp.accentColor}
                  onSelectProject={onSelectProject}
                />
              </div>
            </div>

            <div className="relative order-1 aspect-[16/10] w-full overflow-hidden lg:order-2 lg:col-span-7 lg:aspect-auto lg:min-h-[100svh]">
              <img
                data-world-parallax
                src={PROJECT_VISUALS.ecoclamp.imagePath}
                alt={PROJECT_VISUALS.ecoclamp.alt}
                loading="lazy"
                decoding="async"
                className="media-4k h-full w-full object-cover will-change-transform"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060908] via-transparent to-transparent opacity-85"
              />
            </div>
          </div>
        </article>
      )}

      {/* WORLD 04 — FARMCARGO: Offset Harvest Plate with Left-Margin Bleed Title */}
      {farmcargo && (
        <article
          aria-label="Project World 04: FarmCargo"
          className="relative w-full overflow-hidden bg-[#090906] px-6 py-28 sm:px-12 lg:px-20 lg:py-36"
        >
          <div className="mx-auto max-w-[min(92rem,88vw)]">
            <div className="relative flex flex-col lg:items-end">
              {/* Right-aligned wide photographic plate */}
              <div className="relative aspect-[16/9] w-full overflow-hidden lg:w-[78%]">
                <img
                  data-world-parallax
                  src={PROJECT_VISUALS.farmcargo.imagePath}
                  alt={PROJECT_VISUALS.farmcargo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover will-change-transform"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090906]/70 via-transparent to-transparent"
                />
              </div>

              {/* Left-breaking editorial title overlapping the horizon */}
              <div
                data-world-text
                className="mt-8 w-full lg:pointer-events-none lg:absolute lg:left-0 lg:top-1/2 lg:mt-0 lg:-translate-y-1/2"
              >
                <span className="font-mono-cue text-[10px] tracking-[0.34em] text-[#e6b84c] uppercase">
                  {farmcargo.index} · {farmcargo.status}
                </span>
                <h3 className="font-editorial mt-3 text-[clamp(3.2rem,8.5vw,7.4rem)] leading-[0.92] text-[#f2ede4]">
                  {farmcargo.title}
                </h3>
              </div>
            </div>

            <div
              data-world-text
              className="mt-12 grid gap-8 border-t border-[#f2ede4]/12 pt-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <p className="font-editorial text-2xl italic text-[#f2ede4]">
                  {farmcargo.subtitle}
                </p>
                <p className="mt-3 text-sm leading-[1.85] text-[#f2ede4]/78">{farmcargo.story}</p>
              </div>
              <div className="lg:col-span-4">
                <p className="font-mono-cue mb-2 text-[10px] tracking-[0.22em] text-[#928d84] uppercase">
                  Contribution
                </p>
                <p className="text-sm leading-[1.8] text-[#f2ede4]/72">{farmcargo.whatIBuilt}</p>
              </div>
              <div className="flex flex-col justify-between gap-4 lg:col-span-3">
                <p className="font-mono-cue text-[10px] leading-relaxed text-[#928d84]">
                  {farmcargo.technologies.join(' · ')}
                </p>
                <WorldActionBar
                  project={farmcargo}
                  accentColor={PROJECT_VISUALS.farmcargo.accentColor}
                  onSelectProject={onSelectProject}
                />
              </div>
            </div>
          </div>
        </article>
      )}

      {/* WORLD 05 — SENTINEL: Full-Bleed Orbital Void */}
      {sentinel && (
        <article
          aria-label="Project World 05: SENTINEL"
          className="relative flex min-h-[84svh] w-full flex-col justify-between overflow-hidden bg-[#040509] px-6 py-20 sm:min-h-[108svh] sm:px-12 sm:py-28 lg:px-20 lg:py-32"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              data-world-parallax
              src={PROJECT_VISUALS.sentinel.imagePath}
              alt={PROJECT_VISUALS.sentinel.alt}
              loading="lazy"
              decoding="async"
              className="media-4k h-full w-full object-cover opacity-65 will-change-transform"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, #090906 0%, rgba(4, 5, 9, 0.35) 26%, rgba(4, 5, 9, 0.35) 68%, #050506 100%)',
              }}
            />
          </div>

          <div data-world-text className="relative z-10 mx-auto w-full max-w-[min(92rem,88vw)] text-center">
            <span className="font-mono-cue text-[10px] tracking-[0.38em] text-[#6fa8ff] uppercase">
              {sentinel.index} · {sentinel.atmosphereTag}
            </span>
            <h3 className="font-editorial mt-4 text-[clamp(3.2rem,9vw,8.2rem)] leading-[0.92] tracking-[0.04em] text-[#f2ede4]">
              {sentinel.title}
            </h3>
            <p className="font-editorial mt-3 text-xl italic text-[#f2ede4]/78 sm:text-2xl">
              {sentinel.subtitle}
            </p>
          </div>

          <div
            data-world-text
            className="relative z-10 mx-auto mt-20 grid w-full max-w-6xl gap-8 border-t border-[#f2ede4]/16 pt-8 sm:mt-36 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <p className="text-sm leading-[1.85] text-[#f2ede4]/82">{sentinel.story}</p>
            </div>
            <div className="lg:col-span-4">
              <p className="font-mono-cue mb-2 text-[10px] tracking-[0.22em] text-[#928d84] uppercase">
                Contribution
              </p>
              <p className="text-xs leading-[1.8] text-[#f2ede4]/74 sm:text-sm">
                {sentinel.whatIBuilt}
              </p>
            </div>
            <div className="flex flex-col justify-between gap-4 lg:col-span-3">
              <p className="font-mono-cue text-[10px] leading-relaxed text-[#6fa8ff]/80">
                {sentinel.technologies.join(' · ')}
              </p>
              <WorldActionBar
                project={sentinel}
                accentColor={PROJECT_VISUALS.sentinel.accentColor}
                onSelectProject={onSelectProject}
              />
            </div>
          </div>
        </article>
      )}
    </section>
  );
};
