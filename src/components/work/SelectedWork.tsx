import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Minus, Plus } from 'lucide-react';
import {
  ANCHOR_TO_STORY,
  SELECTED_WORK,
} from '../../data/selectedWork';
import type { StoryId, WorkStory } from '../../data/selectedWork';
import {
  DEFAULT_ROLE,
  INDEX_COPY,
  INLINE_ANCHOR_IDS,
  parseRoleParam,
} from '../../data/projectIndex';
import type {
  IndexProjectId,
  ResolvedIndexItem,
  RoleValue,
} from '../../data/projectIndex';
import { SKILLS_COPY } from '../../data/skills';
import type { JumpFromSkillsDetail, RestoreSkillsDetail } from '../../data/skills';
import { PROFILE_COURSEWORK_COPY } from '../../data/profile';
import type { JumpFromAboutDetail, RestoreAboutDetail } from '../../data/profile';
import ComparisonTableFigure from './ComparisonTableFigure';
import OmittedConditionFigure from './OmittedConditionFigure';
import PairedCountsFigure from './PairedCountsFigure';
import ProjectIndex from './ProjectIndex';
import SpanAlignmentFigure, { AllowedContextDiagram } from './SpanAlignmentFigure';

interface IndexHistoryState {
  fromIndex?: boolean;
  fromSkills?: boolean;
  fromAbout?: boolean;
  returnRowId?: IndexProjectId;
  returnSkillId?: string;
  returnOpenSkillIds?: string[];
  returnLinkOffsetTop?: number;
  returnCourseCode?: string;
  returnMethodOpen?: boolean;
  targetProjectId?: IndexProjectId;
  returnScrollY?: number;
  returnOffsetTop?: number;
  role?: RoleValue;
  q?: string;
}

export type ReturnOrigin =
  | { kind: 'index'; rowId: IndexProjectId }
  | { kind: 'skills'; skillId: string; projectId: IndexProjectId }
  | { kind: 'about'; courseCode: string; projectId: IndexProjectId }
  | null;

function broadcastOrigin(fromSkills: boolean) {
  window.dispatchEvent(
    new CustomEvent<{ fromSkills: boolean }>('portfolio:origin-change', {
      detail: { fromSkills },
    }),
  );
}

function getSearchParams() {
  if (typeof window === 'undefined') return new URLSearchParams();
  return new URLSearchParams(window.location.search);
}

function buildUrl(role: RoleValue, query: string, hash: string): string {
  const params = new URLSearchParams(window.location.search);
  params.set('role', role);
  const trimmed = query.trim();
  if (trimmed) {
    params.set('q', query);
  } else {
    params.delete('q');
  }
  const qs = params.toString();
  return `${window.location.pathname}${qs ? `?${qs}` : ''}${hash}`;
}

function resolveHashInfo(rawHash: string) {
  const id = rawHash.replace(/^#/, '');
  if (id in ANCHOR_TO_STORY) {
    return { kind: 'story' as const, ...ANCHOR_TO_STORY[id] };
  }
  if (INLINE_ANCHOR_IDS.has(id)) {
    return { kind: 'inline' as const, id: id as IndexProjectId };
  }
  if (id === 'open-source') {
    return { kind: 'open-source' as const, id: 'open-source' };
  }
  if (id === 'skills') {
    return { kind: 'skills' as const, id: 'skills' };
  }
  if (id === 'about') {
    return { kind: 'about' as const, id: 'about' };
  }
  if (id === 'projects') {
    return { kind: 'projects' as const, id: 'projects' };
  }
  return null;
}

function getInitialOpenStories(): Record<StoryId, boolean> {
  if (typeof window === 'undefined') {
    return { legal: true, diffusion: false, grounding: false, scales: false };
  }
  const info = resolveHashInfo(window.location.hash);
  if (info?.kind === 'story') {
    return {
      legal: info.storyId === 'legal',
      diffusion: info.storyId === 'diffusion',
      grounding: info.storyId === 'grounding',
      scales: info.storyId === 'scales',
    };
  }
  return { legal: true, diffusion: false, grounding: false, scales: false };
}

function StoryFigure({ story }: { story: WorkStory }) {
  const { figure } = story;
  switch (figure.kind) {
    case 'span':
      return <SpanAlignmentFigure data={figure} />;
    case 'pairedCounts':
      return <PairedCountsFigure data={figure} />;
    case 'omittedCondition':
      return <OmittedConditionFigure data={figure} />;
    case 'comparisonTable':
      return <ComparisonTableFigure data={figure} />;
  }
}

export default function SelectedWork() {
  const [openStories, setOpenStories] = useState<Record<StoryId, boolean>>(getInitialOpenStories);
  const [openMethods, setOpenMethods] = useState<Record<StoryId, boolean>>({
    legal: false,
    diffusion: false,
    grounding: false,
    scales: false,
  });

  // Coordinated role/query state initialized from URL params (unknown roles fall back to Research / RA)
  const [role, setRole] = useState<RoleValue>(() => parseRoleParam(getSearchParams().get('role')));
  const [query, setQuery] = useState<string>(() => getSearchParams().get('q') ?? '');
  const [tempRevealId, setTempRevealId] = useState<IndexProjectId | null>(() => {
    if (typeof window === 'undefined') return null;
    const info = resolveHashInfo(window.location.hash);
    return info?.kind === 'inline' ? info.id : null;
  });
  const [expandedInlineId, setExpandedInlineId] = useState<IndexProjectId | null>(() => {
    if (typeof window === 'undefined') return null;
    const info = resolveHashInfo(window.location.hash);
    return info?.kind === 'inline' ? info.id : null;
  });
  const [returnOrigin, setReturnOrigin] = useState<ReturnOrigin>(() => {
    if (typeof window === 'undefined') return null;
    const st = window.history.state as IndexHistoryState | null;
    if (st?.fromAbout && st.returnCourseCode && st.targetProjectId) {
      return { kind: 'about', courseCode: st.returnCourseCode, projectId: st.targetProjectId };
    }
    if (st?.fromSkills && st.returnSkillId && st.targetProjectId) {
      return { kind: 'skills', skillId: st.returnSkillId, projectId: st.targetProjectId };
    }
    if (st?.fromIndex && st.returnRowId) {
      return { kind: 'index', rowId: st.returnRowId };
    }
    return null;
  });

  const [pendingFocus, setPendingFocus] = useState<{ id: string; instant: boolean } | null>(() => {
    if (typeof window === 'undefined') return null;
    const params = getSearchParams();
    const info = resolveHashInfo(window.location.hash);
    if (info?.kind === 'story') return { id: info.targetId, instant: true };
    if (info?.kind === 'inline') return { id: info.id, instant: true };
    if (info?.kind === 'open-source') return { id: 'open-source-title', instant: true };
    if (info?.kind === 'skills') return { id: 'skills-title', instant: true };
    if (info?.kind === 'about') return { id: 'about-title', instant: true };
    if (info?.kind === 'projects' && (params.has('role') || params.has('q'))) {
      return { id: 'explore-title', instant: true };
    }
    return null;
  });
  const [focusInlineId, setFocusInlineId] = useState<IndexProjectId | null>(null);
  const [focusRowId, setFocusRowId] = useState<IndexProjectId | null>(null);
  const [restoreTick, setRestoreTick] = useState(0);
  const initialDoneRef = useRef(false);
  const pendingRestoreScrollRef = useRef<{ rowId: IndexProjectId; offsetTop: number } | null>(null);

  const prefersReduced = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Scroll and focus once the target heading's parent panel has rendered open.
  useEffect(() => {
    if (!pendingFocus) return;
    const { id, instant } = pendingFocus;
    const raf = requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        if (INLINE_ANCHOR_IDS.has(id)) {
          el.scrollIntoView({
            behavior: instant || prefersReduced() ? 'auto' : 'smooth',
            block: 'start',
          });
          setFocusInlineId(id as IndexProjectId);
        } else {
          el.scrollIntoView({
            behavior: instant || prefersReduced() ? 'auto' : 'smooth',
            block: 'start',
          });
          el.focus({ preventScroll: true });
        }
      }
      initialDoneRef.current = true;
      setPendingFocus(null);
    });
    return () => cancelAnimationFrame(raf);
  }, [expandedInlineId, openStories, pendingFocus]);

  // Restore exact visual offset of originating index row after browser Back / Back to projects.
  useEffect(() => {
    const restore = pendingRestoreScrollRef.current;
    if (!restore) return;
    const raf = requestAnimationFrame(() => {
      const row = document.querySelector<HTMLElement>(`[data-index-row="${restore.rowId}"]`);
      if (row) {
        const rect = row.getBoundingClientRect();
        const delta = rect.top - restore.offsetTop;
        window.scrollTo({
          top: Math.max(0, window.scrollY + delta),
          behavior: 'auto',
        });
        setFocusRowId(restore.rowId);
      }
      pendingRestoreScrollRef.current = null;
    });
    return () => cancelAnimationFrame(raf);
  }, [query, restoreTick, role]);

  // Sync URL back/forward/hash changes without pushing new history entries.
  const applyLocationState = useCallback(() => {
    const params = getSearchParams();
    const nextRole = params.has('role') ? parseRoleParam(params.get('role')) : DEFAULT_ROLE;
    const nextQ = params.get('q') ?? '';
    const st = window.history.state as IndexHistoryState | null;
    const info = resolveHashInfo(window.location.hash);

    setRole(nextRole);
    setQuery(nextQ);

    if (st?.fromAbout && st.returnCourseCode && st.targetProjectId) {
      setReturnOrigin({
        kind: 'about',
        courseCode: st.returnCourseCode,
        projectId: st.targetProjectId,
      });
      broadcastOrigin(false);
    } else if (st?.fromSkills && st.returnSkillId && st.targetProjectId) {
      setReturnOrigin({
        kind: 'skills',
        skillId: st.returnSkillId,
        projectId: st.targetProjectId,
      });
      broadcastOrigin(st.targetProjectId === 'superdoc');
    } else if (st?.fromIndex && st.returnRowId) {
      setReturnOrigin({ kind: 'index', rowId: st.returnRowId });
      broadcastOrigin(false);
    } else {
      setReturnOrigin(null);
      broadcastOrigin(false);
    }

    if (info?.kind === 'story') {
      setTempRevealId(null);
      setOpenStories((prev) => ({ ...prev, [info.storyId]: true }));
      setPendingFocus({ id: info.targetId, instant: !initialDoneRef.current });
      return;
    }

    if (info?.kind === 'inline') {
      setTempRevealId(info.id);
      setExpandedInlineId(info.id);
      setPendingFocus({ id: info.id, instant: !initialDoneRef.current });
      return;
    }

    if (info?.kind === 'open-source') {
      setTempRevealId(null);
      setPendingFocus({ id: 'open-source-title', instant: !initialDoneRef.current });
      return;
    }

    setTempRevealId(null);

    // Restoring back to the originating Skills row (preserving open states, scroll, focus).
    if (
      st?.returnSkillId &&
      Array.isArray(st.returnOpenSkillIds) &&
      typeof st.returnLinkOffsetTop === 'number' &&
      !st.fromSkills
    ) {
      window.dispatchEvent(
        new CustomEvent<RestoreSkillsDetail>('portfolio:restore-skills', {
          detail: {
            skillId: st.returnSkillId,
            openSkillIds: st.returnOpenSkillIds,
            linkOffsetTop: st.returnLinkOffsetTop,
            scrollY: st.returnScrollY ?? 0,
          },
        }),
      );
      return;
    }

    // Restoring back to the originating About course link (course, Method note, scroll, focus).
    if (
      st?.returnCourseCode &&
      typeof st.returnLinkOffsetTop === 'number' &&
      !st.fromAbout
    ) {
      window.dispatchEvent(
        new CustomEvent<RestoreAboutDetail>('portfolio:restore-about', {
          detail: {
            courseCode: st.returnCourseCode,
            methodOpen: Boolean(st.returnMethodOpen),
            linkOffsetTop: st.returnLinkOffsetTop,
            scrollY: st.returnScrollY ?? 0,
          },
        }),
      );
      return;
    }

    if (st?.returnRowId && typeof st.returnOffsetTop === 'number') {
      pendingRestoreScrollRef.current = {
        rowId: st.returnRowId,
        offsetTop: st.returnOffsetTop,
      };
      setRestoreTick((t) => t + 1);
      return;
    }

    if (info?.kind === 'skills') {
      setPendingFocus({ id: 'skills-title', instant: !initialDoneRef.current });
      return;
    }

    if (info?.kind === 'about') {
      setPendingFocus({ id: 'about-title', instant: !initialDoneRef.current });
      return;
    }

    if (info?.kind === 'projects' && (params.has('role') || params.has('q'))) {
      setPendingFocus({ id: 'explore-title', instant: !initialDoneRef.current });
    }
  }, []);

  // Return action shared by story headings, inline rows, and #open-source.
  const handleBackToProjects = useCallback(() => {
    const st = window.history.state as IndexHistoryState | null;
    if (st?.fromAbout || st?.fromSkills || st?.fromIndex) {
      window.history.back();
      return;
    }
    // Cold-loaded direct inline visit: dismiss temporary reveal without clearing `q`.
    setTempRevealId(null);
    setExpandedInlineId(null);
    setReturnOrigin(null);
    broadcastOrigin(false);
    const params = new URLSearchParams(window.location.search);
    const nextHash = params.has('role') || params.has('q') ? '#projects' : '#explore';
    window.history.replaceState(
      { role, q: query },
      '',
      `${window.location.pathname}${window.location.search}${nextHash}`,
    );
    const exploreEl = document.getElementById('explore-title');
    if (exploreEl) {
      exploreEl.scrollIntoView({
        behavior: prefersReduced() ? 'auto' : 'smooth',
        block: 'start',
      });
      exploreEl.focus({ preventScroll: true });
    }
  }, [query, role]);

  // Jump from a Skills row project link using this single coordinator (no second hash listener).
  const handleJumpFromSkills = useCallback(
    (event: Event) => {
      const detail = (event as CustomEvent<JumpFromSkillsDetail>).detail;
      if (!detail) return;

      const prevState = (window.history.state as IndexHistoryState | null) ?? {};
      const sourceUrl = new URL(window.location.href);
      sourceUrl.hash = '#skills';
      window.history.replaceState(
        {
          ...prevState,
          role,
          q: query,
          fromAbout: false,
          fromSkills: false,
          returnCourseCode: undefined,
          returnMethodOpen: undefined,
          returnSkillId: detail.skillId,
          returnOpenSkillIds: detail.openSkillIds,
          returnLinkOffsetTop: detail.linkOffsetTop,
          returnScrollY: detail.scrollY,
        } satisfies IndexHistoryState,
        '',
        `${sourceUrl.pathname}${sourceUrl.search}${sourceUrl.hash}`,
      );

      // Push destination preserving current role, query, and unrelated parameters.
      const nextUrl = `${window.location.pathname}${window.location.search}${detail.anchor}`;
      window.history.pushState(
        {
          fromSkills: true,
          returnSkillId: detail.skillId,
          targetProjectId: detail.projectId,
          returnOpenSkillIds: detail.openSkillIds,
          returnLinkOffsetTop: detail.linkOffsetTop,
          returnScrollY: detail.scrollY,
          role,
          q: query,
        } satisfies IndexHistoryState,
        '',
        nextUrl,
      );

      setReturnOrigin({
        kind: 'skills',
        skillId: detail.skillId,
        projectId: detail.projectId,
      });
      broadcastOrigin(detail.projectId === 'superdoc');

      const info = resolveHashInfo(detail.anchor);
      if (info?.kind === 'story') {
        setTempRevealId(null);
        setOpenStories((prev) => ({ ...prev, [info.storyId]: true }));
        setPendingFocus({ id: info.targetId, instant: false });
      } else if (info?.kind === 'inline') {
        setTempRevealId(info.id);
        setExpandedInlineId(info.id);
        setPendingFocus({ id: info.id, instant: false });
      } else if (info?.kind === 'open-source') {
        setTempRevealId(null);
        setPendingFocus({ id: 'open-source-title', instant: false });
      }
    },
    [query, role],
  );

  // Jump from an About course link using this single coordinator (no second hash listener).
  const handleJumpFromAbout = useCallback(
    (event: Event) => {
      const detail = (event as CustomEvent<JumpFromAboutDetail>).detail;
      if (!detail) return;

      const prevState = (window.history.state as IndexHistoryState | null) ?? {};
      const sourceUrl = new URL(window.location.href);
      sourceUrl.hash = '#about';
      window.history.replaceState(
        {
          ...prevState,
          role,
          q: query,
          fromAbout: false,
          fromSkills: false,
          returnSkillId: undefined,
          returnOpenSkillIds: undefined,
          returnCourseCode: detail.courseCode,
          returnMethodOpen: detail.methodOpen,
          returnLinkOffsetTop: detail.linkOffsetTop,
          returnScrollY: detail.scrollY,
        } satisfies IndexHistoryState,
        '',
        `${sourceUrl.pathname}${sourceUrl.search}${sourceUrl.hash}`,
      );

      // Push destination preserving current role, query, and unrelated parameters.
      const nextUrl = `${window.location.pathname}${window.location.search}${detail.anchor}`;
      window.history.pushState(
        {
          fromAbout: true,
          fromSkills: false,
          returnCourseCode: detail.courseCode,
          returnMethodOpen: detail.methodOpen,
          targetProjectId: detail.projectId,
          returnLinkOffsetTop: detail.linkOffsetTop,
          returnScrollY: detail.scrollY,
          role,
          q: query,
        } satisfies IndexHistoryState,
        '',
        nextUrl,
      );

      setReturnOrigin({
        kind: 'about',
        courseCode: detail.courseCode,
        projectId: detail.projectId,
      });
      broadcastOrigin(false);

      const info = resolveHashInfo(detail.anchor);
      if (info?.kind === 'story') {
        setTempRevealId(null);
        setOpenStories((prev) => ({ ...prev, [info.storyId]: true }));
        setPendingFocus({ id: info.targetId, instant: false });
      } else if (info?.kind === 'inline') {
        setTempRevealId(info.id);
        setExpandedInlineId(info.id);
        setPendingFocus({ id: info.id, instant: false });
      } else if (info?.kind === 'open-source') {
        setTempRevealId(null);
        setPendingFocus({ id: 'open-source-title', instant: false });
      }
    },
    [query, role],
  );

  useEffect(() => {
    window.addEventListener('popstate', applyLocationState);
    window.addEventListener('hashchange', applyLocationState);
    window.addEventListener('portfolio:back-to-projects', handleBackToProjects);
    window.addEventListener('portfolio:jump-from-skills', handleJumpFromSkills);
    window.addEventListener('portfolio:jump-from-about', handleJumpFromAbout);
    return () => {
      window.removeEventListener('popstate', applyLocationState);
      window.removeEventListener('hashchange', applyLocationState);
      window.removeEventListener('portfolio:back-to-projects', handleBackToProjects);
      window.removeEventListener('portfolio:jump-from-skills', handleJumpFromSkills);
      window.removeEventListener('portfolio:jump-from-about', handleJumpFromAbout);
    };
  }, [applyLocationState, handleBackToProjects, handleJumpFromAbout, handleJumpFromSkills]);

  // Role selection pushes one history entry, preserves unrelated params and query
  // (except activating All projects, which clears search and sets role=all).
  const handleRoleChange = useCallback(
    (nextRole: RoleValue) => {
      const nextQ = nextRole === 'all' ? '' : query;
      setRole(nextRole);
      setQuery(nextQ);
      setTempRevealId(null);
      setReturnOrigin(null);
      broadcastOrigin(false);
      const url = buildUrl(nextRole, nextQ, '#projects');
      window.history.pushState({ role: nextRole, q: nextQ }, '', url);
    },
    [query],
  );

  // Search updates `q` on the current history entry without interrupting typing.
  const handleQueryChange = useCallback(
    (nextQuery: string) => {
      setQuery(nextQuery);
      setTempRevealId(null);
      const url = buildUrl(role, nextQuery, window.location.hash || '#projects');
      window.history.replaceState(
        { ...(window.history.state as IndexHistoryState | null), role, q: nextQuery },
        '',
        url,
      );
    },
    [role],
  );

  // Clear search keeps the active role and removes `q`.
  const handleClearSearch = useCallback(() => {
    setQuery('');
    setTempRevealId(null);
    const url = buildUrl(role, '', window.location.hash || '#projects');
    window.history.replaceState(
      { ...(window.history.state as IndexHistoryState | null), role, q: '' },
      '',
      url,
    );
  }, [role]);

  const handleToggleInline = useCallback((id: IndexProjectId) => {
    setExpandedInlineId((prev) => (prev === id ? null : id));
  }, []);

  // Jump from Index -> Story or #open-source while saving exact return position in history state.
  const handleJumpToAnchor = useCallback(
    (item: ResolvedIndexItem, rowEl: HTMLElement | null) => {
      const offsetTop = rowEl ? rowEl.getBoundingClientRect().top : 120;
      const scrollY = window.scrollY;

      // Save return metadata on the CURRENT index history entry and normalize stale hash without scrolling.
      const prevState = (window.history.state as IndexHistoryState | null) ?? {};
      const sourceUrl = new URL(window.location.href);
      sourceUrl.hash = '#projects';
      window.history.replaceState(
        {
          ...prevState,
          role,
          q: query,
          returnRowId: item.id,
          returnOffsetTop: offsetTop,
          returnScrollY: scrollY,
        },
        '',
        `${sourceUrl.pathname}${sourceUrl.search}${sourceUrl.hash}`,
      );

      // Push destination entry preserving unrelated params, role, and query.
      const nextUrl = buildUrl(role, query, item.anchor);
      window.history.pushState(
        {
          fromIndex: true,
          returnRowId: item.id,
          returnOffsetTop: offsetTop,
          returnScrollY: scrollY,
          role,
          q: query,
        } satisfies IndexHistoryState,
        '',
        nextUrl,
      );

      setReturnOrigin({ kind: 'index', rowId: item.id });
      broadcastOrigin(false);
      const info = resolveHashInfo(item.anchor);
      if (info?.kind === 'story') {
        setOpenStories((prev) => ({ ...prev, [info.storyId]: true }));
        setPendingFocus({ id: info.targetId, instant: false });
      } else if (info?.kind === 'open-source') {
        setPendingFocus({ id: 'open-source-title', instant: false });
      }
    },
    [query, role],
  );

  const handleFocusHandled = useCallback(() => {
    setFocusInlineId(null);
    setFocusRowId(null);
  }, []);

  const toggleStory = (storyId: StoryId) => {
    setOpenStories((prev) => ({ ...prev, [storyId]: !prev[storyId] }));
  };

  const toggleMethods = (storyId: StoryId) => {
    setOpenMethods((prev) => ({ ...prev, [storyId]: !prev[storyId] }));
  };

  return (
    <>
      <section
        id="projects"
        aria-labelledby="projects-title"
        className="border-t border-line bg-canvas py-14 sm:py-20"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[68px]">
          {/* Section header matching Hero margins and drafting aesthetic */}
          <div className="flex flex-col justify-between gap-2 pb-5 sm:flex-row sm:items-end sm:pb-6">
            <h2
              id="projects-title"
              className="font-display text-[clamp(2.15rem,4vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.035em] text-fg"
            >
              {SELECTED_WORK.heading}
              <span className="text-[var(--court-axis)]" aria-hidden="true">
                .
              </span>
            </h2>
            <p className="font-mono text-[12px] uppercase tracking-[0.09em] text-[var(--court-art)]">
              Research / Machine learning
            </p>
          </div>

          {/* Four numbered story rows separated by fine horizontal rules */}
          <div className="border-t border-[var(--court-art)] border-b border-b-line">
            {SELECTED_WORK.stories.map((story, idx) => {
              const isOpen = openStories[story.id];
              const isMethodsOpen = openMethods[story.id];
              const numLabel = String(idx + 1).padStart(2, '0');
              const isSingleProject = story.projectIds.length === 1;
              const panelId = `story-panel-${story.id}`;
              const methodsId = `story-methods-${story.id}`;
              const showBackFromAbout =
                returnOrigin?.kind === 'about' &&
                story.projectIds.includes(
                  returnOrigin.projectId as (typeof story.projectIds)[number],
                );
              const showBackFromSkills =
                returnOrigin?.kind === 'skills' &&
                story.projectIds.includes(
                  returnOrigin.projectId as (typeof story.projectIds)[number],
                );
              const showBackFromIndex =
                returnOrigin?.kind === 'index' &&
                story.projectIds.includes(
                  returnOrigin.rowId as (typeof story.projectIds)[number],
                );
              const showBackOnStory = showBackFromAbout || showBackFromSkills || showBackFromIndex;

              const methodsProofs = story.projectIds.flatMap((pid) => {
                const proj = SELECTED_WORK.projects[pid];
                return proj.proofKeys
                  .map((key) => {
                    const entry = SELECTED_WORK.evidence[key];
                    return entry ? { key, projectTitle: proj.title, ...entry } : null;
                  })
                  .filter((e): e is NonNullable<typeof e> => e !== null);
              });

              const methodsProjectLabel =
                story.methods.projectId && SELECTED_WORK.projects[story.methods.projectId]
                  ? SELECTED_WORK.projects[story.methods.projectId].title
                  : null;

              return (
                <article
                  key={story.id}
                  className={
                    idx === 0
                      ? ''
                      : isOpen
                        ? 'border-t border-[var(--court-art)]'
                        : 'border-t border-line'
                  }
                >
                  {/* Row heading: single native button with expanded state and panel relationship */}
                  <h3
                    id={isSingleProject ? story.id : undefined}
                    tabIndex={isSingleProject ? -1 : undefined}
                    className="m-0 scroll-mt-20 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--court-art)]"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleStory(story.id)}
                      className="group grid w-full min-h-[44px] grid-cols-[2rem_minmax(0,1fr)_auto] items-start gap-x-3 gap-y-2 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--court-art)] lg:grid-cols-[2.75rem_minmax(0,1fr)_minmax(0,1fr)_auto] lg:items-center lg:gap-x-6 lg:py-6"
                    >
                      <span className="pt-1 font-mono text-[13px] font-medium tabular-nums text-[var(--court-art)] lg:pt-0">
                        {numLabel}
                      </span>

                      <span
                        className={`font-display text-[20px] font-bold leading-[1.2] tracking-[-0.025em] transition-colors sm:text-[22px] lg:text-[25px] ${
                          isOpen
                            ? 'text-[var(--court-art)]'
                            : 'text-fg group-hover:text-[var(--court-art)]'
                        }`}
                      >
                        {story.title}
                      </span>

                      <span className="col-start-2 col-end-4 font-sans text-[16px] leading-[1.45] text-muted lg:col-start-3 lg:col-end-4">
                        {story.teaser}
                      </span>

                      <span
                        aria-hidden="true"
                        className="col-start-3 row-start-1 flex h-8 w-8 shrink-0 items-center justify-end text-fg lg:col-start-4"
                      >
                        {isOpen ? (
                          <Minus size={18} className="text-[var(--court-art)]" />
                        ) : (
                          <Plus
                            size={18}
                            className="transition-colors group-hover:text-[var(--court-art)]"
                          />
                        )}
                      </span>
                    </button>
                  </h3>

                  {/* Lightweight hidden wrapper always stays in DOM so aria-controls always resolves */}
                  <div id={panelId} hidden={!isOpen}>
                    {isOpen && (
                      <div className="pb-6 lg:pb-8 lg:pl-[calc(2.75rem+1.5rem)]">
                        {showBackOnStory && (
                          <div className="mb-3">
                            <button
                              type="button"
                              onClick={handleBackToProjects}
                              className="inline-flex min-h-[44px] items-center gap-1.5 font-sans text-[14.5px] font-semibold text-[var(--court-art)] underline-offset-4 hover:underline"
                            >
                              <ArrowLeft size={14} aria-hidden="true" />
                              <span>
                                {showBackFromAbout
                                  ? PROFILE_COURSEWORK_COPY.returnLabel
                                  : showBackFromSkills
                                    ? SKILLS_COPY.returnLabel
                                    : INDEX_COPY.return}
                              </span>
                            </button>
                          </div>
                        )}

                        <div className="grid grid-cols-1 gap-8 pt-2 lg:grid-cols-2 lg:items-start lg:gap-0 lg:pt-3">
                          {/* LEFT: Project prose & first evidence link */}
                          <div className="space-y-6 lg:pr-10">
                            {story.projectIds.map((pid) => {
                              const project = SELECTED_WORK.projects[pid];
                              const firstProofKey = project.proofKeys[0];
                              const firstProof = firstProofKey
                                ? SELECTED_WORK.evidence[firstProofKey]
                                : null;
                              const anchorId = project.anchor.replace(/^#/, '');

                              return (
                                <div key={pid} className="space-y-3">
                                  {!isSingleProject && (
                                    <h4
                                      id={anchorId}
                                      tabIndex={-1}
                                      className="scroll-mt-20 font-display text-[17px] font-bold leading-snug tracking-[-0.015em] text-[var(--court-art)] focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--court-art)] sm:text-[18px]"
                                    >
                                      {project.title}
                                    </h4>
                                  )}

                                  {project.paragraphs.map((para, pIdx) => (
                                    <p
                                      key={pIdx}
                                      className="max-w-[58ch] font-sans text-[16px] leading-[1.65] text-fg/92"
                                    >
                                      {para}
                                    </p>
                                  ))}

                                  {firstProof && (
                                    <div className="pt-1">
                                      <a
                                        href={firstProof.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex min-h-[44px] items-center gap-1.5 font-sans text-[15px] font-semibold text-[var(--court-art)] underline-offset-4 transition-opacity hover:underline hover:opacity-85 sm:text-[16px]"
                                      >
                                        <span>{firstProof.label}</span>
                                        <ArrowUpRight size={15} aria-hidden="true" />
                                      </a>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          {/* RIGHT: Interactive / semantic evidence figure */}
                          <div className="border-t border-line pt-7 lg:border-t-0 lg:border-l lg:border-line lg:pt-0 lg:pl-10">
                            <StoryFigure story={story} />
                          </div>
                        </div>

                        {/* Methods and evidence disclosure (hidden wrapper keeps aria-controls valid) */}
                        <div className="mt-8 border-t border-line pt-2">
                          <button
                            type="button"
                            aria-expanded={isMethodsOpen}
                            aria-controls={methodsId}
                            onClick={() => toggleMethods(story.id)}
                            className="inline-flex min-h-[44px] items-center gap-2 font-sans text-[15px] font-semibold text-fg transition-colors hover:text-[var(--court-art)] sm:text-[16px]"
                          >
                            {isMethodsOpen ? (
                              <Minus
                                size={16}
                                aria-hidden="true"
                                className="text-[var(--court-art)]"
                              />
                            ) : (
                              <Plus size={16} aria-hidden="true" />
                            )}
                            <span>{SELECTED_WORK.methodsLabel}</span>
                          </button>

                          <div id={methodsId} hidden={!isMethodsOpen}>
                            {isMethodsOpen && (
                              <div className="space-y-5 pb-2 pt-3">
                                <p className="max-w-[68ch] font-sans text-[16px] leading-[1.6] text-muted">
                                  {story.methods.note}
                                </p>

                                {story.methods.context && (
                                  <AllowedContextDiagram data={story.methods.context} />
                                )}

                                {story.methods.control && (
                                  <div className="flex flex-wrap items-baseline justify-between gap-3 rounded-md border border-line bg-surface/50 px-4 py-3.5">
                                    <span className="font-sans text-[15px] font-medium text-fg sm:text-[16px]">
                                      {story.methods.control.label}
                                    </span>
                                    <span className="font-mono text-[15px] font-semibold tabular-nums text-[var(--court-art)]">
                                      {story.methods.control.passed} /{' '}
                                      {story.methods.control.evaluated}
                                    </span>
                                  </div>
                                )}

                                {story.methods.credit && (
                                  <p className="max-w-[68ch] font-sans text-[15px] leading-[1.6] text-fg sm:text-[16px]">
                                    {story.methods.credit}
                                  </p>
                                )}

                                {methodsProofs.length > 0 && (
                                  <div className="space-y-2.5 pt-1">
                                    {methodsProjectLabel && (
                                      <p className="font-mono text-[12px] uppercase tracking-[0.09em] text-subtle">
                                        Evidence for {methodsProjectLabel}
                                      </p>
                                    )}
                                    <ul className="divide-y divide-line border-t border-b border-line">
                                      {methodsProofs.map((proof) => (
                                        <li
                                          key={proof.key}
                                          className="grid grid-cols-1 gap-1.5 py-2.5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                                        >
                                          <div className="sm:col-span-5 lg:col-span-4">
                                            <a
                                              href={proof.url}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              className="inline-flex min-h-[44px] items-center gap-1.5 font-sans text-[15px] font-semibold text-[var(--court-art)] underline-offset-4 transition-opacity hover:underline hover:opacity-85"
                                            >
                                              <span>{proof.label}</span>
                                              <ArrowUpRight size={14} aria-hidden="true" />
                                            </a>
                                          </div>
                                          <p className="font-sans text-[14.5px] leading-[1.5] text-muted sm:col-span-7 sm:text-[15px] lg:col-span-8">
                                            {proof.locator}
                                          </p>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Searchable role-based project index directly after the four Phase 4A stories */}
      <ProjectIndex
        role={role}
        query={query}
        tempRevealId={tempRevealId}
        expandedInlineId={expandedInlineId}
        focusInlineId={focusInlineId}
        focusRowId={focusRowId}
        returnOrigin={returnOrigin}
        onBackToReturn={handleBackToProjects}
        onFocusHandled={handleFocusHandled}
        onRoleChange={handleRoleChange}
        onQueryChange={handleQueryChange}
        onClearSearch={handleClearSearch}
        onToggleInline={handleToggleInline}
        onJumpToAnchor={handleJumpToAnchor}
      />
    </>
  );
}
