import type { ComparisonTableFigureData } from '../../data/selectedWork';

interface ComparisonTableFigureProps {
  data: ComparisonTableFigureData;
}

export default function ComparisonTableFigure({ data }: ComparisonTableFigureProps) {
  const bestCal = Math.min(...data.rows.map((r) => r.calibrationPct));
  const bestHeld = Math.min(...data.rows.map((r) => r.heldOutPct));
  const fmt = (val: number) => `${val.toFixed(data.decimals)}%`;

  return (
    <figure className="m-0 space-y-4">
      <div className="space-y-1">
        <div className="font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--court-art)]">
          {data.label}
        </div>
        <h4 className="font-display text-[23px] font-bold leading-[1.2] tracking-[-0.025em] text-fg sm:text-[26px]">
          {data.title}
        </h4>
        <p className="font-sans text-[15px] text-muted">
          {data.scope} / {data.unit}
        </p>
      </div>

      <div className="w-full">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            {data.scope} — {data.unit}. {data.direction}
          </caption>
          <thead>
            <tr className="border-b border-line-strong/70">
              <th
                scope="col"
                className="py-2.5 pr-3 align-bottom font-sans text-[13px] font-semibold text-fg sm:text-[14px]"
              >
                {data.columns[0]}
              </th>
              <th
                scope="col"
                className="px-2 py-2.5 text-right align-bottom font-sans text-[13px] font-semibold text-fg sm:px-3 sm:text-[14px]"
              >
                {data.columns[1]}
              </th>
              <th
                scope="col"
                className="py-2.5 pl-2 text-right align-bottom font-sans text-[13px] font-semibold text-fg sm:pl-3 sm:text-[14px]"
              >
                {data.columns[2]}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line border-b border-line">
            {data.rows.map((row) => {
              const isBestCal = row.calibrationPct === bestCal;
              const isBestHeld = row.heldOutPct === bestHeld;
              return (
                <tr key={row.key}>
                  <th
                    scope="row"
                    className="py-3.5 pr-3 text-left align-baseline font-sans text-[15px] font-medium text-fg sm:text-[16px]"
                  >
                    <span className="inline-flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                      <span>{row.label}</span>
                      <span className="font-mono text-[12px] font-normal text-subtle">
                        {row.key}
                      </span>
                    </span>
                  </th>
                  <td
                    className={`px-2 py-3.5 text-right align-baseline font-mono text-[15px] tabular-nums sm:px-3 sm:text-[16px] ${
                      isBestCal ? 'font-bold text-fg' : 'font-normal text-muted'
                    }`}
                  >
                    {fmt(row.calibrationPct)}
                  </td>
                  <td
                    className={`py-3.5 pl-2 text-right align-baseline font-mono text-[15px] tabular-nums sm:pl-3 sm:text-[16px] ${
                      isBestHeld ? 'font-bold text-fg' : 'font-normal text-muted'
                    }`}
                  >
                    {fmt(row.heldOutPct)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="font-sans text-[14px] text-subtle">{data.direction}</p>

      <figcaption className="font-serif text-[16px] italic leading-[1.5] text-fg sm:text-[17px]">
        {data.caption}
      </figcaption>
    </figure>
  );
}
