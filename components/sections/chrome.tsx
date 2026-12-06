'use client';

import {useState, type MouseEvent} from 'react';
import {brand, nav} from '@/lib/content';
import {scrollToHash} from '@/lib/scroll';
import {authClient} from '@/lib/auth/client';
import {SpaceAvatar} from '@/components/space-avatar';

function go(e: MouseEvent<HTMLAnchorElement>, then?: () => void) {
  const hash = e.currentTarget.getAttribute('href');
  if (!hash?.startsWith('#')) return;
  e.preventDefault();
  then?.();
  if (hash === '#explorer') {window.dispatchEvent(new Event('astraforge:sign-in')); return;}
  scrollToHash(hash);
}

/** A crescent: the mark. */
function Crescent({className = ''}: {className?: string}) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M15.5 3.2A9 9 0 1 0 20.8 16 7.2 7.2 0 0 1 15.5 3.2Z" fill="currentColor" />
    </svg>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const {data: session} = authClient.useSession();
  const accountName = session?.user?.name || session?.user?.email || 'Explorer';
  return (
    <header className="fixed inset-x-0 top-0 z-50 text-white">
      <div className="flex items-center justify-between px-4 pt-1 sm:px-6 sm:pt-2 md:px-[3vw]">
        <a href="#top" onClick={(e) => go(e, () => setOpen(false))} className="flex min-h-11 items-center gap-2.5" aria-label={`${brand.name} — back to top`}>
          <Crescent className="size-5" />
          <span className="font-display text-[0.9375rem] tracking-[0.36em]">{brand.wordmark}</span>
        </a>
        <a href="https://github.com/ameer-maro/AstraForge" target="_blank" rel="noreferrer" aria-label="Open AstraForge on GitHub" className="flex size-11 items-center justify-center"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6a4.7 4.7 0 0 1 1.2-3.2c-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.9.1 3.2a4.7 4.7 0 0 1 1.2 3.2c0 4.7-2.8 5.7-5.5 6 .5.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z"/></svg></a>
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {nav.filter(item=>item.href!=='#explorer').map((item) => (
            <a key={item.href} href={item.href} onClick={(e) => go(e)} className="font-mono text-label text-white/75 uppercase transition-colors hover:text-white">
              {item.label}
            </a>
          ))}
          <a href="#explorer" onClick={(e) => go(e)} aria-label={session?.user ? `Open account for ${accountName}` : 'Sign in or continue as guest'} className={session?.user ? 'max-w-48 overflow-hidden rounded-lg border border-white/20 px-2 py-1 text-sm' : 'rounded-[4px] bg-white px-4 py-2.5 font-mono text-label text-void uppercase transition-colors hover:bg-earth'}>
            {session?.user ? <SpaceAvatar compact name={accountName}/> : 'Sign in / Guest'}
          </a>
        </nav>
        <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="menu" className="-mr-3 flex min-h-11 items-center px-3 font-mono text-label uppercase md:hidden">
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <div id="menu" inert={!open} className={`fixed inset-0 -z-10 flex flex-col justify-center gap-6 bg-void/95 px-6 backdrop-blur-xl transition-opacity md:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
        {nav.filter(item=>item.href!=='#explorer').map((item, i) => (
          <a key={item.href} href={item.href} onClick={(e) => go(e, () => setOpen(false))} className="flex min-h-11 items-baseline gap-4 font-display text-[1.75rem] tracking-[0.14em] uppercase">
            <span className="font-mono text-label text-earth">0{i + 1}</span>
            {item.label}
          </a>
        ))}
        <a href="#explorer" onClick={(e) => go(e, () => setOpen(false))} className="min-h-11 font-mono text-label text-earth uppercase">{session?.user ? <SpaceAvatar compact name={accountName}/> : 'Sign in / Guest →'}</a>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-void px-4 py-8 sm:px-6 md:px-[6vw]">
      <div className="flex flex-col gap-4 font-mono text-label text-regolith/50 uppercase md:flex-row md:items-center md:justify-between">
        <span className="flex items-center gap-2.5 text-white/80">
          <Crescent className="size-4" />
          {brand.wordmark} · a concept
        </span>
        <span>© {new Date().getFullYear()} · Concept imagery & NASA observations</span>
        <a href="#top" onClick={(e) => go(e)} className="flex min-h-11 items-center hover:text-white">
          Back to the surface ↑
        </a>
      </div>
    </footer>
  );
}
