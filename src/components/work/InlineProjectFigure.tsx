import type { InlineFigureData } from '../../data/projectIndex';

interface InlineProjectFigureProps {
  figure: InlineFigureData;
  headingLevel?: 'h3' | 'h4';
}

export default function InlineProjectFigure({
  figure,
  headingLevel = 'h4',
}: InlineProjectFigureProps) {
  const Heading = headingLevel;
  if (figure.type === 'comparison') {
    return (
      <figure className="m-0 space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <Heading className="font-display text-[19px] font-bold leading-snug tracking-[-0.02em] text-fg sm:text-[21px]">
            {figure.title}
          </Heading>
          {figure.context && (
            <span className="font-mono text-[12px] text-subtle">{figure.context}</span>
          )}
        </div>

        <table className="w-full border-collapse text-left">
          <caption className="sr-only">
            {figure.title}
            {figure.context ? ` (${figure.context})` : ''}
          </caption>
          <thead>
            <tr className="border-b border-[var(--court-art)]">
              <th
                scope="col"
                className="py-2 pr-4 font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--court-art)]"
              >
                {figure.columns[0]}
              </th>
              <th
                scope="col"
                className="py-2 font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--court-art)]"
              >
                {figure.columns[1]}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line border-b border-line">
            {figure.rows.map(([left, right], idx) => (
              <tr key={`${left}-${idx}`}>
                <th
                  scope="row"
                  className="py-3 pr-4 text-left align-baseline font-sans text-[15px] font-semibold text-fg sm:text-[16px]"
                >
                  {left}
                </th>
                <td className="py-3 align-baseline font-sans text-[15px] text-muted sm:text-[16px]">
                  {right}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <figcaption className="font-serif text-[16px] italic leading-[1.5] text-fg">
          {figure.caption}
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="m-0 space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <Heading className="font-display text-[19px] font-bold leading-snug tracking-[-0.02em] text-fg sm:text-[21px]">
          {figure.title}
        </Heading>
        {figure.context && (
          <span className="font-mono text-[12px] text-subtle">{figure.context}</span>
        )}
      </div>

      <ol className="relative m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-3 sm:gap-5">
        {figure.steps.map(([label, desc], idx) => {
          const isLast = idx === figure.steps.length - 1;
          return (
            <li key={`${label}-${idx}`} className="relative pl-6 sm:pl-0 sm:pt-5">
              {/* Mobile vertical connector */}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute top-[13px] left-[4px] bottom-[-18px] w-px bg-[var(--court-art)]/65 sm:hidden"
                />
              )}
              {/* Desktop horizontal connector */}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="hidden sm:block sm:absolute sm:top-[4px] sm:left-[9px] sm:right-[-20px] sm:h-px sm:bg-[var(--court-art)]/70"
                />
              )}
              {/* Stage circle */}
              <span
                aria-hidden="true"
                className="absolute top-[5px] left-0 h-[9px] w-[9px] rounded-full border-[1.5px] border-[var(--court-art)] bg-canvas sm:top-0"
              />
              <span className="block font-sans text-[15px] font-bold leading-snug text-fg sm:text-[16px]">
                {label}
              </span>
              <span className="mt-1 block font-sans text-[15px] leading-[1.45] text-muted sm:text-[16px]">
                {desc}
              </span>
            </li>
          );
        })}
      </ol>

      <figcaption className="font-serif text-[16px] italic leading-[1.5] text-fg">
        {figure.caption}
      </figcaption>
    </figure>
  );
}
