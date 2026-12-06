'use client';
import {useState} from 'react';
import {universeDetails} from '@/lib/exploration';
import {StoryPanel} from '@/components/story-panel';
export function Universe() {
 const [selected,setSelected]=useState<number|null>(null);
 const detail=selected===null?null:universeDetails[selected];
 return <section id="universe" aria-labelledby="universe-title" className="relative overflow-hidden bg-void px-4 py-24 sm:px-6 md:px-[6vw] md:py-32">
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(111,182,255,0.08),transparent_70%)]"/>
  <div className="relative"><div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between"><div><p className="font-mono text-label text-earth uppercase">Universe & Milky Way</p><h2 id="universe-title" className="mt-4 max-w-3xl font-display text-display text-white">One sky. Countless stories.</h2></div><p className="max-w-xs text-body text-regolith/60">Start with a star. Discover our galaxy. Look beyond. Tap a chapter to explore.</p></div>
  <ol className="mt-12 grid gap-6 md:grid-cols-3">{universeDetails.map((item,i)=><li key={item.name} className="min-w-0"><button type="button" onClick={()=>setSelected(i)} aria-haspopup="dialog" aria-label={`Explore ${item.name}`} className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/15 bg-void-2 text-left transition-colors hover:border-earth/60">
   <div className="relative aspect-[4/3] w-full overflow-hidden"><img src={item.image} alt={item.alt} loading="eager" width={800} height={600} className="size-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"/><div className="absolute inset-0 bg-gradient-to-t from-void-2 via-transparent to-transparent"/><span className="absolute left-5 top-5 rounded bg-void/70 px-3 py-2 font-mono text-label text-white uppercase">{item.label}</span></div>
   <div className="flex flex-1 flex-col p-6"><h3 className="font-display text-xl text-white">{item.name}</h3><p className="mt-4 flex-1 text-body text-regolith/65">{item.summary}</p><div className="mt-7 border-t border-white/10 pt-5"><p className="text-lg text-white">{item.statistic}</p><p className="mt-1 font-mono text-label text-dust uppercase">{item.statisticLabel}</p></div><span className="mt-7 flex items-center justify-between font-mono text-label text-earth uppercase">Open chapter <span aria-hidden="true">↗</span></span></div>
  </button></li>)}</ol></div>
  {detail&&<StoryPanel title={detail.name} image={detail.image} alt={detail.alt} credit={detail.credit} paragraphs={detail.paragraphs} facts={detail.facts} source={detail.source} close={()=>setSelected(null)}/>}
 </section>;
}
