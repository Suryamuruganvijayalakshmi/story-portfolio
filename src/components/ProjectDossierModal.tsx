import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { PROJECT_VISUALS } from '../config/assets.config';
import { ProjectWorld } from '../config/story.config';

interface ProjectDossierModalProps {
  project: ProjectWorld | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

/**
 * Architectural Editorial Project Dossier Overlay.
 * Sharp edges, hairline dividers, zero rounded cards.
 */
export const ProjectDossierModal: React.FC<ProjectDossierModalProps> = ({
  project,
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate('next');
      if (e.key === 'ArrowLeft') onNavigate('prev');
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  const visual = PROJECT_VISUALS[project.id];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Project Dossier`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050506]/92 p-0 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{ WebkitOverflowScrolling: 'touch' }}
        className="relative max-h-[100dvh] w-full max-w-5xl overflow-y-auto overscroll-contain border border-[#f2ede4]/14 bg-[#08080a] sm:max-h-[92svh]"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#050506] sm:aspect-[16/8]">
          <img
            src={visual.imagePath}
            alt={visual.alt}
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#08080a] via-[#08080a]/30 to-transparent"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dossier"
            className="font-mono-cue fixed right-4 top-[max(1rem,env(safe-area-inset-top))] z-10 inline-flex min-h-[40px] items-center gap-2 bg-[#050506]/85 px-3.5 py-2 text-[10px] tracking-[0.24em] text-[#f2ede4]/90 uppercase backdrop-blur-sm transition hover:text-[#f2ede4] sm:absolute sm:right-5 sm:top-5"
          >
            Close <X className="h-3.5 w-3.5" />
          </button>

          <div className="absolute bottom-6 left-6 right-6 sm:left-10 sm:right-10">
            <span
              className="font-mono-cue text-[10px] tracking-[0.3em] uppercase"
              style={{ color: visual.accentColor }}
            >
              {project.index} · {project.status}
            </span>
            <h3 className="font-editorial mt-1 text-[clamp(2.3rem,5vw,4rem)] leading-none text-[#f2ede4]">
              {project.title}
            </h3>
            <p className="font-editorial mt-1 text-lg italic text-[#f2ede4]/75">
              {project.subtitle}
            </p>
          </div>
        </div>

        <div className="space-y-10 p-6 sm:p-10">
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <h4 className="font-mono-cue mb-2 text-[10px] tracking-[0.26em] text-[#928d84] uppercase">
                Story
              </h4>
              <p className="text-sm leading-[1.85] text-[#f2ede4]/85">{project.story}</p>
            </div>
            <div>
              <h4 className="font-mono-cue mb-2 text-[10px] tracking-[0.26em] text-[#928d84] uppercase">
                Problem
              </h4>
              <p className="text-sm leading-[1.85] text-[#f2ede4]/85">{project.problem}</p>
            </div>
            <div>
              <h4 className="font-mono-cue mb-2 text-[10px] tracking-[0.26em] text-[#928d84] uppercase">
                Purpose
              </h4>
              <p className="text-sm leading-[1.85] text-[#f2ede4]/85">{project.purpose}</p>
            </div>
            <div>
              <h4 className="font-mono-cue mb-2 text-[10px] tracking-[0.26em] text-[#928d84] uppercase">
                Contribution
              </h4>
              <p className="text-sm leading-[1.85] text-[#f2ede4]/85">{project.whatIBuilt}</p>
            </div>
          </div>

          <div className="grid gap-10 border-t border-[#f2ede4]/12 pt-8 sm:grid-cols-2">
            <div>
              <h4 className="font-mono-cue mb-2 text-[10px] tracking-[0.26em] text-[#928d84] uppercase">
                Challenges
              </h4>
              <p className="text-sm leading-[1.85] text-[#f2ede4]/80">{project.challenges}</p>
            </div>
            <div>
              <h4 className="font-mono-cue mb-3 text-[10px] tracking-[0.26em] text-[#928d84] uppercase">
                Technologies
              </h4>
              <p className="font-mono-cue text-xs leading-relaxed text-[#f2ede4]/80">
                {project.technologies.join(' · ')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6 border-t border-[#f2ede4]/12 pt-6">
            <div className="flex flex-wrap items-center gap-6">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link font-mono-cue text-[10px] tracking-[0.24em] text-[#f2ede4] uppercase"
                >
                  Live Demo <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="editorial-link font-mono-cue text-[10px] tracking-[0.24em] text-[#f2ede4] uppercase"
                >
                  Repository <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {!project.demoUrl && !project.githubUrl && (
                <span className="font-mono-cue text-[10px] tracking-[0.14em] text-[#928d84]">
                  {project.status} · Add Demo / GitHub links in src/config/story.config.ts
                </span>
              )}
            </div>

            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('prev')}
                className="editorial-link font-mono-cue text-[10px] tracking-[0.22em] text-[#928d84] uppercase hover:text-[#f2ede4]"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Prev
              </button>
              <button
                type="button"
                onClick={() => onNavigate('next')}
                className="editorial-link font-mono-cue text-[10px] tracking-[0.22em] text-[#928d84] uppercase hover:text-[#f2ede4]"
              >
                Next <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
