'use client';
import {useState} from 'react';
import {Sparkles, X} from 'lucide-react';
import {facts} from '@/lib/content';
export function SpaceGuide() {
  const [open,setOpen]=useState(false), [index,setIndex]=useState(0);
  const next=()=>setIndex(i=>(i+1)%facts.length);
  return <aside className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6" aria-label="Space fact assistant">
    {open && <div id="space-fact" className="mb-3 w-[min(20rem,calc(100vw-2rem))] rounded-[8px] bg-void-2 p-5 text-white shadow-2xl ring-1 ring-earth/40 motion-safe:animate-[leg-in_0.3s_ease-out]">
      <div className="flex items-center justify-between"><span className="font-mono text-label text-earth uppercase">Astra · Space guide</span><button onClick={()=>setOpen(false)} aria-label="Close space guide" className="flex size-11 items-center justify-center"><X size={16}/></button></div>
      <button onClick={next} className="w-full py-3 text-left text-body" aria-label="Space fact; tap for another"><span key={index} aria-live="polite">{facts[index]}</span></button>
      <button onClick={next} className="min-h-11 font-mono text-label text-earth uppercase">Another fun fact ↗</button>
      <p className="text-xs text-regolith/50">A collection of curated facts. Tap to discover more.</p>
    </div>}
    <button onClick={()=>{if(open)next();else setOpen(true);}} aria-expanded={open} aria-controls="space-fact" aria-label={open?'Show another space fact':'Open space fact assistant'} className="ml-auto flex min-h-12 items-center gap-2 rounded-[4px] bg-white px-4 font-mono text-label text-void uppercase shadow-lg transition-colors hover:bg-earth"><Sparkles size={18}/>Astra</button>
  </aside>;
}
