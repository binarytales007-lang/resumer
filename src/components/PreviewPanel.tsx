import { useEffect, useRef, useState } from 'react';
import { RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';
import type { ResumeData } from '../lib/schema';
import { mergeWithTemplatePreview } from '../lib/templateDefaults';
import { ClassicTemplate } from './templates/ClassicTemplate';
import { ExecutiveTemplate } from './templates/ExecutiveTemplate';
import { ModernTemplate } from './templates/ModernTemplate';
import { CreativeSidebarTemplate } from './templates/CreativeSidebarTemplate';
import { AmberAccentTemplate } from './templates/AmberAccentTemplate';

interface PreviewPanelProps {
  data: ResumeData;
}

const A4_WIDTH_PX = 794;
const A4_HEIGHT_PX = 1123;

export function PreviewPanel({ data }: PreviewPanelProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [fitScale, setFitScale] = useState(0.72);
  const [zoomMultiplier, setZoomMultiplier] = useState(1.6);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateFit = () => {
      const rect = el.getBoundingClientRect();
      const availW = Math.max(300, rect.width - 48);
      const availH = Math.max(300, rect.height - 64);
      const nextFit = Math.min(availW / A4_WIDTH_PX, availH / A4_HEIGHT_PX, 1);
      setFitScale(Number(nextFit.toFixed(3)));
    };

    updateFit();
    const observer = new ResizeObserver(updateFit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const effectiveScale = fitScale * zoomMultiplier;
  const isZoomedIn = zoomMultiplier > 1.01;

  function renderTemplate() {
    const previewData = mergeWithTemplatePreview(data);
    switch (previewData.template) {
      case 'classic':
        return <ClassicTemplate data={previewData} />;
      case 'executive':
        return <ExecutiveTemplate data={previewData} />;
      case 'creative':
        return <CreativeSidebarTemplate data={previewData} />;
      case 'amber':
        return <AmberAccentTemplate data={previewData} />;
      case 'modern':
      default:
        return <ModernTemplate data={previewData} />;
    }
  }

  return (
    <section
      ref={containerRef}
      className={`print-container relative flex w-full flex-col items-center bg-slate-100/90 p-5 lg:w-1/2 ${
        isZoomedIn ? 'overflow-auto' : 'overflow-hidden justify-center'
      }`}
    >
      {/* Floating Zoom Controls */}
      <div className="no-print absolute right-5 top-4 z-20 inline-flex items-center gap-1 rounded-full border border-zinc-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-800 shadow-sm">
        <button
          type="button"
          onClick={() => setZoomMultiplier((z) => Math.max(0.8, Number((z - 0.15).toFixed(2))))}
          className="rounded-full p-1 transition hover:bg-zinc-100 hover:text-zinc-950"
          aria-label="Zoom out"
        >
          <ZoomOut className="h-3.5 w-3.5" />
        </button>
        <span className="min-w-[46px] text-center tabular-nums">
          {Math.round(zoomMultiplier * 100)}%
        </span>
        <button
          type="button"
          onClick={() => setZoomMultiplier((z) => Math.min(2, Number((z + 0.15).toFixed(2))))}
          className="rounded-full p-1 transition hover:bg-zinc-100 hover:text-zinc-950"
          aria-label="Zoom in"
        >
          <ZoomIn className="h-3.5 w-3.5" />
        </button>
        {zoomMultiplier !== 1 && (
          <button
            type="button"
            onClick={() => setZoomMultiplier(1)}
            title="Fit to screen"
            className="rounded-full p-1 text-blue-600 transition hover:bg-blue-50"
            aria-label="Reset zoom"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Scaled Wrapper so layout & scrollbars match exact visual A4 size */}
      <div
        className="print:contents"
        style={{
          width: `${Math.round(A4_WIDTH_PX * effectiveScale)}px`,
          height: `${Math.round(A4_HEIGHT_PX * effectiveScale)}px`,
          flexShrink: 0,
        }}
      >
        <div
          className="print-sheet origin-top-left overflow-hidden rounded-sm bg-white p-[14mm] text-zinc-900 shadow-[0_12px_40px_-12px_rgba(15,23,42,0.16)] ring-1 ring-zinc-200/80 print:overflow-visible"
          style={{
            width: `${A4_WIDTH_PX}px`,
            minHeight: `${A4_HEIGHT_PX}px`,
            transform: `scale(${effectiveScale})`,
          }}
        >
          {renderTemplate()}
        </div>
      </div>
    </section>
  );
}
