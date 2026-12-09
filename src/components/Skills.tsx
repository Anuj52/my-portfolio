import { useState } from 'react';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { SKILL_GROUPS } from '../constants';

export default function Skills() {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  const groupsWithProofs = SKILL_GROUPS.filter((g) => g.proofs && g.proofs.length > 0);
  const allOpen =
    groupsWithProofs.length > 0 && groupsWithProofs.every((g) => openGroups[g.label]);

  const toggleGroup = (label: string) => {
    setOpenGroups((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const toggleAll = () => {
    if (allOpen) {
      setOpenGroups({});
    } else {
      const next: Record<string, boolean> = {};
      groupsWithProofs.forEach((g) => {
        next[g.label] = true;
      });
      setOpenGroups(next);
    }
  };

  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-line py-16 sm:py-20">
      <div className="mx-auto max-w-[840px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-2 pb-6 sm:flex-row sm:items-end">
          <h2 id="skills-title" className="font-serif text-2xl font-medium tracking-tight text-fg sm:text-3xl">
            Technical skills
          </h2>
          <button
            type="button"
            onClick={toggleAll}
            className="self-start font-mono text-xs text-subtle transition-colors hover:text-fg sm:self-auto"
          >
            {allOpen ? 'Hide all project implementations' : 'Show all project implementations'}
          </button>
        </div>

        <dl className="divide-y divide-line border-t border-b border-line">
          {SKILL_GROUPS.map((group) => {
            const isOpen = !!openGroups[group.label];
            const proofCount = group.proofs?.length ?? 0;

            return (
              <div
                key={group.label}
                className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:items-start sm:gap-6"
              >
                <dt className="pt-0.5 font-mono text-xs uppercase tracking-wider text-subtle sm:col-span-4">
                  {group.label}
                </dt>
                <dd className="space-y-3 sm:col-span-8">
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

                  {proofCount > 0 && (
                    <div>
                      <button
                        type="button"
                        onClick={() => toggleGroup(group.label)}
                        aria-expanded={isOpen}
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-subtle transition-colors hover:text-fg"
                      >
                        {isOpen ? (
                          <>
                            <Minus size={12} aria-hidden="true" />
                            <span>Hide implementation details</span>
                          </>
                        ) : (
                          <>
                            <Plus size={12} aria-hidden="true" />
                            <span>
                              How I implemented these ({proofCount}{' '}
                              {proofCount === 1 ? 'project' : 'projects'})
                            </span>
                          </>
                        )}
                      </button>

                      {isOpen && group.proofs && (
                        <ul className="mt-3 space-y-2.5 rounded-md border border-line bg-surface/50 p-3.5 text-xs leading-relaxed text-muted">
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
                                <span className="font-mono text-[11px] text-subtle">
                                  {proof.context}
                                </span>
                              </div>
                              <p className="text-muted">{proof.detail}</p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
