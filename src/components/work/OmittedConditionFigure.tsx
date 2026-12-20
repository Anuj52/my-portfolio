import { useState } from 'react';
import type { OmittedConditionFigureData } from '../../data/selectedWork';

interface OmittedConditionFigureProps {
  data: OmittedConditionFigureData;
}

export default function OmittedConditionFigure({ data }: OmittedConditionFigureProps) {
  const [revealed, setRevealed] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  // Split policy sentence around the omitted word so only that exact word is underlined.
  const omittedIdx = data.policy.indexOf(data.omitted);
  const policyBefore = omittedIdx >= 0 ? data.policy.slice(0, omittedIdx) : data.policy;
  const policyAfter = omittedIdx >= 0 ? data.policy.slice(omittedIdx + data.omitted.length) : '';

  // Insert a decorative dotted omission gap between "Only" and "boxes qualify."
  // Screen readers read the original sentence intact because the gap is aria-hidden.
  const claimMarker = policyBefore.trimEnd();
  const claimStartsSame = claimMarker.length > 0 && data.claim.startsWith(claimMarker);
  const claimBefore = claimStartsSame ? claimMarker : data.claim;
  const claimAfter = claimStartsSame ? data.claim.slice(claimMarker.length) : '';

  const handleReveal = () => {
    setRevealed(true);
    setStatusMsg(`Omitted word: ${data.omitted}. ${data.caption}`);
  };

  const handleReset = () => {
    setRevealed(false);
    setStatusMsg('Explanation hidden.');
  };

  return (
    <figure className="m-0 space-y-4">
      <div className="space-y-1">
        <div className="font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--court-art)]">
          {data.label}
        </div>
        <h4 className="font-display text-[23px] font-bold leading-[1.2] tracking-[-0.025em] text-fg sm:text-[26px]">
          {data.title}
        </h4>
      </div>

      <div className="divide-y divide-line border-t border-b border-line">
        {/* Policy row */}
        <div className="grid grid-cols-[4.75rem_minmax(0,1fr)] items-baseline gap-3 py-4 sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:gap-4">
          <span className="font-mono text-[12px] uppercase tracking-[0.09em] text-subtle">
            Policy
          </span>
          <p className="font-serif text-[21px] leading-[1.45] text-fg sm:text-[25px]">
            {omittedIdx >= 0 ? (
              <>
                {policyBefore}
                <span className="text-[var(--court-art)] underline decoration-[var(--court-axis)] decoration-2 underline-offset-[6px]">
                  {data.omitted}
                </span>
                {policyAfter}
              </>
            ) : (
              data.policy
            )}
          </p>
        </div>

        {/* Claim row */}
        <div className="grid grid-cols-[4.75rem_minmax(0,1fr)] items-baseline gap-3 py-4 sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:gap-4">
          <span className="font-mono text-[12px] uppercase tracking-[0.09em] text-subtle">
            Claim
          </span>
          <p className="font-serif text-[21px] leading-[1.45] text-fg sm:text-[25px]">
            {claimStartsSame ? (
              <>
                {claimBefore}{' '}
                <span
                  aria-hidden="true"
                  className="mr-1.5 inline-block w-[3ch] border-b-2 border-dotted border-[var(--court-axis)] align-baseline"
                />
                {claimAfter.trimStart()}
              </>
            ) : (
              data.claim
            )}
          </p>
        </div>

        {/* Revealed omission row */}
        {revealed && (
          <div className="grid grid-cols-[4.75rem_minmax(0,1fr)_auto] items-center gap-3 py-4 sm:grid-cols-[5.5rem_minmax(0,1fr)_auto] sm:gap-4">
            <span className="font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--court-accent-text)]">
              Omitted
            </span>
            <p className="font-serif text-[21px] leading-[1.4] text-[var(--court-art)] sm:text-[24px]">
              “{data.omitted}”
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--court-pill-bg)] px-5 font-sans text-[14px] font-semibold text-[var(--court-pill-fg)] transition-opacity hover:opacity-90"
            >
              {data.resetAction}
            </button>
          </div>
        )}
      </div>

      {revealed ? (
        <figcaption className="font-serif text-[16px] italic leading-[1.5] text-fg sm:text-[17px]">
          {data.caption}
        </figcaption>
      ) : (
        <div className="pt-1">
          <button
            type="button"
            onClick={handleReveal}
            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--court-pill-bg)] px-5 font-sans text-[14px] font-semibold text-[var(--court-pill-fg)] transition-opacity hover:opacity-90"
          >
            {data.revealAction}
          </button>
        </div>
      )}

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {statusMsg}
      </div>
    </figure>
  );
}
