import { useLayoutEffect, useState } from 'react';
import type { IndexProjectId } from '../../data/projectIndex';

interface RoleConnectorProps {
  rootEl: HTMLDivElement | null;
  activeRole: string;
  priorityIds: IndexProjectId[];
  expandedId: IndexProjectId | null;
  layoutKey: string;
}

interface Geometry {
  width: number;
  height: number;
  startX: number;
  startY: number;
  railX: number;
  railTopY: number;
  railBottomY: number;
  dots: Array<{ id: IndexProjectId; y: number; active: boolean }>;
}

/**
 * Decorative drafting path connecting the active desktop role underline to the left edge
 * of its priority rows, stopping cleanly before "More projects".
 * Completely hidden from assistive technology and keyboard order.
 */
export default function RoleConnector({
  rootEl,
  activeRole,
  priorityIds,
  expandedId,
  layoutKey,
}: RoleConnectorProps) {
  const [geom, setGeom] = useState<Geometry | null>(null);

  useLayoutEffect(() => {
    const root = rootEl;
    if (!root || priorityIds.length === 0) {
      return;
    }

    const measure = () => {
      const rootRect = root.getBoundingClientRect();
      const tabEl = root.querySelector<HTMLElement>(`[data-role-tab="${activeRole}"]`);
      const priorityBlock = root.querySelector<HTMLElement>('[data-priority-group]');
      if (!tabEl || !priorityBlock || rootRect.width === 0) {
        setGeom(null);
        return;
      }

      const tabRect = tabEl.getBoundingClientRect();
      const blockRect = priorityBlock.getBoundingClientRect();

      const startX = tabRect.left + tabRect.width / 2 - rootRect.left;
      const startY = tabRect.bottom - rootRect.top;
      const railX = 0.75; // flush along left edge of priority block
      const railTopY = startY + 12;
      const railBottomY = blockRect.bottom - rootRect.top;

      const dots: Array<{ id: IndexProjectId; y: number; active: boolean }> = [];
      for (const id of priorityIds) {
        const anchorEl = root.querySelector<HTMLElement>(`[data-row-dot-anchor="${id}"]`);
        if (!anchorEl) continue;
        const aRect = anchorEl.getBoundingClientRect();
        dots.push({
          id,
          y: aRect.top + aRect.height / 2 - rootRect.top,
          active: expandedId === id,
        });
      }

      setGeom({
        width: rootRect.width,
        height: Math.max(railBottomY + 4, startY + 24),
        startX,
        startY,
        railX,
        railTopY,
        railBottomY,
        dots,
      });
    };

    measure();
    const raf = requestAnimationFrame(measure);
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) measure();
    });
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    window.addEventListener('resize', measure);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [activeRole, expandedId, layoutKey, priorityIds, rootEl]);

  if (!geom || priorityIds.length === 0) return null;

  const r = 8;
  const bendY = geom.railTopY;
  // Crisp right-angle elbow with subtle drafting corner radius
  const dirLeft = geom.startX > geom.railX + r * 2;
  const d = dirLeft
    ? `M ${geom.startX} ${geom.startY} L ${geom.startX} ${bendY - r} Q ${geom.startX} ${bendY} ${geom.startX - r} ${bendY} L ${geom.railX + r} ${bendY} Q ${geom.railX} ${bendY} ${geom.railX} ${bendY + r} L ${geom.railX} ${geom.railBottomY} L ${geom.railX + 12} ${geom.railBottomY}`
    : `M ${geom.startX} ${geom.startY} L ${geom.startX} ${geom.railBottomY} L ${geom.startX + 12} ${geom.railBottomY}`;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={geom.width}
      height={geom.height}
      viewBox={`0 0 ${geom.width} ${geom.height}`}
      className="pointer-events-none absolute top-0 left-0 z-10 hidden overflow-visible lg:block"
    >
      <path
        d={d}
        fill="none"
        stroke="var(--court-art)"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Active tab start node */}
      <circle
        cx={geom.startX}
        cy={geom.startY}
        r="3"
        fill="var(--court-axis)"
      />
      {/* Priority row dots */}
      {geom.dots.map((dot) => (
        <circle
          key={dot.id}
          cx={dirLeft ? geom.railX : geom.startX}
          cy={dot.y}
          r={dot.active ? 4 : 3}
          fill={dot.active ? 'var(--court-axis)' : 'var(--color-canvas)'}
          stroke={dot.active ? 'var(--court-axis)' : 'var(--court-art)'}
          strokeWidth="1.5"
        />
      ))}
    </svg>
  );
}
