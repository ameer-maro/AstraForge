'use client';
import {useEffect, useId, useRef, type ReactNode} from 'react';

export function ExploreDialog({title, close, children}: {title: string; close: () => void; children: ReactNode}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const dialog = ref.current!;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.showModal();
    return () => { dialog.close(); document.body.style.overflow = previousOverflow; };
  }, []);
  return <dialog ref={ref} aria-labelledby={titleId} onCancel={close} onClick={event => {if (event.target === event.currentTarget) close();}} data-lenis-prevent className="fixed inset-0 m-auto max-h-[90svh] w-[min(46rem,94vw)] overflow-y-auto rounded-xl border border-earth/25 bg-void-2 p-0 text-regolith shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-sm">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,12,.58)_0%,rgba(5,7,12,.9)_62%,#080c15_100%),url('/media/universe/stars.jpg')] bg-cover bg-center opacity-45" />
    <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-void-2/95 px-5 py-3 backdrop-blur">
      <h2 id={titleId} className="font-display text-sm text-white sm:text-lg">{title}</h2>
      <button type="button" autoFocus onClick={close} aria-label="Close panel" className="flex size-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-xl text-white hover:bg-white/10">×</button>
    </div>
    <div className="relative">{children}</div>
  </dialog>;
}
