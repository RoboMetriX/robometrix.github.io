import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import type { Lang } from '../types/benchmark';
import { ModalDialog } from './ModalDialog';

interface PaperFigureProps {
  src: string;
  detailSrc?: string;
  title: string;
  lang: Lang;
  width: number;
  height: number;
}

export function PaperFigure({ src, detailSrc = src, title, lang, width, height }: PaperFigureProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button" className="paper-figure" onClick={() => setOpen(true)}
        aria-label={(lang === 'en' ? 'Enlarge figure — ' : '放大图片 · ') + title}
      >
        <img src={src} alt={title} width={width} height={height} loading="lazy" />
        <ZoomIn aria-hidden="true" size={18} />
      </button>
      {open && (
        <ModalDialog open title={title} onClose={() => setOpen(false)}>
          <div className="overflow-auto rounded-lg bg-white" tabIndex={0}>
            <img className="w-full min-w-[780px]" src={detailSrc} alt={title} />
          </div>
        </ModalDialog>
      )}
    </>
  );
}
