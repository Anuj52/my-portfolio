import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { ENGINEERING_PRINCIPLES } from '../constants';

export default function Approach() {
  const [openSteps, setOpenSteps] = useState<Record<string, boolean>>({});

  const allOpen = ENGINEERING_PRINCIPLES.every((item) => openSteps[item.step]);

  const toggleStep = (step: string) => {
    setOpenSteps((prev) => ({ ...prev, [step]: !prev[step] }));
  };

  const toggleAll = () => {
    if (allOpen) {
      setOpenSteps({});
    } else {
      const next: Record<string, boolean> = {};
      ENGINEERING_PRINCIPLES.forEach((item) => {
        next[item.step] = true;
      });
      setOpenSteps(next);
    }
  };

  return (
    <section id="approach" aria-labelledby="approach-title" className="border-t border-line py-16 sm:py-20">
      <div className="mx-auto max-w-[840px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-2 pb-6 sm:flex-row sm:items-end">
          <h2 id="approach-title" className="font-serif text-2xl font-medium tracking-tight text-fg sm:text-3xl">
            How I build
          </h2>
          <button
            type="button"
            onClick={toggleAll}
            className="self-start font-mono text-xs text-subtle transition-colors hover:text-fg sm:self-auto"
          >
            {allOpen ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        <div className="divide-y divide-line border-t border-b border-line">
          {ENGINEERING_PRINCIPLES.map((item) => {
            const isOpen = !!openSteps[item.step];
            return (
              <div key={item.step}>
                <button
                  type="button"
                  onClick={() => toggleStep(item.step)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-accent-text"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-accent-text">{item.step}</span>
                    <span className="font-serif text-lg font-medium text-fg group-hover:text-accent-text">
                      {item.title}
                    </span>
                  </div>
                  <span className="shrink-0 text-subtle group-hover:text-fg">
                    {isOpen ? (
                      <Minus size={14} aria-hidden="true" />
                    ) : (
                      <Plus size={14} aria-hidden="true" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="pb-5 pl-7 space-y-3">
                    <p className="text-sm leading-relaxed text-muted">{item.summary}</p>
                    <ul className="space-y-1.5 rounded-md border border-line bg-surface/50 p-3.5 text-xs leading-relaxed text-muted">
                      {item.practices.map((practice) => (
                        <li key={practice} className="flex gap-2">
                          <span aria-hidden="true" className="shrink-0 text-accent-text">
                            —
                          </span>
                          <span>{practice}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
