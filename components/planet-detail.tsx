'use client';
import {useEffect,useRef} from 'react';
import {planets} from '@/lib/content';
export function PlanetDetail({index,close}:{index:number;close:()=>void}) {
 const ref=useRef<HTMLDialogElement>(null), p=planets[index];
 useEffect(()=>{ref.current?.showModal();return()=>ref.current?.close();},[]);
 return <dialog ref={ref} onCancel={close} onClick={e=>{if(e.target===e.currentTarget)close();}} className="fixed inset-0 m-auto max-h-[85svh] w-[min(40rem,92vw)] overflow-y-auto rounded-xl border border-earth/30 bg-void-2 p-6 text-regolith backdrop:bg-black/80" data-lenis-prevent>
 <button onClick={close} autoFocus className="float-right min-h-11 px-3 text-earth" aria-label="Close planet details">Close ×</button>
 <div className="planet-sphere mx-auto my-8 size-48" style={{backgroundImage:`url(/planets/${p.name.toLowerCase()}.jpg)`}}/>
 <p className="font-mono text-label text-earth uppercase">Planet {index+1} · Solar System</p><h2 className="my-4 font-display text-3xl text-white">{p.name}</h2><p className="text-body">{p.body}</p>
 <dl className="my-6 grid grid-cols-2 gap-5">{[['Diameter',`${p.size} km`],['Distance from Sun',`${p.distance} AU`],['Orbital period',`${p.year} Earth years`],['World type',index<4?'Rocky planet':index<6?'Gas giant':'Ice giant'],['Atmosphere',['Extremely thin exosphere','Mostly carbon dioxide','Nitrogen and oxygen','Mostly carbon dioxide','Hydrogen and helium','Hydrogen and helium','Hydrogen, helium and methane','Hydrogen, helium and methane'][index]],['Surface gravity',['3.7','8.87','9.81','3.71','24.79','10.44','8.69','11.15'][index]+' m/s²']].map(([k,v])=><div key={k}><dt className="text-sm text-dust">{k}</dt><dd className="mt-1 text-white">{v}</dd></div>)}</dl>
 <a href={`https://science.nasa.gov/${p.name.toLowerCase()}/`} target="_blank" rel="noreferrer" className="text-earth">Discover more at NASA ↗</a><p className="mt-5 text-xs text-dust">Planet textures: Solar System Scope · CC BY 4.0. Distances and sizes in the model are illustrative.</p>
 </dialog>;
}
