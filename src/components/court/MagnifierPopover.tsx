import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { CourthouseArtHandle } from './CourthouseArt';

interface MagnifierPopoverProps {
  id: string;
  open: boolean;
  onClose: () => void;
  artRef: React.RefObject<CourthouseArtHandle | null>;
  artPct: number;
  version: number;
}

/**
 * Compact nonmodal magnified crop docked above the source excerpt inside the left column.
 * Keeps the courthouse, slider, and single readable excerpt unobstructed at 1440×900.
 */
export default function MagnifierPopover({
  id,
  open,
  onClose,
  artRef,
  artPct,
  version,
}: MagnifierPopoverProps) {
  const zoomCanvasRef = useRef<HTMLCanvasElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus({ preventScroll: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, open]);

  // Draw an enlarged crop centered on the dome and active scanner line (~288×82 CSS px).
  useEffect(() => {
    if (!open) return;
    const dst = zoomCanvasRef.current;
    const src = artRef.current?.getCompositeCanvas();
    if (!dst || !src) return;

    const ctx = dst.getContext('2d');
    if (!ctx) return;

    const dW = dst.width;
    const dH = dst.height;
    ctx.clearRect(0, 0, dW, dH);

    const srcW = src.width;
    const srcH = src.height;
    const cropW = srcW * 0.36;
    const cropH = cropW * (dH / dW);
    const centerX = Math.max(cropW / 2, Math.min(srcW - cropW / 2, (artPct / 100) * srcW));
    const centerY = Math.max(cropH / 2, Math.min(srcH - cropH / 2, srcH * 0.36));

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(
      src,
      centerX - cropW / 2,
      centerY - cropH / 2,
      cropW,
      cropH,
      0,
      0,
      dW,
      dH,
    );
  }, [artPct, artRef, open, version]);

  return (
    <div id={id} hidden={!open}>
      {open && (
        <div
          role="region"
          aria-label="Magnified courthouse text"
          className="mb-2 border-t border-b border-[var(--court-art)]/45 pb-1.5 pt-1.5"
        >
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <span className="font-sans text-[13px] font-bold tracking-[-0.01em] text-[var(--court-art)]">
              Magnified text
            </span>

            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center gap-1 rounded px-2 font-sans text-[13px] font-semibold text-fg transition-colors hover:text-[var(--court-art)] focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-[var(--court-art)]"
            >
              <span>Close</span>
              <X size={14} aria-hidden="true" />
            </button>
          </div>

          <div className="overflow-hidden rounded-[3px] border border-line bg-canvas">
            <canvas
              ref={zoomCanvasRef}
              width={560}
              height={160}
              aria-label="Enlarged crop of the courthouse engraving and clipped case text across the scanner line"
              className="block h-auto w-full"
            />
          </div>
        </div>
      )}
    </div>
  );
}
