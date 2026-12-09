import { ArrowUpRight } from 'lucide-react';
import { SKILL_GROUPS } from '../constants';

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-line py-16 sm:py-20">
      <div className="mx-auto max-w-[840px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-2 pb-6 sm:flex-row sm:items-end">
          <h2 id="skills-title" className="font-serif text-2xl font-medium tracking-tight text-fg sm:text-3xl">
            Skills in practice
          </h2>
          <p className="font-mono text-xs text-subtle">Each skill group paired with how it was implemented</p>
        </div>

        <dl className="divide-y divide-line border-t border-b border-line">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.label}
              className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:items-start sm:gap-6"
            >
              <dt className="pt-0.5 font-mono text-xs uppercase tracking-wider text-subtle sm:col-span-4">
                {group.label}
              </dt>
              <dd className="space-y-4 sm:col-span-8">
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded border border-line bg-surface px-2.5 py-1 text-xs text-fg"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {group.proofs && group.proofs.length > 0 && (
                  <ul className="space-y-2 rounded-md border border-line bg-surface/50 p-3.5 text-xs leading-relaxed text-muted">
                    {group.proofs.map((proof) => (
                      <li key={`${group.label}-${proof.project}`} className="flex flex-col gap-0.5">
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <a
                            href={proof.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link inline-flex items-center gap-0.5 font-medium text-fg hover:text-accent-text"
                          >
                            <span>{proof.project}</span>
                            <ArrowUpRight size={11} aria-hidden="true" />
                          </a>
                          <span className="font-mono text-[11px] text-subtle">{proof.context}</span>
                        </div>
                        <p className="text-muted">{proof.detail}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
