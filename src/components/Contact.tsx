import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Minus } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';
import ContactForm from './ContactForm';

export default function Contact() {
  const [showForm, setShowForm] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    void navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-line py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[840px] px-5 sm:px-8">
        <h2 id="contact-title" className="font-serif text-2xl font-medium tracking-tight text-fg sm:text-3xl">
          Get in touch
        </h2>

        <p className="mt-3 max-w-[56ch] text-[15px] leading-[1.7] text-muted">
          {PERSONAL_INFO.availability}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            aria-expanded={showForm}
            className="inline-flex items-center gap-2 rounded-md bg-action px-4 py-2 font-medium text-on-accent transition-opacity hover:opacity-90"
          >
            {showForm ? (
              <>
                <Minus size={14} aria-hidden="true" />
                <span>Hide message form</span>
              </>
            ) : (
              <>
                <Mail size={14} aria-hidden="true" />
                <span>Write a message</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-fg transition-colors hover:text-accent-text"
            aria-label={`Copy ${PERSONAL_INFO.email}`}
          >
            <span>{copied ? 'Copied email' : PERSONAL_INFO.email}</span>
            {copied ? (
              <Check size={12} className="text-success" aria-hidden="true" />
            ) : (
              <Copy size={12} aria-hidden="true" />
            )}
          </button>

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
        </div>

        {showForm && (
          <div className="mt-8 rounded-md border border-line bg-surface p-6 sm:p-8">
            <ContactForm />
            <p className="mt-5 border-t border-line pt-4 font-mono text-xs text-subtle">
              Direct: {PERSONAL_INFO.academicEmail} · {PERSONAL_INFO.phone}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
