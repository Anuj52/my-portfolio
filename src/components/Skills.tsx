import { SKILL_GROUPS } from '../constants';

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-line py-16 sm:py-20">
      <div className="mx-auto max-w-[840px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-2 pb-6 sm:flex-row sm:items-end">
          <h2 id="skills-title" className="font-serif text-2xl font-medium tracking-tight text-fg sm:text-3xl">
            Technical skills
          </h2>
          <p className="font-mono text-xs text-subtle">ML, GenAI, systems, data &amp; full-stack</p>
        </div>

        <dl className="divide-y divide-line border-t border-b border-line">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.label}
              className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:items-start sm:gap-6"
            >
              <dt className="pt-1 font-mono text-xs uppercase tracking-wider text-subtle sm:col-span-4">
                {group.label}
              </dt>
              <dd className="flex flex-wrap gap-1.5 sm:col-span-8">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded border border-line bg-surface px-2.5 py-1 text-xs text-fg"
                  >
                    {skill}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
