import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, ChevronDown, Copy, FileText } from 'lucide-react';
import { PERSONAL_INFO, RESUME_TRACKS } from '../constants';

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const resumeMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!resumeOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setResumeOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      if (resumeMenuRef.current && !resumeMenuRef.current.contains(e.target as Node)) {
        setResumeOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [resumeOpen]);

  const handleCopyEmail = () => {
    void navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="home" aria-labelledby="hero-title" className="pt-20 pb-16 sm:pt-28 sm:pb-20">
      <div className="mx-auto max-w-[840px] px-5 sm:px-8">
        <p className="font-mono text-xs text-subtle">{PERSONAL_INFO.eyebrow}</p>

        <h1
          id="hero-title"
          className="mt-4 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.02em] text-fg sm:text-5xl lg:text-[54px]"
        >
          {PERSONAL_INFO.name}
          <span className="mt-1.5 block text-2xl font-normal text-accent-text italic sm:text-3xl">
            ML, low-precision systems &amp; full-stack engineering.
          </span>
        </h1>

        <p className="mt-6 max-w-[54ch] text-lg leading-[1.6] text-muted sm:text-[19px]">
          {PERSONAL_INFO.introShort}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
          <a
            href="#projects"
            className="inline-flex items-center gap-1.5 rounded-md bg-action px-4 py-2 font-medium text-on-accent transition-opacity hover:opacity-90"
          >
            <span>Explore work</span>
            <ArrowDown size={14} aria-hidden="true" />
          </a>

          <div ref={resumeMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setResumeOpen((open) => !open)}
              aria-expanded={resumeOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-3.5 py-2 font-medium text-fg transition-colors hover:border-line-strong"
            >
              <FileText size={14} aria-hidden="true" className="text-accent-text" />
              <span>Resume</span>
              <ChevronDown
                size={13}
                aria-hidden="true"
                className={`text-subtle transition-transform ${resumeOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {resumeOpen && (
              <div
                role="menu"
                aria-label="Download resume by role track"
                className="absolute left-0 z-30 mt-2 w-64 rounded-md border border-line bg-canvas p-1.5 shadow-lg"
              >
                {RESUME_TRACKS.map((track) => (
                  <a
                    key={track.id}
                    role="menuitem"
                    href={track.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setResumeOpen(false)}
                    className="group flex items-start justify-between gap-2 rounded px-2.5 py-2 transition-colors hover:bg-surface"
                  >
                    <div>
                      <div className="text-sm font-medium text-fg group-hover:text-accent-text">
                        {track.label}
                      </div>
                      <div className="font-mono text-[11px] text-subtle">{track.subtitle}</div>
                    </div>
                    <ArrowUpRight
                      size={13}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-subtle group-hover:text-accent-text"
                    />
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href={PERSONAL_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link inline-flex items-center gap-1 text-fg"
          >
            <span>GitHub</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>

          <a
            href={PERSONAL_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link inline-flex items-center gap-1 text-fg"
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-subtle transition-colors hover:text-fg"
            aria-label={`Copy email address ${PERSONAL_INFO.email}`}
          >
            <span>{copied ? 'Copied email' : PERSONAL_INFO.email}</span>
            {copied ? (
              <Check size={13} className="text-success" aria-hidden="true" />
            ) : (
              <Copy size={12} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
