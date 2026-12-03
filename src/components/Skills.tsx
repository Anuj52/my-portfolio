import { SKILL_GROUPS } from '../constants';

export default function Skills() {
  return (
    <div className="space-y-4">
      <div className="font-mono text-xs uppercase tracking-wider text-subtle">Full technical toolkit</div>
      <dl className="divide-y divide-line border-t border-line">
        {SKILL_GROUPS.map((group) => (
          <div
            key={group.label}
            className="grid grid-cols-1 gap-1.5 py-3.5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
          >
            <dt className="font-mono text-xs text-subtle sm:col-span-4">{group.label}</dt>
            <dd className="text-sm leading-relaxed text-fg sm:col-span-8">
              {group.items.join(' · ')}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
