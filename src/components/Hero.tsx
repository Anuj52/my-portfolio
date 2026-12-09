import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Copy } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';

export default function Hero() {
  const [copied, setCopied] = useState(false);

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
            LLMs, low-precision systems &amp; full-stack AI engineering.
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
