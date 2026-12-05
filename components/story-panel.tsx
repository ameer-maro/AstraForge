'use client';
import {ExploreDialog} from '@/components/explore-dialog';
export function StoryPanel({title,image,alt,credit,paragraphs,facts,source,close}:{title:string;image:string;alt:string;credit:string;paragraphs:string[];facts:string[];source:string;close:()=>void}) {
 return <ExploreDialog title={title} close={close}>
  <figure><img src={image} alt={alt} className="max-h-80 w-full object-cover"/><figcaption className="px-6 pt-3 text-xs text-dust">{credit}</figcaption></figure>
  <div className="space-y-5 p-6 sm:p-8">{paragraphs.map(p=><p key={p} className="text-body text-regolith/85">{p}</p>)}<div className="rounded-lg border border-earth/20 bg-earth/5 p-5"><h3 className="mb-3 font-mono text-label text-earth uppercase">Take a closer look</h3><ul className="space-y-3">{facts.map(f=><li key={f} className="flex gap-3 text-sm leading-relaxed"><span className="text-earth" aria-hidden="true">✦</span>{f}</li>)}</ul></div><a href={source} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-earth">Continue reading at NASA ↗</a></div>
 </ExploreDialog>;
}
