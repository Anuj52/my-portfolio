import { useEffect, useImperativeHandle, useRef, useState, forwardRef } from 'react';
import guidesUrl from '../../assets/court/court-guides.png';
import inkUrl from '../../assets/court/court-ink.png';
import grainUrl from '../../assets/court/court-grain.png';
import typeMaskUrl from '../../assets/court/court-type-mask.svg';
import type { ThemeMode } from '../../App';

export const COURT_W = 720;
export const COURT_H = 460;

export interface CourthouseArtHandle {
  getCompositeCanvas: () => HTMLCanvasElement | null;
}

interface CourthouseArtProps {
  /** Artwork percentage (10..90) where the vertical scanner sits. */
  artPct: number;
  /** Decorative repeating text rendered inside the type stencil (full excerpt or pinned phrase). */
  stencilText: string;
  /** True when user has pinned a single phrase (renders tighter emphasis). */
  isPinned: boolean;
  /** Current theme mode for canvas tinting. */
  theme: ThemeMode;
  /** Called during horizontal drag on the artwork with normalized track value 0..1. */
  onDragTrack: (trackT: number, phase: 'move' | 'end' | 'cancel') => void;
  /** Callback invoked after the type canvas redraws (for magnifier sync). */
  onTextureUpdate?: () => void;
}

const maskLayerStyle = (url: string, color: string): React.CSSProperties => ({
  backgroundColor: color,
  WebkitMaskImage: `url(${url})`,
  maskImage: `url(${url})`,
  WebkitMaskSize: '100% 100%',
  maskSize: '100% 100%',
  WebkitMaskRepeat: 'no-repeat',
  maskRepeat: 'no-repeat',
  maskMode: 'alpha',
});

const CourthouseArt = forwardRef<CourthouseArtHandle, CourthouseArtProps>(function CourthouseArt(
  { artPct, stencilText, isPinned, theme, onDragTrack, onTextureUpdate },
  ref,
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const typeCanvasRef = useRef<HTMLCanvasElement>(null);
  const maskImgRef = useRef<HTMLImageElement | null>(null);
  const inkImgRef = useRef<HTMLImageElement | null>(null);
  const grainImgRef = useRef<HTMLImageElement | null>(null);
  const guidesImgRef = useRef<HTMLImageElement | null>(null);
  const compositeRef = useRef<HTMLCanvasElement | null>(null);
  const guidesLayerRef = useRef<HTMLCanvasElement | null>(null);
  const inkLayerRef = useRef<HTMLCanvasElement | null>(null);
  const grainLayerRef = useRef<HTMLCanvasElement | null>(null);
  const hiResTextRef = useRef<HTMLCanvasElement | null>(null);
  const tintedKeyRef = useRef<string>('');
  const hiResTextKeyRef = useRef<string>('');
  const onTextureUpdateRef = useRef(onTextureUpdate);

  const [assetsReady, setAssetsReady] = useState(0);
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [containerWidth, setContainerWidth] = useState(COURT_W);

  const pointerRef = useRef<{
    id: number;
    startX: number;
    startY: number;
    dragging: boolean;
  } | null>(null);

  useEffect(() => {
    onTextureUpdateRef.current = onTextureUpdate;
  }, [onTextureUpdate]);

  // Release cached offscreen magnifier surfaces when the component unmounts.
  useEffect(() => {
    return () => {
      const refs = [compositeRef, guidesLayerRef, inkLayerRef, grainLayerRef, hiResTextRef];
      for (const r of refs) {
        if (r.current) {
          r.current.width = 0;
          r.current.height = 0;
          r.current = null;
        }
      }
      tintedKeyRef.current = '';
      hiResTextKeyRef.current = '';
    };
  }, []);

  useImperativeHandle(ref, () => ({
    getCompositeCanvas: () => {
      // Build an on-demand 3x snapshot for the MagnifierPopover by reusing cached offscreen layers.
      const s = 3;
      const W = COURT_W * s;
      const H = COURT_H * s;
      const ensureCanvas = (slot: React.MutableRefObject<HTMLCanvasElement | null>) => {
        const c = slot.current ?? document.createElement('canvas');
        slot.current = c;
        if (c.width !== W || c.height !== H) {
          c.width = W;
          c.height = H;
        }
        return c;
      };

      const out = ensureCanvas(compositeRef);
      const ctx = out.getContext('2d');
      if (!ctx) return null;

      const isBlue = theme === 'warm-ink';
      const bg = isBlue ? '#081D49' : '#F9F9F5';
      const artColor = isBlue ? '#C0E3FF' : '#163EA5';
      const axisColor = isBlue ? '#FF9957' : '#F45022';

      // Rebuild tinted architectural layers only when theme or loaded image state changes.
      const tintedKey = `${theme}:${assetsReady}`;
      if (tintedKeyRef.current !== tintedKey) {
        const buildTinted = (
          slot: React.MutableRefObject<HTMLCanvasElement | null>,
          img: HTMLImageElement | null,
        ) => {
          if (!img || !img.complete || img.naturalWidth === 0) return;
          const layer = ensureCanvas(slot);
          const lctx = layer.getContext('2d');
          if (!lctx) return;
          lctx.globalCompositeOperation = 'source-over';
          lctx.clearRect(0, 0, W, H);
          lctx.drawImage(img, 0, 0, W, H);
          lctx.globalCompositeOperation = 'source-in';
          lctx.fillStyle = artColor;
          lctx.fillRect(0, 0, W, H);
          lctx.globalCompositeOperation = 'source-over';
        };

        buildTinted(guidesLayerRef, guidesImgRef.current);
        buildTinted(inkLayerRef, inkImgRef.current);
        buildTinted(grainLayerRef, grainImgRef.current);
        tintedKeyRef.current = tintedKey;
      }

      // Rebuild the 3x clipped vector text layer only when its actual inputs change.
      const maskImg = maskImgRef.current;
      const maskReady = Boolean(maskImg && maskImg.complete && maskImg.naturalWidth > 0);
      const textKey = `${theme}:${maskReady ? 1 : 0}:${fontsLoaded ? 1 : 0}:${isPinned ? 1 : 0}:${stencilText}`;
      if (maskReady && maskImg && hiResTextKeyRef.current !== textKey) {
        const tcan = ensureCanvas(hiResTextRef);
        const tctx = tcan.getContext('2d');
        if (tctx) {
          tctx.globalCompositeOperation = 'source-over';
          tctx.clearRect(0, 0, W, H);
          tctx.font = `500 ${(isPinned ? 10.6 : 10.8) * s}px "DM Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;
          tctx.textBaseline = 'top';
          tctx.fillStyle = artColor;
          tctx.globalAlpha = isPinned ? 0.96 : 0.9;
          const cleanUnit = stencilText.replace(/\s+/g, ' ').trim();
          const separator = isPinned ? '  /  ' : '   ·   ';
          const stream = (cleanUnit + separator).repeat(24);
          let y = 52 * s;
          let row = 0;
          while (y < 424 * s) {
            const charOffset = (row * 17) % (cleanUnit.length + separator.length);
            const lineStr = stream.slice(charOffset) + stream.slice(0, charOffset);
            tctx.fillText(lineStr, 12 * s, y);
            y += (isPinned ? 12.2 : 12.6) * s;
            row += 1;
          }
          tctx.globalCompositeOperation = 'destination-in';
          tctx.globalAlpha = 1;
          tctx.drawImage(maskImg, 0, 0, W, H);
          tctx.globalCompositeOperation = 'source-over';
          hiResTextKeyRef.current = textKey;
        }
      }

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      if (guidesLayerRef.current && guidesImgRef.current?.naturalWidth) {
        ctx.save();
        ctx.globalAlpha = isBlue ? 0.34 : 0.42;
        ctx.drawImage(guidesLayerRef.current, 0, 0);
        ctx.restore();
      }

      const wipeX = (artPct / 100) * W;

      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, wipeX, H);
      ctx.clip();
      if (inkLayerRef.current && inkImgRef.current?.naturalWidth) {
        ctx.drawImage(inkLayerRef.current, 0, 0);
      }
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.rect(wipeX, 0, W - wipeX, H);
      ctx.clip();
      if (grainLayerRef.current && grainImgRef.current?.naturalWidth) {
        ctx.save();
        ctx.globalAlpha = 0.72;
        ctx.drawImage(grainLayerRef.current, 0, 0);
        ctx.restore();
      }
      if (maskReady && hiResTextRef.current) {
        ctx.drawImage(hiResTextRef.current, 0, 0);
      } else if (typeCanvasRef.current) {
        ctx.drawImage(typeCanvasRef.current, 0, 0, W, H);
      }
      ctx.restore();

      ctx.strokeStyle = axisColor;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(wipeX, 0);
      ctx.lineTo(wipeX, H);
      ctx.stroke();

      return out;
    },
  }), [artPct, assetsReady, fontsLoaded, isPinned, stencilText, theme]);

  // Track fonts readiness so canvas text renders in DM Mono rather than fallback.
  useEffect(() => {
    let active = true;
    document.fonts?.ready.then(() => {
      if (active) setFontsLoaded(true);
    });
    return () => {
      active = false;
    };
  }, []);

  // Preload static PNGs + SVG stencil once and handle failures gracefully.
  useEffect(() => {
    let cancelled = false;
    const entries: Array<[React.MutableRefObject<HTMLImageElement | null>, string]> = [
      [guidesImgRef, guidesUrl],
      [inkImgRef, inkUrl],
      [grainImgRef, grainUrl],
      [maskImgRef, typeMaskUrl],
    ];
    let loaded = 0;

    entries.forEach(([target, src]) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (cancelled) return;
        target.current = img;
        loaded += 1;
        setAssetsReady(loaded);
      };
      img.onerror = () => {
        if (cancelled) return;
        setLoadFailed(true);
      };
      img.src = src;
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Observe container resize so type texture rebuilds crisply when scale changes.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width;
      if (w && Math.abs(w - containerWidth) > 12) {
        setContainerWidth(w);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [containerWidth]);

  // Draw the decorative DM Mono type texture clipped cleanly to court-type-mask.svg alpha.
  useEffect(() => {
    const canvas = typeCanvasRef.current;
    const maskImg = maskImgRef.current;
    if (!canvas || !maskImg || !maskImg.complete || maskImg.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const scale = Math.max(1.2, Math.min(2, (containerWidth / COURT_W) * dpr));
    const W = Math.round(COURT_W * scale);
    const H = Math.round(COURT_H * scale);
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, W, H);
    ctx.save();

    const isBlue = theme === 'warm-ink';
    const textColor = isBlue ? '#C0E3FF' : '#163EA5';
    const fontSize = (isPinned ? 10.6 : 10.8) * scale;
    const lineHeight = (isPinned ? 12.2 : 12.6) * scale;
    ctx.font = `500 ${fontSize}px "DM Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;
    ctx.textBaseline = 'top';
    ctx.fillStyle = textColor;
    ctx.globalAlpha = isPinned ? 0.94 : 0.86;

    const cleanUnit = stencilText.replace(/\s+/g, ' ').trim();
    const separator = isPinned ? '  /  ' : '   ·   ';
    const stream = (cleanUnit + separator).repeat(24);

    let y = 52 * scale;
    let row = 0;
    while (y < 424 * scale) {
      const charOffset = (row * 17) % (cleanUnit.length + separator.length);
      const lineStr = stream.slice(charOffset) + stream.slice(0, charOffset);
      ctx.fillText(lineStr, 12 * scale, y);
      y += lineHeight;
      row += 1;
    }

    // Cut the repeating text strictly to the architectural silhouette mask.
    ctx.globalCompositeOperation = 'destination-in';
    ctx.globalAlpha = 1;
    ctx.drawImage(maskImg, 0, 0, W, H);
    ctx.restore();

    onTextureUpdateRef.current?.();
  }, [assetsReady, containerWidth, fontsLoaded, isPinned, stencilText, theme]);

  // Convert pointer clientX relative to art rectangle into clamped 0..1 track value.
  const pointerToTrack = (clientX: number): number => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return 0.5;
    const trackLeft = rect.left + rect.width * 0.1;
    const trackWidth = rect.width * 0.8;
    return Math.max(0, Math.min(1, (clientX - trackLeft) / trackWidth));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    pointerRef.current = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      dragging: e.pointerType === 'mouse',
    };
    if (e.pointerType === 'mouse') {
      e.currentTarget.setPointerCapture(e.pointerId);
      onDragTrack(pointerToTrack(e.clientX), 'move');
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = pointerRef.current;
    if (!state || state.id !== e.pointerId) return;

    if (!state.dragging) {
      const dx = Math.abs(e.clientX - state.startX);
      const dy = Math.abs(e.clientY - state.startY);
      // Allow vertical phone swipes to scroll the page naturally.
      if (dy > 8 && dy > dx) {
        pointerRef.current = null;
        return;
      }
      if (dx > 6 && dx > dy + 2) {
        state.dragging = true;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // ignore if capture is unavailable
        }
      } else {
        return;
      }
    }

    onDragTrack(pointerToTrack(e.clientX), 'move');
  };

  const finishPointer = (e: React.PointerEvent<HTMLDivElement>, phase: 'end' | 'cancel') => {
    const state = pointerRef.current;
    if (!state || state.id !== e.pointerId) return;
    pointerRef.current = null;
    if (state.dragging) {
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // ignore release edge cases
      }
      onDragTrack(pointerToTrack(e.clientX), phase);
    }
  };

  const clipRight = `inset(0 ${100 - artPct}% 0 0)`;
  const clipLeft = `inset(0 0 0 ${artPct}%)`;

  return (
    <div
      ref={containerRef}
      data-court-art
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={(e) => finishPointer(e, 'end')}
      onPointerCancel={(e) => finishPointer(e, 'cancel')}
      onLostPointerCapture={(e) => finishPointer(e, 'cancel')}
      className="relative w-full select-none"
      style={{
        aspectRatio: `${COURT_W} / ${COURT_H}`,
        touchAction: 'pan-y',
        cursor: 'ew-resize',
      }}
    >
      {loadFailed ? (
        <div
          role="note"
          className="flex h-full w-full items-center justify-center border border-dashed border-line px-6 text-center font-mono text-xs text-subtle"
        >
          Courthouse illustration could not load. The excerpt, controls, and results remain active.
        </div>
      ) : (
        <>
          {/* Layer 1: Registration guides behind the whole drawing */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              ...maskLayerStyle(guidesUrl, 'var(--court-art)'),
              opacity: theme === 'warm-ink' ? 0.34 : 0.44,
            }}
          />

          {/* Layer 2: Engraved ink left of scanner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              ...maskLayerStyle(inkUrl, 'var(--court-art)'),
              clipPath: clipRight,
            }}
          />

          {/* Layer 3: Stipple grain (~80%) + clipped live text right of scanner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ clipPath: clipLeft }}
          >
            <div
              className="absolute inset-0"
              style={{
                ...maskLayerStyle(grainUrl, 'var(--court-art)'),
                opacity: 0.78,
              }}
            />
            <canvas
              ref={typeCanvasRef}
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
            />
          </div>

          {/* Layer 4: Vertical scanner line moving horizontally */}
          <div
            aria-hidden="true"
            data-court-scanner
            className="pointer-events-none absolute top-0 bottom-0"
            style={{
              left: `${artPct}%`,
              width: '1.5px',
              transform: 'translateX(-50%)',
              backgroundColor: 'var(--court-axis)',
            }}
          >
            <span
              className="absolute top-0 left-1/2 h-[2px] w-[14px] -translate-x-1/2"
              style={{ backgroundColor: 'var(--court-axis)' }}
            />
            <span
              className="absolute bottom-0 left-1/2 h-[2px] w-[14px] -translate-x-1/2"
              style={{ backgroundColor: 'var(--court-axis)' }}
            />
          </div>
        </>
      )}
    </div>
  );
});

export default CourthouseArt;
