import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Minus, Plus } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';
import { PROFILE_CONTACT } from '../data/profile';
import ContactForm from './ContactForm';

type CopyState = 'idle' | 'copied' | 'failed';

export default function Contact() {
  const [showForm, setShowForm] = useState(false);
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const [copyStatus, setCopyStatus] = useState('');
  const timerRef = useRef<number | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (!navigator.clipboard?.writeText) {
      setCopyState('failed');
      setCopyStatus(`Copy unavailable. Email address: ${PERSONAL_INFO.email}`);
      return;
    }

    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopyState('copied');
      setCopyStatus(PROFILE_CONTACT.copiedLabel);
      timerRef.current = window.setTimeout(() => {
        setCopyState('idle');
        setCopyStatus('');
      }, 2500);
    } catch {
      setCopyState('failed');
      setCopyStatus(`Copy failed. Email address: ${PERSONAL_INFO.email}`);
    }
  }, []);

  const handleFormKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      setShowForm(false);
      toggleBtnRef.current?.focus();
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="scroll-mt-20 border-t border-[var(--court-art)] bg-canvas py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[68px]">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start md:gap-8">
          <div className="md:col-span-5">
            <h2
              id="contact-title"
              tabIndex={-1}
              className="scroll-mt-20 font-display text-[clamp(2.2rem,4.2vw,3.75rem)] font-bold leading-[1.02] tracking-[-0.035em] text-fg focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--court-art)]"
            >
              {PROFILE_CONTACT.heading}
              <span className="text-[var(--court-axis)]" aria-hidden="true">
                .
              </span>
            </h2>
          </div>

          <div className="space-y-5 md:col-span-7">
            <p className="max-w-[56ch] font-sans text-[17px] leading-[1.58] text-fg/92 sm:text-[18px]">
              {PROFILE_CONTACT.intent}
            </p>

            {/* Primary contact action row */}
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[var(--court-pill-bg)] px-5 font-sans text-[15px] font-semibold text-[var(--court-pill-fg)] transition-opacity hover:opacity-90"
                >
                  <span>{PROFILE_CONTACT.emailLabel}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-1 font-sans text-[15px] font-semibold text-[var(--court-art)] transition-opacity hover:opacity-80"
                >
                  {copyState === 'copied' ? (
                    <>
                      <Check size={15} className="text-success" aria-hidden="true" />
                      <span>{PROFILE_CONTACT.copiedLabel}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={15} aria-hidden="true" />
                      <span>{PROFILE_CONTACT.copyLabel}</span>
                    </>
                  )}
                </button>
              </div>

              <button
                ref={toggleBtnRef}
                type="button"
                aria-expanded={showForm}
                aria-controls="contact-form-panel"
                onClick={() => setShowForm((prev) => !prev)}
                className="inline-flex min-h-[44px] items-center gap-1.5 px-1 font-sans text-[15px] font-semibold text-[var(--court-art)] transition-opacity hover:opacity-80"
              >
                {showForm ? (
                  <>
                    <Minus size={15} aria-hidden="true" />
                    <span>{PROFILE_CONTACT.closeForm}</span>
                  </>
                ) : (
                  <>
                    <Plus size={15} aria-hidden="true" />
                    <span>{PROFILE_CONTACT.openForm}</span>
                  </>
                )}
              </button>
            </div>

            {copyState === 'failed' && (
              <p className="font-mono text-[13px] text-alert">
                Copy unavailable in this browser. Email:{' '}
                <a href={`mailto:${PERSONAL_INFO.email}`} className="underline">
                  {PERSONAL_INFO.email}
                </a>
              </p>
            )}

            <div className="sr-only" aria-live="polite" aria-atomic="true">
              {copyStatus}
            </div>

            {/* Secondary profile links */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 font-sans text-[15px] font-semibold text-[var(--court-art)] underline-offset-4 transition-opacity hover:underline hover:opacity-85"
              >
                <span>{PROFILE_CONTACT.githubLabel}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1 font-sans text-[15px] font-semibold text-[var(--court-art)] underline-offset-4 transition-opacity hover:underline hover:opacity-85"
              >
                <span>{PROFILE_CONTACT.linkedinLabel}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>

            {/* Existing ContactForm reused unchanged inside stable hidden wrapper */}
            <div id="contact-form-panel" hidden={!showForm} onKeyDown={handleFormKeyDown}>
              {showForm && (
                <div className="mt-4 max-w-[560px] rounded-md border border-line bg-surface p-5 sm:p-7">
                  <ContactForm />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
