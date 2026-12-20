import { useEffect, useState } from 'react';
import type { TaskId } from '../../data/courtCases';
import { getHighlightColor } from '../../data/courtCases';

interface RouteGeom {
  id: string;
  color: string;
  active: boolean;
  dimmed: boolean;
  leftD: string;
  leftDot: { x: number; y: number };
  rightD?: string;
  rightDot?: { x: number; y: number };
  endDot?: { x: number; y: number };
}

interface TracePathsProps {
  sceneRef: React.RefObject<HTMLDivElement | null>;
  task: TaskId;
  activeIds: string[];
  selectedSpanId: string | null;
  summarySelected: boolean;
  /** Bumped when case, task, selection, theme, or fonts change. */
  measureToken: string;
}

/** Smooth orthogonal drafting path with rounded corners. */
function elbowPath(points: Array<{ x: number; y: number }>, radius = 10): string {
  if (points.length < 2) return '';
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 1; i < points.length - 1; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const next = points[i + 1];
    const v1 = { x: curr.x - prev.x, y: curr.y - prev.y };
    const v2 = { x: next.x - curr.x, y: next.y - curr.y };
    const len1 = Math.hypot(v1.x, v1.y);
    const len2 = Math.hypot(v2.x, v2.y);
    if (len1 < 1 || len2 < 1) continue;
    const r = Math.min(radius, len1 / 2, len2 / 2);
    const p1 = { x: curr.x - (v1.x / len1) * r, y: curr.y - (v1.y / len1) * r };
    const p2 = { x: curr.x + (v2.x / len2) * r, y: curr.y + (v2.y / len2) * r };
    d += ` L ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)} ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

/** Anchor fractions inside the 720×460 courthouse silhouette (dome, portico, wings). */
function getEntryFractions(count: number, task: TaskId): Array<{ lx: number; rx: number; y: number }> {
  if (task === 'role' || count === 1) {
    return [{ lx: 0.34, rx: 0.66, y: 0.44 }];
  }
  if (task === 'statutes' || count === 2) {
    return [
      { lx: 0.31, rx: 0.69, y: 0.40 },
      { lx: 0.24, rx: 0.76, y: 0.59 },
    ];
  }
  return [
    { lx: 0.37, rx: 0.63, y: 0.28 },
    { lx: 0.30, rx: 0.70, y: 0.46 },
    { lx: 0.21, rx: 0.79, y: 0.64 },
  ];
}

export default function TracePaths({
  sceneRef,
  task,
  activeIds,
  selectedSpanId,
  summarySelected,
  measureToken,
}: TracePathsProps) {
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [routes, setRoutes] = useState<RouteGeom[]>([]);

  useEffect(() => {
    const compute = () => {
      const scene = sceneRef.current;
      if (!scene) return;
      const art = scene.querySelector('[data-court-art]') as HTMLElement | null;
      const quote = scene.querySelector('[data-court-quote]') as HTMLElement | null;
      if (!art) return;

      const sRect = scene.getBoundingClientRect();
      const aRect = art.getBoundingClientRect();
      const qRect = quote?.getBoundingClientRect() ?? null;
      if (sRect.width === 0 || aRect.width === 0) return;

      setSize({ w: sRect.width, h: sRect.height });

      const isDesktop = aRect.left - sRect.left > 80;
      const entries = getEntryFractions(activeIds.length, task);
      const next: RouteGeom[] = [];

      const singlePinEl =
        task === 'summary'
          ? (scene.querySelector('[data-pin-id="summary"]') as HTMLElement | null)
          : null;
      const singlePinRect = singlePinEl?.getBoundingClientRect() ?? null;
      const singlePin = singlePinRect
        ? {
            x: singlePinRect.left + singlePinRect.width / 2 - sRect.left,
            y: singlePinRect.top + singlePinRect.height / 2 - sRect.top,
          }
        : null;

      // Measure every active source highlight's vertical center and separate collisions softly.
      const rawYs = activeIds.map((id) => {
        const el = scene.querySelector(`[data-source-id="${id}"]`) as HTMLElement | null;
        if (!el) return 0;
        const rects = Array.from(el.getClientRects()).filter((r) => r.width > 1 && r.height > 1);
        const target = rects[0] ?? el.getBoundingClientRect();
        return target.top + target.height / 2 - sRect.top;
      });
      const adjYs = [...rawYs];
      for (let i = 1; i < adjYs.length; i++) {
        if (Math.abs(adjYs[i] - adjYs[i - 1]) < 14) {
          adjYs[i] = adjYs[i - 1] + 14;
        }
      }

      activeIds.forEach((id, idx) => {
        const srcEl = scene.querySelector(`[data-source-id="${id}"]`) as HTMLElement | null;
        if (!srcEl) return;

        const isSelected =
          task === 'summary' ? summarySelected : selectedSpanId !== null && selectedSpanId === id;
        const isDimmed =
          task === 'summary'
            ? false
            : selectedSpanId !== null && selectedSpanId !== id;

        const color = getHighlightColor(idx).stroke;
        const frac = entries[idx] ?? entries[entries.length - 1];
        const sy = adjYs[idx];

        if (isDesktop) {
          // Anchor start dot strictly outside the full excerpt column so lines never cross text.
          const artLeft = aRect.left - sRect.left;
          const quoteRight = qRect ? qRect.right - sRect.left : artLeft - 36;
          const startX = Math.min(artLeft - 24, quoteRight + 14);
          const targetLX = artLeft + aRect.width * frac.lx;
          const targetY = aRect.top - sRect.top + aRect.height * frac.y;
          const gapSpan = Math.max(20, targetLX - startX);
          const elbowX = startX + Math.min(gapSpan * 0.42, 42 + (2 - idx) * 14);

          const leftD = elbowPath([
            { x: startX, y: sy },
            { x: elbowX, y: sy },
            { x: elbowX, y: targetY },
            { x: targetLX, y: targetY },
          ]);

          const startRX = aRect.left - sRect.left + aRect.width * frac.rx;
          const pinEl = scene.querySelector(`[data-pin-id="${id}"]`) as HTMLElement | null;
          let rightD: string | undefined;
          let rightDot: { x: number; y: number } | undefined;
          let endDot: { x: number; y: number } | undefined;

          if (task === 'summary' && singlePin) {
            const mergeX = aRect.right - sRect.left + 14;
            rightD = elbowPath(
              [
                { x: startRX, y: targetY },
                { x: mergeX, y: targetY },
                { x: mergeX + (singlePin.x - mergeX) * 0.55, y: singlePin.y },
                { x: singlePin.x, y: singlePin.y },
              ],
              16,
            );
            rightDot = { x: startRX, y: targetY };
            if (idx === 0) endDot = singlePin;
          } else if (pinEl) {
            const pRect = pinEl.getBoundingClientRect();
            const px = pRect.left + pRect.width / 2 - sRect.left;
            const py = pRect.top + pRect.height / 2 - sRect.top;
            const midRX = Math.min(px - 16, aRect.right - sRect.left + 14 + idx * 8);
            rightD = elbowPath([
              { x: startRX, y: targetY },
              { x: midRX, y: targetY },
              { x: midRX, y: py },
              { x: px, y: py },
            ]);
            rightDot = { x: startRX, y: targetY };
            endDot = { x: px, y: py };
          }

          next.push({
            id,
            color,
            active: isSelected,
            dimmed: isDimmed,
            leftD,
            leftDot: { x: startX, y: sy },
            rightD,
            rightDot,
            endDot,
          });
        } else {
          // Phone / tablet: start dots strictly outside the quote column, routing down the right lane.
          const laneX = sRect.width - 7 - idx * 7;
          const quoteRight = qRect ? qRect.right - sRect.left : laneX - 24;
          const startX = Math.min(laneX - 10, quoteRight + 6);
          const landY = aRect.top - sRect.top + aRect.height * (0.30 + idx * 0.14);
          const landX = aRect.left - sRect.left + aRect.width * (0.72 + idx * 0.04);

          const leftD = elbowPath(
            [
              { x: startX, y: sy },
              { x: laneX, y: sy },
              { x: laneX, y: landY },
              { x: landX, y: landY },
            ],
            8,
          );

          next.push({
            id,
            color,
            active: isSelected,
            dimmed: isDimmed,
            leftD,
            leftDot: { x: startX, y: sy },
            endDot: { x: landX, y: landY },
          });
        }
      });

      setRoutes(next);
    };

    const raf = requestAnimationFrame(compute);
    const scene = sceneRef.current;
    const ro = scene ? new ResizeObserver(() => requestAnimationFrame(compute)) : null;
    if (scene && ro) ro.observe(scene);
    document.fonts?.ready.then(() => requestAnimationFrame(compute));
    window.addEventListener('resize', compute);

    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener('resize', compute);
    };
  }, [activeIds, measureToken, sceneRef, selectedSpanId, summarySelected, task]);

  if (size.w === 0 || size.h === 0 || routes.length === 0) return null;

  return (
    <svg
      aria-hidden="true"
      width={size.w}
      height={size.h}
      viewBox={`0 0 ${size.w} ${size.h}`}
      className="pointer-events-none absolute inset-0 z-10 overflow-visible"
    >
      {routes.map((r) => {
        const strokeColor = r.dimmed ? 'var(--color-border)' : r.color;
        const opacity = r.dimmed ? 0.35 : r.active ? 1 : 0.88;
        const strokeWidth = r.active ? 1.8 : 1.25;
        return (
          <g key={r.id} style={{ opacity, transition: 'opacity 180ms ease' }}>
            <path
              d={r.leftD}
              fill="none"
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx={r.leftDot.x} cy={r.leftDot.y} r={2.6} fill={strokeColor} />
            {r.rightD && (
              <path
                d={r.rightD}
                fill="none"
                stroke={strokeColor}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
            {r.rightDot && (
              <circle cx={r.rightDot.x} cy={r.rightDot.y} r={2.2} fill={strokeColor} />
            )}
            {r.endDot && (
              <g>
                <circle
                  cx={r.endDot.x}
                  cy={r.endDot.y}
                  r={5.5}
                  fill="var(--color-canvas)"
                  stroke={strokeColor}
                  strokeWidth={1.5}
                />
                <circle cx={r.endDot.x} cy={r.endDot.y} r={2.2} fill={strokeColor} />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}
