import type { PairedCountsFigureData } from '../../data/selectedWork';

interface PairedCountsFigureProps {
  data: PairedCountsFigureData;
}

export default function PairedCountsFigure({ data }: PairedCountsFigureProps) {
  const [min, max] = data.axis;
  const range = max - min;
  const ticks = [0, 100, 200, 300, 400, 500];

  return (
    <figure className="m-0 space-y-4">
      <div className="space-y-1">
        <div className="font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--court-art)]">
          {data.label}
        </div>
        <h4 className="font-display text-[23px] font-bold leading-[1.2] tracking-[-0.025em] text-fg sm:text-[26px]">
          {data.title}
        </h4>
        <p className="font-sans text-[15px] text-muted">{data.scope}</p>
      </div>

      {/* Two static bars sharing one 0–500 axis */}
      <div className="space-y-5 pt-1" role="img" aria-label={data.rows.map((r) => `${r.label}: ${r.passed} of ${r.evaluated} examples passed`).join('. ')}>
        {data.rows.map((row, idx) => {
          const pct = Math.max(0, Math.min(100, ((row.passed - min) / range) * 100));
          const isSolid = idx === 0;
          return (
            <div key={row.sourceKey} className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-sans text-[15px] font-semibold text-fg sm:text-[16px]">
                  {row.label}
                </span>
                <span className="font-mono text-[14px] tabular-nums text-fg sm:text-[15px]">
                  {row.passed} / {row.evaluated}
                </span>
              </div>
              <div className="relative h-[22px] w-full bg-surface-raised">
                <div
                  className={
                    isSolid
                      ? 'h-full bg-[var(--court-art)]'
                      : 'sw-hatch-art h-full border border-[var(--court-art)]'
                  }
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}

        {/* Shared 0–500 axis */}
        <div className="relative mt-2 h-6 border-t border-line-strong/65">
          {ticks.map((tick) => {
            const pct = ((tick - min) / range) * 100;
            const isFirst = tick === min;
            const isLast = tick === max;
            return (
              <span
                key={tick}
                className={`absolute top-0 ${
                  isFirst
                    ? 'left-0 flex flex-col items-start'
                    : isLast
                      ? 'right-0 flex flex-col items-end'
                      : 'flex -translate-x-1/2 flex-col items-center'
                }`}
                style={isFirst || isLast ? undefined : { left: `${pct}%` }}
              >
                <span aria-hidden="true" className="block h-[6px] w-px bg-line-strong/70" />
                <span className="mt-1 block whitespace-nowrap font-mono text-[12px] tabular-nums text-subtle">
                  {tick}
                </span>
              </span>
            );
          })}
        </div>
      </div>

      <figcaption className="font-serif text-[16px] italic leading-[1.5] text-fg sm:text-[17px]">
        {data.caption}
      </figcaption>
    </figure>
  );
}
