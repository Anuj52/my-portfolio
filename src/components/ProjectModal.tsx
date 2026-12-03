import { useEffect, useRef } from 'react';
import { ArrowUpRight, FileText, X } from 'lucide-react';
import type { Project } from '../types';
import { isRealLink, linkProps } from '../utils';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-fg/35 p-4 backdrop-blur-[2px] sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="modal-enter max-h-[88vh] w-full max-w-[640px] overflow-y-auto rounded-md border border-line bg-canvas p-6 shadow-xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
          <div className="space-y-1">
            <p className="font-mono text-xs text-subtle">
              {project.year} · {project.context}
            </p>
            <h3 id="project-modal-title" className="font-serif text-2xl font-medium text-fg sm:text-3xl">
              {project.title}
            </h3>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-muted transition-colors hover:border-line-strong hover:text-fg"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          {project.previewImage && (
            <div className="overflow-hidden rounded-md border border-line bg-surface">
              <img
                src={project.previewImage}
                alt={project.previewAlt ?? `${project.title} preview`}
                className="h-auto w-full object-cover"
              />
            </div>
          )}

          <div className="inline-block rounded border border-line bg-surface px-2.5 py-1 font-mono text-xs font-medium text-accent-text">
            {project.highlight}
          </div>

          <p className="text-[15px] leading-[1.7] text-fg">{project.summary}</p>

          {project.technicalNotes.length > 0 && (
            <div className="space-y-2.5 rounded-md border border-line bg-surface p-4">
              <div className="font-mono text-xs uppercase tracking-wider text-subtle">
                Implementation notes
              </div>
              <ul className="space-y-2 text-sm leading-relaxed text-muted">
                {project.technicalNotes.map((note) => (
                  <li key={note} className="flex gap-2.5">
                    <span aria-hidden="true" className="text-accent-text">
                      —
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-1.5">
            <div className="font-mono text-xs uppercase tracking-wider text-subtle">Stack</div>
            <p className="font-mono text-xs leading-relaxed text-muted">
              {project.stack.join(' · ')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 border-t border-line pt-4 text-sm">
            {isRealLink(project.codeUrl) && (
              <a
                href={project.codeUrl}
                {...linkProps(project.codeUrl)}
                className="editorial-link inline-flex items-center gap-1 font-medium text-fg"
              >
                <span>GitHub repository</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
            {isRealLink(project.liveUrl) && (
              <a
                href={project.liveUrl}
                {...linkProps(project.liveUrl)}
                className="editorial-link inline-flex items-center gap-1 font-medium text-accent-text"
              >
                <span>{project.liveLabel ?? 'Live app'}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
            {isRealLink(project.reportUrl) && (
              <a
                href={project.reportUrl}
                {...linkProps(project.reportUrl)}
                className="editorial-link inline-flex items-center gap-1 font-medium text-fg"
              >
                <FileText size={14} aria-hidden="true" />
                <span>Technical report (PDF)</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
