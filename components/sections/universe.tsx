'use client';

import {useEffect, useRef, useState} from 'react';
import {onFrame} from '@/lib/scroll';
import {pinProgress} from '@/lib/math';
import {universe} from '@/lib/content';
import {useReveals} from '@/hooks/use-reveals';
import {useReducedMotion} from '@/hooks/use-reduced-motion';

export function Universe() {
  const ref = useReveals<HTMLDivElement>();
  const reduced = useReducedMotion();
  const stage = useRef<HTMLElement>(null);
  const stars = useRef<SVGSVGElement>(null);
  const [focus, setFocus] = useState(1);
  useEffect(() => onFrame(() => {
    if (!stage.current || !stars.current) return;
    if (reduced) {stars.current.style.transform = 'none'; return;}
    const {p, rect, vh} = pinProgress(stage.current);
    if (rect.top > vh || rect.bottom < 0) return;
    stars.current.style.transform = `scale(${1 + p * 2}) rotate(${p * 8}deg)`;
  }), [reduced]);
  return (
    <section ref={stage} id="universe" aria-labelledby="universe-title" className="universe-stage relative bg-void">
      <div ref={ref} className="md:sticky top-0 flex min-h-screen flex-col justify-center overflow-hidden px-4 py-24 sm:px-6 md:px-[6vw]">
        <svg ref={stars} viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full opacity-40 will-change-transform">
          <defs><radialGradient id="galactic-dust"><stop stopColor="#6fb6ff" stopOpacity=".3"/><stop offset="1" stopColor="#05070c" stopOpacity="0"/></radialGradient></defs>
          <ellipse cx="600" cy="400" rx="550" ry="140" transform="rotate(-30 600 400)" fill="url(#galactic-dust)"/>
          {Array.from({length:180},(_,i)=> {
            const angle = i * .12 + (i % 3) * Math.PI * 2 / 3;
            const radius = 18 + i * 2.5;
            return <circle key={`arm-${i}`} cx={600 + Math.cos(angle) * radius} cy={400 + Math.sin(angle) * radius * .35} r={i%7===0 ? 1.8 : 1} fill="#6fb6ff" opacity=".5"/>;
          })}
          {Array.from({length:240},(_,i)=> <circle key={i} cx={(i*173)%1200} cy={(i*97)%800} r={i%9===0?2:0.7} fill={i%3===0?'#6fb6ff':'#fff'} opacity={.2+(i%6)/10}/>)}
        </svg>
      <div className="relative flex flex-col gap-3 md:flex-row md:items-end md:justify-between" data-reveal>
        <div>
          <p className="font-mono text-label text-earth uppercase">{universe.eyebrow}</p>
          <h2 id="universe-title" className="mt-4 font-display text-display text-white">
            {universe.heading}
          </h2>
        </div>
        <p className="font-mono text-label text-regolith/50 uppercase">{universe.note}</p>
      </div>

      <ol className="relative mt-14 grid gap-4 md:mt-20 md:grid-cols-3 md:gap-5">
        {universe.items.map((m, i) => (
          <li
            key={m.name}
            data-reveal
            style={{transitionDelay: `${i * 110}ms`}}
            className={`group relative flex flex-col overflow-hidden rounded-[8px] p-6 ring-1 transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 md:p-8 ${
              m.featured ? 'bg-void-2 ring-earth/60 hover:shadow-[0_30px_80px_-30px_rgb(111_182_255/0.45)]' : 'bg-void-2/60 ring-white/10 hover:ring-white/25'
            }`}
          >
            {/* Stellar rings echo the existing card artwork. */}
            <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute -top-10 -right-10 size-48 text-white/10 transition-transform duration-[1.2s] group-hover:rotate-45">
              {Array.from({length: i + 2}, (_, k) => (
                <ellipse key={k} cx="100" cy="100" rx={40 + k * 18} ry={18 + k * 8} fill="none" stroke="currentColor" transform={`rotate(${-20 + k * 14} 100 100)`} />
              ))}
              <circle cx="100" cy="100" r="9" fill="currentColor" />
            </svg>

            {m.featured && <span className="self-start rounded-[3px] bg-earth px-2 py-1 font-mono text-[0.625rem] tracking-[0.14em] text-void uppercase">Our galaxy</span>}
            <h3 className={`font-display text-[1.25rem] tracking-[0.14em] text-white uppercase ${m.featured ? 'mt-5' : ''}`}>{m.name}</h3>
            <p className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-[3.5rem] leading-none text-white">{m.value}</span>
              <span className="font-mono text-label text-regolith/60 uppercase">{m.unit}</span>
            </p>
            <ul className="mt-8 space-y-2.5 border-t border-white/10 pt-6">
              {m.lines.map((l) => (
                <li key={l} className="flex gap-3 text-[0.9375rem] text-regolith/80">
                  <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-earth" />
                  {l}
                </li>
              ))}
            </ul>
            <button
              type="button"
              aria-pressed={focus === i}
              onClick={() => setFocus(i)}
              className={`mt-10 rounded-[4px] px-5 py-4 text-center font-mono text-label uppercase transition-colors ${
                m.featured ? 'bg-earth text-void hover:bg-white' : 'text-white ring-1 ring-white/25 hover:bg-white hover:text-void'
              }`}
            >
              {m.cta}
            </button>
          </li>
        ))}
      </ol>
      <p className="relative mt-8 min-h-12 max-w-2xl text-body text-regolith/70" aria-live="polite">{[
        'The light around you began inside stars. Look deeper: even the atoms in your body carry a stellar history.',
        'The Milky Way opens around you. Follow its spiral arms in your imagination; our Sun is one point in a vast disk of stars.',
        'Beyond our galaxy, light crosses immense distances. Each distant galaxy is a window into an earlier universe.',
      ][focus]}</p>
      </div>
    </section>
  );
}
