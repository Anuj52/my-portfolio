import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { CORE_STACK, COURSEWORK, EDUCATION } from '../constants';
import Experience from './Experience';
import Skills from './Skills';

export default function About() {
  const [expanded, setExpanded] = useState(false);
  const [university, ...schooling] = EDUCATION;

  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line py-16 sm:py-20">
      <div className="mx-auto max-w-[840px] px-5 sm:px-8">
        <h2 id="about-title" className="font-serif text-2xl font-medium tracking-tight text-fg sm:text-3xl">
          Background
        </h2>

        {/* Calm 2-row resting overview */}
        <dl className="mt-6 divide-y divide-line border-t border-b border-line">
          <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6">
            <dt className="font-mono text-xs uppercase tracking-wider text-subtle sm:col-span-3">
              Education
            </dt>
            <dd className="sm:col-span-9">
              <div className="font-medium text-fg">{university.institute}</div>
              <div className="mt-0.5 text-sm text-muted">
                {university.degree} ({university.year})
              </div>
            </dd>
          </div>

          <div className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6">
            <dt className="font-mono text-xs uppercase tracking-wider text-subtle sm:col-span-3">
              Core stack
            </dt>
            <dd className="text-sm text-fg sm:col-span-9">{CORE_STACK.join(' · ')}</dd>
          </div>
        </dl>

        {/* Progressive disclosure toggle for coursework, full toolkit, schooling & campus roles */}
        <div className="mt-6">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-2 font-mono text-xs text-muted transition-colors hover:text-fg"
          >
            {expanded ? (
              <>
                <Minus size={13} aria-hidden="true" />
                <span>Hide full toolkit, coursework &amp; campus roles</span>
              </>
            ) : (
              <>
                <Plus size={13} aria-hidden="true" />
                <span>Coursework, full toolkit &amp; campus roles</span>
              </>
            )}
          </button>

          {expanded && (
            <div className="mt-6 space-y-8 rounded-md border border-line bg-surface p-6 sm:p-8">
              <Skills />

              <div className="grid grid-cols-1 gap-2 border-t border-line pt-6 sm:grid-cols-12 sm:gap-6">
                <div className="font-mono text-xs uppercase tracking-wider text-subtle sm:col-span-4">
                  Coursework
                </div>
                <div className="text-sm leading-relaxed text-muted sm:col-span-8">
                  {COURSEWORK.join(' · ')}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 border-t border-line pt-6 sm:grid-cols-12 sm:gap-6">
                <div className="font-mono text-xs uppercase tracking-wider text-subtle sm:col-span-4">
                  Schooling
                </div>
                <div className="space-y-1.5 text-sm text-muted sm:col-span-8">
                  {schooling.map((edu) => (
                    <div key={`${edu.degree}-${edu.year}`}>
                      <span className="font-medium text-fg">{edu.degree}</span> · {edu.institute} (
                      {edu.year}) — {edu.note}
                    </div>
                  ))}
                </div>
              </div>

              <Experience />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
