import { ArrowUpRight } from 'lucide-react';
import { OPEN_SOURCE } from '../constants';

export default function OpenSource() {
  return (
    <section
      id="open-source"
      aria-labelledby="open-source-title"
      className="border-t border-line py-10"
    >
      <div className="mx-auto flex max-w-[840px] flex-col justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-subtle">
            <span id="open-source-title" className="uppercase tracking-wider">
              Open source
            </span>
            <span>·</span>
            <span>{OPEN_SOURCE.date}</span>
            <span>·</span>
            <span className="font-medium text-fg">{OPEN_SOURCE.project}</span>
          </div>
          <p className="max-w-[64ch] text-sm leading-relaxed text-muted">{OPEN_SOURCE.summary}</p>
        </div>

        <a
          href={OPEN_SOURCE.prUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-link inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-accent-text"
        >
          <span>{OPEN_SOURCE.prLabel}</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
