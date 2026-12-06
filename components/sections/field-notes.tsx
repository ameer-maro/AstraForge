'use client';
import {useState} from 'react';
import {intro,log} from '@/lib/content';
import {noteDetails} from '@/lib/exploration';
import {StoryPanel} from '@/components/story-panel';
export function FieldNotes(){
 const [selected,setSelected]=useState<number|null>(null);
 const detail=selected===null?null:noteDetails[selected];
 return <section id="log" aria-labelledby="log-title" className="bg-void px-4 py-24 sm:px-6 md:px-[6vw]">
  <p className="font-mono text-label text-earth uppercase">{intro.eyebrow}</p><h2 id="log-title" className="mt-4 max-w-3xl font-display text-display text-white">{intro.heading}</h2><p className="mt-5 max-w-2xl text-body text-regolith/70">{intro.body}</p>
  <ol className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">{log.map((entry,i)=><li key={entry.title}><button type="button" onClick={()=>setSelected(i)} aria-haspopup="dialog" aria-label={`Read ${entry.title}`} className="group flex h-full w-full flex-col overflow-hidden rounded-lg border border-white/10 bg-void-2 text-left transition-colors hover:border-earth/50"><div className="relative aspect-[4/5] w-full overflow-hidden"><img src={entry.image} alt={entry.title} width={840} height={1120} loading="eager" className="size-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105"/><span className="absolute left-3 top-3 rounded bg-void/80 px-3 py-2 font-mono text-label uppercase">{entry.tag}</span></div><div className="flex flex-1 flex-col p-5"><span className="font-mono text-label text-earth">0{i+1}</span><h3 className="mt-3 font-display text-sm text-white">{entry.title}</h3><p className="mt-3 flex-1 text-sm leading-relaxed text-regolith/65">{entry.body}</p><span className="mt-6 font-mono text-label text-earth uppercase">Read field note ↗</span></div></button></li>)}</ol>
  {detail&&selected!==null&&<StoryPanel title={detail.heading} image={log[selected].image} alt={log[selected].title} credit="Illustrative concept imagery · AstraForge" paragraphs={detail.paragraphs} facts={detail.facts} source={detail.source} close={()=>setSelected(null)}/>}
 </section>;
}
