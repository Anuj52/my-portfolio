import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowUp, ArrowUpRight, Minus, Plus, Search } from 'lucide-react';
import {
  BASE_ORDER,
  EARLIER_WORK,
  INDEX_COPY,
  INDEX_ITEMS,
  INDEX_ROLES,
  matchesQuery,
} from '../../data/projectIndex';
import type {
  IndexProjectId,
  ResolvedIndexItem,
  RoleValue,
} from '../../data/projectIndex';
import { SKILLS_COPY } from '../../data/skills';
import { PROFILE_COURSEWORK_COPY } from '../../data/profile';
import type { ReturnOrigin } from './SelectedWork';
import InlineProjectFigure from './InlineProjectFigure';
import RoleConnector from './RoleConnector';

interface ProjectIndexProps {
  role: RoleValue;
  query: string;
  tempRevealId: IndexProjectId | null;
  expandedInlineId: IndexProjectId | null;
  focusInlineId: IndexProjectId | null;
  focusRowId: IndexProjectId | null;
  returnOrigin: ReturnOrigin;
  onBackToReturn: () => void;
  onFocusHandled: () => void;
  onRoleChange: (nextRole: RoleValue) => void;
  onQueryChange: (nextQuery: string) => void;
  onClearSearch: () => void;
  onToggleInline: (id: IndexProjectId) => void;
  onJumpToAnchor: (item: ResolvedIndexItem, rowEl: HTMLElement | null) => void;
}

const DESKTOP_GRID =
  'lg:grid lg:grid-cols-[minmax(0,1.18fr)_minmax(0,1.32fr)_minmax(0,0.9fr)] lg:items-baseline lg:gap-x-8';

export default function ProjectIndex({
  role,
  query,
  tempRevealId,
  expandedInlineId,
  focusInlineId,
  focusRowId,
  returnOrigin,
  onBackToReturn,
  onFocusHandled,
  onRoleChange,
  onQueryChange,
  onClearSearch,
  onToggleInline,
  onJumpToAnchor,
}: ProjectIndexProps) {
  const [indexAreaEl, setIndexAreaEl] = useState<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [earlierOpen, setEarlierOpen] = useState(false);

  const activeRoleDef = useMemo(
    () => INDEX_ROLES.find((r) => r.value === role) ?? INDEX_ROLES[0],
    [role],
  );

  // Compute displayed unique IDs: priority group + remaining base-order matches.
  // When a direct inline anchor is hidden by the active search, temporarily reveal it.
  const { priorityItems, moreItems, totalShown, isTempRevealed } = useMemo(() => {
    const trimmed = query.trim();
    const matchFilter = (id: IndexProjectId) => matchesQuery(INDEX_ITEMS[id], trimmed);

    if (role === 'all') {
      const flat = BASE_ORDER.filter(matchFilter);
      const revealed = Boolean(
        tempRevealId && trimmed && !flat.includes(tempRevealId) && INDEX_ITEMS[tempRevealId],
      );
      if (revealed && tempRevealId) {
        flat.unshift(tempRevealId);
      }
      return {
        priorityItems: [] as ResolvedIndexItem[],
        moreItems: flat.map((id) => INDEX_ITEMS[id]),
        totalShown: flat.length,
        isTempRevealed: revealed,
      };
    }

    const priorityIds = activeRoleDef.priorityIds.filter(matchFilter);
    const prioritySet = new Set(priorityIds);
    const moreIds = BASE_ORDER.filter((id) => !prioritySet.has(id) && matchFilter(id));

    const allMatched = new Set([...priorityIds, ...moreIds]);
    const revealed = Boolean(
      tempRevealId && trimmed && !allMatched.has(tempRevealId) && INDEX_ITEMS[tempRevealId],
    );
    if (revealed && tempRevealId) {
      priorityIds.unshift(tempRevealId);
    }

    return {
      priorityItems: priorityIds.map((id) => INDEX_ITEMS[id]),
      moreItems: moreIds.map((id) => INDEX_ITEMS[id]),
      totalShown: priorityIds.length + moreIds.length,
      isTempRevealed: revealed,
    };
  }, [activeRoleDef.priorityIds, query, role, tempRevealId]);

  const countText =
    totalShown === 1 ? '1 PROJECT' : `${totalShown} PROJECTS`;

  // Move focus to an inline row trigger or returning row when coordinated by navigation.
  useEffect(() => {
    const targetId = focusInlineId ?? focusRowId;
    if (!targetId) return;
    const raf = requestAnimationFrame(() => {
      const el = indexAreaEl?.querySelector<HTMLElement>(
        `[data-row-trigger="${targetId}"]`,
      );
      if (el) {
        el.focus({ preventScroll: true });
      }
      onFocusHandled();
    });
    return () => cancelAnimationFrame(raf);
  }, [focusInlineId, focusRowId, indexAreaEl, onFocusHandled]);

  const handleClear = () => {
    onClearSearch();
    searchInputRef.current?.focus();
  };

  const handleRowPanelKeyDown = (
    e: React.KeyboardEvent<HTMLDivElement>,
    id: IndexProjectId,
  ) => {
    if (e.key === 'Escape') {
      e.stopPropagation();
      onToggleInline(id);
      const trigger = indexAreaEl?.querySelector<HTMLElement>(
        `[data-row-trigger="${id}"]`,
      );
      trigger?.focus();
    }
  };

  const renderRow = (item: ResolvedIndexItem, inPriority: boolean) => {
    const isExpanded = item.kind === 'inline' && expandedInlineId === item.id;
    const isAssistant = item.id === 'assistant';
    const isStory = item.kind === 'story';
    const isOpenSource = item.kind === 'open-source';
    const panelId = `index-panel-${item.id}`;
    const hasTempBadge = isTempRevealed && tempRevealId === item.id;

    // Single shared focusable link for the coursework assistant (no external links).
    if (isAssistant) {
      return (
        <div
          key={item.id}
          id={item.id}
          data-index-row={item.id}
          className="scroll-mt-20 border-b border-line transition-colors hover:bg-surface/45"
        >
          <a
            href={item.anchor}
            data-row-trigger={item.id}
            onClick={(e) => {
              e.preventDefault();
              onJumpToAnchor(item, e.currentTarget.closest<HTMLElement>('[data-index-row]'));
            }}
            className={`group grid min-h-[44px] grid-cols-1 gap-y-2 py-4 pl-4 pr-1 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--court-art)] lg:py-4 lg:pl-5 ${DESKTOP_GRID}`}
          >
            <div className="flex items-start justify-between gap-3 lg:justify-start">
              <div className="flex items-start gap-2.5">
                <span
                  data-row-dot-anchor={item.id}
                  aria-hidden="true"
                  className="hidden h-[24px] w-[18px] shrink-0 items-center justify-center text-[var(--court-art)] lg:inline-flex"
                >
                  <ArrowUp size={15} />
                </span>
                <span className="font-display text-[17px] font-bold leading-[1.3] tracking-[-0.02em] text-fg transition-colors group-hover:text-[var(--court-art)] sm:text-[18px]">
                  {item.title}
                </span>
              </div>
              <span
                aria-hidden="true"
                className="inline-flex h-6 w-6 shrink-0 items-center justify-end text-[var(--court-art)] lg:hidden"
              >
                <ArrowUp size={15} />
              </span>
            </div>

            <p className="font-sans text-[16px] leading-[1.45] text-muted">{item.question}</p>

            <div className="flex items-center gap-1.5 font-sans text-[15px] font-semibold text-[var(--court-art)] sm:text-[16px]">
              <span>{item.internalAction ?? 'Read the coursework note'}</span>
              <ArrowUp size={14} aria-hidden="true" />
            </div>
          </a>
        </div>
      );
    }

    const rowAnchorId =
      item.kind === 'inline' ? item.anchor.replace(/^#/, '') : `index-row-${item.id}`;

    return (
      <div
        key={item.id}
        id={item.kind === 'inline' ? rowAnchorId : undefined}
        data-index-row={item.id}
        className={`relative scroll-mt-20 border-b border-line transition-colors ${
          isExpanded ? 'bg-surface/35' : 'hover:bg-surface/35'
        }`}
      >
        {/* Mobile orange dot beside active expanded inline row */}
        {inPriority && isExpanded && (
          <span
            aria-hidden="true"
            className="absolute top-[27px] left-[-4px] h-[7px] w-[7px] rounded-full bg-[var(--court-axis)] lg:hidden"
          />
        )}

        <div
          className={`grid grid-cols-1 gap-y-2 py-4 pl-4 pr-1 lg:py-4 lg:pl-5 ${DESKTOP_GRID}`}
        >
          {/* Column 1: Project title action (link for story/open-source, button for inline) */}
          <div className="flex items-start justify-between gap-3 lg:justify-start">
            {isStory || isOpenSource ? (
              <a
                href={item.anchor}
                data-row-trigger={item.id}
                onClick={(e) => {
                  e.preventDefault();
                  onJumpToAnchor(item, e.currentTarget.closest<HTMLElement>('[data-index-row]'));
                }}
                className="group inline-flex min-h-[44px] items-start gap-2.5 pr-1 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--court-art)]"
              >
                <span
                  data-row-dot-anchor={item.id}
                  aria-hidden="true"
                  className="hidden h-[24px] w-[18px] shrink-0 items-center justify-center text-[var(--court-art)] lg:inline-flex"
                >
                  {isOpenSource ? <ArrowDown size={15} /> : <ArrowUp size={15} />}
                </span>
                <span className="font-display text-[17px] font-bold leading-[1.3] tracking-[-0.02em] text-fg transition-colors group-hover:text-[var(--court-art)] sm:text-[18px]">
                  {item.title}
                </span>
              </a>
            ) : (
              <button
                type="button"
                data-row-trigger={item.id}
                aria-expanded={isExpanded}
                aria-controls={panelId}
                onClick={() => onToggleInline(item.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape' && isExpanded) {
                    e.preventDefault();
                    e.stopPropagation();
                    onToggleInline(item.id);
                  }
                }}
                className="group inline-flex min-h-[44px] items-start gap-2.5 pr-1 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--court-art)]"
              >
                <span
                  data-row-dot-anchor={item.id}
                  aria-hidden="true"
                  className="hidden h-[24px] w-[18px] shrink-0 items-center justify-center text-[var(--court-art)] lg:inline-flex"
                >
                  {isExpanded ? <Minus size={15} /> : <Plus size={15} />}
                </span>
                <span
                  className={`font-display text-[17px] font-bold leading-[1.3] tracking-[-0.02em] transition-colors sm:text-[18px] ${
                    isExpanded
                      ? 'text-[var(--court-art)]'
                      : 'text-fg group-hover:text-[var(--court-art)]'
                  }`}
                >
                  {item.title}
                </span>
              </button>
            )}

            {/* Mobile right-edge indicator */}
            {isStory || isOpenSource ? (
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-6 shrink-0 items-start justify-end pt-1 text-[var(--court-art)] lg:hidden"
              >
                {isOpenSource ? <ArrowDown size={15} /> : <ArrowUp size={15} />}
              </span>
            ) : (
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-6 shrink-0 items-start justify-end pt-1 text-[var(--court-art)] lg:hidden"
              >
                {isExpanded ? <Minus size={15} /> : <Plus size={15} />}
              </span>
            )}
          </div>

          {/* Column 2: Research question */}
          <div className="space-y-1">
            {hasTempBadge && (
              <span className="inline-block font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--court-accent-text)]">
                Shown from direct link (filtered by search)
              </span>
            )}
            <p className="font-sans text-[16px] leading-[1.45] text-muted">{item.question}</p>
          </div>

          {/* Column 3: External evidence link (kept separate from the title action) */}
          <div className="min-w-0">
            {item.primaryEvidence ? (
              <div className="flex flex-col items-start">
                <a
                  href={item.primaryEvidence.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 font-sans text-[15px] font-semibold text-[var(--court-art)] underline-offset-4 transition-opacity hover:underline hover:opacity-85 sm:text-[16px]"
                >
                  <span className="break-words">{item.primaryEvidence.label}</span>
                  <ArrowUpRight size={14} aria-hidden="true" className="shrink-0" />
                </a>
                {item.rowLocator && (
                  <span className="-mt-2 pb-1 font-mono text-[12px] leading-snug text-subtle">
                    {item.rowLocator}
                  </span>
                )}
              </div>
            ) : null}
          </div>
        </div>

        {/* Inline expandable panel: lightweight hidden wrapper always exists for aria-controls */}
        {item.kind === 'inline' && (
          <div
            id={panelId}
            hidden={!isExpanded}
            onKeyDown={(e) => handleRowPanelKeyDown(e, item.id)}
          >
            {isExpanded && (
              <div className="space-y-4 pb-6 pl-4 pr-1 pt-2 lg:pb-7 lg:pl-[46px] lg:pt-3">
                {((returnOrigin?.kind === 'about' && returnOrigin.projectId === item.id) ||
                  (returnOrigin?.kind === 'skills' && returnOrigin.projectId === item.id) ||
                  hasTempBadge) && (
                  <div>
                    <button
                      type="button"
                      onClick={onBackToReturn}
                      className="inline-flex min-h-[44px] items-center gap-1.5 font-sans text-[14.5px] font-semibold text-[var(--court-art)] underline-offset-4 hover:underline"
                    >
                      <ArrowLeft size={14} aria-hidden="true" />
                      <span>
                        {returnOrigin?.kind === 'about' && returnOrigin.projectId === item.id
                          ? PROFILE_COURSEWORK_COPY.returnLabel
                          : returnOrigin?.kind === 'skills' && returnOrigin.projectId === item.id
                            ? SKILLS_COPY.returnLabel
                            : INDEX_COPY.return}
                      </span>
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-7 lg:grid-cols-2 lg:items-start lg:gap-0">
                {/* Left: concise first-person note + secondary links */}
                <div className="space-y-4 lg:pr-10">
                  <p className="max-w-[54ch] font-sans text-[16px] leading-[1.65] text-fg/92">
                    {item.note}
                  </p>

                  {item.secondaryEvidence.length > 0 && (
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                      {item.secondaryEvidence.map((proof) => (
                        <a
                          key={proof.key}
                          href={proof.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1 font-sans text-[15px] font-semibold text-[var(--court-art)] underline-offset-4 transition-opacity hover:underline hover:opacity-85"
                        >
                          <span>{proof.label}</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right: compact semantic figure (comparison table or ordered steps) */}
                {item.figure && (
                  <div className="border-t border-line pt-5 lg:border-t-0 lg:border-l lg:border-line lg:pt-0 lg:pl-10">
                    <InlineProjectFigure figure={item.figure} />
                  </div>
                )}
              </div>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  const hasPriorityGroup = role !== 'all' && priorityItems.length > 0;
  const priorityIds = useMemo(
    () => priorityItems.map((i) => i.id),
    [priorityItems],
  );
  const connectorLayoutKey = `${role}:${query}:${expandedInlineId ?? ''}:${priorityIds.join(',')}`;

  return (
    <section
      id="explore"
      aria-labelledby="explore-title"
      className="border-t border-line bg-canvas py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[68px]">
        {/* Header row: heading/intro left, search field right */}
        <div className="flex flex-col justify-between gap-6 pb-8 md:flex-row md:items-end md:pb-10">
          <div className="space-y-2">
            <h2
              id="explore-title"
              tabIndex={-1}
              className="scroll-mt-20 font-display text-[clamp(2.15rem,4vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.035em] text-fg focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--court-art)]"
            >
              {INDEX_COPY.heading}
              <span className="text-[var(--court-axis)]" aria-hidden="true">
                .
              </span>
            </h2>
            <p className="max-w-[54ch] font-sans text-[16px] leading-[1.55] text-muted sm:text-[17px]">
              {INDEX_COPY.intro}
            </p>
          </div>

          {/* Search input with visible label and understated drafting rule */}
          <div className="w-full md:max-w-[360px]">
            <label
              htmlFor="project-search"
              className="block font-sans text-[14px] font-semibold text-fg"
            >
              {INDEX_COPY.searchLabel}
            </label>
            <div className="mt-1.5 flex min-h-[44px] items-center gap-2.5 border-b border-line-strong pb-1 focus-within:border-[var(--court-art)]">
              <Search size={17} aria-hidden="true" className="shrink-0 text-[var(--court-art)]" />
              <input
                ref={searchInputRef}
                id="project-search"
                type="text"
                inputMode="search"
                enterKeyHint="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder={INDEX_COPY.searchHint}
                className="min-h-[44px] min-w-0 flex-1 bg-transparent py-2 font-sans text-[16px] text-fg placeholder:text-subtle focus:outline-none"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap px-2 font-sans text-[14px] font-semibold text-[var(--court-art)] transition-opacity hover:opacity-80"
                >
                  {INDEX_COPY.clear}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Role buttons + decorative desktop SVG connector + rows */}
        <div ref={setIndexAreaEl} className="relative">
          {/* Decorative connector from active role underline to priority rail (desktop only) */}
          {hasPriorityGroup && (
            <RoleConnector
              rootEl={indexAreaEl}
              activeRole={role}
              priorityIds={priorityIds}
              expandedId={expandedInlineId}
              layoutKey={connectorLayoutKey}
            />
          )}

          {/* 7 native role buttons */}
          <div
            role="group"
            aria-label="Filter projects by role"
            className="grid grid-cols-2 items-center gap-x-4 border-b border-line pb-2 sm:flex sm:flex-wrap sm:justify-between sm:gap-x-6 sm:pb-0"
          >
            {INDEX_ROLES.map((r) => {
              const isActive = role === r.value;
              return (
                <button
                  key={r.value}
                  type="button"
                  data-role-tab={r.value}
                  aria-pressed={isActive}
                  onClick={() => onRoleChange(r.value)}
                  className={`relative inline-flex min-h-[44px] items-center justify-start py-2 text-left font-sans text-[15px] transition-colors sm:justify-center sm:py-3 sm:text-[16px] ${
                    isActive
                      ? 'font-bold text-[var(--court-art)]'
                      : 'font-medium text-fg/88 hover:text-[var(--court-art)]'
                  }`}
                >
                  <span
                    className={
                      isActive
                        ? 'border-b-2 border-[var(--court-art)] pb-1.5 sm:pb-0 sm:border-b-0'
                        : 'pb-1.5 sm:pb-0'
                    }
                  >
                    {r.label}
                  </span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-0 bottom-[-1px] left-0 hidden h-[2.5px] bg-[var(--court-art)] sm:block"
                    />
                  )}
                </button>
              );
            })}

            {/* Mobile count tucked neatly in the 8th slot beside "All projects" */}
            <div className="flex min-h-[44px] items-center font-mono text-[12px] tracking-[0.08em] text-subtle sm:hidden">
              {countText}
            </div>
          </div>

          {/* Desktop column header row */}
          <div
            aria-hidden="true"
            className={`hidden border-b border-line pt-6 pb-2.5 pl-5 font-mono text-[12px] uppercase tracking-[0.09em] text-subtle lg:grid lg:grid-cols-[minmax(0,1.18fr)_minmax(0,1.32fr)_minmax(0,0.9fr)] lg:gap-x-8`}
          >
            <span>{INDEX_COPY.columns[0]}</span>
            <span>{INDEX_COPY.columns[1]}</span>
            <div className="flex items-baseline justify-between gap-2">
              <span>{INDEX_COPY.columns[2]}</span>
              <span className="text-subtle">{countText}</span>
            </div>
          </div>

          {/* Empty search recovery state */}
          {totalShown === 0 ? (
            <div className="space-y-4 border-b border-line py-10">
              <p className="font-sans text-[16px] text-muted">{INDEX_COPY.empty}</p>
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[var(--court-pill-bg)] px-5 font-sans text-[14px] font-semibold text-[var(--court-pill-fg)] transition-opacity hover:opacity-90"
              >
                {INDEX_COPY.clear}
              </button>
            </div>
          ) : (
            <>
              {/* Priority group (when role !== 'all' and matches exist) */}
              {hasPriorityGroup && (
                <div
                  data-priority-group
                  className="mt-4 border-l-[1.5px] border-[var(--court-art)] border-t border-t-line lg:mt-0 lg:border-l-0 lg:border-t-0"
                >
                  {priorityItems.map((item) => renderRow(item, true))}
                </div>
              )}

              {/* More projects divider (only when both role !== 'all' and moreItems exist) */}
              {role !== 'all' && moreItems.length > 0 && (
                <div className="mt-7 flex items-baseline justify-between border-b border-line pb-2.5 lg:mt-8">
                  <h3 className="font-display text-[19px] font-bold tracking-[-0.02em] text-fg sm:text-[21px]">
                    {INDEX_COPY.more}
                  </h3>
                  <span className="font-mono text-[13px] tabular-nums text-subtle">
                    {String(moreItems.length).padStart(2, '0')}
                  </span>
                </div>
              )}

              {/* Remaining matching projects (or flat base order on All projects) */}
              {moreItems.length > 0 && (
                <div
                  className={
                    role === 'all' ? 'mt-4 border-t border-t-line lg:mt-0 lg:border-t-0' : ''
                  }
                >
                  {moreItems.map((item) => renderRow(item, false))}
                </div>
              )}
            </>
          )}

          {/* Polite count announcement for search / role changes */}
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            {totalShown === 0
              ? INDEX_COPY.empty
              : totalShown === 1
                ? '1 project shown.'
                : `${totalShown} projects shown.`}
          </div>
        </div>

        {/* Compact Earlier work disclosure preserving distinct public legacy projects outside the curated 12 */}
        {EARLIER_WORK.length > 0 && (
          <div className="mt-8">
            <button
              type="button"
              aria-expanded={earlierOpen}
              aria-controls="earlier-work-panel"
              onClick={() => setEarlierOpen((v) => !v)}
              className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[13px] text-muted transition-colors hover:text-[var(--court-art)]"
            >
              {earlierOpen ? (
                <Minus size={14} aria-hidden="true" />
              ) : (
                <Plus size={14} aria-hidden="true" />
              )}
              <span>Earlier work ({EARLIER_WORK.length})</span>
            </button>

            <div id="earlier-work-panel" hidden={!earlierOpen}>
              {earlierOpen && (
                <div className="mt-3 space-y-2 border-t border-line pt-3">
                  <p className="font-sans text-[14.5px] text-subtle">
                    Additional public projects kept outside the twelve curated index entries above.
                  </p>
                  <ul className="divide-y divide-line border-b border-line">
                    {EARLIER_WORK.map((proj) => (
                      <li
                        key={proj.id}
                        className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center sm:gap-4"
                      >
                        <div className="min-w-0">
                          <span className="font-sans text-[16px] font-semibold text-fg">
                            {proj.title}
                          </span>
                          <span className="ml-2 font-mono text-[12px] text-subtle">
                            {proj.shortCategory} · {proj.year}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                          {proj.codeUrl && (
                            <a
                              href={proj.codeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[44px] items-center gap-1 font-sans text-[14.5px] font-semibold text-[var(--court-art)] underline-offset-4 hover:underline"
                            >
                              <span>Source</span>
                              <ArrowUpRight size={13} aria-hidden="true" />
                            </a>
                          )}
                          {proj.liveUrl && (
                            <a
                              href={proj.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[44px] items-center gap-1 font-sans text-[14.5px] font-semibold text-[var(--court-art)] underline-offset-4 hover:underline"
                            >
                              <span>{proj.liveLabel ?? 'Live'}</span>
                              <ArrowUpRight size={13} aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
