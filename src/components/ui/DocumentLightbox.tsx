import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownToLine, ArrowLeft, ArrowRight, ExternalLink, X, ZoomIn, ZoomOut } from 'lucide-react';

export type DocumentViewerItem = {
  title: string;
  issuer?: string;
  category?: string;
  file: string;
  fileType: 'image' | 'pdf';
  credentialUrl?: string;
};

type DocumentLightboxProps = {
  item: DocumentViewerItem | null;
  onClose: () => void;
  onNavigate?: (direction: 'prev' | 'next') => void;
};

export function DocumentLightbox({ item, onClose, onNavigate }: DocumentLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const callbacks = useRef({ onClose, onNavigate });
  callbacks.current = { onClose, onNavigate };
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!item) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 20);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { event.preventDefault(); callbacks.current.onClose(); return; }
      if (event.key === 'ArrowLeft' && callbacks.current.onNavigate) { event.preventDefault(); callbacks.current.onNavigate('prev'); return; }
      if (event.key === 'ArrowRight' && callbacks.current.onNavigate) { event.preventDefault(); callbacks.current.onNavigate('next'); return; }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])')).filter((node) => node.getClientRects().length > 0);
        if (!focusables.length) { event.preventDefault(); return; }
        const first = focusables[0]; const last = focusables[focusables.length - 1];
        if (event.shiftKey && (document.activeElement === first || !dialogRef.current.contains(document.activeElement))) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && (document.activeElement === last || !dialogRef.current.contains(document.activeElement))) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(focusTimer); window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow; previousFocus?.focus();
    };
  }, [Boolean(item)]);

  useEffect(() => { setZoomed(false); }, [item?.file]);

  return <AnimatePresence>
    {item && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] flex items-center justify-center bg-[#12040F]/85 backdrop-blur-sm p-2 sm:p-6" role="dialog" aria-modal="true" aria-labelledby="document-viewer-title" onClick={onClose}>
      <motion.div ref={dialogRef} initial={{ opacity: 0, scale: .985 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .985 }} onClick={(event) => event.stopPropagation()} className="flex h-full sm:h-auto max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden border border-raspberry/40 bg-ivory text-charcoal shadow-2xl">
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-cream px-4 py-3.5 sm:px-6">
          <div className="min-w-0 pr-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-raspberry">{[item.category, item.issuer].filter(Boolean).join(' · ')}</span>
            <h2 id="document-viewer-title" className="truncate font-serif text-xl text-cherry sm:text-2xl">{item.title}</h2>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {item.fileType === 'image' && <button type="button" onClick={() => setZoomed((value) => !value)} className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border-hairline)] text-cherry hover:bg-raspberry hover:text-ivory" aria-label={zoomed ? 'Zoom out document' : 'Zoom in document'}>{zoomed ? <ZoomOut className="h-4 w-4"/> : <ZoomIn className="h-4 w-4"/>}</button>}
            <button ref={closeRef} type="button" onClick={onClose} className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border-hairline)] text-cherry hover:bg-raspberry hover:text-ivory" aria-label="Close document viewer"><X className="h-4 w-4"/></button>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center overflow-auto bg-cream/50 p-4 sm:p-6">
          {item.fileType === 'image' ? <img src={item.file} alt={item.title} onClick={() => setZoomed((value) => !value)} className={`max-h-[65vh] cursor-zoom-in object-contain transition-transform duration-300 ${zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'}`}/> : <div className="w-full space-y-3"><iframe src={item.file} title={item.title} className="h-[60vh] w-full border border-[var(--border-hairline)] bg-white"/><a href={item.file} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-raspberry">Open in new tab <ExternalLink className="h-3.5 w-3.5" aria-hidden="true"/></a></div>}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-cream px-4 py-3 sm:px-6">
          {onNavigate ? <div className="flex items-center gap-2"><button type="button" onClick={() => onNavigate('prev')} className="inline-flex min-h-11 items-center gap-1.5 border border-[var(--border-hairline)] px-3 font-mono text-xs uppercase text-cherry"><ArrowLeft className="h-3.5 w-3.5"/>Prev</button><button type="button" onClick={() => onNavigate('next')} className="inline-flex min-h-11 items-center gap-1.5 border border-[var(--border-hairline)] px-3 font-mono text-xs uppercase text-cherry">Next<ArrowRight className="h-3.5 w-3.5"/></button></div> : <span/>}
          <div className="flex flex-wrap items-center gap-2"><a href={item.file} download className="inline-flex min-h-11 items-center gap-1.5 border border-[var(--border-hairline)] px-4 font-mono text-xs uppercase tracking-[0.12em] text-cherry hover:bg-raspberry hover:text-ivory"><ArrowDownToLine className="h-3.5 w-3.5"/>Download</a>{item.credentialUrl && <a href={item.credentialUrl} target="_blank" rel="noopener noreferrer" className="gradient-btn-sweep inline-flex min-h-11 items-center gap-1.5 px-4 font-mono text-xs uppercase tracking-[0.12em] text-ivory">Verify credential<ExternalLink className="h-3.5 w-3.5"/></a>}</div>
        </div>
      </motion.div>
    </motion.div>}
  </AnimatePresence>;
}
