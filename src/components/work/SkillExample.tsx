import type { ResolvedSkillExample } from '../../data/skills';

interface SkillExampleProps {
  example: ResolvedSkillExample;
}

/**
 * Static, read-only example snapshots for the left column of an expanded skill row.
 * Never mutates Phase 4A stories or syncs to interactive slider/reveal state.
 */
export default function SkillExample({ example }: SkillExampleProps) {
  if (example.kind === 'legalContext') {
    const { data } = example;
    const span = data.contextLength - 1; // 1023 so pos 1 -> 0%, pos 1024 -> 100%
    const toPct = (pos: number) => ((pos - 1) / span) * 100;
    const posX = toPct(data.position);
    const localLeft = toPct(data.local[0]);
    const localWidth = toPct(data.local[1]) - localLeft;
    const globalLeft = toPct(data.global[0]);
    const globalWidth = toPct(data.global[1]) - globalLeft;

    return (
      <div className="space-y-3">
        <div className="font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--court-art)]">
          Allowed context · Token {data.position}
        </div>

        <div
          role="img"
          aria-label={`Allowed context ranges at token ${data.position} on a 1 to ${data.contextLength} axis. Local layers allow ${data.local[0]} to ${data.local[1]} inclusive. Global layers allow ${data.global[0]} to ${data.global[1]} inclusive.`}
          className="space-y-3"
        >
          {/* Local range */}
          <div className="space-y-1">
            <div className="flex items-baseline justify-between gap-2 text-[14px]">
              <span className="font-sans font-semibold text-fg">Local</span>
              <span className="font-mono text-[13px] tabular-nums text-subtle">
                {data.local[0]}–{data.local[1]}
              </span>
            </div>
            <div className="relative h-[6px] w-full bg-line/45">
              <span
                className="absolute top-0 bottom-0 bg-[var(--court-art)]"
                style={{ left: `${localLeft}%`, width: `${localWidth}%` }}
              />
              <span
                aria-hidden="true"
                className="absolute top-[-3px] bottom-[-3px] w-[2px] -translate-x-1/2 bg-[var(--court-axis)]"
                style={{ left: `${posX}%` }}
              />
            </div>
          </div>

          {/* Global range */}
          <div className="space-y-1">
            <div className="flex items-baseline justify-between gap-2 text-[14px]">
              <span className="font-sans font-semibold text-fg">Global</span>
              <span className="font-mono text-[13px] tabular-nums text-subtle">
                {data.global[0]}–{data.global[1]}
              </span>
            </div>
            <div className="relative h-[6px] w-full bg-line/45">
              <span
                className="absolute top-0 bottom-0 bg-[var(--court-art)]"
                style={{ left: `${globalLeft}%`, width: `${globalWidth}%` }}
              />
              <span
                aria-hidden="true"
                className="absolute top-[-3px] bottom-[-3px] w-[2px] -translate-x-1/2 bg-[var(--court-axis)]"
                style={{ left: `${posX}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (example.kind === 'legalSpan') {
    const { data } = example;
    return (
      <div className="space-y-2.5">
        <div className="font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--court-art)]">
          {data.text}
        </div>
        <dl className="divide-y divide-line border-t border-b border-line">
          <div className="flex items-baseline justify-between gap-3 py-2">
            <dt className="font-sans text-[14.5px] text-muted">Annotation</dt>
            <dd className="font-mono text-[13.5px] tabular-nums text-fg">
              [{data.annotation[0]}, {data.annotation[1]})
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-3 py-2">
            <dt className="font-sans text-[14.5px] text-muted">Token span</dt>
            <dd className="font-mono text-[13.5px] tabular-nums text-fg">
              [{data.tokenCoverage[0]}, {data.tokenCoverage[1]})
            </dd>
          </div>
        </dl>
      </div>
    );
  }

  if (example.kind === 'preparedPolicy') {
    const { data } = example;
    return (
      <div className="space-y-2.5">
        <div className="font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--court-art)]">
          {data.label}
        </div>
        <dl className="divide-y divide-line border-t border-b border-line">
          <div className="space-y-0.5 py-2">
            <dt className="font-sans text-[13.5px] text-subtle">Policy</dt>
            <dd className="font-serif text-[16px] leading-[1.45] text-fg">{data.policy}</dd>
          </div>
          <div className="space-y-0.5 py-2">
            <dt className="font-sans text-[13.5px] text-subtle">Claim</dt>
            <dd className="font-serif text-[16px] leading-[1.45] text-[var(--court-art)]">
              {data.claim}
            </dd>
          </div>
        </dl>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <div className="font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--court-art)]">
        {example.title}
      </div>
      <dl className="divide-y divide-line border-t border-b border-line">
        {example.pairs.map(([label, value], idx) => (
          <div key={`${label}-${idx}`} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 py-2">
            <dt className="font-sans text-[14.5px] text-muted">{label}</dt>
            <dd
              className={`font-sans text-[14.5px] font-semibold sm:text-right ${
                idx === example.pairs.length - 1 ? 'text-[var(--court-art)]' : 'text-fg'
              }`}
            >
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
